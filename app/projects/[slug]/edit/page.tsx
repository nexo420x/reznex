"use client";

/**
 * app/projects/[id]/edit/page.tsx
 * ─────────────────────────────────────────────────────────────────────────
 * Pagina pentru editarea unui proiect existent.
 * Preia datele curente din Supabase și le populează în formular.
 * Păstrează exact același stil vizual și componente din formularul de adăugare.
 * Permite păstrarea imaginilor existente sau adăugarea unora noi.
 * ─────────────────────────────────────────────────────────────────────────
 */

import { useEffect, useState, useRef } from "react";
import { useParams, useRouter } from "next/navigation";
import Link from "next/link";
import { supabase } from "@/lib/supabase";
import Navbar from "@/src/components/Navbar";
import { useAuth } from "@/context/AuthContext";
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
  url: string; // Blob preview local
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

type FormErrors = {
  title?: string;
  description?: string;
  images?: string;
  diagram?: string;
  attachments?: string;
  submit?: string;
};

// Structură pentru fișierele atașate
type AttachmentItem = {
  id: string;
  name: string;
  size: string;
  url?: string; // existent în storage
  file?: File;  // nou adăugat local
  isNew: boolean;
};

const IMAGES_BUCKET = "project-images";
const ATTACHMENTS_BUCKET = "project-attachments";
const MAX_IMAGE_SIZE_MB = 8;
const MAX_FILE_SIZE_MB = 150;

