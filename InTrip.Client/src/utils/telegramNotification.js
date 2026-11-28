export async function sendTelegramNotification(bookingData) {
  const botToken = import.meta.env.VITE_TELEGRAM_BOT_TOKEN;
  const chatId = import.meta.env.VITE_TELEGRAM_CHAT_ID;

  if (!botToken || !chatId) {
    return;
  }

  const cleanPhone = (bookingData.customerPhone || '').replace(/[^0-9]/g, '');
  const waLink = cleanPhone.startsWith('0') 
    ? `https://wa.me/2${cleanPhone}` 
    : `https://wa.me/${cleanPhone}`;

  const text = `🌟 <b>طلب حجز جديد - Joura Travel</b> ✈️
━━━━━━━━━━━━━━━━━━
📌 <b>بيانات الطلب:</b>
• <b>الخدمة / الرحلة:</b> ${bookingData.tripTitle || 'طلب جديد'}
• <b>تاريخ السفر:</b> ${bookingData.travelDate || 'حسب المتاح'}
• <b>عدد الأفراد:</b> ${bookingData.peopleCount || 1} فرد
• <b>الفندق / الإقامة:</b> ${bookingData.selectedHotel || 'الفندق الأساسي'}
• <b>حجز كابلز / متزوجين:</b> ${bookingData.isCouples ? 'نعم' : 'لا'}

👤 <b>بيانات العميل للتواصل الفوري:</b>
• <b>الاسم:</b> ${bookingData.customerName}
• <b>الهاتف:</b> <a href="tel:${bookingData.customerPhone}">${bookingData.customerPhone}</a>
• <b>البريد:</b> ${bookingData.customerEmail || 'غير متوفر'}
${bookingData.additionalDetails ? `• <b>ملاحظات:</b> ${bookingData.additionalDetails}\n` : ''}
💰 <b>الأسعار:</b>
• <b>المبلغ الإجمالي:</b> ${bookingData.finalTotalPrice ? bookingData.finalTotalPrice.toLocaleString() : '0'} ج.م
• <b>كود الحجز:</b> #${bookingData.bookingRef || 'JOU'}
━━━━━━━━━━━━━━━━━━
📲 <a href="${waLink}"><b>مراسلة العميل على واتساب</b></a> | 📞 <a href="tel:${bookingData.customerPhone}"><b>اتصال بالعميل</b></a>`;

  try {
    await fetch(`https://api.telegram.org/bot${botToken}/sendMessage`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        chat_id: chatId,
        text: text,
        parse_mode: 'HTML',
        disable_web_page_preview: true
      })
    });
  } catch (err) {
    console.warn('Telegram instant alert failed:', err);
  }
}
