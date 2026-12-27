"use client";

import { FormEvent, useCallback, useEffect, useMemo, useState } from "react";
import { Plus, RefreshCw, Save, Trash2, X } from "lucide-react";
import { getSupabaseBrowserClient } from "../../lib/supabase";

type FieldType = "text" | "textarea" | "number" | "boolean" | "json" | "date" | "select" | "image" | "route_stops" | "gallery" | "content_value";

export type AdminField = {
  name: string;
  label: string;
  type?: FieldType;
  required?: boolean;
  options?: { label: string; value: string }[];
  optionsTable?: string;
};

export type ResourceConfig = {
  table: string;
  title: string;
  description: string;
  idField: string;
  fields: AdminField[];
  listColumns: string[];
  allowCreate?: boolean;
  allowDelete?: boolean;
  hiddenKeyPrefix?: string;
  hiddenKeyPrefixes?: string[];
};

type Row = Record<string, unknown>;

function initialValue(field: AdminField) {
  if (field.type === "boolean") return "true";
  if (field.type === "json") return "[]";
  if (field.type === "route_stops") return [];
  if (field.type === "gallery") return [];
  if (field.type === "number") return "0";
  return "";
}

function displayValue(value: unknown) {
  if (value === null || value === undefined || value === "") return "—";
  if (typeof value === "boolean") return value ? "Published" : "Draft";
  if (typeof value === "object") return JSON.stringify(value);
  return String(value);
}

function getSaveErrorMessage(error: unknown) {
  if (error instanceof Error) return error.message;
  if (error && typeof error === "object") {
    const details = error as {
      message?: string;
      details?: string;
      hint?: string;
      code?: string;
    };
    if (details.code === "23505") {
      return "This record already exists. Change the URL slug and try again.";
    }
    if (details.code === "42501") {
      return "Supabase denied the save. Sign in again and verify this account is in public.admin_users.";
    }
    return [details.message, details.details, details.hint].filter(Boolean).join(" ");
  }
  return "Could not save this record.";
}

export function CloudinaryImageField({
  value,
  onChange,
  name,
  required,
}: {
  value: string;
  onChange: (value: string) => void;
  name?: string;
  required?: boolean;
}) {
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState("");

  async function upload(file?: File) {
    if (!file) return;
    setError("");
    if (!file.type.startsWith("image/")) {
      setError("Choose an image file.");
      return;
    }
    if (file.size > 10 * 1024 * 1024) {
      setError("Image must be 10 MB or smaller.");
      return;
    }

    setUploading(true);
    try {
      const supabase = getSupabaseBrowserClient();
      const { data: sessionData, error: sessionError } =
        await supabase.auth.getSession();
      if (sessionError) throw sessionError;
      const token = sessionData.session?.access_token;
      if (!token) throw new Error("Sign in again before uploading images.");

      const signatureResponse = await fetch("/api/cloudinary/signature", {
        method: "POST",
        headers: { Authorization: `Bearer ${token}` },
      });
      const credentials = (await signatureResponse.json()) as {
        cloudName?: string;
        apiKey?: string;
        timestamp?: string;
        folder?: string;
        signature?: string;
        error?: string;
      };
      if (!signatureResponse.ok) {
        throw new Error(credentials.error ?? "Could not authorize image upload.");
      }
      if (
        !credentials.cloudName ||
        !credentials.apiKey ||
        !credentials.timestamp ||
        !credentials.folder ||
        !credentials.signature
      ) {
        throw new Error("Cloudinary returned incomplete upload credentials.");
      }

      const body = new FormData();
      body.append("file", file);
      body.append("api_key", credentials.apiKey);
      body.append("timestamp", credentials.timestamp);
      body.append("folder", credentials.folder);
      body.append("signature", credentials.signature);
      const uploadResponse = await fetch(
        `https://api.cloudinary.com/v1_1/${credentials.cloudName}/image/upload`,
        { method: "POST", body },
      );
      const result = (await uploadResponse.json()) as {
        secure_url?: string;
        error?: { message?: string };
      };
      if (!uploadResponse.ok || !result.secure_url) {
        throw new Error(result.error?.message ?? "Cloudinary image upload failed.");
      }
      onChange(result.secure_url);
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : "Could not upload image.");
    } finally {
      setUploading(false);
    }
  }

  return (
    <div className="mt-2 space-y-3">
      {value && (
        <div className="flex items-center gap-3 rounded-xl border border-white/10 bg-black/15 p-2">
          <img
            src={value}
            alt="Selected upload preview"
            className="h-16 w-20 rounded-lg object-cover"
          />
          <span className="min-w-0 flex-1 truncate text-xs text-white/45">{value}</span>
        </div>
      )}
      <input
        name={name}
        type="text"
        required={required}
        value={value}
        onChange={(event) => onChange(event.target.value)}
        placeholder="Cloudinary image URL"
        className="w-full rounded-lg border border-white/15 bg-[#061218] px-3 py-2.5 text-sm text-white outline-none placeholder:text-white/35 focus:border-[#f3cc86]"
      />
      <label className="inline-flex cursor-pointer items-center gap-2 rounded-lg border border-[#f3cc86]/25 bg-[#f3cc86]/[.07] px-3 py-2 text-xs font-medium text-[#f3cc86] transition hover:bg-[#f3cc86]/[.12]">
        {uploading ? "Uploading…" : "Upload image to Cloudinary"}
        <input
          type="file"
          accept="image/*"
          disabled={uploading}
          className="sr-only"
          onChange={(event) => {
            void upload(event.currentTarget.files?.[0]);
            event.currentTarget.value = "";
          }}
        />
      </label>
      <p className="text-xs text-white/40">JPG, PNG, WebP or another image format · max 10 MB</p>
      {error && <p role="alert" className="text-xs text-red-200">{error}</p>}
    </div>
  );
}

