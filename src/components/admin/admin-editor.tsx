"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";

import type { CvData, Localized } from "@/lib/cv";
import type { Locale } from "@/lib/i18n";

type Status =
  | { kind: "idle" }
  | { kind: "saving" }
  | { kind: "saved" }
  | { kind: "error"; message: string };

const toList = (value: string) =>
  value
    .split(",")
    .map((item) => item.trim())
    .filter(Boolean);

export function AdminEditor({
  initialCv,
  locale,
}: {
  initialCv: CvData;
  locale: Locale;
}) {
  const router = useRouter();
  const [cv, setCv] = useState<CvData>(() => structuredClone(initialCv));
  const [status, setStatus] = useState<Status>({ kind: "idle" });

  function update(mutate: (draft: CvData) => void) {
    setCv((current) => {
      const draft = structuredClone(current);
      mutate(draft);
      return draft;
    });
    setStatus({ kind: "idle" });
  }

  async function save() {
    setStatus({ kind: "saving" });
    try {
      const response = await fetch("/api/admin/cv", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(cv),
      });

      if (!response.ok) {
        const data = (await response.json().catch(() => ({}))) as {
          error?: string;
          message?: string;
        };
        setStatus({
          kind: "error",
          message:
            data.error === "validation"
              ? "Bazı alanlar geçersiz. Boş alanları doldurup tekrar deneyin."
              : data.message || "Kaydedilemedi. Sunucu günlüklerini kontrol edin.",
        });
        return;
      }

      setStatus({ kind: "saved" });
      router.refresh();
    } catch {
      setStatus({ kind: "error", message: "Bağlantı hatası. Tekrar deneyin." });
    }
  }

  async function logout() {
    await fetch("/api/admin/logout", { method: "POST" });
    router.refresh();
  }

  return (
    <div className="mx-auto max-w-4xl px-5 py-10 sm:px-8">
      <header className="flex flex-wrap items-end justify-between gap-4 border-b border-line pb-6">
        <div>
          <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-accent">
            Yönetim
          </p>
          <h1 className="mt-2 font-display text-3xl">İçerik Yönetimi</h1>
        </div>
        <div className="flex items-center gap-2">
          <Link
            href={`/${locale}`}
            className="rounded-full border border-line px-4 py-2 text-sm transition hover:border-accent hover:text-accent"
          >
            Siteyi görüntüle ↗
          </Link>
          <button
            type="button"
            onClick={logout}
            className="rounded-full border border-line px-4 py-2 text-sm text-ink-soft transition hover:border-accent hover:text-accent"
          >
            Çıkış
          </button>
        </div>
      </header>

      <div className="sticky top-0 z-10 -mx-5 mt-5 flex flex-wrap items-center gap-3 bg-paper/90 px-5 py-3 backdrop-blur sm:-mx-8 sm:px-8">
        <button
          type="button"
          onClick={save}
          disabled={status.kind === "saving"}
          className="rounded-full bg-ink px-5 py-2.5 text-sm text-paper transition hover:bg-accent disabled:opacity-50"
        >
          {status.kind === "saving" ? "Kaydediliyor…" : "Kaydet"}
        </button>
        {status.kind === "saved" && (
          <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-accent">
            Kaydedildi
          </span>
        )}
        {status.kind === "error" && (
          <span role="alert" className="text-sm text-accent">
            {status.message}
          </span>
        )}
      </div>

      <div className="mt-6 space-y-5">
        <Card title="Kimlik">
          <Field
            label="Ad soyad"
            value={cv.name}
            onChange={(value) => update((draft) => void (draft.name = value))}
          />
          <LocalizedField
            label="Unvan"
            value={cv.title}
            onChange={(value) => update((draft) => void (draft.title = value))}
          />
          <LocalizedField
            label="Tek cümlelik tanıtım"
            multiline
            value={cv.tagline}
            onChange={(value) => update((draft) => void (draft.tagline = value))}
          />
          <LocalizedField
            label="Hakkımda paragrafı"
            multiline
            rows={5}
            value={cv.about}
            onChange={(value) => update((draft) => void (draft.about = value))}
          />
          <div className="grid gap-4 sm:grid-cols-2">
            <LocalizedField
              label="Konum"
              value={cv.location}
              onChange={(value) => update((draft) => void (draft.location = value))}
            />
            <LocalizedField
              label="Durum"
              value={cv.status}
              onChange={(value) => update((draft) => void (draft.status = value))}
            />
          </div>
        </Card>

        <Card title="Bağlantılar">
          <div className="grid gap-4 sm:grid-cols-2">
            <Field
              label="GitHub"
              value={cv.links.github}
              onChange={(value) => update((draft) => void (draft.links.github = value))}
            />
            <Field
              label="LinkedIn"
              value={cv.links.linkedin}
              onChange={(value) => update((draft) => void (draft.links.linkedin = value))}
            />
          </div>
        </Card>

        <Card title="Eğitim">
          <Field
            label="Okul"
            value={cv.education.school}
            onChange={(value) => update((draft) => void (draft.education.school = value))}
          />
          <LocalizedField
            label="Bölüm"
            value={cv.education.program}
            onChange={(value) => update((draft) => void (draft.education.program = value))}
          />
          <div className="grid gap-4 sm:grid-cols-2">
            <LocalizedField
              label="Derece"
              value={cv.education.degree}
              onChange={(value) => update((draft) => void (draft.education.degree = value))}
            />
            <LocalizedField
              label="Sınıf / durum"
              value={cv.education.status}
              onChange={(value) => update((draft) => void (draft.education.status = value))}
            />
          </div>
        </Card>

        <Card title="Yetenekler">
          {cv.skills.map((group, index) => (
            <div
              key={index}
              className="space-y-3 rounded-xl border border-line bg-paper p-4"
            >
              <LocalizedField
                label={`Grup ${index + 1} adı`}
                value={group.label}
                onChange={(value) =>
                  update((draft) => void (draft.skills[index].label = value))
                }
              />
              <Field
                label="Öğeler (virgülle ayırın)"
                value={group.items.join(", ")}
                onChange={(value) =>
                  update((draft) => void (draft.skills[index].items = toList(value)))
                }
              />
              <RemoveButton
                onClick={() => update((draft) => void draft.skills.splice(index, 1))}
              />
            </div>
          ))}
          <AddButton
            label="+ Yetenek grubu ekle"
            onClick={() =>
              update((draft) =>
                void draft.skills.push({
                  label: { tr: "Yeni grup", en: "New group" },
                  items: [],
                }),
              )
            }
          />
        </Card>

        <Card title="Projeler">
          {cv.projects.map((project, index) => (
            <div
              key={index}
              className="space-y-3 rounded-xl border border-line bg-paper p-4"
            >
              <LocalizedField
                label={`Proje ${index + 1} adı`}
                value={project.name}
                onChange={(value) =>
                  update((draft) => void (draft.projects[index].name = value))
                }
              />
              <LocalizedField
                label="Açıklama"
                multiline
                value={project.description}
                onChange={(value) =>
                  update((draft) => void (draft.projects[index].description = value))
                }
              />
              <div className="grid gap-4 sm:grid-cols-2">
                <Field
                  label="Teknolojiler (virgülle ayırın)"
                  value={project.stack.join(", ")}
                  onChange={(value) =>
                    update((draft) => void (draft.projects[index].stack = toList(value)))
                  }
                />
                <Field
                  label="Bağlantı (opsiyonel)"
                  value={project.url ?? ""}
                  onChange={(value) =>
                    update((draft) => void (draft.projects[index].url = value))
                  }
                />
              </div>
              <RemoveButton
                onClick={() => update((draft) => void draft.projects.splice(index, 1))}
              />
            </div>
          ))}
          <AddButton
            label="+ Proje ekle"
            onClick={() =>
              update((draft) =>
                void draft.projects.push({
                  name: { tr: "Yeni proje", en: "New project" },
                  description: { tr: "", en: "" },
                  stack: [],
                  url: "",
                }),
              )
            }
          />
        </Card>

        <Card title="Diller">
          {cv.languages.map((language, index) => (
            <div
              key={index}
              className="grid gap-3 rounded-xl border border-line bg-paper p-4 sm:grid-cols-[1fr_1fr_7rem_auto] sm:items-end"
            >
              <Field
                label="Dil (TR)"
                value={language.name.tr}
                onChange={(value) =>
                  update((draft) => void (draft.languages[index].name.tr = value))
                }
              />
              <Field
                label="Dil (EN)"
                value={language.name.en}
                onChange={(value) =>
                  update((draft) => void (draft.languages[index].name.en = value))
                }
              />
              <Field
                label="Seviye"
                value={language.level}
                onChange={(value) =>
                  update((draft) => void (draft.languages[index].level = value))
                }
              />
              <RemoveButton
                onClick={() => update((draft) => void draft.languages.splice(index, 1))}
              />
            </div>
          ))}
          <AddButton
            label="+ Dil ekle"
            onClick={() =>
              update((draft) =>
                void draft.languages.push({
                  name: { tr: "Yeni dil", en: "New language" },
                  level: "",
                }),
              )
            }
          />
        </Card>

        <div className="flex flex-wrap items-center gap-3 border-t border-line pt-6">
          <button
            type="button"
            onClick={save}
            disabled={status.kind === "saving"}
            className="rounded-full bg-ink px-5 py-2.5 text-sm text-paper transition hover:bg-accent disabled:opacity-50"
          >
            {status.kind === "saving" ? "Kaydediliyor…" : "Kaydet"}
          </button>
          <p className="text-xs text-ink-soft">
            Değişiklikler kaydedildiği anda siteye yansır.
          </p>
        </div>
      </div>
    </div>
  );
}