export default function EditProjectPage() {
  const params = useParams<{ id: string }>();
  const router = useRouter();
  const { user } = useAuth();

  // State-urile formularului populate inițial ca goale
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
  const [tools, setTools] = useState<string[]>([]);
  const [languages, setLanguages] = useState<string[]>([]);
  const [libraries, setLibraries] = useState<string[]>([]);
  const [isScanning, setIsScanning] = useState(false);
  
  // Linkuri distincte
  const [linkGithub, setLinkGithub] = useState("");
  const [linkYoutube, setLinkYoutube] = useState("");
  const [linkWebsite, setLinkWebsite] = useState("");
  const [linkDocs, setLinkDocs] = useState("");

  // SCHEMA ELECTRONICĂ (Nou)
  const [diagramUrl, setDiagramUrl] = useState<string | null>(null);
  const [diagramFile, setDiagramFile] = useState<File | null>(null);
  const [diagramPreview, setDiagramPreview] = useState<string | null>(null);

  // TABEL DATE SPECIFICAȚII (Nou)
  const [tableColumns, setTableColumns] = useState<string[]>(["Nume Componentă", "Valoare / Model"]);
  const [tableRows, setTableRows] = useState<Record<string, string>[]>([
    { "Nume Componentă": "", "Valoare / Model": "" },
    { "Nume Componentă": "", "Valoare / Model": "" },
  ]);
  const [newColName, setNewColName] = useState("");

  // ATAȘAMENTE COD COMPLET / ARHIVĂ (Nou)
  const [attachments, setAttachments] = useState<AttachmentItem[]>([]);

  const [isLoading, setIsLoading] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errors, setErrors] = useState<FormErrors>({});
  const [success, setSuccess] = useState(false);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false); 
  const fileInputRef = useRef<HTMLInputElement>(null);
  const diagramInputRef = useRef<HTMLInputElement>(null);
  const attachmentInputRef = useRef<HTMLInputElement>(null);
  const descriptionMax = 220;

  // Încărcarea datelor inițiale ale proiectului
  useEffect(() => {
    async function loadProject() {
      if (!params.id) return;
      setIsLoading(true);

      const { data: project, error } = await supabase
        .from("projects")
        .select("*")
        .eq("id", params.id)
        .single();

      if (error || !project) {
        setErrors({ submit: "Proiectul nu a fost găsit sau a apărut o eroare." });
        setIsLoading(false);
        return;
      }

      // Verificare RLS & Securitate la nivel de Client: doar autorul editează
      const { data: sessionData } = await supabase.auth.getSession();
      const currentUserId = sessionData?.session?.user?.id;
      
      if (!currentUserId || project.user_id !== currentUserId) {
        setErrors({ submit: "Nu ai permisiunea de a edita acest proiect." });
        setIsLoading(false);
        return;
      }

      // Populam inputurile cu valorile salvate anterior
      setTitle(project.title || "");
      setDescription(project.description || "");
      setCode(project.code || "");
      setDifficulty(project.difficulty || null);
      setDuration(project.duration || "");
      setCategory(project.category || null);
      setMaterials(Array.isArray(project.materials) ? project.materials : []);
      setElectronicComponents(Array.isArray(project.electronic_components) ? project.electronic_components : []);
      setTools(Array.isArray(project.tools) ? project.tools : []);
      setLanguages(Array.isArray(project.languages) ? project.languages : []);
      setLibraries(Array.isArray(project.libraries) ? project.libraries : []);

      // Destructurare obiect JSON links
      if (project.links) {
        setLinkGithub(project.links.github || "");
        setLinkYoutube(project.links.youtube || "");
        setLinkWebsite(project.links.website || "");
        setLinkDocs(project.links.docs || "");
      }

      // Reconstruim lista de imagini din galerie
      const galleryUrls: string[] = Array.isArray(project.gallery) ? project.gallery : [];
      const initialImages: ImageItem[] = galleryUrls.map((url, index) => ({
        id: `existing-${index}-${Date.now()}`,
        url,
        isNew: false,
      }));
      setImages(initialImages);

      // Încărcare Diagramă Electronică
      if (project.diagram_url) {
        setDiagramUrl(project.diagram_url);
        setDiagramPreview(project.diagram_url);
      }

      // Încărcare Tabel Custom
      if (project.custom_tables) {
        const customData = project.custom_tables as { columns?: string[]; rows?: Record<string, string>[] };
        if (customData?.columns && customData?.rows) {
          setTableColumns(customData.columns);
          setTableRows(customData.rows);
        }
      }

      // Încărcare Atașamente
      if (Array.isArray(project.attachments)) {
        const mappedAttachments: AttachmentItem[] = project.attachments.map((att: any, idx: number) => ({
          id: `existing-att-${idx}-${Date.now()}`,
          name: att.name,
          size: att.size || "Unknown size",
          url: att.url,
          isNew: false,
        }));
        setAttachments(mappedAttachments);
      }
      
      setIsLoading(false);
    }

    loadProject();
  }, [params.id]);

  // Funcții pentru manipulare Tabel Custom
  const addColumn = () => {
    const col = newColName.trim();
    if (!col) return;
    if (tableColumns.includes(col)) {
      alert("Această coloană există deja.");
      return;
    }
    setTableColumns(prev => [...prev, col]);
    setTableRows(prev => prev.map(row => ({ ...row, [col]: "" })));
    setNewColName("");
  };

  const removeColumn = (col: string) => {
    setTableColumns(prev => prev.filter(c => c !== col));
    setTableRows(prev => prev.map(row => {
      const updated = { ...row };
      delete updated[col];
      return updated;
    }));
  };

  const addRow = () => {
    const newRow: Record<string, string> = {};
    tableColumns.forEach(col => {
      newRow[col] = "";
    });
    setTableRows(prev => [...prev, newRow]);
  };

  const removeRow = (index: number) => {
    setTableRows(prev => prev.filter((_, idx) => idx !== index));
  };

  const updateRowValue = (rowIndex: number, col: string, val: string) => {
    setTableRows(prev => prev.map((row, idx) => {
      if (idx === rowIndex) {
        return { ...row, [col]: val };
      }
      return row;
    }));
  };

  // Gestionare selecție Diagramă
  const handleDiagramSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (file.size > MAX_IMAGE_SIZE_MB * 1024 * 1024) {
      setErrors(prev => ({ ...prev, diagram: `Imaginea depășește limita de ${MAX_IMAGE_SIZE_MB}MB.` }));
      return;
    }

    setErrors(prev => ({ ...prev, diagram: undefined }));
    setDiagramFile(file);
    setDiagramPreview(URL.createObjectURL(file));
  };

  const removeDiagram = () => {
    setDiagramFile(null);
    setDiagramPreview(null);
    setDiagramUrl(null);
  };

  // Gestionare selecție Atașamente (Arhive / Fișiere)
  const handleAttachmentSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files) return;

    const currentAttachments: AttachmentItem[] = [];
    let tooLarge = false;

    Array.from(files).forEach(file => {
      if (file.size > MAX_FILE_SIZE_MB * 1024 * 1024) {
        tooLarge = true;
        return;
      }

      const sizeKB = file.size / 1024;
      const sizeStr = sizeKB > 1024 
        ? `${(sizeKB / 1024).toFixed(1)} MB` 
        : `${sizeKB.toFixed(0)} KB`;

      currentAttachments.push({
        id: `new-att-${file.name}-${file.size}-${Date.now()}`,
        name: file.name,
        size: sizeStr,
        file: file,
        isNew: true,
      });
    });

    if (currentAttachments.length > 0) {
      setAttachments(prev => [...prev, ...currentAttachments]);
    }

    if (tooLarge) {
      setErrors(prev => ({ ...prev, attachments: `Unele fișiere depășesc limita de ${MAX_FILE_SIZE_MB}MB.` }));
    } else {
      setErrors(prev => ({ ...prev, attachments: undefined }));
    }
  };

  const removeAttachment = (id: string) => {
    setAttachments(prev => prev.filter(att => att.id !== id));
  };

  // Funcție pentru adăugarea fișierelor noi
  function addFiles(fileList: FileList | null) {
    if (!fileList) return;

    const tooLarge = Array.from(fileList).some(
      (file) => file.size > MAX_IMAGE_SIZE_MB * 1024 * 1024
    );

    const next: NewUploadedImage[] = Array.from(fileList)
      .filter(
        (file) =>
          file.type.startsWith("image/") &&
          file.size <= MAX_IMAGE_SIZE_MB * 1024 * 1024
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
    if (!description.trim()) next.description = "Descrierea scurtă este obligatorie.";
    if (images.length === 0) next.images = "Adaugă cel puțin o imagine a proiectului.";
    setErrors(next);
    return Object.keys(next).length === 0;
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!validate() || !user) return;

    setIsSubmitting(true);
    setErrors((prev) => ({ ...prev, submit: undefined }));

    try {
      // =========================================================================
      // 🛡️ ZONA DE SCANARE ANTIVIRUS CORECTATĂ (IMAGINI, DIAGRAMĂ, ATAȘAMENTE)
      // =========================================================================

      // 1. Scanare Imagini Noi din Galerie
      for (const img of images) {
        if (img.isNew && img.file) {
          setErrors((prev) => ({ ...prev, submit: `🛡️ Se verifică de viruși: ${img.name}...` }));
          
          const scanData = new FormData();
          scanData.append("file", img.file);

          const res = await fetch("/api/scan", { method: "POST", body: scanData });
          const result = await res.json();

          // Corecție logică: dacă safe nu este true sau serverul întoarce o eroare explicită
          if (!res.ok || result.safe === false) {
            setErrors((prev) => ({
              ...prev,
              submit: `⚠️ Securitate: Imaginea "${img.name}" a fost respinsă! Motiv: ${result.message || "Fișier nesigur."}`,
            }));
            setIsSubmitting(false);
            return;
          }
        }
      }

      // 2. Scanare Diagramă Electronică Nouă
      if (diagramFile) {
        setErrors((prev) => ({ ...prev, submit: `🛡️ Se verifică de viruși diagrama: ${diagramFile.name}...` }));

        const scanData = new FormData();
        scanData.append("file", diagramFile);

        const res = await fetch("/api/scan", { method: "POST", body: scanData });
        const result = await res.json();

        if (!res.ok || result.safe === false) {
          setErrors((prev) => ({
            ...prev,
            submit: `⚠️ Securitate: Diagrama electronică "${diagramFile.name}" a fost respinsă! Motiv: ${result.message || "Fișier nesigur."}`,
          }));
          setIsSubmitting(false);
          return;
        }
      }

      // 3. Scanare Atașamente / Arhive Noi
      for (const att of attachments) {
        if (att.isNew && att.file) {
          setErrors((prev) => ({ ...prev, submit: `🛡️ Se verifică de viruși atașamentul: ${att.name}...` }));

          const scanData = new FormData();
          scanData.append("file", att.file);

          const res = await fetch("/api/scan", { method: "POST", body: scanData });
          const result = await res.json();

          if (!res.ok || result.safe === false) {
            setErrors((prev) => ({
              ...prev,
              submit: `⚠️ Securitate: Atașamentul "${att.name}" a fost respins! Motiv: ${result.message || "Fișier nesigur."}`,
            }));
            setIsSubmitting(false);
            return;
          }
        }
      }

      // =========================================================================
      // 🚀 SALVARE DATE ÎN SUPABASE (Dacă toate fișierele sunt sigure)
      // =========================================================================

      setErrors((prev) => ({ ...prev, submit: "Salvare imagini..." }));
      const finalUrls: string[] = [];
      for (const img of images) {
        if (!img.isNew) {
          finalUrls.push(img.url);
        } else {
          const extension = img.file.name.split(".").pop() || "jpg";
          const path = `${user.id}/${Date.now()}-${Math.random().toString(36).slice(2)}.${extension}`;

          const { error: uploadError } = await supabase.storage
            .from(IMAGES_BUCKET)
            .upload(path, img.file, {
              contentType: img.file.type || "image/jpeg",
              cacheControl: "3600",
              upsert: false,
            });

          if (uploadError) {
            setErrors((prev) => ({
              ...prev,
              submit: `Încărcarea imaginii "${img.name}" a eșuat: ${uploadError.message}`,
            }));
            setIsSubmitting(false);
            return;
          }

          const { data: publicUrlData } = supabase.storage
            .from(IMAGES_BUCKET)
            .getPublicUrl(path);

          finalUrls.push(publicUrlData.publicUrl);
        }
      }

      // ÎNCĂRCARE SCHEMĂ ELECTRONICĂ
      let finalDiagramUrl = diagramUrl;
      if (diagramFile) {
        const ext = diagramFile.name.split(".").pop() || "jpg";
        const path = `${user.id}/diagrams/${Date.now()}-${Math.random().toString(36).slice(2)}.${ext}`;

        const { error: uploadError } = await supabase.storage
          .from(IMAGES_BUCKET)
          .upload(path, diagramFile, {
            contentType: diagramFile.type,
            cacheControl: "3600",
            upsert: false,
          });

        if (uploadError) {
          setErrors(prev => ({ ...prev, submit: `Încărcarea diagramei a eșuat: ${uploadError.message}` }));
          setIsSubmitting(false);
          return;
        }

        const { data: publicUrlData } = supabase.storage
          .from(IMAGES_BUCKET)
          .getPublicUrl(path);

        finalDiagramUrl = publicUrlData.publicUrl;
      }

      // ÎNCĂRCARE ATAȘAMENTE FIȘIERE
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
          const { error: uploadError } = await supabase.storage
            .from(ATTACHMENTS_BUCKET)
            .upload(path, att.file, {
              cacheControl: "3600",
              upsert: false,
            });

          if (uploadError) {
            setErrors(prev => ({ ...prev, submit: `Încărcarea atașamentului "${att.name}" a eșuat: ${uploadError.message}` }));
            setIsSubmitting(false);
            return;
          }

          const { data: publicUrlData } = supabase.storage
            .from(ATTACHMENTS_BUCKET)
            .getPublicUrl(path);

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

      // Pregătire date tabel custom
      const filteredRows = tableRows.filter(row => 
        Object.values(row).some(val => val.trim() !== "")
      );
      const customTablesData = {
        columns: tableColumns,
        rows: filteredRows
      };

      // Trimitem acțiunea de UPDATE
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
          tools,
          languages,
          libraries,
          links,
          code: code.trim() || null,
          diagram_url: finalDiagramUrl,
          custom_tables: customTablesData,
          attachments: finalAttachments,
        })
        .eq("id", params.id);

      if (error) {
        setErrors((prev) => ({ ...prev, submit: `Salvarea datelor a eșuat: ${error.message}` }));
        setIsSubmitting(false);
        return;
      }

      setSuccess(true);
      
      setTimeout(() => {
        window.location.href = `/projects/${params.id}`;
      }, 800);

    } catch (err: any) {
      setErrors((prev) => ({ ...prev, submit: `Eroare neșteptată: ${err.message}` }));
    } finally {
      setIsSubmitting(false);
    }
  }

  const handleDelete = async () => {
    const confirmDelete = window.confirm(
      "Sigur vrei să ștergi definitiv acest proiect? Toate fișierele atașate și imaginile vor fi eliminate complet."
    );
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

      if (diagramUrl) {
        const diagramParts = diagramUrl.split(`${IMAGES_BUCKET}/`);
        if (diagramParts.length > 1) {
          await supabase.storage.from(IMAGES_BUCKET).remove([diagramParts[1]]);
        }
      }

      if (attachments && attachments.length > 0) {
        const attachmentPathsToDelete = attachments
          .filter((att) => !att.isNew && att.url)
          .map((att) => {
            const parts = att.url!.split(`${ATTACHMENTS_BUCKET}/`);
            return parts.length > 1 ? parts[1] : null;
          })
          .filter((path): path is string => path !== null);

        if (attachmentPathsToDelete.length > 0) {
          await supabase.storage.from(ATTACHMENTS_BUCKET).remove(attachmentPathsToDelete);
        }
      }

      const { error } = await supabase
        .from("projects")
        .delete()
        .eq("id", params.id);

      if (error) throw error;

      alert("Proiectul a fost șters cu succes!");
      router.push("/projects");
      router.refresh();

    } catch (err: any) {
      console.error("Eroare la ștergerea proiectului:", err.message);
      setErrors((prev) => ({
        ...prev,
        submit: `Nu s-a putut șterge proiectul: ${err.message}`,
      }));
    } finally {
      setIsDeleting(false);
    }
  };

  if (isLoading) {
    return (
      <>
        <Navbar />
        <div className="mx-auto max-w-4xl px-6 py-24 animate-pulse">
          <div className="h-8 w-1/3 rounded bg-gray-100 mb-6" />
          <div className="h-64 w-full rounded-2xl bg-gray-100" />
        </div>
      </>
    );
  }

  return (
    <>
      <Navbar />

      <main className="min-h-screen bg-white py-14">
        <div className="mx-auto max-w-4xl px-6 lg:px-8">
          <Link
            href={`/projects/${params.id}`}
            className="mb-8 inline-flex items-center gap-1.5 text-sm font-medium text-gray-500 transition hover:text-gray-900"
          >
            <ArrowLeft className="h-4 w-4" />
            Înapoi la proiect
          </Link>

          <form
            onSubmit={handleSubmit}
            className="rounded-2xl border border-gray-200 bg-white p-8 shadow-sm sm:p-10"
          >
            <div className="mb-10">
              <h2 className="text-xl font-semibold text-gray-900">Editează proiectul</h2>
              <p className="mt-2 text-sm leading-relaxed text-gray-500">
                Modifică detaliile de mai jos. Câmpurile marcate cu{" "}
                <span className="text-gray-900">*</span> sunt obligatorii.
              </p>
            </div>

            <div className="flex flex-col gap-10">
              {/* Images upload & view area */}
              <div>
                <FieldLabel required>Imagini proiect</FieldLabel>
                <p className="mb-3 text-sm text-gray-500">
                  Prima imagine rămâne cea principală. Poți adăuga fotografii noi sau le poți elimina pe cele curente.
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
                  className={`flex cursor-pointer flex-col items-center justify-center rounded-2xl border-2 border-dashed px-6 py-12 text-center transition ${
                    isDraggingOver
                      ? "border-gray-400 bg-gray-50"
                      : errors.images
                      ? "border-red-300 bg-red-50/40"
                      : "border-gray-200 bg-gray-50 hover:border-gray-300"
                  }`}
                >
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-white shadow-sm">
                    <ImagePlus className="h-5 w-5 text-gray-400" />
                  </div>
                  <p className="mt-4 text-sm font-medium text-gray-900">
                    Trage imagini noi aici sau apasă pentru selecție
                  </p>
                  <p className="mt-1 text-xs text-gray-400">PNG, JPG sau WEBP</p>
                  <input
                    ref={fileInputRef}
                    type="file"
                    accept="image/*"
                    multiple
                    className="hidden"
                    onChange={(e) => addFiles(e.target.files)}
                  />
                </div>

                {errors.images && <p className="mt-2 text-sm text-red-600">{errors.images}</p>}

                {images.length > 0 && (
                  <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4">
                    {images.map((img, i) => (
                      <div
                        key={img.id}
                        className="group relative aspect-square overflow-hidden rounded-xl border border-gray-200 bg-gray-50"
                      >
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img src={img.url} alt="Proiect" className="h-full w-full object-cover" />
                        {i === 0 && (
                          <span className="absolute left-2 top-2 rounded-md bg-gray-900/80 px-2 py-0.5 text-[10px] font-medium text-white">
                            Principală
                          </span>
                        )}
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            removeImage(img.id);
                          }}
                          className="absolute right-2 top-2 flex h-7 w-7 items-center justify-center rounded-full bg-white/90 text-gray-700 opacity-0 shadow-sm transition group-hover:opacity-100 hover:bg-white"
                        >
                          <X className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* Title */}
              <div>
                <FieldLabel required htmlFor="project-title">
                  Titlu proiect
                </FieldLabel>
                <input
                  id="project-title"
                  type="text"
                  value={title}
                  onChange={(e) => {
                    setTitle(e.target.value);
                    if (e.target.value.trim()) setErrors((prev) => ({ ...prev, title: undefined }));
                  }}
                  className={`w-full rounded-xl border bg-white px-4 py-3 text-sm text-gray-900 placeholder:text-gray-400/80 outline-none transition focus:border-gray-400 ${
                    errors.title ? "border-red-300" : "border-gray-200"
                  }`}
                />
                {errors.title && <p className="mt-2 text-sm text-red-600">{errors.title}</p>}
              </div>

              {/* Description */}
              <div>
                <FieldLabel required htmlFor="project-description">
                  Descriere scurtă
                </FieldLabel>
                <textarea
                  id="project-description"
                  value={description}
                  maxLength={descriptionMax}
                  onChange={(e) => {
                    setDescription(e.target.value);
                    if (e.target.value.trim()) setErrors((prev) => ({ ...prev, description: undefined }));
                  }}
                  rows={3}
                  className={`w-full resize-none rounded-xl border bg-white px-4 py-3 text-sm text-gray-900 placeholder:text-gray-400/80 outline-none transition focus:border-gray-400 ${
                    errors.description ? "border-red-300" : "border-gray-200"
                  }`}
                />
                <div className="mt-2 flex items-center justify-between">
                  {errors.description ? <p className="text-sm text-red-600">{errors.description}</p> : <span />}
                  <span className="text-xs text-gray-400">
                    {description.length}/{descriptionMax}
                  </span>
                </div>
              </div>

              {/* SCHEMA ELECTRONICĂ */}
              <div>
                <FieldLabel icon={ImagePlus}>Schemă Electronică / Diagramă</FieldLabel>
                <p className="mb-3 text-xs text-gray-500">Uploadează schema de conexiuni electronice (Fritzing, KiCAD snapshot etc.).</p>
                
                <div className="flex flex-col gap-4">
                  <div className="flex items-center gap-3">
                    <button
                      type="button"
                      onClick={() => diagramInputRef.current?.click()}
                      className="inline-flex items-center gap-1.5 rounded-xl border border-gray-200 bg-white px-4 py-2.5 text-xs font-semibold text-gray-700 shadow-sm transition hover:border-gray-300 hover:text-gray-900"
                    >
                      <ImagePlus className="h-4 w-4 text-gray-400" />
                      Alege Diagramă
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
                        className="text-xs font-medium text-red-600 hover:text-red-500 transition"
                      >
                        Elimină schema
                      </button>
                    )}
                  </div>

                  {errors.diagram && <p className="text-sm text-red-600">{errors.diagram}</p>}

                  {diagramPreview && (
                    <div className="relative max-w-lg aspect-video rounded-xl border border-gray-200 bg-gray-50 overflow-hidden group">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img src={diagramPreview} alt="Diagramă" className="h-full w-full object-contain" />
                    </div>
                  )}
                </div>
              </div>

              {/* TABEL DATE SPECIFICAȚII */}
              <div>
                <FieldLabel icon={Table}>Tabel Date Specificații (Până la 50 de coloane)</FieldLabel>
                <p className="mb-3 text-xs text-gray-500">Creează un tabel structurat pentru pini, consumuri sau mapări custom.</p>
                
                <div className="flex gap-2 mb-4 max-w-md">
                  <input
                    type="text"
                    value={newColName}
                    onChange={(e) => setNewColName(e.target.value)}
                    placeholder="Nume coloană nouă (ex: Tensiune, Pin)"
                    className="w-full rounded-xl border border-gray-300 bg-white px-4 py-2.5 text-sm text-gray-900 placeholder:text-gray-400 outline-none transition focus:border-gray-500 focus:ring-1 focus:ring-gray-500"
                  />
                  <button type="button" onClick={addColumn} className="rounded-xl bg-gray-900 px-4 py-2.5 text-xs font-medium text-white hover:bg-gray-800 shrink-0 shadow-sm transition">
                    + Coloană
                  </button>
                </div>

                <div className="overflow-x-auto rounded-xl border border-gray-200 bg-gray-50">
                  <table className="w-full border-collapse text-left text-sm">
                    <thead>
                      <tr className="border-b border-gray-200 bg-gray-100/80">
                        {tableColumns.map(col => (
                          <th key={col} className="p-3 font-semibold text-gray-800 min-w-[160px]">
                            <div className="flex items-center justify-between gap-2">
                              <span className="truncate">{col}</span>
                              <button type="button" onClick={() => removeColumn(col)} className="text-gray-400 hover:text-red-500 transition p-0.5" title="Șterge coloana">
                                <X className="h-3.5 w-3.5" />
                              </button>
                            </div>
                          </th>
                        ))}
                        <th className="p-3 w-12 bg-gray-100/50"></th>
                      </tr>
                    </thead>
                    <tbody>
                      {tableRows.map((row, rowIndex) => (
                        <tr key={rowIndex} className="border-b border-gray-100 bg-white last:border-0 hover:bg-gray-50/50 transition">
                          {tableColumns.map(col => (
                            <td key={col} className="p-2">
                              <input
                                type="text"
                                value={row[col] || ""}
                                onChange={(e) => updateRowValue(rowIndex, col, e.target.value)}
                                placeholder="Adaugă valoare..."
                                className="w-full border border-gray-200 rounded-lg bg-white px-3 py-1.5 text-sm text-gray-900 placeholder:text-gray-400/80 shadow-sm outline-none transition focus:border-gray-400 focus:bg-white"
                              />
                            </td>
                          ))}
                          <td className="p-2 text-center">
                            <button type="button" onClick={() => removeRow(rowIndex)} className="text-gray-400 hover:text-red-500 transition p-1.5 rounded-lg hover:bg-red-50" title="Șterge rândul">
                              <Trash2 className="h-4 w-4" />
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
                <button type="button" onClick={addRow} className="mt-3 inline-flex items-center gap-1 text-xs font-semibold text-gray-900 underline underline-offset-4 hover:text-gray-600 transition">
                  + Adaugă rând nou
                </button>
              </div>

              {/* ATAȘAMENTE */}
              <div>
                <FieldLabel icon={Paperclip}>Atașamente cod complet / Arhivă proiect</FieldLabel>
                <p className="mb-3 text-xs text-gray-500">Poți încărca fișiere Gerber, binare, cod zipuit sau designuri 3D (Max. 150MB).</p>
                
                <div className="flex flex-col gap-3">
                  <div className="flex items-center gap-3">
                    <button
                      type="button"
                      onClick={() => attachmentInputRef.current?.click()}
                      className="inline-flex items-center gap-1.5 rounded-xl border border-gray-200 bg-white px-4 py-2.5 text-xs font-semibold text-gray-700 shadow-sm transition hover:border-gray-300 hover:text-gray-900"
                    >
                      <Paperclip className="h-4 w-4 text-gray-400" />
                      Atașează fișiere
                    </button>
                    <input
                      ref={attachmentInputRef}
                      type="file"
                      multiple
                      className="hidden"
                      onChange={handleAttachmentSelect}
                    />
                  </div>

                  {errors.attachments && <p className="text-sm text-red-600">{errors.attachments}</p>}

                  {attachments.length > 0 && (
                    <div className="grid grid-cols-1 gap-2 max-w-xl">
                      {attachments.map(att => (
                        <div key={att.id} className="flex items-center justify-between rounded-xl border border-gray-200 bg-white p-3 shadow-xs">
                          <div className="flex items-center gap-2 truncate">
                            <Paperclip className="h-4 w-4 text-gray-400 shrink-0" />
                            <span className="text-sm font-medium text-gray-900 truncate">{att.name}</span>
                            <span className="text-xs text-gray-400">({att.size})</span>
                          </div>
                          <button
                            type="button"
                            onClick={() => removeAttachment(att.id)}
                            className="text-gray-400 hover:text-red-500 transition p-1"
                          >
                            <X className="h-4 w-4" />
                          </button>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>

              <div className="h-px bg-gray-100" />
              <p className="-mb-4 text-xs font-medium uppercase tracking-wide text-gray-400">
                Detalii opționale
              </p>

              {/* Category & Difficulty */}
              <div className="grid grid-cols-1 gap-8 sm:grid-cols-2">
                <div>
                  <FieldLabel icon={Tag}>Categorie</FieldLabel>
                  <div className="flex flex-wrap gap-2">
                    {CATEGORIES.map((cat) => {
                      const active = category === cat;
                      return (
                        <button
                          key={cat}
                          type="button"
                          onClick={() => setCategory(active ? null : cat)}
                          className={`inline-flex items-center gap-1.5 rounded-lg border px-3.5 py-2 text-sm font-medium transition ${
                            active
                              ? "border-gray-900 bg-gray-900 text-white"
                              : "border-gray-200 bg-white text-gray-600 hover:border-gray-300 hover:text-gray-900"
                          }`}
                        >
                          {active && <Check className="h-3.5 w-3.5" />}
                          {cat}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div>
                  <FieldLabel icon={Gauge}>Dificultate</FieldLabel>
                  <div className="flex flex-wrap gap-2">
                    {DIFFICULTIES.map((level) => {
                      const active = difficulty === level;
                      return (
                        <button
                          key={level}
                          type="button"
                          onClick={() => setDifficulty(active ? null : (level as Difficulty))}
                          className={`inline-flex items-center gap-1.5 rounded-lg border px-3.5 py-2 text-sm font-medium transition ${
                            active
                              ? "border-gray-900 bg-gray-900 text-white"
                              : "border-gray-200 bg-white text-gray-600 hover:border-gray-300 hover:text-gray-900"
                          }`}
                        >
                          {active && <Check className="h-3.5 w-3.5" />}
                          {level}
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>

              {/* Duration */}
              <div>
                <FieldLabel icon={Clock} htmlFor="project-duration">
                  Timp de lucru
                </FieldLabel>
                <input
                  id="project-duration"
                  type="text"
                  value={duration}
                  onChange={(e) => setDuration(e.target.value)}
                  placeholder="ex: 3 ore, 2 zile"
                  className="w-full max-w-sm rounded-xl border border-gray-200 bg-white px-4 py-3 text-sm text-gray-900 placeholder:text-gray-400/80 outline-none transition focus:border-gray-400"
                />
              </div>

              {/* Tag / Chip Inputs */}
              <div>
                <FieldLabel icon={Wrench}>Ustensile și materiale folosite</FieldLabel>
                <ChipListInput
                  values={materials}
                  onAdd={(v) => setMaterials((prev) => [...prev, v])}
                  onRemove={(i) => setMaterials((prev) => prev.filter((_, idx) => idx !== i))}
                  placeholder="Apasă enter sau butonul adaugă..."
                />
              </div>

              <div>
                <FieldLabel icon={Cpu}>Componente electronice</FieldLabel>
                <ChipListInput
                  values={electronicComponents}
                  onAdd={(v) => setElectronicComponents((prev) => [...prev, v])}
                  onRemove={(i) => setElectronicComponents((prev) => prev.filter((_, idx) => idx !== i))}
                  placeholder="ex: ESP32, OLED..."
                />
              </div>

              <div>
                <FieldLabel icon={Wrench}>Unelte</FieldLabel>
                <ChipListInput
                  values={tools}
                  onAdd={(v) => setTools((prev) => [...prev, v])}
                  onRemove={(i) => setTools((prev) => prev.filter((_, idx) => idx !== i))}
                  placeholder="ex: letcon, multimetru..."
                />
              </div>

              <div>
                <FieldLabel icon={Languages}>Limbaje</FieldLabel>
                <ChipListInput
                  values={languages}
                  onAdd={(v) => setLanguages((prev) => [...prev, v])}
                  onRemove={(i) => setLanguages((prev) => prev.filter((_, idx) => idx !== i))}
                  placeholder="ex: C++, Python..."
                />
              </div>

              <div>
                <FieldLabel icon={Library}>Biblioteci</FieldLabel>
                <ChipListInput
                  values={libraries}
                  onAdd={(v) => setLibraries((prev) => [...prev, v])}
                  onRemove={(i) => setLibraries((prev) => prev.filter((_, idx) => idx !== i))}
                  placeholder="ex: WiFi.h..."
                />
              </div>

              {/* Links */}
              <div>
                <FieldLabel icon={Link2}>Linkuri</FieldLabel>
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  <input
                    type="url"
                    value={linkGithub}
                    onChange={(e) => setLinkGithub(e.target.value)}
                    placeholder="Link GitHub"
                    className="w-full rounded-xl border border-gray-200 bg-white px-4 py-3 text-sm text-gray-900 placeholder:text-gray-400/80 outline-none transition focus:border-gray-400"
                  />
                  <input
                    type="url"
                    value={linkYoutube}
                    onChange={(e) => setLinkYoutube(e.target.value)}
                    placeholder="Link YouTube"
                    className="w-full rounded-xl border border-gray-200 bg-white px-4 py-3 text-sm text-gray-900 placeholder:text-gray-400/80 outline-none transition focus:border-gray-400"
                  />
                  <input
                    type="url"
                    value={linkWebsite}
                    onChange={(e) => setLinkWebsite(e.target.value)}
                    placeholder="Website"
                    className="w-full rounded-xl border border-gray-200 bg-white px-4 py-3 text-sm text-gray-900 placeholder:text-gray-400/80 outline-none transition focus:border-gray-400"
                  />
                  <input
                    type="url"
                    value={linkDocs}
                    onChange={(e) => setLinkDocs(e.target.value)}
                    placeholder="Documentație"
                    className="w-full rounded-xl border border-gray-200 bg-white px-4 py-3 text-sm text-gray-900 placeholder:text-gray-400/80 outline-none transition focus:border-gray-400"
                  />
                </div>
              </div>

              {/* Source code */}
              <div>
                <FieldLabel icon={Code2} htmlFor="project-code">
                  Cod sursă
                </FieldLabel>
                <textarea
                  id="project-code"
                  value={code}
                  onChange={(e) => setCode(e.target.value)}
                  rows={6}
                  className="w-full resize-y rounded-xl border border-gray-200 bg-gray-50 px-4 py-3 font-mono text-sm text-gray-900 placeholder:text-gray-400/80 outline-none transition focus:border-gray-400"
                />
              </div>
            </div>

            {/* Actions subform */}
            <div className="mt-10 flex flex-col-reverse items-center gap-3 border-t border-gray-100 pt-8 sm:flex-row sm:justify-end">
              {errors.submit && <span className="mr-auto text-sm font-medium text-red-600">{errors.submit}</span>}
              {success && (
                <span className="mr-auto inline-flex items-center gap-2 text-sm font-medium text-emerald-600">
                  <Check className="h-4 w-4" />
                  Modificările au fost salvate cu succes!
                </span>
              )}
              <Link
                href={`/projects/${params.id}`}
                className="w-full text-center rounded-xl border border-gray-200 bg-white px-5 py-2.5 text-sm font-medium text-gray-700 transition hover:border-gray-300 hover:text-gray-900 sm:w-auto"
              >
                Anulează
              </Link>
              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full rounded-xl bg-gray-900 px-5 py-2.5 text-sm font-medium text-white shadow-sm transition hover:bg-gray-800 hover:shadow-md disabled:opacity-60 sm:w-auto"
              >
                {isSubmitting ? "Se salvează..." : "Salvează modificările"}
              </button>
            </div>
          </form>
          {/* Zona de Pericol pentru ștergerea proiectului */}
          <div className="mt-8 rounded-2xl border border-red-200 bg-red-50/50 p-6 sm:p-8">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <h3 className="text-base font-semibold text-red-900">Zonă de pericol</h3>
                <p className="mt-1 text-sm text-red-600">
                  Odată ce ștergi acest proiect, toate fișierele atașate, codul sursă și imaginile sale vor fi eliminate definitiv.
                </p>
              </div>
              <button
                type="button"
                onClick={handleDelete}
                disabled={isDeleting}
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-red-600 px-5 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-red-700 disabled:opacity-50 shrink-0"
              >
                <Trash2 className="h-4 w-4" />
                {isDeleting ? "Se șterge..." : "Șterge definitiv proiectul"}
              </button>
            </div>
          </div>
        </div>
      </main>
    </>
  );
}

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
  const [input, setInput] = useState("");

  function submit() {
    const value = input.trim();
    if (!value) return;
    onAdd(value);
    setInput("");
  }

  return (
    <div>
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
          className="w-full rounded-xl border border-gray-200 bg-white px-4 py-3 text-sm text-gray-900 placeholder:text-gray-400 outline-none transition focus:border-gray-400"
        />
        <button
          type="button"
          onClick={submit}
          className="shrink-0 rounded-xl border border-gray-200 bg-white px-4 text-sm font-medium text-gray-700 transition hover:border-gray-300 hover:text-gray-900"
        >
          Adaugă
        </button>
      </div>

      {values.length > 0 && (
        <div className="mt-3 flex flex-wrap gap-2">
          {values.map((value, index) => (
            <span
              key={`${value}-${index}`}
              className="inline-flex items-center gap-2 rounded-lg border border-gray-200 bg-gray-50 py-1.5 pl-3 pr-2 text-sm text-gray-700"
            >
              {value}
              <button
                type="button"
                onClick={() => onRemove(index)}
                className="flex h-4 w-4 items-center justify-center rounded-full text-gray-400 transition hover:text-gray-700"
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
  return (
    <label htmlFor={htmlFor} className="mb-2 flex items-center gap-1.5 text-sm font-medium text-gray-900">
      {Icon && <Icon className="h-4 w-4 text-gray-400" />}
      {children}
      {required && <span className="text-gray-900">*</span>}
      {!required && <span className="ml-1 text-xs font-normal text-gray-400">(opțional)</span>}
    </label>
  );
}