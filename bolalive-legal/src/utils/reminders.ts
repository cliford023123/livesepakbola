import * as Notifications from 'expo-notifications';

/**
 * Reminder lokal sebelum kick-off.
 * Bersifat best-effort: pada Expo Go (khususnya Android SDK terbaru)
 * notifikasi bisa tidak didukung — fungsi mengembalikan false tanpa crash.
 */

const REMINDER_MINUTES_BEFORE = 15;

let handlerConfigured = false;

const ensureHandler = (): void => {
  if (handlerConfigured) return;
  handlerConfigured = true;
  try {
    Notifications.setNotificationHandler({
      handleNotification: async () => ({
        shouldShowBanner: true,
        shouldShowList: true,
        shouldPlaySound: true,
        shouldSetBadge: false,
      }),
    });
  } catch {
    // Lingkungan tanpa dukungan notifikasi — abaikan.
  }
};

export async function scheduleMatchReminder(
  matchLabel: string,
  kickoffIso: string,
): Promise<boolean> {
  try {
    ensureHandler();
    const kickoff = new Date(kickoffIso).getTime();
    const reminderAt = new Date(kickoff - REMINDER_MINUTES_BEFORE * 60 * 1000);
    if (reminderAt.getTime() <= Date.now()) return false;

    const permission = await Notifications.requestPermissionsAsync();
    if (!permission.granted) return false;

    await Notifications.scheduleNotificationAsync({
      content: {
        title: 'Pertandingan segera dimulai',
        body: `${matchLabel} kick-off dalam ${REMINDER_MINUTES_BEFORE} menit.`,
      },
      trigger: {
        type: Notifications.SchedulableTriggerInputTypes.DATE,
        date: reminderAt,
      },
    });
    return true;
  } catch {
    return false;
  }
}
