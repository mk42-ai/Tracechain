import { useState } from "react";

export const DAYS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

export interface UseCalendarProps {
  initialDate?: Date;
}

export const useCalendar = ({ initialDate }: UseCalendarProps = {}) => {
  const [selectedDate, setSelectedDate] = useState<Date | null>(
    initialDate ?? null
  );
  const [currentMonth, setCurrentMonth] = useState<Date>(
    initialDate
      ? new Date(initialDate.getFullYear(), initialDate.getMonth(), 1)
      : new Date()
  );

  // Days in current month and previous month offset
  const startDay = new Date(
    currentMonth.getFullYear(),
    currentMonth.getMonth(),
    1
  ).getDay();
  const daysInMonth = new Date(
    currentMonth.getFullYear(),
    currentMonth.getMonth() + 1,
    0
  ).getDate();
  const prevMonthDays = new Date(
    currentMonth.getFullYear(),
    currentMonth.getMonth(),
    0
  ).getDate();

  const handlePrevMonth = () =>
    setCurrentMonth(
      new Date(currentMonth.getFullYear(), currentMonth.getMonth() - 1, 1)
    );

  const handleNextMonth = () =>
    setCurrentMonth(
      new Date(currentMonth.getFullYear(), currentMonth.getMonth() + 1, 1)
    );

  const selectDate = (day: number, prevNextOffset = 0) => {
    const date = new Date(
      currentMonth.getFullYear(),
      currentMonth.getMonth() + prevNextOffset,
      day
    );
    setSelectedDate(date);
    return date;
  };

  const generateCalendarDays = () => {
    const days: { day: number; currentMonth: boolean }[] = [];

    // Previous month
    for (let i = startDay - 1; i >= 0; i--) {
      days.push({ day: prevMonthDays - i, currentMonth: false });
    }

    // Current month
    for (let i = 1; i <= daysInMonth; i++) {
      days.push({ day: i, currentMonth: true });
    }

    return days;
  };

  return {
    selectedDate,
    currentMonth,
    setSelectedDate,
    setCurrentMonth,
    handlePrevMonth,
    handleNextMonth,
    selectDate,
    generateCalendarDays,
    startDay,
    daysInMonth,
    prevMonthDays,
  };
};
