import { useState } from "react";
import { Section } from "./components/Section";
import { Input } from "./components/Input";
import { AddButton } from "./components/AddButton";
import { ItemList } from "./components/ItemList";
import { useExperiencia } from "@/features/Experiencia/hooks/useExperiencia.js";
import { useAuth } from "@/contexts/AuthContext";
import { toast } from "sonner";

export function ExperienciaTab() {
  const { items, add, remove, loading, error } = useExperiencia();
  const { developerId } = useAuth();
  const [form, setForm] = useState({
    company: "",
    role: "",
    startDate: "",
    endDate: "",
    description: "",
  });
  const [submitting, setSubmitting] = useState(false);

  const handleAdd = async () => {
    if (!form.company.trim()) {
      toast.error("La empresa es obligatoria");
      return;
    }
    
    try {
      setSubmitting(true);
      await add({
        ...form,
        developerId,
        technologiesIds: [],
      });
      setForm({ company: "", role: "", startDate: "", endDate: "", description: "" });
      toast.success("Experiencia agregada correctamente");
    } catch (err) {
      toast.error("Error al agregar experiencia");
    } finally {
      setSubmitting(false);
    }
  };

  const handleRemove = async (id) => {
    try {
      await remove(id);
      toast.success("Experiencia eliminada");
    } catch (err) {
      toast.error("Error al eliminar experiencia");
    }
  };

  if (loading && items.length === 0) {
    return (
      <Section title="Agregar Experiencia">
        <p className="text-sm text-muted-foreground text-center py-4">Cargando...</p>
      </Section>
    );
  }

  return (
    <Section title="Agregar Experiencia">
      {error && (
        <div className="mb-4 rounded-lg bg-destructive/10 border border-destructive/20 p-3 text-sm text-destructive">
          {error}
        </div>
      )}
      
      <Input 
        placeholder="Empresa *" 
        value={form.company} 
        onChange={(v) => setForm({ ...form, company: v })} 
        disabled={submitting}
      />
      <Input 
        placeholder="Rol / Cargo" 
        value={form.role} 
        onChange={(v) => setForm({ ...form, role: v })} 
        disabled={submitting}
      />
      <div className="grid grid-cols-2 gap-3">
        <Input 
          placeholder="Fecha inicio (ej: 2022-01)" 
          value={form.startDate} 
          onChange={(v) => setForm({ ...form, startDate: v })} 
          disabled={submitting}
        />
        <Input 
          placeholder="Fecha fin (ej: 2024-06)" 
          value={form.endDate} 
          onChange={(v) => setForm({ ...form, endDate: v })} 
          disabled={submitting}
        />
      </div>
      <textarea
        placeholder="Descripción del rol"
        value={form.description}
        onChange={(e) => setForm({ ...form, description: e.target.value })}
        rows={3}
        disabled={submitting}
        className="w-full rounded-lg border border-border bg-secondary/50 px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 resize-none disabled:opacity-50 disabled:cursor-not-allowed"
      />
      <AddButton onClick={handleAdd} disabled={submitting} />
      <ItemList items={items} labelKey="role" subKey="company" onRemove={handleRemove} />
    </Section>
  );
}
