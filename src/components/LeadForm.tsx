import { t, useLanguage } from '../i18n/language';
import { useState, type FormEvent } from "react";
import { Link } from "react-router-dom";
import { ctaCopy } from "../data/site";
import { isApiConfigured } from "../lib/api";
import { notifyAdmin } from "../lib/notify";
/** On-site applications. Full text is stored only on the RU backend. */
export const LEAD_FORM_ENABLED: boolean = true;
const CONTACT_METHODS = ["Telegram", "ВКонтакте", "MAX"] as const;
const SERVICES = [
    "Создание сайтов",
    "Приложения и цифровые сервисы",
    "AI-изображения для бизнеса",
    "Рекламные и AI-ролики",
    "Контент для социальных сетей",
    "Поддержка и развитие сайтов",
    "Другая задача",
] as const;
type Status = "idle" | "sending" | "done";
export function LeadForm({ onSent }: {
    onSent?: () => void;
} = {}) {
    useLanguage();
    const [name, setName] = useState("");
    const [contactMethod, setContactMethod] = useState<(typeof CONTACT_METHODS)[number]>("Telegram");
    const [contactHandle, setContactHandle] = useState("");
    const [service, setService] = useState<(typeof SERVICES)[number]>(SERVICES[0]);
    const [task, setTask] = useState("");
    const [consent, setConsent] = useState(false);
    const [website, setWebsite] = useState("");
    const [status, setStatus] = useState<Status>("idle");
    const [error, setError] = useState("");
    const canSubmit = consent && status !== "sending";
    if (!LEAD_FORM_ENABLED)
        return null;
    async function onSubmit(event: FormEvent<HTMLFormElement>) {
        event.preventDefault();
        setError("");
        if (!LEAD_FORM_ENABLED)
            return;
        if (!consent) {
            setError("Отметьте согласие на обработку персональных данных.");
            return;
        }
        const fields = [
            { name: "name", value: name.trim(), min: 2, max: 100, message: "Укажите имя — от 2 до 100 символов." },
            { name: "contactHandle", value: contactHandle.trim(), min: 2, max: 200, message: "Укажите ник или ссылку для связи — от 2 до 200 символов." },
            { name: "task", value: task.trim(), min: 5, max: 4000, message: "Опишите задачу — от 5 до 4000 символов. Например: «Нужен сайт для салона»." },
        ];
        const invalid = fields.find((field) => field.value.length < field.min || field.value.length > field.max);
        if (invalid) {
            setError(invalid.message);
            const input = event.currentTarget.elements.namedItem(invalid.name);
            if (input instanceof HTMLElement)
                input.focus();
            return;
        }
        if (!isApiConfigured()) {
            setError("Сервер заявок сейчас недоступен. Попробуйте ещё раз чуть позже.");
            return;
        }
        setStatus("sending");
        const ok = await notifyAdmin({
            name: name.trim(),
            contact: `${contactMethod}: ${contactHandle.trim()}`,
            contactMethod,
            contactHandle: contactHandle.trim(),
            service,
            task: task.trim(),
            consent: true,
            website,
        });
        if (!ok) {
            setStatus("idle");
            setError("Не удалось отправить заявку. Попробуйте ещё раз.");
            return;
        }
        setStatus("done");
        setName("");
        setContactHandle("");
        setTask("");
        setConsent(false);
        setWebsite("");
        onSent?.();
    }
    if (status === "done") {
        return (<div className="cta-card cta-receipt" role="status">
        <p className="cta-channels-label">{t("\u0417\u0430\u044F\u0432\u043A\u0430 \u043E\u0442\u043F\u0440\u0430\u0432\u043B\u0435\u043D\u0430")}</p>
        <p className="cta-sent-note">{t(ctaCopy.success)}</p>
      </div>);
    }
    return (<form className="cta-card cta-form" onSubmit={onSubmit}>
      <div className="cta-fields-row">
        <label className="cta-field">
          <span className="cta-field-label">{t(ctaCopy.fields.name.label)}</span>
          <span className="cta-input-wrap">
            <span className="cta-input-icon" aria-hidden="true">
              ✎
            </span>
            <input name="name" autoComplete="name" required minLength={2} maxLength={100} placeholder={t(ctaCopy.fields.name.placeholder)} value={name} onChange={(e) => setName(e.target.value)}/>
          </span>
        </label>

        <label className="cta-field">
          <span className="cta-field-label">{t(ctaCopy.fields.contactMethod.label)}</span>
          <span className="cta-input-wrap">
            <span className="cta-input-icon" aria-hidden="true">
              ✈
            </span>
            <select name="contactMethod" required value={contactMethod} onChange={(e) => setContactMethod(e.target.value as (typeof CONTACT_METHODS)[number])}>
              {t(CONTACT_METHODS.map((method) => (<option key={method} value={method}>
                  {t(method)}
                </option>)))}
            </select>
          </span>
        </label>
      </div>

      <label className="cta-field">
        <span className="cta-field-label">{t(ctaCopy.fields.contactHandle.label)}</span>
        <span className="cta-input-wrap">
          <span className="cta-input-icon" aria-hidden="true">
            @
          </span>
          <input name="contactHandle" autoComplete="username" required minLength={2} maxLength={200} placeholder={t(ctaCopy.fields.contactHandle.placeholder)} value={contactHandle} onChange={(e) => setContactHandle(e.target.value)}/>
        </span>
      </label>

      <label className="cta-field">
        <span className="cta-field-label">{t(ctaCopy.fields.service.label)}</span>
        <span className="cta-input-wrap">
          <span className="cta-input-icon" aria-hidden="true">
            ◆
          </span>
          <select name="service" required value={service} onChange={(e) => setService(e.target.value as (typeof SERVICES)[number])}>
            {t(SERVICES.map((item) => (<option key={item} value={item}>
                {t(item)}
              </option>)))}
          </select>
        </span>
      </label>

      <label className="cta-field">
        <span className="cta-field-label">{t(ctaCopy.fields.task.label)}{t(" (\u043C\u0438\u043D\u0438\u043C\u0443\u043C 5 \u0441\u0438\u043C\u0432\u043E\u043B\u043E\u0432)")}</span>
        <span className="cta-input-wrap cta-input-wrap--area">
          <span className="cta-input-icon" aria-hidden="true">
            ▤
          </span>
          <textarea name="task" required minLength={5} maxLength={4000} placeholder={t(ctaCopy.fields.task.placeholder)} value={task} onChange={(e) => setTask(e.target.value)}/>
        </span>
      </label>

      {/* Honeypot — bots fill this; humans never see it */}
      <div className="cta-honeypot" aria-hidden="true" hidden>
        <label>{t(" \u0421\u0430\u0439\u0442 ")}<input name="website" tabIndex={-1} autoComplete="off" value={website} onChange={(e) => setWebsite(e.target.value)}/>
        </label>
      </div>

      <label className="cta-agree">
        <input type="checkbox" name="consent" checked={consent} onChange={(e) => setConsent(e.target.checked)}/>
        <span>{t(" \u0421\u043E\u0433\u043B\u0430\u0441\u0435\u043D(\u043D\u0430) \u043D\u0430")}{t(" ")}
          <Link to="/consent" target="_blank" rel="noreferrer">{t(" \u043E\u0431\u0440\u0430\u0431\u043E\u0442\u043A\u0443 \u043F\u0435\u0440\u0441\u043E\u043D\u0430\u043B\u044C\u043D\u044B\u0445 \u0434\u0430\u043D\u043D\u044B\u0445 ")}</Link>
        </span>
      </label>

      {t(error ? <p className="cta-form-error" role="alert">{t(error)}</p> : null)}

      <button className="cta-submit" type="submit" disabled={!canSubmit}>
        <span>{t(status === "sending" ? "Отправка…" : ctaCopy.submit)}</span>
        <span className="cta-submit-arrow" aria-hidden="true">
          →
        </span>
      </button>
    </form>);
}