function Card({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="space-y-4 rounded-2xl border border-line bg-surface p-5 sm:p-6">
      <h2 className="font-mono text-[10px] uppercase tracking-[0.18em] text-ink-soft">
        {title}
      </h2>
      {children}
    </section>
  );
}

function Field({
  label,
  value,
  onChange,
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
}) {
  return (
    <label className="block">
      <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-ink-soft">
        {label}
      </span>
      <input
        value={value}
        onChange={(event) => onChange(event.target.value)}
        className="mt-1.5 w-full rounded-lg border border-line bg-paper px-3 py-2 text-sm outline-none focus:border-accent"
      />
    </label>
  );
}

function LocalizedField({
  label,
  value,
  onChange,
  multiline = false,
  rows = 3,
}: {
  label: string;
  value: Localized;
  onChange: (value: Localized) => void;
  multiline?: boolean;
  rows?: number;
}) {
  return (
    <div>
      <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-ink-soft">
        {label}
      </p>
      <div className="mt-1.5 grid gap-2 sm:grid-cols-2">
        <LabeledInput
          badge="TR"
          value={value.tr}
          onChange={(next) => onChange({ ...value, tr: next })}
          multiline={multiline}
          rows={rows}
        />
        <LabeledInput
          badge="EN"
          value={value.en}
          onChange={(next) => onChange({ ...value, en: next })}
          multiline={multiline}
          rows={rows}
        />
      </div>
    </div>
  );
}

