import React from "react";
import Button from "../common/Button";
import "./SessionControls.css";

function SessionControls({
  isRoundComplete = false,
  isSessionComplete = false,
  canContinue = true,
  onContinue,
  onFinish,
  onRestart,
}) {
  return (
    <div className="session-controls">
      {!isRoundComplete && (
        <p className="session-controls__message">
          أجب عن السؤال الحالي لتتمكن من الانتقال إلى السؤال التالي.
        </p>
      )}

      {isRoundComplete && !isSessionComplete && (
        <>
          <p className="session-controls__message">
            انتهت هذه الجولة. يمكنك إضافة خمسة أسئلة جديدة ومتابعة التدريب.
          </p>

          <div className="session-controls__buttons">
            <Button
              onClick={onContinue}
              disabled={!canContinue}
              variant="primary"
            >
              إضافة 5 أسئلة
            </Button>

            <Button onClick={onFinish} variant="secondary">
              إنهاء الجلسة
            </Button>
          </div>
        </>
      )}

      {isSessionComplete && (
        <>
          <p className="session-controls__message">
            انتهت الجلسة التدريبية.
          </p>

          <div className="session-controls__buttons">
            <Button onClick={onRestart} variant="primary">
              بدء جلسة جديدة
            </Button>
          </div>
        </>
      )}
    </div>
  );
}

export default SessionControls;