import { useTranslation } from "react-i18next";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { useState } from "react";
import { Loader2 } from "lucide-react";

const formSchema = z.object({
  name: z.string().min(2, { message: "Имя должно содержать минимум 2 символа" }),
  contactInfo: z.string().min(5, { message: "Введите корректный телефон или email" }),
  topic: z.string().min(1, { message: "Выберите тему" }),
  message: z.string().min(10, { message: "Сообщение должно содержать минимум 10 символов" }),
});

export default function ContactForm() {
  const { t } = useTranslation();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<"idle" | "success" | "error">("idle");

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
  });

  const onSubmit = async (values: z.infer<typeof formSchema>) => {
    setIsSubmitting(true);
    setSubmitStatus("idle");
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(values),
      });

      if (response.ok) {
        setSubmitStatus("success");
        reset();
      } else {
        setSubmitStatus("error");
      }
    } catch (error) {
      console.error(error);
      setSubmitStatus("error");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="bg-white p-8 rounded-3xl shadow-sm border border-slate-100">
      <h2 className="text-2xl font-bold text-slate-900 mb-6">Напишите нам</h2>
      
      {submitStatus === "success" && (
        <div className="mb-6 p-4 bg-green-50 text-green-700 rounded-xl border border-green-200">
          {t("contacts.form.success")}
        </div>
      )}
      
      {submitStatus === "error" && (
        <div className="mb-6 p-4 bg-red-50 text-red-700 rounded-xl border border-red-200">
          {t("contacts.form.error")}
        </div>
      )}

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
        <div>
          <label htmlFor="name" className="block text-sm font-medium text-slate-700 mb-2">
            {t("contacts.form.name")}
          </label>
          <input
            {...register("name")}
            id="name"
            className="w-full rounded-xl border border-slate-300 px-4 py-3 text-sm focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500 transition-colors"
            placeholder="Иван Иванов"
          />
          {errors.name && <p className="mt-2 text-sm text-red-600">{errors.name.message}</p>}
        </div>

        <div>
          <label htmlFor="contactInfo" className="block text-sm font-medium text-slate-700 mb-2">
            {t("contacts.form.contactInfo")}
          </label>
          <input
            {...register("contactInfo")}
            id="contactInfo"
            className="w-full rounded-xl border border-slate-300 px-4 py-3 text-sm focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500 transition-colors"
            placeholder="+7 (777) 000-00-00 или email@example.com"
          />
          {errors.contactInfo && <p className="mt-2 text-sm text-red-600">{errors.contactInfo.message}</p>}
        </div>

        <div>
          <label htmlFor="topic" className="block text-sm font-medium text-slate-700 mb-2">
            {t("contacts.form.topic")}
          </label>
          <select
            {...register("topic")}
            id="topic"
            className="w-full rounded-xl border border-slate-300 px-4 py-3 text-sm focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500 transition-colors bg-white"
          >
            <option value="">Выберите тему</option>
            <option value="more">{t("contacts.form.topicOptions.more")}</option>
            <option value="prayer">{t("contacts.form.topicOptions.prayer")}</option>
            <option value="smallGroup">{t("contacts.form.topicOptions.smallGroup")}</option>
          </select>
          {errors.topic && <p className="mt-2 text-sm text-red-600">{errors.topic.message}</p>}
        </div>

        <div>
          <label htmlFor="message" className="block text-sm font-medium text-slate-700 mb-2">
            {t("contacts.form.message")}
          </label>
          <textarea
            {...register("message")}
            id="message"
            rows={4}
            className="w-full rounded-xl border border-slate-300 px-4 py-3 text-sm focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500 transition-colors resize-none"
            placeholder="Ваше сообщение..."
          />
          {errors.message && <p className="mt-2 text-sm text-red-600">{errors.message.message}</p>}
        </div>

        <button
          type="submit"
          disabled={isSubmitting}
          className="w-full inline-flex h-12 items-center justify-center rounded-xl bg-blue-600 px-8 text-base font-medium text-white shadow transition-colors hover:bg-blue-700 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-blue-700 disabled:opacity-50 disabled:pointer-events-none"
        >
          {isSubmitting ? <Loader2 className="mr-2 h-5 w-5 animate-spin" /> : null}
          {t("contacts.form.submit")}
        </button>
      </form>
    </div>
  );
}
