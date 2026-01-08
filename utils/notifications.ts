
import { Lead } from '../types';

/**
 * Notifica automatica al cliente tramite EmailJS (REST API)
 * Richiede: EMAILJS_SERVICE_ID, EMAILJS_TEMPLATE_ID, EMAILJS_PUBLIC_KEY
 */
export const sendEmailAutoResponder = async (lead: Lead) => {
  const serviceId = (process.env as any).EMAILJS_SERVICE_ID;
  const templateId = (process.env as any).EMAILJS_TEMPLATE_ID;
  const publicKey = (process.env as any).EMAILJS_PUBLIC_KEY;

  if (!serviceId || !templateId || !publicKey || !lead.email) {
    console.warn("EmailJS non configurato o email cliente mancante.");
    return;
  }

  try {
    const response = await fetch('https://api.emailjs.com/api/v1.0/email/send', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        service_id: serviceId,
        template_id: templateId,
        user_id: publicKey,
        template_params: {
          to_name: lead.customerName,
          to_email: lead.email,
          service_type: lead.serviceType,
          details: lead.details,
          reply_to: "giudices33@gmail.com"
        }
      })
    });

    if (!response.ok) throw new Error("Errore invio EmailJS");
    console.log("Email auto-responder inviata con successo.");
  } catch (error) {
    console.error("Fallimento EmailJS:", error);
  }
};

/**
 * Notifica istantanea al titolare tramite Telegram Bot API
 * Metodo più rapido e gratuito rispetto a Pushover.
 * Richiede: TELEGRAM_BOT_TOKEN, TELEGRAM_CHAT_ID
 */
export const sendOwnerNotification = async (lead: Lead) => {
  const botToken = (process.env as any).TELEGRAM_BOT_TOKEN;
  const chatId = (process.env as any).TELEGRAM_CHAT_ID;

  if (!botToken || !chatId) {
    console.warn("Notifiche Telegram non configurate.");
    return;
  }

  const message = `
🔔 *NUOVO LEAD ASIACAR*
👤 Cliente: ${lead.customerName}
📞 Tel: ${lead.phoneNumber}
📧 Email: ${lead.email || 'N/D'}
🛠 Servizio: ${lead.serviceType}
📝 Note: ${lead.details}
  `.trim();

  try {
    const response = await fetch(`https://api.telegram.org/bot${botToken}/sendMessage`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        chat_id: chatId,
        text: message,
        parse_mode: 'Markdown'
      })
    });

    if (!response.ok) throw new Error("Errore invio Telegram");
    console.log("Notifica Telegram inviata al titolare.");
  } catch (error) {
    console.error("Fallimento Notifica Telegram:", error);
  }
};