type RouteStopValue = {
  name: string;
  coordinates: [number, number];
  description: string;
  image: string;
};

type GalleryImageValue = {
  name: string;
  image: string;
};

function GalleryEditor({
  value,
  name,
}: {
  value: unknown;
  name: string;
}) {
  const [raw, setRaw] = useState(
    typeof value === "string"
      ? value.trim() || "[]"
      : JSON.stringify(value ?? [], null, 2),
  );
  const parsed = useMemo(() => {
    try {
      const result = JSON.parse(raw);
      return Array.isArray(result) ? (result as GalleryImageValue[]) : null;
    } catch {
      return null;
    }
  }, [raw]);

  function updateImages(images: GalleryImageValue[]) {
    setRaw(JSON.stringify(images, null, 2));
  }

  return (
    <div className="mt-2 space-y-4 sm:col-span-2">
      <textarea
        name={name}
        value={raw}
        onChange={(event) => setRaw(event.target.value)}
        className="sr-only"
        tabIndex={-1}
        aria-hidden="true"
      />
      {parsed === null ? (
        <p role="alert" className="text-sm text-red-200">
          Gallery must be a valid JSON array.
        </p>
      ) : (
        <>
          {parsed.map((item, index) => (
            <section key={index} className="rounded-xl border border-white/10 bg-black/15 p-4">
              <div className="mb-3 flex items-center justify-between">
                <h3 className="text-sm font-medium text-white/80">Gallery image {index + 1}</h3>
                <button
                  type="button"
                  onClick={() => updateImages(parsed.filter((_, itemIndex) => itemIndex !== index))}
                  className="text-xs text-red-200/75 hover:text-red-100"
                >
                  Remove
                </button>
              </div>
              <div className="grid gap-3 sm:grid-cols-2">
                <label className="text-xs text-white/55">
                  Image title
                  <input
                    value={item.name ?? ""}
                    onChange={(event) =>
                      updateImages(parsed.map((image, itemIndex) =>
                        itemIndex === index ? { ...image, name: event.target.value } : image,
                      ))
                    }
                    className="mt-1.5 w-full rounded-lg border border-white/15 bg-[#061218] px-3 py-2 text-sm text-white"
                  />
                </label>
                <div className="text-xs text-white/55 sm:col-span-2">
                  <CloudinaryImageField
                    value={item.image ?? ""}
                    onChange={(image) =>
                      updateImages(parsed.map((current, itemIndex) =>
                        itemIndex === index ? { ...current, image } : current,
                      ))
                    }
                  />
                </div>
              </div>
            </section>
          ))}
          <button
            type="button"
            onClick={() => updateImages([...parsed, { name: "", image: "" }])}
            className="rounded-lg border border-white/15 px-3 py-2 text-xs text-white/70 hover:border-[#f3cc86]/50 hover:text-[#f3cc86]"
          >
            Add gallery image
          </button>
        </>
      )}
    </div>
  );
}

