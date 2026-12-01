"use client";
import { uploadVerifiedFile } from "@/lib/upload-client";

import { useEffect, useRef, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import Link from "next/link";
import { supabase } from "@/lib/supabase";
import Navbar from "@/src/components/Navbar";
import { useAuth } from "@/context/AuthContext";
import { useLocale } from "@/context/LocaleContext";
import { useConfirm } from "@/components/ConfirmDialog";
import { useToast } from "@/context/ToastContext";
import {
  ArrowLeft,
  ImagePlus,
  X,
  Code2,
  Clock,
  Gauge,
  Wrench,
  Cpu,
  Languages,
  Library,
  Link2,
  Check,
  Tag,
  Paperclip,
  Trash2,
  Table,
  CircuitBoard,
  ShoppingCart,
  FileCode,
  Pencil,
  AlertTriangle,
} from "lucide-react";

const CATEGORIES = [
  "Arduino",
  "ESP32",
  "STM32",
  "Raspberry Pi",
  "PCB",
  "IoT",
  "Robotică",
  "Automatizări",
];

const DIFFICULTIES = ["Începător", "Intermediar", "Avansat"] as const;
type Difficulty = (typeof DIFFICULTIES)[number];

type ExistingImage = {
  id: string;
  url: string;
  isNew: false;
};

type NewUploadedImage = {
  id: string;
  url: string;
  name: string;
  file: File;
  isNew: true;
};

type ImageItem = ExistingImage | NewUploadedImage;

type ProjectLinks = {
  github?: string;
  youtube?: string;
  website?: string;
  docs?: string;
};

type ComponentLink = {
  id: string;
  name: string;
  url: string;
  price: string;
};

type FormErrors = {
  title?: string;
  description?: string;
  images?: string;
  diagram?: string;
  attachments?: string;
  submit?: string;
};

type AttachmentItem = {
  id: string;
  name: string;
  size: string;
  url?: string;
  file?: File;
  isNew: boolean;
};

const IMAGES_BUCKET = "project-images";
const ATTACHMENTS_BUCKET = "project-attachments";
const MAX_IMAGE_SIZE_MB = 8;
const MAX_FILE_SIZE_MB = 8;

export default function EditProjectPage() {
  const params = useParams();
  const slug = params?.slug as string;
  const router = useRouter();
  const { locale } = useLocale();
  const tr = (ro: string, en: string) => locale === "en" ? en : ro;
  const confirm = useConfirm();
  const toast = useToast();

  const { user, loading: authLoading } = useAuth() as any;

  // ID intern (necesar pentru update în DB)
  const [projectId, setProjectId] = useState<string | null>(null);

  // Form states
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [images, setImages] = useState<ImageItem[]>([]);
  const [isDraggingOver, setIsDraggingOver] = useState(false);
  const [code, setCode] = useState("");
  const [difficulty, setDifficulty] = useState<Difficulty | null>(null);
  const [duration, setDuration] = useState("");
  const [category, setCategory] = useState<string | null>(null);
  const [materials, setMaterials] = useState<string[]>([]);
  const [electronicComponents, setElectronicComponents] = useState<string[]>([]);
  const [componentLinks, setComponentLinks] = useState<ComponentLink[]>([]);
  const [tools, setTools] = useState<string[]>([]);
  const [languages, setLanguages] = useState<string[]>([]);
  const [libraries, setLibraries] = useState<string[]>([]);

  // Links
  const [linkGithub, setLinkGithub] = useState("");
  const [linkYoutube, setLinkYoutube] = useState("");
  const [linkWebsite, setLinkWebsite] = useState("");
  const [linkDocs, setLinkDocs] = useState("");

  // Schema Electronică
  const [diagramUrl, setDiagramUrl] = useState<string | null>(null);
  const [diagramFile, setDiagramFile] = useState<File | null>(null);
  const [diagramPreview, setDiagramPreview] = useState<string | null>(null);

  // Tabel
  const [tableColumns, setTableColumns] = useState<string[]>(["Nume Componentă", "Valoare / Model"]);
  const [tableRows, setTableRows] = useState<Record<string, string>[]>([
    { "Nume Componentă": "", "Valoare / Model": "" },
  ]);
  const [newColName, setNewColName] = useState("");

  // Atașamente
  const [attachments, setAttachments] = useState<AttachmentItem[]>([]);

  const [isLoading, setIsLoading] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errors, setErrors] = useState<FormErrors>({});
  const [success, setSuccess] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const diagramInputRef = useRef<HTMLInputElement>(null);
  const attachmentInputRef = useRef<HTMLInputElement>(null);
  const descriptionMax = 800;

  useEffect(() => {
    async function loadProject() {
      if (!slug) return;

      // Așteptăm să se termine încărcarea stării de autentificare
      if (authLoading) return;

      // 1. Verificare: Dacă utilizatorul nu este autentificat, îl redirecționăm
      if (!user) {
        router.push("/login");
        return;
      }

      try {
        setIsLoading(true);

        const { data: project, error } = await supabase
          .from("projects")
          .select("*")
          .eq("slug", slug)
          .maybeSingle();

        if (error) {
          console.error("Eroare Supabase:", error);
          setErrors({ submit: `Eroare Supabase: ${error.message}` });
          return;
        }

        if (!project) {
          setErrors({ submit: "Proiectul nu a fost găsit." });
          return;
        }

        // 2. Verificare autorizare: Verificăm dacă user.id coincide cu proprietarul proiectului
        // Nota: Înlocuiește 'user_id' cu numele coloanei tale din DB dacă folosești alt denumire (ex: 'owner_id' sau 'author_id')
        const projectOwnerId = project.user_id || project.owner_id || project.author_id;

        if (projectOwnerId && projectOwnerId !== user.id) {
          router.push(`/projects/${slug}`);
          return;
        }

        // Salvăm ID-ul real al proiectului pentru acțiunea de UPDATE/DELETE
        setProjectId(project.id);

        // Populăm inputurile
        setTitle(project.title || "");
        setDescription(project.description || "");
        setCode(project.code || "");
        setDifficulty(project.difficulty || null);
        setDuration(project.duration || "");
        setCategory(project.category || null);
        setMaterials(Array.isArray(project.materials) ? project.materials : []);
        setElectronicComponents(
          Array.isArray(project.electronic_components) ? project.electronic_components : []
        );
        setTools(Array.isArray(project.tools) ? project.tools : []);
        setLanguages(Array.isArray(project.languages) ? project.languages : []);
        setLibraries(Array.isArray(project.libraries) ? project.libraries : []);

        if (Array.isArray(project.component_links)) {
          setComponentLinks(
            project.component_links.map((c: any, idx: number) => ({
              id: `existing-comp-${idx}-${Date.now()}`,
              name: c.name || "",
              url: c.url || "",
              price: c.price || "",
            }))
          );
        }

        if (project.links) {
          setLinkGithub(project.links.github || "");
          setLinkYoutube(project.links.youtube || "");
          setLinkWebsite(project.links.website || "");
          setLinkDocs(project.links.docs || "");
        }

        const galleryUrls: string[] = Array.isArray(project.gallery) ? project.gallery : [];
        const initialImages: ImageItem[] = galleryUrls.map((url, index) => ({
          id: `existing-${index}-${Date.now()}`,
          url,
          isNew: false,
        }));
        setImages(initialImages);

        if (project.diagram_url) {
          setDiagramUrl(project.diagram_url);
          setDiagramPreview(project.diagram_url);
        }

        if (project.custom_tables) {
          const customData = project.custom_tables as {
            columns?: string[];
            rows?: Record<string, string>[];
          };
          if (customData?.columns && customData?.rows) {
            setTableColumns(customData.columns);
            setTableRows(customData.rows);
          }
        }

        if (Array.isArray(project.attachments)) {
          const mappedAttachments: AttachmentItem[] = project.attachments.map((att: any, idx: number) => ({
            id: `existing-att-${idx}-${Date.now()}`,
            name: att.name,
            size: att.size || "Arhivă",
            url: att.url,
            isNew: false,
          }));
          setAttachments(mappedAttachments);
        }
      } catch (err: any) {
        console.error("Eroare la încărcare:", err);
        setErrors({ submit: `Eroare încărcare: ${err.message}` });
      } finally {
        setIsLoading(false);
      }
    }

    loadProject();
  }, [slug, user, authLoading, router]);

  // --- helpers tabel ---
  const addColumn = () => {
    const col = newColName.trim();
    if (!col) return;
    if (tableColumns.includes(col)) {
      toast.warning(tr("Această coloană există deja.", "This column already exists."));
      return;
    }
    setTableColumns((prev) => [...prev, col]);
    setTableRows((prev) => prev.map((row) => ({ ...row, [col]: "" })));
    setNewColName("");
  };

  const removeColumn = (col: string) => {
    setTableColumns((prev) => prev.filter((c) => c !== col));
    setTableRows((prev) =>
      prev.map((row) => {
        const updated = { ...row };
        delete updated[col];
        return updated;
      })
    );
  };

  const addRow = () => {
    const newRow: Record<string, string> = {};
    tableColumns.forEach((col) => {
      newRow[col] = "";
    });
    setTableRows((prev) => [...prev, newRow]);
  };

  const removeRow = (index: number) => {
    setTableRows((prev) => prev.filter((_, idx) => idx !== index));
  };

  const updateRowValue = (rowIndex: number, col: string, val: string) => {
    setTableRows((prev) =>
      prev.map((row, idx) => (idx === rowIndex ? { ...row, [col]: val } : row))
    );
  };

  // --- helpers diagramă ---
  const handleDiagramSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (file.size > MAX_IMAGE_SIZE_MB * 1024 * 1024) {
      setErrors((prev) => ({ ...prev, diagram: `Imaginea depășește limita de ${MAX_IMAGE_SIZE_MB}MB.` }));
      return;
    }

    setErrors((prev) => ({ ...prev, diagram: undefined }));
    setDiagramFile(file);
    setDiagramPreview(URL.createObjectURL(file));
  };

  const removeDiagram = () => {
    setDiagramFile(null);
    setDiagramPreview(null);
    setDiagramUrl(null);
  };

  // --- helpers atașamente ---
  const handleAttachmentSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files) return;

    const currentAttachments: AttachmentItem[] = [];
    let tooLarge = false;

    Array.from(files).forEach((file) => {
      if (file.size > MAX_FILE_SIZE_MB * 1024 * 1024) {
        tooLarge = true;
        return;
      }

      const sizeKB = file.size / 1024;
      const sizeStr = sizeKB > 1024 ? `${(sizeKB / 1024).toFixed(1)} MB` : `${sizeKB.toFixed(0)} KB`;

      currentAttachments.push({
        id: `new-att-${file.name}-${file.size}-${Date.now()}`,
        name: file.name,
        size: sizeStr,
        file: file,
        isNew: true,
      });
    });

    if (currentAttachments.length > 0) {
      setAttachments((prev) => [...prev, ...currentAttachments]);
    }

    if (tooLarge) {
      setErrors((prev) => ({ ...prev, attachments: `Unele fișiere depășesc limita de ${MAX_FILE_SIZE_MB}MB.` }));
    } else {
      setErrors((prev) => ({ ...prev, attachments: undefined }));
    }
  };

  const removeAttachment = (id: string) => {
    setAttachments((prev) => prev.filter((att) => att.id !== id));
  };

  // --- helpers imagini galerie ---
  function addFiles(fileList: FileList | null) {
    if (!fileList) return;

    const tooLarge = Array.from(fileList).some(
      (file) => file.size > MAX_IMAGE_SIZE_MB * 1024 * 1024
    );

    const next: NewUploadedImage[] = Array.from(fileList)
      .filter(
        (file) => file.type.startsWith("image/") && file.size <= MAX_IMAGE_SIZE_MB * 1024 * 1024
      )
      .map((file) => ({
        id: `new-${file.name}-${file.size}-${Date.now()}-${Math.random()}`,
        url: URL.createObjectURL(file),
        name: file.name,
        file,
        isNew: true,
      }));

    if (next.length > 0) {
      setImages((prev) => [...prev, ...next]);
      setErrors((prev) => ({ ...prev, images: undefined }));
    }

    if (tooLarge) {
      setErrors((prev) => ({
        ...prev,
        images: `Unele imagini depășesc ${MAX_IMAGE_SIZE_MB}MB și nu au fost adăugate.`,
      }));
    }
  }

  function removeImage(id: string) {
    setImages((prev) => prev.filter((img) => img.id !== id));
  }

  function validate(): boolean {
    const next: FormErrors = {};
    if (!title.trim()) next.title = "Titlul proiectului este obligatoriu.";
    if (!description.trim()) next.description = "Descrierea este obligatorie.";
    if (images.length === 0) next.images = "Adaugă cel puțin o imagine a proiectului.";
    setErrors(next);
    return Object.keys(next).length === 0;
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!validate() || !user || !projectId) return;

    setIsSubmitting(true);
    setErrors((prev) => ({ ...prev, submit: undefined }));

    try {
      // 2. Upload imagini
      setErrors((prev) => ({ ...prev, submit: "Salvare imagini..." }));
      const finalUrls: string[] = [];
      for (const img of images) {
        if (!img.isNew) {
          finalUrls.push(img.url);
        } else {
          const extension = img.file.name.split(".").pop() || "jpg";
          const path = `${user.id}/${Date.now()}-${Math.random().toString(36).slice(2)}.${extension}`;

          const { error: uploadError } = await uploadVerifiedFile(IMAGES_BUCKET, path, img.file, {
              contentType: img.file.type || "image/jpeg",
              cacheControl: "3600",
              upsert: false,
            });

          if (uploadError) {
            setErrors((prev) => ({
              ...prev,
              submit: `Încărcarea imaginii a eșuat: ${uploadError.message}`,
            }));
            setIsSubmitting(false);
            return;
          }

          const { data: publicUrlData } = supabase.storage.from(IMAGES_BUCKET).getPublicUrl(path);

          finalUrls.push(publicUrlData.publicUrl);
        }
      }

      // 3. Upload diagramă
      let finalDiagramUrl = diagramUrl;
      if (diagramFile) {
        const ext = diagramFile.name.split(".").pop() || "jpg";
        const path = `${user.id}/diagrams/${Date.now()}-${Math.random().toString(36).slice(2)}.${ext}`;

        const { error: uploadError } = await uploadVerifiedFile(IMAGES_BUCKET, path, diagramFile, {
            contentType: diagramFile.type,
            cacheControl: "3600",
            upsert: false,
          });

        if (uploadError) {
          setErrors((prev) => ({ ...prev, submit: `Încărcarea diagramei a eșuat: ${uploadError.message}` }));
          setIsSubmitting(false);
          return;
        }

        const { data: publicUrlData } = supabase.storage.from(IMAGES_BUCKET).getPublicUrl(path);

        finalDiagramUrl = publicUrlData.publicUrl;
      }

      // 4. Upload atașamente
      const finalAttachments: { name: string; size: string; url: string }[] = [];
      for (const att of attachments) {
        if (!att.isNew && att.url) {
          finalAttachments.push({
            name: att.name,
            size: att.size,
            url: att.url,
          });
        } else if (att.file) {
          const path = `${user.id}/attachments/${Date.now()}-${att.file.name}`;
          const { error: uploadError } = await uploadVerifiedFile(ATTACHMENTS_BUCKET, path, att.file, {
              cacheControl: "3600",
              upsert: false,
            });

          if (uploadError) {
            setErrors((prev) => ({
              ...prev,
              submit: `Încărcarea atașamentului a eșuat: ${uploadError.message}`,
            }));
            setIsSubmitting(false);
            return;
          }

          const { data: publicUrlData } = supabase.storage.from(ATTACHMENTS_BUCKET).getPublicUrl(path);

          finalAttachments.push({
            name: att.name,
            size: att.size,
            url: publicUrlData.publicUrl,
          });
        }
      }

      const links: ProjectLinks = {
        github: linkGithub.trim() || undefined,
        youtube: linkYoutube.trim() || undefined,
        website: linkWebsite.trim() || undefined,
        docs: linkDocs.trim() || undefined,
      };

      const filteredRows = tableRows.filter((row) =>
        Object.values(row).some((val) => val.trim() !== "")
      );
      const customTablesData = {
        columns: tableColumns,
        rows: filteredRows,
      };

      const cleanedComponentLinks = componentLinks.map(({ name, url, price }) => ({
        name,
        url,
        price: price || null,
      }));

      // UPDATE se asigură din nou că user_id corespunde
      const { error } = await supabase
        .from("projects")
        .update({
          title,
          description,
          image_url: finalUrls[0] || null,
          gallery: finalUrls,
          category,
          difficulty,
          duration: duration.trim() || null,
          materials,
          electronic_components: electronicComponents,
          component_links: cleanedComponentLinks,
          tools,
          languages,
          libraries,
          links,
          code: code.trim() || null,
          diagram_url: finalDiagramUrl,
          custom_tables: customTablesData,
          attachments: finalAttachments,
        })
        .eq("id", projectId);

      if (error) {
        setErrors((prev) => ({ ...prev, submit: `Salvarea datelor a eșuat: ${error.message}` }));
        setIsSubmitting(false);
        return;
      }

      setSuccess(true);

      setTimeout(() => {
        router.push(`/projects/${slug}`);
        router.refresh();
      }, 800);
    } catch (err: any) {
      const msg = err?.message || String(err);
      if (msg.toLowerCase().includes("failed to fetch")) {
        setErrors((prev) => ({
          ...prev,
          submit: "Eroare de conexiune la rețea. Te rugăm să verifici conexiunea la internet sau să dezactivezi extensiile de tip adblocker și să reîncerci.",
        }));
      } else {
        setErrors((prev) => ({ ...prev, submit: `Eroare neașteptată: ${msg}` }));
      }
    } finally {
      setIsSubmitting(false);
    }
  }

  const handleDelete = async () => {
    if (!projectId) return;

    const confirmDelete = await confirm({
      description: tr(
        "Sigur vrei să ștergi definitiv acest proiect?",
        "Are you sure you want to permanently delete this project?"
      ),
      tone: "danger",
    });
    if (!confirmDelete) return;

    setIsDeleting(true);
    setErrors((prev) => ({ ...prev, submit: undefined }));

    try {
      if (images && images.length > 0) {
        const imagePathsToDelete = images
          .filter((img) => !img.isNew)
          .map((img) => {
            const parts = img.url.split(`${IMAGES_BUCKET}/`);
            return parts.length > 1 ? parts[1] : null;
          })
          .filter((path): path is string => path !== null);

        if (imagePathsToDelete.length > 0) {
          await supabase.storage.from(IMAGES_BUCKET).remove(imagePathsToDelete);
        }
      }

      const { error } = await supabase.from("projects").delete().eq("id", projectId);

      if (error) throw error;

      toast.success(tr("Proiectul a fost șters!", "Project deleted!"));
      router.push("/projects");
      router.refresh();
    } catch (err: any) {
      console.error("Eroare la ștergere:", err.message);
      setErrors((prev) => ({
        ...prev,
        submit: `Nu s-a putut șterge proiectul: ${err.message}`,
      }));
    } finally {
      setIsDeleting(false);
    }
  };

  if (isLoading || authLoading) {
    return (
      <div className="min-h-screen bg-zinc-50 dark:bg-[#09090b] text-zinc-900 dark:text-zinc-100">
        <Navbar />
        <div className="mx-auto max-w-4xl px-4 sm:px-6 py-16 sm:py-24 animate-pulse">
          <div className="h-8 w-1/3 rounded-lg bg-zinc-200 mb-6 dark:bg-zinc-800" />
          <div className="h-64 w-full rounded-2xl sm:rounded-3xl bg-white dark:bg-[#121215] border border-zinc-200 dark:border-white/10 flex items-center justify-center text-zinc-400 text-sm font-medium shadow-xs">
            {tr("Se încarcă detaliile proiectului...", "Loading project details…")}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-zinc-50 dark:bg-[#09090b] text-zinc-900 dark:text-zinc-100 font-sans antialiased selection:bg-[#c8f044] selection:text-black">
      <Navbar />

      <main className="relative pb-16 sm:pb-24">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-[1000px] h-[250px] sm:h-[380px] bg-[#c8f044]/15 sm:bg-[#c8f044]/20 blur-[80px] sm:blur-[150px] rounded-full pointer-events-none -z-10" />

        <div className="mx-auto max-w-4xl px-3.5 sm:px-6 lg:px-8 pt-8 sm:pt-12">
          <Link
            href={`/projects/${slug}`}
            className="group mb-6 inline-flex items-center gap-2 rounded-full border border-zinc-200 dark:border-white/[0.08] bg-white dark:bg-[#121215] px-3.5 py-2 text-xs font-bold text-zinc-600 dark:text-zinc-300 shadow-xs transition-all hover:border-zinc-300 dark:hover:border-white/20 hover:bg-zinc-100 dark:hover:bg-[#18181b] hover:text-zinc-900 dark:hover:text-white"
          >
            <ArrowLeft className="h-4 w-4 transition-transform group-hover:-translate-x-1" />
            {tr("Înapoi la proiect", "Back to project")}
          </Link>

          {errors.submit && (
            <div className="mb-6 rounded-2xl border border-red-200 bg-red-50 p-4 text-xs sm:text-sm font-semibold text-red-700 dark:border-red-400/25 dark:bg-red-950/30 dark:text-red-300 ">
              {errors.submit}
            </div>
          )}

          <form
            onSubmit={handleSubmit}
            className="rounded-2xl sm:rounded-3xl border border-zinc-200 dark:border-white/[0.08] bg-white dark:bg-[#121215] p-4 sm:p-8 shadow-xl text-zinc-900 dark:text-zinc-100"
          >
            <div className="mb-6 sm:mb-8 border-b border-zinc-100 dark:border-white/[0.06] pb-4 sm:pb-6">
              <div className="inline-flex items-center gap-1.5 text-[10px] sm:text-xs font-black text-zinc-900 dark:text-white uppercase tracking-wider mb-0.5">
                <span className="w-2 h-2 rounded-full bg-[#c8f044]" />
                <span>{tr("Editare proiect", "Edit project")}</span>
              </div>
              <h2 className="flex items-center gap-2 text-lg sm:text-2xl font-black text-zinc-950 dark:text-white">
                <Pencil className="h-5 w-5 text-zinc-400 shrink-0" />
                <span className="truncate">{tr("Modifică", "Edit")} &quot;{title || tr("proiectul", "project")}&quot;</span>
              </h2>
              <p className="mt-2 text-xs sm:text-sm font-medium text-zinc-500 dark:text-zinc-400">
                {tr("Câmpurile marcate cu", "Fields marked with")} <span className="text-red-500">*</span> {tr("sunt obligatorii. Restul sunt opționale.", "are required. All other fields are optional.")}
              </p>
            </div>

            <div className="space-y-6 sm:space-y-8">
              {/* Imagini proiect */}
              <div>
                <FieldLabel required icon={ImagePlus}>
                  {tr("Imagini Proiect", "Project images")}
                </FieldLabel>
                <p className="mb-2.5 text-xs font-medium text-zinc-500 dark:text-zinc-400">
                  {tr("Prima imagine rămâne cea principală. Poți adăuga fotografii noi sau le poți elimina pe cele curente.", "The first image remains the cover. Add new photos or remove existing ones.")}
                </p>

                <div
                  onDragOver={(e) => {
                    e.preventDefault();
                    setIsDraggingOver(true);
                  }}
                  onDragLeave={() => setIsDraggingOver(false)}
                  onDrop={(e) => {
                    e.preventDefault();
                    setIsDraggingOver(false);
                    addFiles(e.dataTransfer.files);
                  }}
                  onClick={() => fileInputRef.current?.click()}
                  className={`flex cursor-pointer flex-col items-center justify-center rounded-xl sm:rounded-2xl border-2 border-dashed p-5 sm:p-8 text-center transition-all ${
                    isDraggingOver
                      ? "border-zinc-900 bg-zinc-50 dark:bg-zinc-900 "
                      : errors.images
                      ? "border-red-400 bg-red-50/20 dark:bg-red-950/30 "
                      : "border-zinc-200 dark:border-white/[0.1] bg-zinc-50/50 dark:bg-[#18181b]/50 hover:border-zinc-400 hover:bg-zinc-50 dark:hover:bg-[#18181b]"
                  }`}
                >
                  <div className="flex h-10 w-10 sm:h-12 sm:w-12 items-center justify-center rounded-full bg-white dark:bg-zinc-800 shadow-xs border border-zinc-200 dark:border-white/10">
                    <ImagePlus className="h-4 w-4 sm:h-5 sm:w-5 text-zinc-700 dark:text-zinc-200" />
                  </div>
                  <p className="mt-2.5 text-xs font-bold text-zinc-900 dark:text-white">
                    {tr("Trage imagini noi aici sau apasă pentru selecție", "Drop new images here or click to browse")}
                  </p>
                  <span className="mt-1 text-[10px] sm:text-[11px] font-medium text-zinc-400">
                    PNG, JPG, WEBP (Max. {MAX_IMAGE_SIZE_MB}MB per imagine)
                  </span>
                  <input
                    ref={fileInputRef}
                    type="file"
                    accept="image/*"
                    multiple
                    className="hidden"
                    onChange={(e) => addFiles(e.target.files)}
                  />
                </div>

                {errors.images && <p className="mt-1.5 text-xs font-bold text-red-600 dark:text-red-300 ">{errors.images}</p>}

                {images.length > 0 && (
                  <div className="mt-3 grid grid-cols-2 gap-2.5 sm:grid-cols-4">
                    {images.map((img, i) => (
                      <div
                        key={img.id}
                        className="group relative aspect-square overflow-hidden rounded-lg sm:rounded-xl border border-zinc-200 bg-zinc-100 dark:border-white/10 dark:bg-zinc-800"
                      >
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img src={img.url} alt="Proiect" className="h-full w-full object-cover" />
                        {i === 0 && (
                          <span className="absolute left-1.5 top-1.5 rounded-full bg-zinc-950 px-2 py-0.5 text-[8px] font-black text-white">
                            {tr("Copertă", "Cover")}
                          </span>
                        )}
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            removeImage(img.id);
                          }}
                          className="absolute right-1.5 top-1.5 flex h-6 w-6 items-center justify-center rounded-full bg-white/90 text-zinc-700 opacity-0 shadow-xs transition group-hover:opacity-100 hover:bg-white dark:bg-zinc-900/90 dark:text-zinc-200 dark:hover:bg-zinc-900"
                        >
                          <X className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* Titlu & Descriere */}
              <div className="grid grid-cols-1 gap-4 sm:gap-6 sm:grid-cols-2">
                <div>
                  <FieldLabel required htmlFor="project-title">
                    {tr("Titlu Proiect", "Project title")}
                  </FieldLabel>
                  <input
                    id="project-title"
                    type="text"
                    value={title}
                    onChange={(e) => {
                      setTitle(e.target.value);
                      if (e.target.value.trim()) setErrors((prev) => ({ ...prev, title: undefined }));
                    }}
                    placeholder={tr("ex: Stație Meteo ESP32", "e.g. ESP32 weather station")}
                    className={`w-full rounded-xl sm:rounded-2xl border bg-white dark:bg-[#18181b] dark:border-white/[0.08] px-3.5 py-2.5 text-xs text-zinc-900 dark:text-white outline-none transition focus:border-zinc-400 focus:ring-1 focus:ring-zinc-400 ${
                      errors.title ? "border-red-300 dark:border-red-400/25 " : "border-zinc-200 dark:border-white/10 "
                    }`}
                  />
                  {errors.title && <p className="mt-1 text-xs text-red-600 font-bold dark:text-red-300 ">{errors.title}</p>}
                </div>

                <div>
                  <FieldLabel required htmlFor="project-description">
                    {tr("Descriere Scurtă", "Short description")}
                  </FieldLabel>
                  <textarea
                    id="project-description"
                    value={description}
                    maxLength={descriptionMax}
                    onChange={(e) => {
                      setDescription(e.target.value);
                      if (e.target.value.trim())
                        setErrors((prev) => ({ ...prev, description: undefined }));
                    }}
                    rows={2}
                    placeholder={tr("Scurtă prezentare a funcționalităților...", "Briefly describe what your project does…")}
                    className={`w-full resize-none rounded-xl sm:rounded-2xl border bg-white dark:bg-zinc-900 px-3.5 py-2.5 text-xs text-zinc-900 dark:text-white outline-none transition focus:border-zinc-400 focus:ring-1 focus:ring-zinc-400 ${
                      errors.description ? "border-red-300 dark:border-red-400/25 " : "border-zinc-200 dark:border-white/10 "
                    }`}
                  />
                  <div className="mt-1 flex items-center justify-between">
                    {errors.description ? (
                      <p className="text-xs text-red-600 font-bold dark:text-red-300 ">{errors.description}</p>
                    ) : (
                      <span />
                    )}
                    <span className="text-[10px] text-zinc-400 font-medium">
                      {description.length}/{descriptionMax}
                    </span>
                  </div>
                </div>
              </div>

              <div className="h-px bg-zinc-100 dark:bg-zinc-800" />

              {/* Categorie & Dificultate */}
              <div className="grid grid-cols-1 gap-5 sm:gap-6 sm:grid-cols-2">
                <div>
                  <FieldLabel icon={Tag}>Categorie</FieldLabel>
                  <div className="flex flex-wrap gap-1.5">
                    {CATEGORIES.map((cat) => (
                      <button
                        key={cat}
                        type="button"
                        onClick={() => setCategory(category === cat ? null : cat)}
                        className={`inline-flex items-center gap-1 rounded-full px-3 py-1 text-xs font-extrabold transition ${
                          category === cat
                            ? "bg-zinc-950 text-white shadow-xs"
                            : "border border-zinc-200 dark:border-white/10 bg-white dark:bg-white/5 text-zinc-700 dark:text-zinc-300 hover:border-zinc-300 dark:hover:border-white/20"
                        }`}
                      >
                        {category === cat && <Check className="h-3 w-3 text-[#c8f044]" />}
                        {cat}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <FieldLabel icon={Gauge}>Dificultate</FieldLabel>
                  <div className="flex flex-wrap gap-1.5">
                    {DIFFICULTIES.map((level) => (
                      <button
                        key={level}
                        type="button"
                        onClick={() => setDifficulty(difficulty === level ? null : level)}
                        className={`inline-flex items-center gap-1 rounded-full px-3 py-1 text-xs font-extrabold transition ${
                          difficulty === level
                            ? "bg-zinc-950 text-white shadow-xs"
                            : "border border-zinc-200 dark:border-white/10 bg-white dark:bg-white/5 text-zinc-700 dark:text-zinc-300 hover:border-zinc-300 dark:hover:border-white/20"
                        }`}
                      >
                        {difficulty === level && <Check className="h-3 w-3 text-[#c8f044]" />}
                        {level}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              {/* Schemă Electronică */}
              <div>
                <FieldLabel icon={CircuitBoard}>{tr("Schemă Electronică / Diagramă", "Circuit schematic / diagram")}</FieldLabel>
                <p className="mb-2.5 text-xs font-medium text-zinc-500 dark:text-zinc-400">
                  {tr("Uploadează schema de conexiuni electronice (Fritzing, KiCad screenshot etc.).", "Upload your circuit schematic (for example, a Fritzing diagram or KiCad screenshot).")}
                </p>

                <div className="flex flex-col gap-3">
                  <div className="flex flex-col sm:flex-row items-start sm:items-center gap-2.5">
                    <button
                      type="button"
                      onClick={() => diagramInputRef.current?.click()}
                      className="w-full sm:w-auto inline-flex justify-center items-center gap-2 rounded-xl border border-zinc-200 dark:border-white/10 bg-zinc-50 dark:bg-white/5 px-4 py-2.5 text-xs font-extrabold text-zinc-800 dark:text-zinc-200 hover:bg-zinc-100 dark:hover:bg-white/10 transition"
                    >
                      <ImagePlus className="h-4 w-4 text-zinc-500 dark:text-zinc-400" />
                      {tr("Alege Schemă", "Choose schematic")}
                    </button>
                    <input
                      ref={diagramInputRef}
                      type="file"
                      accept="image/*"
                      className="hidden"
                      onChange={handleDiagramSelect}
                    />
                    {diagramPreview && (
                      <button
                        type="button"
                        onClick={removeDiagram}
                        className="text-xs font-bold text-red-600 hover:text-red-500 transition dark:text-red-300 "
                      >
                        {tr("Elimină schema", "Remove schematic")}
                      </button>
                    )}
                  </div>

                  {errors.diagram && <p className="text-xs text-red-600 font-bold dark:text-red-300 ">{errors.diagram}</p>}

                  {diagramPreview && (
                    <div className="relative max-w-lg aspect-video rounded-xl border border-zinc-200 bg-zinc-50 overflow-hidden dark:border-white/10 dark:bg-zinc-900">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img src={diagramPreview} alt="Diagramă" className="h-full w-full object-contain" />
                    </div>
                  )}
                </div>
              </div>

              {/* Tabel Specificații */}
              <div>
                <FieldLabel icon={Table}>{tr("Tabel Specificații Pini / Date Tehnice", "Pinout / technical specifications table")}</FieldLabel>

                <div className="flex flex-col sm:flex-row gap-2 mb-3 max-w-md">
                  <input
                    type="text"
                    value={newColName}
                    onChange={(e) => setNewColName(e.target.value)}
                    placeholder={tr("Nume coloană nouă (ex: Pin)", "New column name (e.g. Pin)")}
                    className="w-full rounded-xl border border-zinc-200 dark:border-white/10 bg-white dark:bg-zinc-900 px-3 py-2 text-xs text-zinc-900 dark:text-white outline-none focus:border-zinc-400"
                  />
                  <button
                    type="button"
                    onClick={addColumn}
                    className="rounded-xl bg-zinc-950 px-3.5 py-2 text-xs font-bold text-white shrink-0 hover:bg-zinc-800 transition"
                  >
                    + {tr("Coloană", "column")}
                  </button>
                </div>

                <div className="overflow-x-auto rounded-xl border border-zinc-200 bg-zinc-50/50 dark:border-white/10 dark:bg-zinc-900/50">
                  <table className="w-full text-left text-xs min-w-[300px]">
                    <thead>
                      <tr className="border-b border-zinc-200 bg-zinc-100/80 dark:border-white/10 dark:bg-zinc-800/80">
                        {tableColumns.map((col) => (
                          <th key={col} className="p-2 font-bold text-zinc-800 min-w-[120px] dark:text-zinc-200">
                            <div className="flex items-center justify-between gap-1">
                              <span className="truncate">{col}</span>
                              <button
                                type="button"
                                onClick={() => removeColumn(col)}
                                className="text-zinc-400 hover:text-red-500 transition"
                              >
                                <X className="h-3 w-3" />
                              </button>
                            </div>
                          </th>
                        ))}
                        <th className="p-2 w-8"></th>
                      </tr>
                    </thead>
                    <tbody>
                      {tableRows.map((row, rowIndex) => (
                        <tr key={rowIndex} className="border-b border-zinc-200/60 bg-white last:border-0 dark:border-white/10 dark:bg-zinc-900">
                          {tableColumns.map((col) => (
                            <td key={col} className="p-1">
                              <input
                                type="text"
                                value={row[col] || ""}
                                onChange={(e) => updateRowValue(rowIndex, col, e.target.value)}
                                placeholder={tr("Adaugă valoare...", "Enter a value…")}
                                className="w-full border border-zinc-200 rounded-md bg-white px-2 py-1 text-xs text-zinc-900 outline-none dark:border-white/10 dark:bg-zinc-900 dark:text-zinc-100"
                              />
                            </td>
                          ))}
                          <td className="p-1 text-center">
                            <button
                              type="button"
                              onClick={() => removeRow(rowIndex)}
                              className="text-zinc-400 hover:text-red-500 transition"
                            >
                              <Trash2 className="h-3.5 w-3.5" />
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
                <button
                  type="button"
                  onClick={addRow}
                  className="mt-2 text-xs font-extrabold text-zinc-900 hover:underline dark:text-zinc-100"
                >
                  + {tr("Adaugă rând", "Add row")}
                </button>
              </div>

              {/* Atașamente */}
              <div>
                <FieldLabel icon={Paperclip}>{tr("Atașamente cod complet / Arhivă proiect", "Source files / project archive")}</FieldLabel>
                <p className="mb-2.5 text-xs font-medium text-zinc-500 dark:text-zinc-400">
                  {tr("Poți încărca fișiere Gerber, binare, cod zipuit sau designuri 3D (Max.", "Upload Gerber files, firmware binaries, zipped source code, or 3D designs (max.")} {MAX_FILE_SIZE_MB}MB).
                </p>

                <div className="flex flex-col items-start gap-2">
                  <button
                    type="button"
                    onClick={() => attachmentInputRef.current?.click()}
                    className="w-full sm:w-auto inline-flex justify-center items-center gap-2 rounded-xl border border-zinc-200 dark:border-white/10 bg-white dark:bg-white/5 px-4 py-2.5 text-xs font-extrabold text-zinc-800 dark:text-zinc-200 hover:bg-zinc-50 shadow-xs dark:hover:bg-zinc-900"
                  >
                    <FileCode className="h-4 w-4 text-zinc-500 dark:text-zinc-400" />
                    {tr("Atașează fișiere", "Attach files")}
                  </button>
                  <input
                    ref={attachmentInputRef}
                    type="file"
                    multiple
                    className="hidden"
                    onChange={handleAttachmentSelect}
                  />

                  {errors.attachments && <p className="text-xs text-red-600 font-bold dark:text-red-300 ">{errors.attachments}</p>}

                  {attachments.length > 0 && (
                    <div className="w-full max-w-md divide-y divide-zinc-100 rounded-xl border border-zinc-200 dark:border-white/10 bg-white dark:bg-[#18181b] p-2 dark:divide-white/10">
                      {attachments.map((att) => (
                        <div key={att.id} className="flex items-center justify-between gap-2 py-1.5 px-2">
                          <div className="flex items-center gap-2 truncate">
                            <Paperclip className="h-3.5 w-3.5 text-zinc-400 shrink-0" />
                            <span className="text-xs font-bold text-zinc-900 dark:text-white truncate max-w-[180px]">
                              {att.name}
                            </span>
                            <span className="text-[10px] text-zinc-400 font-medium shrink-0">
                              ({att.size})
                            </span>
                          </div>
                          <button
                            type="button"
                            onClick={() => removeAttachment(att.id)}
                            className="text-zinc-400 hover:text-red-500 transition shrink-0"
                          >
                            <X className="h-3.5 w-3.5" />
                          </button>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>

              <div className="h-px bg-zinc-100 dark:bg-zinc-800" />
              <p className="text-xs font-black uppercase tracking-wide text-zinc-400">
                {tr("Componente & Tehnologii", "Components & technologies")}
              </p>

              {/* Componente Hardware & Ustensile */}
              <div className="grid grid-cols-1 gap-6 sm:gap-8 sm:grid-cols-2">
                <div>
                  <FieldLabel icon={Cpu}>{tr("Componente Hardware", "Hardware components")}</FieldLabel>
                  <ChipListInput
                    values={electronicComponents}
                    onAdd={(v) => setElectronicComponents((prev) => [...prev, v])}
                    onRemove={(i) => setElectronicComponents((prev) => prev.filter((_, idx) => idx !== i))}
                    placeholder="ex: ESP32, Senzor BME280..."
                  />
                </div>

                <div>
                  <FieldLabel icon={Wrench}>{tr("Ustensile / Materiale", "Tools / materials")}</FieldLabel>
                  <ChipListInput
                    values={materials}
                    onAdd={(v) => setMaterials((prev) => [...prev, v])}
                    onRemove={(i) => setMaterials((prev) => prev.filter((_, idx) => idx !== i))}
                    placeholder="ex: Breadboard..."
                  />
                </div>
              </div>

              {/* Unelte / Limbaje / Biblioteci */}
              <div className="grid grid-cols-1 gap-5 sm:gap-6 sm:grid-cols-3">
                <div>
                  <FieldLabel icon={Wrench}>{tr("Unelte Necesare", "Tools required")}</FieldLabel>
                  <ChipListInput
                    values={tools}
                    onAdd={(v) => setTools((prev) => [...prev, v])}
                    onRemove={(i) => setTools((prev) => prev.filter((_, idx) => idx !== i))}
                    placeholder="ex: letcon, multimetru..."
                  />
                </div>

                <div>
                  <FieldLabel icon={Languages}>{tr("Limbaje de Programare", "Programming languages")}</FieldLabel>
                  <ChipListInput
                    values={languages}
                    onAdd={(v) => setLanguages((prev) => [...prev, v])}
                    onRemove={(i) => setLanguages((prev) => prev.filter((_, idx) => idx !== i))}
                    placeholder="ex: C++, Python..."
                  />
                </div>

                <div>
                  <FieldLabel icon={Library}>{tr("Biblioteci & SDK-uri", "Libraries & SDKs")}</FieldLabel>
                  <ChipListInput
                    values={libraries}
                    onAdd={(v) => setLibraries((prev) => [...prev, v])}
                    onRemove={(i) => setLibraries((prev) => prev.filter((_, idx) => idx !== i))}
                    placeholder="ex: WiFi.h..."
                  />
                </div>
              </div>

              {/* Componente cu link de achiziție + preț */}
              <div>
                <FieldLabel icon={ShoppingCart}>{tr("Unde pot fi cumpărate componentele", "Where to buy components")}</FieldLabel>
                <p className="mb-2.5 text-xs font-medium text-zinc-500 dark:text-zinc-400">
                  {tr("Adaugă componentele folosite împreună cu link-ul de unde le poate cumpăra oricine (magazin, AliExpress etc.) și, dacă vrei, un preț aproximativ. Vizitatorii vor putea da click direct pe fiecare componentă pentru a fi redirecționați la comerciant.", "List the components you used and add a link where people can buy each one (a shop, AliExpress, and so on). You can also include an approximate price. Visitors can follow each link to the seller.")}
                </p>
                <ComponentLinksInput
                  values={componentLinks}
                  onAdd={(item) =>
                    setComponentLinks((prev) => [
                      ...prev,
                      { id: `comp-${Date.now()}-${Math.random()}`, ...item },
                    ])
                  }
                  onRemove={(id) => setComponentLinks((prev) => prev.filter((c) => c.id !== id))}
                />
              </div>

              {/* Timp & Linkuri */}
              <div className="grid grid-cols-1 gap-5 sm:gap-6 sm:grid-cols-2">
                <div>
                  <FieldLabel icon={Clock}>{tr("Timp estimat de execuție", "Estimated build time")}</FieldLabel>
                  <input
                    type="text"
                    value={duration}
                    onChange={(e) => setDuration(e.target.value)}
                    placeholder={tr("ex: 2 ore, un weekend", "e.g. 2 hours, a weekend")}
                    className="w-full rounded-xl sm:rounded-2xl border border-zinc-200 bg-white dark:bg-zinc-900 px-3.5 py-2.5 text-xs text-zinc-900 dark:text-white outline-none focus:border-zinc-400 dark:border-white/10"
                  />
                </div>

                <div>
                  <FieldLabel icon={Link2}>{tr("Linkuri proiect", "Project links")}</FieldLabel>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    <input
                      type="url"
                      value={linkGithub}
                      onChange={(e) => setLinkGithub(e.target.value)}
                      placeholder="Repository GitHub"
                      className="w-full rounded-xl border border-zinc-200 dark:border-white/10 bg-white dark:bg-zinc-900 px-3 py-2 text-xs text-zinc-900 dark:text-white outline-none focus:border-zinc-400"
                    />
                    <input
                      type="url"
                      value={linkYoutube}
                      onChange={(e) => setLinkYoutube(e.target.value)}
                      placeholder="Link Demo YouTube"
                      className="w-full rounded-xl border border-zinc-200 dark:border-white/10 bg-white dark:bg-zinc-900 px-3 py-2 text-xs text-zinc-900 dark:text-white outline-none focus:border-zinc-400"
                    />
                    <input
                      type="url"
                      value={linkWebsite}
                      onChange={(e) => setLinkWebsite(e.target.value)}
                      placeholder={tr("Website Proiect (opțional)", "Project website (optional)")}
                      className="w-full rounded-xl border border-zinc-200 dark:border-white/10 bg-white dark:bg-zinc-900 px-3 py-2 text-xs text-zinc-900 dark:text-white outline-none focus:border-zinc-400"
                    />
                    <input
                      type="url"
                      value={linkDocs}
                      onChange={(e) => setLinkDocs(e.target.value)}
                      placeholder={tr("Documentație (opțional)", "Documentation (optional)")}
                      className="w-full rounded-xl border border-zinc-200 dark:border-white/10 bg-white dark:bg-zinc-900 px-3 py-2 text-xs text-zinc-900 dark:text-white outline-none focus:border-zinc-400"
                    />
                  </div>
                </div>
              </div>

              {/* Cod sursă */}
              <div>
                <FieldLabel icon={Code2} htmlFor="project-code">
                  {tr("Cod Sursă (Opțional)", "Source code (optional)")}
                </FieldLabel>
                <textarea
                  id="project-code"
                  value={code}
                  onChange={(e) => setCode(e.target.value)}
                  rows={6}
                  placeholder="// Lipește secvența principală de cod..."
                  className="w-full resize-y rounded-xl sm:rounded-2xl border border-zinc-200 bg-zinc-950 p-3 sm:p-4 font-mono text-xs text-zinc-200 outline-none focus:ring-1 focus:ring-zinc-700 dark:border-white/10"
                />
              </div>
            </div>

            {/* Footer Formular */}
            <div className="mt-8 sm:mt-10 flex flex-col-reverse items-center gap-2.5 border-t border-zinc-100 pt-6 sm:pt-8 sm:flex-row sm:justify-end dark:border-white/10">
              {errors.submit && (
                <span className="w-full sm:w-auto sm:mr-auto text-xs font-black text-red-600 text-center sm:text-left dark:text-red-300 ">
                  {errors.submit}
                </span>
              )}
              {success && !errors.submit && (
                <span className="w-full sm:w-auto sm:mr-auto inline-flex items-center justify-center gap-1.5 text-xs font-black text-emerald-600 dark:text-emerald-300 ">
                  <Check className="h-4 w-4" />
                  {tr("Modificările au fost salvate cu succes!", "Your changes have been saved.")}
                </span>
              )}
              <Link
                href={`/projects/${slug}`}
                className="w-full text-center rounded-full border border-zinc-200 dark:border-white/10 bg-white dark:bg-white/5 px-5 py-2.5 text-xs font-black text-zinc-700 dark:text-zinc-300 hover:bg-zinc-50 transition sm:w-auto dark:hover:bg-zinc-900"
              >
                {tr("Anulează", "Cancel")}
              </Link>
              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full rounded-full bg-[#c8f044] hover:bg-[#b5db30] text-black px-6 py-2.5 text-xs font-black shadow-md shadow-[#c8f044]/20 transition-all active:scale-95 border border-[#b3ea13] disabled:opacity-60 sm:w-auto"
              >
                {isSubmitting ? tr("Se salvează...", "Saving…") : tr("Salvează Modificările", "Save changes")}
              </button>
            </div>
          </form>

          {/* Zona de pericol */}
          <div className="mt-6 sm:mt-8 rounded-2xl sm:rounded-3xl border border-rose-200 bg-rose-50/50 p-5 sm:p-8 dark:border-rose-400/25 dark:bg-rose-950/30 ">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex items-start gap-3">
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-rose-100 text-rose-600 border border-rose-200 dark:bg-rose-950/30 dark:text-rose-300 dark:border-rose-400/25 ">
                  <AlertTriangle className="h-4 w-4" />
                </div>
                <div>
                  <h3 className="text-sm sm:text-base font-black text-rose-900 dark:text-rose-300 ">{tr("Zonă de pericol", "Danger zone")}</h3>
                  <p className="mt-1 text-xs sm:text-sm font-medium text-rose-600 dark:text-rose-300 ">
                    {tr("Odată ce ștergi acest proiect, toate fișierele atașate, codul sursă și imaginile sale vor fi eliminate definitiv.", "Deleting this project permanently removes it, including all attached files, source code, and images.")}
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={handleDelete}
                disabled={isDeleting}
                className="inline-flex items-center justify-center gap-2 rounded-full bg-rose-600 px-5 py-2.5 text-xs font-black text-white shadow-sm transition hover:bg-rose-700 disabled:opacity-50 shrink-0"
              >
                <Trash2 className="h-4 w-4" />
                {isDeleting ? tr("Se șterge...", "Deleting…") : tr("Șterge definitiv proiectul", "Delete project permanently")}
              </button>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}

// ------------------------------------------------------------------------
// CHIP INPUT
// ------------------------------------------------------------------------

function ChipListInput({
  values,
  onAdd,
  onRemove,
  placeholder,
}: {
  values: string[];
  onAdd: (value: string) => void;
  onRemove: (index: number) => void;
  placeholder: string;
}) {
  const { locale } = useLocale();
  const [input, setInput] = useState("");

  function submit() {
    const value = input.trim();
    if (!value) return;
    onAdd(value);
    setInput("");
  }

  return (
    <div className="space-y-2">
      <div className="flex gap-2">
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter") {
              e.preventDefault();
              submit();
            }
          }}
          placeholder={placeholder}
          className="w-full rounded-xl sm:rounded-2xl border border-zinc-200 bg-white dark:bg-zinc-900 px-3.5 py-2.5 text-xs text-zinc-900 dark:text-white placeholder:text-zinc-400 outline-none transition focus:border-zinc-400 focus:ring-1 focus:ring-zinc-400 dark:border-white/10 dark:placeholder:text-zinc-400"
        />
        <button
          type="button"
          onClick={submit}
          className="shrink-0 rounded-xl sm:rounded-2xl bg-zinc-950 px-3.5 text-xs font-black text-white hover:bg-zinc-800 transition"
        >
          {locale === "en" ? "Add" : "Adaugă"}
        </button>
      </div>

      {values.length > 0 && (
        <div className="flex flex-wrap gap-2 pt-1">
          {values.map((value, index) => (
            <span
              key={`${value}-${index}`}
              className="inline-flex max-w-full items-center gap-1.5 rounded-full border border-zinc-200 bg-zinc-100 py-1.5 pl-3 pr-1.5 text-xs font-bold text-zinc-800 leading-snug dark:border-white/10 dark:bg-zinc-800 dark:text-zinc-200"
            >
              <span className="break-words">{value}</span>
              <button
                type="button"
                onClick={() => onRemove(index)}
                className="flex h-[18px] w-[18px] shrink-0 items-center justify-center rounded-full bg-zinc-200 text-zinc-600 hover:bg-zinc-950 hover:text-white transition dark:bg-zinc-800 dark:text-zinc-400"
              >
                <X className="h-3 w-3" />
              </button>
            </span>
          ))}
        </div>
      )}
    </div>
  );
}

// ------------------------------------------------------------------------
// COMPONENT LINKS INPUT
// ------------------------------------------------------------------------

function ComponentLinksInput({
  values,
  onAdd,
  onRemove,
}: {
  values: ComponentLink[];
  onAdd: (item: Omit<ComponentLink, "id">) => void;
  onRemove: (id: string) => void;
}) {
  const { locale } = useLocale();
  const tr = (ro: string, en: string) => locale === "en" ? en : ro;
  const [name, setName] = useState("");
  const [url, setUrl] = useState("");
  const [price, setPrice] = useState("");
  const [error, setError] = useState("");

  function submit() {
    const trimmedName = name.trim();
    const trimmedUrl = url.trim();

    if (!trimmedName) {
      setError(tr("Numele componentei este obligatoriu.", "Enter a component name."));
      return;
    }
    if (!trimmedUrl) {
      setError(tr("Link-ul de achiziție este obligatoriu.", "Enter a purchase link."));
      return;
    }

    try {
      const parsed = new URL(trimmedUrl);
      if (!parsed.protocol.startsWith("http")) throw new Error();
    } catch {
      setError(tr("Link-ul nu este valid (ex: https://magazin.ro/produs).", "This link is invalid (e.g. https://shop.com/product)."));
      return;
    }

    onAdd({ name: trimmedName, url: trimmedUrl, price: price.trim() });
    setName("");
    setUrl("");
    setPrice("");
    setError("");
  }

  return (
    <div className="space-y-2.5">
      <div className="grid grid-cols-1 sm:grid-cols-[1.2fr_1.5fr_0.7fr_auto] gap-2">
        <input
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder={tr("Nume componentă (ex: ESP32 DevKit V1)", "Component name (e.g. ESP32 DevKit V1)")}
          className="w-full rounded-xl border border-zinc-200 bg-white px-3 py-2.5 text-xs text-zinc-900 placeholder:text-zinc-400 outline-none transition focus:border-zinc-400 focus:ring-1 focus:ring-zinc-400 dark:border-white/10 dark:bg-zinc-900 dark:text-zinc-100 dark:placeholder:text-zinc-400"
        />
        <input
          type="url"
          value={url}
          onChange={(e) => setUrl(e.target.value)}
          placeholder={tr("Link de unde poate fi cumpărată", "Purchase link")}
          className="w-full rounded-xl border border-zinc-200 bg-white px-3 py-2.5 text-xs text-zinc-900 placeholder:text-zinc-400 outline-none transition focus:border-zinc-400 focus:ring-1 focus:ring-zinc-400 dark:border-white/10 dark:bg-zinc-900 dark:text-zinc-100 dark:placeholder:text-zinc-400"
        />
        <input
          type="text"
          value={price}
          onChange={(e) => setPrice(e.target.value)}
          placeholder={tr("Preț (opțional)", "Price (optional)")}
          className="w-full rounded-xl border border-zinc-200 bg-white px-3 py-2.5 text-xs text-zinc-900 placeholder:text-zinc-400 outline-none transition focus:border-zinc-400 focus:ring-1 focus:ring-zinc-400 dark:border-white/10 dark:bg-zinc-900 dark:text-zinc-100 dark:placeholder:text-zinc-400"
        />
        <button
          type="button"
          onClick={submit}
          className="shrink-0 rounded-xl bg-zinc-950 px-4 py-2.5 text-xs font-black text-white hover:bg-zinc-800 transition"
        >
          {tr("Adaugă", "Add")}
        </button>
      </div>

      {error && <p className="text-xs font-bold text-red-600 dark:text-red-300 ">{error}</p>}

      {values.length > 0 && (
        <div className="divide-y divide-zinc-100 rounded-xl border border-zinc-200 dark:border-white/10 bg-white dark:bg-[#18181b] overflow-hidden dark:divide-white/10">
          {values.map((item) => (
            <div key={item.id} className="flex items-center justify-between gap-2 px-3 py-2">
              <div className="min-w-0 flex-1">
                <p className="truncate text-xs font-bold text-zinc-900 dark:text-white">{item.name}</p>
                <p className="truncate text-[11px] font-medium text-zinc-400">
                  {item.url}
                  {item.price && (
                    <span className="ml-1.5 font-bold text-zinc-600 dark:text-zinc-400">· {item.price}</span>
                  )}
                </p>
              </div>
              <button
                type="button"
                onClick={() => onRemove(item.id)}
                className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-zinc-100 text-zinc-500 hover:bg-zinc-950 hover:text-white transition dark:bg-zinc-800 dark:text-zinc-400"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

// ------------------------------------------------------------------------
// FIELD LABEL
// ------------------------------------------------------------------------

function FieldLabel({
  children,
  required,
  icon: Icon,
  htmlFor,
}: {
  children: React.ReactNode;
  required?: boolean;
  icon?: React.ComponentType<{ className?: string }>;
  htmlFor?: string;
}) {
  const { locale } = useLocale();
  return (
    <label
      htmlFor={htmlFor}
      className="mb-1.5 flex items-center gap-1.5 text-xs font-black text-zinc-950 dark:text-white"
    >
      {Icon && <Icon className="h-3.5 w-3.5 text-zinc-500 shrink-0 dark:text-zinc-400" />}
      <span>{children}</span>
      {required && <span className="text-red-500">*</span>}
      {!required && <span className="ml-1 text-[10px] font-bold text-zinc-400">({locale === "en" ? "optional" : "opțional"})</span>}
    </label>
  );
}
