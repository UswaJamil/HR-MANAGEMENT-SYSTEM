import calendarImg from "../assets/schedule/calendar.png";
import moreImg from "../assets/schedule/more.png";
import leftArrowImg from "../assets/schedule/arrow-left.png";
import rightArrowImg from "../assets/schedule/arrow-right.png";
import dividerImg from "../assets/schedule/divider.png";

function SchedulePanel() {
  // July 2023 starts on Saturday
  const startDayIndex = 6;
  const totalDays = 31;

  const dates = [
    ...Array(startDayIndex).fill(null),
    ...Array.from({ length: totalDays }, (_, i) => i + 1),
  ];

  return (
    <div style={styles.panel}>
      {/* HEADER */}
      <div style={styles.header}>
        <h3 style={styles.title}>My Schedule</h3>

        <div style={styles.calendarBox}>
          <img src={calendarImg} style={styles.calendarIcon} />
        </div>
      </div>

      {/* MONTH ROW */}
      <div style={styles.monthRow}>
        <img src={leftArrowImg} style={styles.arrow} />

        <span style={styles.month}>July, 2023</span>

        <img src={rightArrowImg} style={styles.arrow} />
      </div>

      {/* WEEK DAYS */}
      <div style={styles.weekDays}>
        {["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"].map((day) => (
          <span key={day}>{day}</span>
        ))}
      </div>

      {/* DATES */}
      <div style={styles.dates}>
        {dates.map((day, index) => {
          if (!day) return <div key={index}></div>;

          const active = day === 6 || day === 8;

          return (
            <div
              key={day}
              style={{
                ...styles.date,
                ...(active ? styles.activeDate : {}),
              }}
            >
              {day}
            </div>
          );
        })}
      </div>

      <div style={styles.horizontalDivider}></div>

      {/* DAY BLOCK */}
      <div style={styles.dayBlock}>
        <div style={styles.dayHeader}>
          <span>Wednesday, 06 July 2023</span>
          <img src={moreImg} style={styles.moreIcon} />
        </div>

        <ScheduleItem
          time="09:30"
          role="UI/UX Designer"
          title="Practical Task Review"
        />

        <ScheduleItem
          time="12:00"
          role="Magento Developer"
          title="Resume Review"
        />

        <ScheduleItem
          time="01:30"
          role="Sales Manager"
          title="Final HR Round"
        />
      </div>

      <div style={styles.dayBlock}>
        <div style={styles.dayHeader}>
          <span>Thursday, 07 July 2023</span>
          <img src={moreImg} style={styles.moreIcon} />
        </div>

        <ScheduleItem
          time="09:30"
          role="Front end Developer"
          title="Practical Task Review"
        />

        <ScheduleItem
          time="11:00"
          role="React JS"
          title="TL Meeting"
        />
      </div>
    </div>
  );
}

/* SCHEDULE ITEM */

function ScheduleItem({
  time,
  role,
  title,
}: {
  time: string;
  role: string;
  title: string;
}) {
  return (
    <div style={styles.item}>
      <span style={styles.time}>{time}</span>

      {/* vertical divider image */}
      <img src={dividerImg} style={styles.dividerImage} />

      <div>
        <p style={styles.role}>{role}</p>
        <p style={styles.titleText}>{title}</p>
      </div>
    </div>
  );
}

/* STYLES */

const styles = {
  panel: {
    width: "414px",
    background: "#fff",
    borderRadius: "10px",
    padding: "20px",
    border: "1px solid rgba(162,161,168,0.2)",
  },

  header: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: "30px",
  },

  title: {
    fontSize: "20px",
    fontWeight: 600,
  },

  calendarBox: {
    width: "50px",
    height: "50px",
    borderRadius: "10px",
    background: "rgba(113,82,243,0.1)",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
  },

  calendarIcon: {
    width: "24px",
    height: "24px",
  },

  monthRow: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: "20px",
  },

  month: {
    fontSize: "16px",
    fontWeight: 600,
  },

  arrow: {
    width: "34px",
    height: "34px",
    cursor: "pointer",
  },

  weekDays: {
    display: "grid",
    gridTemplateColumns: "repeat(7,1fr)",
    textAlign: "center" as const,
    marginBottom: "10px",
    fontSize: "14px",
  },

  dates: {
    display: "grid",
    gridTemplateColumns: "repeat(7,1fr)",
    rowGap: "20px",
    marginBottom: "20px",
  },

  date: {
    textAlign: "center" as const,
    fontSize: "16px",
  },

  activeDate: {
    background: "#6C5CE7",
    color: "#fff",
    borderRadius: "50%",
    width: "28px",
    height: "28px",
    margin: "auto",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
  },

  horizontalDivider: {
    height: "1px",
    background: "rgba(162,161,168,0.2)",
    marginBottom: "20px",
  },

  dayBlock: {
    marginBottom: "20px",
  },

  dayHeader: {
    display: "flex",
    justifyContent: "space-between",
    marginBottom: "20px",
    fontSize: "16px",
  },

  moreIcon: {
    width: "24px",
    height: "24px",
    cursor: "pointer",
  },

  item: {
    display: "flex",
    alignItems: "flex-start",
    marginBottom: "32px",
  },

  time: {
    width: "60px",
    fontSize: "18px",
    fontWeight: 600,
    marginTop: "12px",
  },

  dividerImage: {
    width: "2px",
    height: "51px",
    marginRight: "12px",
  },

  role: {
    fontSize: "14px",
    marginBottom: "5px",
  },

  titleText: {
    fontSize: "16px",
    fontWeight: 600,
  },
};

export default SchedulePanel;