function RouteStopsEditor({
  value,
  name,
}: {
  value: unknown;
  name: string;
}) {
  const [raw, setRaw] = useState(
    typeof value === "string"
      ? value.trim() || "[]"
      : JSON.stringify(value ?? [], null, 2),
  );
  const parsed = useMemo(() => {
    try {
      const result = JSON.parse(raw);
      return Array.isArray(result) ? (result as RouteStopValue[]) : null;
    } catch {
      return null;
    }
  }, [raw]);

  function updateStops(stops: RouteStopValue[]) {
    setRaw(JSON.stringify(stops, null, 2));
  }

  return (
    <div className="mt-2 space-y-4 sm:col-span-2">
      <textarea
        name={name}
        value={raw}
        onChange={(event) => setRaw(event.target.value)}
        className="sr-only"
        tabIndex={-1}
        aria-hidden="true"
      />
      {parsed === null ? (
        <p role="alert" className="text-sm text-red-200">
          Route stops must be a valid JSON array before you can save or upload images.
        </p>
      ) : (
        <>
          {parsed.map((stop, index) => (
            <section key={index} className="rounded-xl border border-white/10 bg-black/15 p-4">
              <div className="mb-3 flex items-center justify-between">
                <h3 className="text-sm font-medium text-white/80">Stop {index + 1}</h3>
                <button
                  type="button"
                  onClick={() => updateStops(parsed.filter((_, stopIndex) => stopIndex !== index))}
                  className="text-xs text-red-200/75 hover:text-red-100"
                >
                  Remove stop
                </button>
              </div>
              <div className="grid gap-3 sm:grid-cols-2">
                <label className="text-xs text-white/55">
                  Name
                  <input
                    value={stop.name ?? ""}
                    onChange={(event) =>
                      updateStops(parsed.map((item, stopIndex) =>
                        stopIndex === index ? { ...item, name: event.target.value } : item,
                      ))
                    }
                    className="mt-1.5 w-full rounded-lg border border-white/15 bg-[#061218] px-3 py-2 text-sm text-white"
                  />
                </label>
                <label className="text-xs text-white/55">
                  Coordinates (latitude, longitude)
                  <div className="mt-1.5 grid grid-cols-2 gap-2">
                    {[0, 1].map((coordinateIndex) => (
                      <input
                        key={coordinateIndex}
                        type="number"
                        step="any"
                        value={stop.coordinates?.[coordinateIndex] ?? ""}
                        aria-label={coordinateIndex === 0 ? "Latitude" : "Longitude"}
                        onChange={(event) => {
                          const coordinates: [number, number] = [
                            Number(stop.coordinates?.[0] ?? 0),
                            Number(stop.coordinates?.[1] ?? 0),
                          ];
                          coordinates[coordinateIndex] = Number(event.target.value);
                          updateStops(parsed.map((item, stopIndex) =>
                            stopIndex === index ? { ...item, coordinates } : item,
                          ));
                        }}
                        className="w-full rounded-lg border border-white/15 bg-[#061218] px-3 py-2 text-sm text-white"
                      />
                    ))}
                  </div>
                </label>
                <label className="text-xs text-white/55 sm:col-span-2">
                  Description
                  <textarea
                    rows={2}
                    value={stop.description ?? ""}
                    onChange={(event) =>
                      updateStops(parsed.map((item, stopIndex) =>
                        stopIndex === index ? { ...item, description: event.target.value } : item,
                      ))
                    }
                    className="mt-1.5 w-full rounded-lg border border-white/15 bg-[#061218] px-3 py-2 text-sm text-white"
                  />
                </label>
                <div className="text-xs text-white/55 sm:col-span-2">
                  Stop image
                  <CloudinaryImageField
                    value={stop.image ?? ""}
                    onChange={(image) =>
                      updateStops(parsed.map((item, stopIndex) =>
                        stopIndex === index ? { ...item, image } : item,
                      ))
                    }
                  />
                </div>
              </div>
            </section>
          ))}
          <button
            type="button"
            onClick={() =>
              updateStops([
                ...parsed,
                { name: "", coordinates: [0, 0], description: "", image: "" },
              ])
            }
            className="rounded-lg border border-white/15 px-3 py-2 text-xs text-white/70 hover:border-[#f3cc86]/50 hover:text-[#f3cc86]"
          >
            Add route stop
          </button>
        </>
      )}
    </div>
  );
}

