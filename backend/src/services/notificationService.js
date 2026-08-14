/**
 * Sahibkara bildiriş göndərən servis.
 *
 * MVP versiyasında console.log ilə simulyasiya edir - demo videoda
 * bunun real işlədiyini göstərmək üçün konsol çıxışı kifayətdir.
 *
 * Production/stretch goal: Nodemailer (email) və ya Slack Incoming
 * Webhook ilə əvəz edilə bilər - interfeys dəyişmir.
 */
export async function sendOwnerNotification(payload) {
  const timestamp = new Date().toISOString();

  console.log("=".repeat(50));
  console.log(`🔔 [SAHİBKARA BİLDİRİŞ] ${timestamp}`);
  console.log(JSON.stringify(payload, null, 2));
  console.log("=".repeat(50));

  // TODO (stretch goal): real email/Slack inteqrasiyası
  // Nümunə struktur (Nodemailer istifadə edərkən):
  //
  // await transporter.sendMail({
  //   to: process.env.NOTIFICATION_EMAIL,
  //   subject: `Yeni sifariş: ${payload.orderId}`,
  //   text: JSON.stringify(payload, null, 2),
  // });

  return true;
}
