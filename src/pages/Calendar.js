import React, { useState, useEffect } from 'react';
import flower from '../images/flower.png';

// 🚨 1. firstDayOfWeek를 받도록 수정하고, 요일 계산 로직을 변경했습니다.
function CalendarDay({ day, isWeddingDay, firstDayOfWeek }) {
  // (시작요일 + 날짜 - 1)을 7로 나눈 나머지 값으로 정확한 요일을 구합니다. (0:일요일, 6:토요일)
  const dayOfWeek = (firstDayOfWeek + day - 1) % 7;
  // 일요일(0)은 빨간색, 토요일(6)은 파란색으로 설정합니다.
  const dayOfWeekClass = dayOfWeek === 0 ? 'red' : dayOfWeek === 6 ? 'blue' : '';
  const specialDayClass = isWeddingDay ? 'heart red' : '';

  return (
    // 🚨 2. holidayClass를 삭제했습니다.
    <div className={`calendar__day ${dayOfWeekClass} ${specialDayClass}`}>
      {day}
    </div>
  );
}

function Calendar() {
  const daysInMonth = 30; // 2025년 11월은 30일까지
  const firstDayOfWeek = 6; // 2025년 11월 1일은 토요일 (0:일, 1:월, ... 6:토)
  const emptyDays = Array.from({ length: firstDayOfWeek }, () => null);
  const days = Array.from({ length: daysInMonth }, (_, index) => index + 1);

  // 남은 시간 상태를 저장하는 객체 초기화
  const [timeLeft, setTimeLeft] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
  });

  useEffect(() => {
    const updateTimer = () => {
      const currentDate = new Date();
      const targetDate = new Date('2025-11-22T12:30:00+0900');
      const timeDiff = targetDate - currentDate;

      if (timeDiff > 0) {
        // 남은 시간 계산
        const days = Math.floor(timeDiff / (1000 * 60 * 60 * 24));
        const hours = Math.floor((timeDiff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const minutes = Math.floor((timeDiff % (1000 * 60 * 60)) / (1000 * 60));
        const seconds = Math.floor((timeDiff % (1000 * 60)) / 1000);

        setTimeLeft({ days, hours, minutes, seconds });
      } else {
        // 이벤트가 지났다면, 모든 값이 0이 되도록 설정
        setTimeLeft({ days: 0, hours: 0, minutes: 0, seconds: 0 });
      }
    };

    // 1초마다 updateTimer를 호출하여 남은 시간을 업데이트
    const timer = setInterval(updateTimer, 1000);

    // 컴포넌트가 언마운트되면 타이머를 정리
    return () => clearInterval(timer);
  }, []);

  return (
    <div className='container calendar'>
      <img src={flower} className="flower" alt='flower'/>
      <h3>2025년 11월 22일 토요일 오후 12시30분</h3>
      <div className='calendar__line'></div>
      <div className="calendar__body">
        <div className="calendar__weekdays">
          {['일', '월', '화', '수', '목', '금', '토'].map((day) => (
            <span key={day}>{day}</span>
          ))}
        </div>
        <div className="calendar__days">
          {emptyDays.map((_, index) => (
            <div key={`empty-${index}`}></div>
          ))}
          {days.map((day) => (
            // 🚨 3. isHoliday를 삭제하고, firstDayOfWeek를 넘겨주도록 수정했습니다.
            <CalendarDay key={day} day={day} isWeddingDay={day === 22} firstDayOfWeek={firstDayOfWeek} />
          ))}
        </div>
      </div>
      <div className='calendar__remain'>
        <span>{timeLeft.days}일</span>
        <span>{timeLeft.hours}시간</span>
        <span>{timeLeft.minutes}분</span>
        <span>{timeLeft.seconds}초</span>
      </div>
      <div>신랑♥신부의 결혼식 <span className='calendar__remain-day'>{timeLeft.days}일</span> 전</div>
    </div>
  );
}

export default Calendar;