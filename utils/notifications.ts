
import { Lead } from '../types';

/**
 * Notifica automatica al cliente tramite EmailJS
 * Se l'email manca, il sistema ignora l'invio senza errori.
 */
export const sendEmailAutoResponder = async (lead: Lead) => {
  const serviceId = (process.env as any).EMAILJS_SERVICE_ID;
  const templateId = (process.env as any).EMAILJS_TEMPLATE_ID;
  const publicKey = (process.env as any).EMAILJS_PUBLIC_KEY;

  // Se mancano le chiavi o l'email del cliente, usciamo senza loggare errori critici
  if (!serviceId || !templateId || !publicKey || !lead.email) {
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

    if (!response.ok) throw new Error("EmailJS Response Error");
    console.debug("Auto-responder inviato a: " + lead.email);
  } catch (error) {
    console.error("Notifica Email fallita:", error);
  }
};

/**
 * Notifica istantanea al titolare tramite Telegram
 */
export const sendOwnerNotification = async (lead: Lead) => {
  const botToken = (process.env as any).TELEGRAM_BOT_TOKEN;
  const chatId = (process.env as any).TELEGRAM_CHAT_ID;

  if (!botToken || !chatId) {
    return;
  }

  const message = `
🔔 *NUOVO LEAD PORTALE*
👤 Cliente: ${lead.customerName}
📞 Tel: ${lead.phoneNumber}
📧 Email: ${lead.email || 'Non fornita'}
🛠 Servizio: ${lead.serviceType}
📝 Richiesta: ${lead.details}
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

    if (!response.ok) throw new Error("Telegram API Error");
    console.debug("Notifica Telegram inviata al titolare.");
  } catch (error) {
    console.error("Notifica Telegram fallita:", error);
  }
};