export default function ResourceManager({ config }: { config: ResourceConfig }) {
  const [rows, setRows] = useState<Row[]>([]);
  const [optionsByField, setOptionsByField] = useState<Record<string, { label: string; value: string }[]>>({});
  const [selected, setSelected] = useState<Row | null>(null);
  const [isEditing, setIsEditing] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");

  const loadRows = useCallback(async () => {
    setError("");
    const { data, error: queryError } = await getSupabaseBrowserClient()
      .from(config.table)
      .select("*");
    if (queryError) {
      setError(queryError.message);
      return;
    }
    const allRows = (data ?? []) as Row[];
    setRows(
      config.hiddenKeyPrefix || config.hiddenKeyPrefixes
        ? allRows.filter(
            (row) => {
              const key = row.key;
              if (typeof key !== "string") return true;
              if (
                config.hiddenKeyPrefix &&
                key.startsWith(config.hiddenKeyPrefix)
              ) {
                return false;
              }
              return !config.hiddenKeyPrefixes?.some((prefix) =>
                key.startsWith(prefix),
              );
            },
          )
        : allRows,
    );
  }, [config.table, config.hiddenKeyPrefix, config.hiddenKeyPrefixes]);

  useEffect(() => {
    void loadRows();
    let active = true;
    async function loadOptions() {
      const fields = config.fields.filter((field) => field.optionsTable);
      const results = await Promise.all(
        fields.map(async (field) => {
          const { data, error: optionError } = await getSupabaseBrowserClient()
            .from(field.optionsTable!)
            .select("id, title")
            .order("title");
          if (optionError) throw optionError;
          return [
            field.name,
            (data ?? []).map(({ id, title }: { id: string; title: string }) => ({
              label: title,
              value: id,
            })),
          ] as const;
        }),
      );
      if (active) setOptionsByField(Object.fromEntries(results));
    }
    void loadOptions().catch((caught: unknown) => {
      if (active) {
        setError(caught instanceof Error ? caught.message : "Could not load field options.");
      }
    });
    return () => {
      active = false;
    };
  }, [config.fields, loadRows]);

  function startCreate() {
    setNotice("");
    setIsEditing(false);
    setSelected(
      Object.fromEntries(
        config.fields.map((field) => [field.name, initialValue(field)]),
      ),
    );
  }

  async function save(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!selected) return;
    setBusy(true);
    setError("");
    setNotice("");
    const values = new FormData(event.currentTarget);
    const payload: Row = {};
    try {
      const supabase = getSupabaseBrowserClient();
      const { data: sessionData, error: sessionError } =
        await supabase.auth.getSession();
      if (sessionError) throw sessionError;
      if (!sessionData.session) {
        throw new Error("Your admin session has expired. Sign in again before saving.");
      }

      for (const field of config.fields) {
        const value = values.get(field.name);
        if (field.type === "boolean") {
          payload[field.name] =
            selected[field.name] === true || selected[field.name] === "true";
        } else if (field.type === "json") {
          const raw = String(value ?? "").trim();
          payload[field.name] = raw ? JSON.parse(raw) : null;
        } else if (field.type === "number") {
          const raw = String(value ?? "").trim();
          payload[field.name] = raw === "" ? null : Number(raw);
        } else if (field.type === "date") {
          const raw = String(value ?? "").trim();
          payload[field.name] = raw || null;
        } else if (field.type === "route_stops") {
          const raw = String(value ?? "[]").trim();
          const parsed = JSON.parse(raw);
          if (!Array.isArray(parsed)) {
            throw new Error("Route stops must be a JSON array.");
          }
          payload[field.name] = parsed;
        } else if (field.type === "gallery") {
          const raw = String(value ?? "[]").trim();
          const parsed = JSON.parse(raw);
          if (!Array.isArray(parsed)) {
            throw new Error("Gallery must be a JSON array.");
          }
          payload[field.name] = parsed;
        } else {
          payload[field.name] = String(value ?? "").trim();
        }
      }

      const key = selected[config.idField];
      const result = isEditing
        ? await supabase.from(config.table).update(payload).eq(config.idField, key)
        : await supabase.from(config.table).insert(payload);
      if (result.error) throw result.error;
      setSelected(null);
      setNotice("Changes saved.");
      await loadRows();
    } catch (caught) {
      setError(getSaveErrorMessage(caught));
    } finally {
      setBusy(false);
    }
  }

  async function remove(row: Row) {
    const key = row[config.idField];
    if (key === undefined || !window.confirm("Delete this record? This cannot be undone.")) return;
    setBusy(true);
    setError("");
    const { error: deleteError } = await getSupabaseBrowserClient()
      .from(config.table)
      .delete()
      .eq(config.idField, key);
    if (deleteError) setError(deleteError.message);
    else {
      setNotice("Record deleted.");
      await loadRows();
    }
    setBusy(false);
  }

  function fieldControl(field: AdminField) {
    const common =
      "mt-2 w-full rounded-lg border border-white/15 bg-[#061218] px-3 py-2.5 text-sm text-white outline-none focus:border-[#f3cc86]";
    const value = selected?.[field.name];
    const formatted =
      typeof value === "string"
        ? field.type === "date" ? value.slice(0, 10) : value
        : value === null || value === undefined
          ? ""
          : typeof value === "object"
            ? JSON.stringify(value, null, 2)
            : String(value);

    if (field.type === "boolean") {
      return (
        <input
          name={field.name}
          type="checkbox"
          checked={value === true || value === "true"}
          onChange={(event) => {
            if (selected) {
              setSelected({ ...selected, [field.name]: event.target.checked });
            }
          }}
          className="mt-3 h-4 w-4 accent-[#f3cc86]"
        />
      );
    }
    if (field.type === "textarea" || field.type === "json") {
      return (
        <textarea
          name={field.name}
          required={field.required}
          rows={field.type === "json" ? 6 : 3}
          defaultValue={formatted}
          className={`${common} resize-y`}
          spellCheck={field.type !== "json"}
        />
      );
    }
    if (field.type === "select") {
      const options = field.options ?? optionsByField[field.name] ?? [];
      return (
        <select name={field.name} required={field.required} defaultValue={formatted} className={common}>
          <option value="">Select…</option>
          {options.map((option) => (
            <option key={option.value} value={option.value}>{option.label}</option>
          ))}
        </select>
      );
    }
    if (field.type === "image") {
      return (
        <CloudinaryImageField
          name={field.name}
          required={field.required}
          value={formatted}
          onChange={(nextValue) => {
            if (selected) {
              setSelected({ ...selected, [field.name]: nextValue });
            }
          }}
        />
      );
    }
    if (field.type === "content_value") {
      if (typeof selected?.key === "string" && selected.key.endsWith(".image")) {
        return (
          <CloudinaryImageField
            name={field.name}
            required={field.required}
            value={formatted}
            onChange={(nextValue) => {
              if (selected) {
                setSelected({ ...selected, [field.name]: nextValue });
              }
            }}
          />
        );
      }
      return (
        <textarea
          name={field.name}
          required={field.required}
          rows={4}
          defaultValue={formatted}
          className={`${common} resize-y`}
        />
      );
    }
    if (field.type === "route_stops") {
      return <RouteStopsEditor name={field.name} value={value} />;
    }
    if (field.type === "gallery") {
      return <GalleryEditor name={field.name} value={value} />;
    }
    return (
      <input
        name={field.name}
        type={field.type === "number" ? "number" : field.type === "date" ? "date" : "text"}
        required={field.required}
        step={field.type === "number" ? "any" : undefined}
        value={field.name === "key" ? formatted : undefined}
        defaultValue={field.name === "key" ? undefined : formatted}
        onChange={
          field.name === "key"
            ? (event) => {
                if (selected) {
                  setSelected({ ...selected, [field.name]: event.target.value });
                }
              }
            : undefined
        }
        className={common}
      />
    );
  }

  return (
    <main className="mx-auto max-w-7xl">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="gold text-xs font-semibold tracking-[.24em]">CONTENT MANAGER</p>
          <h1 className="mt-3 font-display text-4xl sm:text-5xl">{config.title}</h1>
          <p className="mt-3 text-sm text-white/55">{config.description}</p>
        </div>
        <div className="flex gap-2">
          <button type="button" onClick={() => void loadRows()} className="rounded-full border border-white/15 p-3 text-white/70 hover:text-white" aria-label="Refresh">
            <RefreshCw size={17} />
          </button>
          {config.allowCreate !== false && (
            <button type="button" onClick={startCreate} className="gold-bg inline-flex items-center gap-2 rounded-full px-4 py-3 text-sm font-semibold">
              <Plus size={16} /> Add new
            </button>
          )}
        </div>
      </div>
      {error && <p role="alert" className="mt-6 rounded-xl border border-red-400/20 bg-red-400/10 p-4 text-sm text-red-200">{error}</p>}
      {notice && <p role="status" className="mt-6 rounded-xl border border-emerald-400/20 bg-emerald-400/10 p-4 text-sm text-emerald-100">{notice}</p>}

      <div className="mt-7 overflow-x-auto rounded-2xl border border-white/10">
        <table className="w-full min-w-[680px] text-left text-sm">
          <thead className="bg-white/[.04] text-xs uppercase tracking-wider text-white/45">
            <tr>
              {config.listColumns.map((column) => <th key={column} className="px-4 py-4">{config.fields.find((field) => field.name === column)?.label ?? column}</th>)}
              <th className="px-4 py-4">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-white/10">
            {rows.map((row) => (
              <tr key={String(row[config.idField])} className="hover:bg-white/[.025]">
                {config.listColumns.map((column) => (
                  <td key={column} className="max-w-xs truncate px-4 py-4 text-white/75" title={displayValue(row[column])}>
                    {displayValue(row[column])}
                  </td>
                ))}
                <td className="whitespace-nowrap px-4 py-3">
                  <button type="button" onClick={() => { setNotice(""); setIsEditing(true); setSelected(row); }} className="rounded-lg px-3 py-2 text-[#f3cc86] hover:bg-[#f3cc86]/10">
                    Edit
                  </button>
                  {config.allowDelete !== false && (
                    <button type="button" disabled={busy} onClick={() => void remove(row)} className="rounded-lg p-2 text-red-200/70 hover:bg-red-400/10 hover:text-red-100" aria-label="Delete">
                      <Trash2 size={16} />
                    </button>
                  )}
                </td>
              </tr>
            ))}
            {rows.length === 0 && (
              <tr><td colSpan={config.listColumns.length + 1} className="px-4 py-12 text-center text-white/45">No records yet. Add one to get started.</td></tr>
            )}
          </tbody>
        </table>
      </div>

      {selected && (
        <div className="fixed inset-0 z-[100] overflow-y-auto bg-black/75 p-4 backdrop-blur-sm">
          <section role="dialog" aria-modal="true" className="mx-auto my-6 max-w-3xl rounded-2xl border border-white/10 bg-[#0b1b22] p-6 shadow-2xl sm:p-8">
            <div className="flex items-center justify-between">
              <h2 className="font-display text-3xl">{isEditing ? "Edit record" : "Create record"}</h2>
              <button type="button" onClick={() => setSelected(null)} className="rounded-full p-2 text-white/55 hover:bg-white/10 hover:text-white" aria-label="Close">
                <X size={20} />
              </button>
            </div>
            <form key={String(selected[config.idField] ?? "new")} onSubmit={save} className="mt-6 grid gap-4 sm:grid-cols-2">
              {config.fields.map((field) => (
                <label key={field.name} className={`block text-sm text-white/75 ${field.type === "json" || field.type === "textarea" ? "sm:col-span-2" : ""}`}>
                  {field.label}{field.required && <span className="ml-1 text-[#f3cc86]">*</span>}
                  {fieldControl(field)}
                  {field.type === "json" && <span className="mt-1 block text-xs text-white/40">Enter valid JSON (for arrays, use [ "item" ]).</span>}
                </label>
              ))}
              <div className="flex justify-end gap-3 pt-2 sm:col-span-2">
                <button type="button" onClick={() => setSelected(null)} className="rounded-full border border-white/15 px-5 py-3 text-sm text-white/65 hover:text-white">Cancel</button>
                <button disabled={busy} className="gold-bg inline-flex items-center gap-2 rounded-full px-5 py-3 text-sm font-semibold disabled:opacity-60">
                  <Save size={16} /> {busy ? "Saving…" : "Save changes"}
                </button>
              </div>
            </form>
          </section>
        </div>
      )}
    </main>
  );
}