function LabeledInput({
  badge,
  value,
  onChange,
  multiline,
  rows,
}: {
  badge: string;
  value: string;
  onChange: (value: string) => void;
  multiline: boolean;
  rows: number;
}) {
  const className =
    "w-full rounded-lg border border-line bg-paper px-3 py-2 text-sm outline-none focus:border-accent";

  return (
    <div className="relative">
      <span className="pointer-events-none absolute right-2 top-1.5 font-mono text-[9px] uppercase tracking-[0.1em] text-ink-soft/50">
        {badge}
      </span>
      {multiline ? (
        <textarea
          value={value}
          rows={rows}
          onChange={(event) => onChange(event.target.value)}
          className={`${className} resize-y`}
        />
      ) : (
        <input
          value={value}
          onChange={(event) => onChange(event.target.value)}
          className={`${className} pr-9`}
        />
      )}
    </div>
  );
}

function AddButton({ label, onClick }: { label: string; onClick: () => void }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="rounded-full border border-dashed border-line px-4 py-2 text-xs text-ink-soft transition hover:border-accent hover:text-accent"
    >
      {label}
    </button>
  );
}

function RemoveButton({ onClick }: { onClick: () => void }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="font-mono text-[10px] uppercase tracking-[0.14em] text-ink-soft transition hover:text-accent"
    >
      Kaldır
    </button>
  );
}
