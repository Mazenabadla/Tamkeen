import React from "react";
import Card from "../common/Card";
import Button from "../common/Button";
import "./Settings.css";

function Settings({
  settings = {},
  onChange,
  onReset,
}) {
  const currentSettings = {
    soundEnabled: settings.soundEnabled ?? false,
    showAyahReference: settings.showAyahReference ?? true,
    dailyGoal: settings.dailyGoal ?? 10,
    fontSize: settings.fontSize ?? "medium",
  };

  const updateSetting = (key, value) => {
    onChange?.({
      ...currentSettings,
      [key]: value,
    });
  };

  return (
    <section className="settings-page">
      <h2>الإعدادات</h2>
      <p className="settings-page__description">
        خصّص تجربة التدريب بما يناسبك.
      </p>

      <Card>
        <div className="settings-page__group">
          <h3>إعدادات التدريب</h3>

          <label className="settings-page__option">
            <span>تفعيل الأصوات</span>
            <input
              type="checkbox"
              checked={currentSettings.soundEnabled}
              onChange={(event) =>
                updateSetting("soundEnabled", event.target.checked)
              }
            />
          </label>

          <label className="settings-page__option">
            <span>إظهار مرجع الآية</span>
            <input
              type="checkbox"
              checked={currentSettings.showAyahReference}
              onChange={(event) =>
                updateSetting("showAyahReference", event.target.checked)
              }
            />
          </label>
        </div>
      </Card>

      <Card>
        <div className="settings-page__group">
          <h3>الهدف اليومي</h3>

          <label htmlFor="dailyGoal">عدد الأسئلة المستهدف يوميًا</label>

          <select
            id="dailyGoal"
            value={currentSettings.dailyGoal}
            onChange={(event) =>
              updateSetting("dailyGoal", Number(event.target.value))
            }
          >
            <option value={5}>5 أسئلة</option>
            <option value={10}>10 أسئلة</option>
            <option value={15}>15 سؤالًا</option>
            <option value={20}>20 سؤالًا</option>
            <option value={30}>30 سؤالًا</option>
          </select>
        </div>
      </Card>

      <Card>
        <div className="settings-page__group">
          <h3>حجم الخط</h3>

          <select
            value={currentSettings.fontSize}
            onChange={(event) =>
              updateSetting("fontSize", event.target.value)
            }
          >
            <option value="small">صغير</option>
            <option value="medium">متوسط</option>
            <option value="large">كبير</option>
          </select>
        </div>
      </Card>

      <div className="settings-page__actions">
        <Button variant="secondary" onClick={onReset}>
          استعادة الإعدادات الافتراضية
        </Button>
      </div>
    </section>
  );
}

export default Settings;