
import { Lead } from '../types';

/**
 * Notifica automatica al cliente tramite EmailJS
 * Se l'email o la configurazione mancano, il sistema ignora l'invio in silenzio.
 */
export const sendEmailAutoResponder = async (lead: Lead) => {
  const serviceId = (process.env as any).EMAILJS_SERVICE_ID;
  const templateId = (process.env as any).EMAILJS_TEMPLATE_ID;
  const publicKey = (process.env as any).EMAILJS_PUBLIC_KEY;

  // Controllo robusto: se le chiavi sono assenti, undefined o stringhe vuote
  if (!serviceId || !templateId || !publicKey || !lead.email || serviceId === "" || templateId === "") {
    return; 
  }

  try {
    await fetch('https://api.emailjs.com/api/v1.0/email/send', {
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
  } catch (error) {
    // Silenzioso in produzione per non disturbare l'UX
    console.debug("Email non inviata.");
  }
};

/**
 * Notifica istantanea al titolare tramite Telegram
 */
export const sendOwnerNotification = async (lead: Lead) => {
  const botToken = (process.env as any).TELEGRAM_BOT_TOKEN;
  const chatId = (process.env as any).TELEGRAM_CHAT_ID;

  if (!botToken || !chatId || botToken === "") {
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
    await fetch(`https://api.telegram.org/bot${botToken}/sendMessage`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        chat_id: chatId,
        text: message,
        parse_mode: 'Markdown'
      })
    });
  } catch (error) {
    console.debug("Telegram non inviato.");
  }
};
