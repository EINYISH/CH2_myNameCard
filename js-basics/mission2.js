console.log(`호이스팅 확인: ${getBaseFee(17)}`);

function getBaseFee(age) {
  age = Number(age);
  if (Number.isNaN(age)) {
    return null;
  } else if (age < 20) {
    return 40000;
  } else if (age < 60) {
    return 60000;
  } else {
    return 30000;
  }
}

const getWeekendFee = function (day) {
  switch (day) {
    case "토":
    case "일":
      return 5000;
    default:
      return 0;
  }
};

const applyDiscount = (fee, isMember, hasCoupon = false) => {
  if (isMember) {
    fee = Math.round(fee * 0.9);
    if (hasCoupon) {
      fee -= 5000;
    }
  }
  return fee;
};

function calcFee(ageText, day, isMember, hasCoupon) {
  fee = getBaseFee(ageText);
  if (fee === null) return null;

  fee += getWeekendFee(day);
  fee = applyDiscount(fee, isMember, hasCoupon);
  return fee;
}

console.log(`이수영: ${calcFee("17", "토", true, true)}원`);
console.log(`김칸트: ${calcFee("30", "화", true)}원`);
console.log(
  `정우주: ${calcFee("abc", "월", false, false) ?? "나이를 확인해주세요"}`,
);

const members = [
  {
    name: "이수영",
    ageText: "17",
    day: "토",
    isMember: true,
    hasCoupon: true,
  },
  {
    name: "김칸트",
    ageText: "30",
    day: "화",
    isMember: true,
    hasCoupon: false,
  },
  {
    name: "박건강",
    ageText: "70",
    day: "일",
    isMember: false,
    hasCoupon: true,
  },
  {
    name: "최하늘",
    ageText: "45",
    day: "수",
    isMember: false,
    hasCoupon: false,
  },
];

members.push({
  name: "정우주",
  ageText: "abc",
  day: "월",
  isMember: false,
  hasCoupon: false,
});

members.unshift({
  name: "한바다",
  ageText: "8",
  day: "일",
  isMember: true,
  hasCoupon: false,
});

console.log(
  `수강생 ${members.length}명 / 첫 번째: ${members[0].name} / 마지막: ${members.at(-1).name}`,
);

const names = [];
const fees = [];
function forEachMember(list, action) {
  for (const item of list) {
    action(item);
  }
}

forEachMember(members, (m) => {
  names.push(m.name);
  fee = calcFee(m.ageText, m.day, m.isMember, m.hasCoupon);
  if (fee === null) {
    console.log(`${m.name}: 나이를 확인해주세요`);
    return;
  }
  console.log(`${m.name}: ${fee}원`);
  fees.push(fee);
});

let sum = 0;
for (fee of fees) {
  sum += fee;
}
const avg = Math.round(sum / fees.length);

console.log(
  `계산 완료 ${fees.length}명 · 합계 ${sum.toLocaleString("ko-KR")}원 · 평균 ${avg.toLocaleString("ko-KR")}원`,
);

console.log(
  `박건강 등록 여부: ${names.includes("박건강")} / 최하늘 위치: ${names.indexOf("최하늘")} / 강하늘 위치: ${names.indexOf("강하늘")}`,
);
console.log(`기존 수강생: ${names.slice(1, 5)}`);

const center = {
  name: "KANT 체육센터",
  phone: "02-123-4567",
  courses: ["수영기초", "아쿠아로빅"],
  memo: "임시 메모",
};

center.phone = "02-765-4321";
delete center.memo;
center.openTime = "06:00";
center.courses.push("필라테스");
center.monthlyTotal = sum;
const json = JSON.stringify(center);
console.log(json);
const saved = JSON.parse(json);
console.log(typeof json, typeof saved);
console.log(
  `${saved.name} · 강좌${saved.courses.length}개 (최근 추가: ${saved.courses.at(-1)}) · 이번 달 수강료 ${saved.monthlyTotal.toLocaleString("ko-KR")}`,
);
