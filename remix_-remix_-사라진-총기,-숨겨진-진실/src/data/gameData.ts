import { Clue } from "../types";

export interface LocationInfo {
  id: string;
  name: string;
  subtitle: string;
  description: string;
  time: string;
}

export const CLUE_DATA: Record<string, Clue> = {
  mq01_lostRifleConfirm: {
    id: "mq01_lostRifleConfirm",
    title: "총기 분실 사실 확인",
    room: "1. 생활관 (총기 보관함)",
    text: "지정된 거치대 칸에서 K2 소총이 무단 이탈 및 유실된 빈자리를 확인하고, 분실 사실을 공식 기록하였습니다.",
    details: "사라진 소총과 빈 거치 자리를 수색하고 기록을 포착함."
  },
  sq1_erasedLog: {
    id: "sq1_erasedLog",
    title: "지워진 총기 보관 일지",
    room: "3. 당직실 & 2. 복도 (비상등 내부)",
    text: "무기 일지 조작 의혹. 특정 시각 무기함 접근 상황 및 거동 수상자의 무단 접근 자취를 지우개나 칼날로 문질러 덮은 정황입니다.",
    details: "당직 무기 관련 장부 서명 란과 수정 흔적. 일지 내 기재되었던 22:15 무기함 접근 기록의 은폐 증거."
  },
  sq2_lockedLocker: {
    id: "sq2_lockedLocker",
    title: "이준철 개인 일기장",
    room: "1. 생활관 (잠긴 관물대 D-0513)",
    text: "밀폐된 공간 내 복무 중 마음의 짐과 불안한 심리가 날카롭게 기록된 개인 비망록입니다.",
    details: "특정 일자의 입대 연도 조합 및 고립된 환경에서 오는 괴로움이 서술된 사적 필체."
  },
  sq3_hiddenRifle: {
    id: "sq3_hiddenRifle",
    title: "천장 환풍구 속 K2 소총",
    room: "1. 생활관 (생활관 침상 위 환풍구)",
    text: "실종 상태였던 K2 소총(시리얼 71025) 발견. 탄창이나 실탄은 부재하며, 생활관 천장의 어두운 공조 환풍구 틈에 고정되어 있었습니다.",
    details: "해당 분실 총기의 긁힘 흔적과 환풍구 금속 그릴 안쪽 마찰면의 합치 여부가 추가 추리 대상입니다."
  },
  sq4_dvdSecret: {
    id: "sq4_dvdSecret",
    title: "선반 DVD 메모 & PX 영수증",
    room: "1. 생활관 (선반 DVD 케이스)",
    text: "김지우는 사건 시간대 일부에 생활관 밖에 있었다.",
    details: "김지우의 개인 선반에서 발견된 DVD 케이스 내 메모 및 사건 당일 22:05에 결제된 PX 영수증을 분석한 결과입니다."
  },
  sq5_storageTrace: {
    id: "sq5_storageTrace",
    title: "복도의 군화 자국",
    room: "2. 복도 (바닥 평면)",
    text: "주요 동선 바닥에 찍힌 오염된 군화 흔적. 특정 구역으로 길게 이어지는 자국을 채포했습니다.",
    details: "복도 바닥에 나타난 희미한 비틀림 군화 무늬. 보일러 공구 창고 통로를 향하고 있음."
  },
  info_hallwayFootprints: {
    id: "info_hallwayFootprints",
    title: "복도의 발자국 흔적",
    room: "2. 복도 (바닥)",
    text: "창고 방향으로 이어지는 군화 자국.",
    details: "창고 방향으로 이어지는 군화 자국."
  },
  junc_jonghyukBoot: {
    id: "junc_jonghyukBoot",
    title: "관물대 속 군화",
    room: "1. 생활관 (특정 관물대 하단)",
    text: "이종혁 관물대 하단의 군화 규격 식별.",
    details: "군화 규격: 275mm"
  },
  sq6_warehouseTrace: {
    id: "sq6_warehouseTrace",
    title: "창고의 은폐 흔적",
    room: "4. 창고 (보일러 공구 수색)",
    text: "공구창고 내부 수색 결과 발견된 자재 박스 수동 적재 궤적. 정식 이동 일지 및 순찰 지문과 상충하는 흔적입니다.",
    details: "이동 흔적과 찢겨진 면장갑 조각 등이 흩어져 있으며, 내부 기록이 사후 불명확하게 작성되었음을 파악함."
  },
  junc_bedConf: {
    id: "junc_bedConf",
    title: "구겨진 침상",
    room: "1. 생활관 (우측 침상)",
    text: "사건 예상 시간대에 모포와 관대 침구류가 극도로 뒤척인 듯 어지럽혀져 있는 모포 흔적.",
    details: "담요와 침낭이 심하게 흐트러져 있다. 다른 구역의 반듯한 침상과 대조적이다."
  },
  junc_bedMovement: {
    id: "junc_bedMovement",
    title: "침상 아래 이동 흔적",
    room: "1. 생활관 (우측 침상 아래)",
    text: "침상 하단 먼지 지대에서 식별된 반복적이고 일관적인 끌림 및 움직임성 먼지 누수 자국.",
    details: "바닥 먼지의 분포 상태가 균일하지 않고 잦은 접촉에 의해 일정 구역이 닦여 있는 상태."
  },
  junc_bedScratch: {
    id: "junc_bedScratch",
    title: "생활관 침상 프레임",
    room: "1. 생활관 (침상 철제 프레임)",
    text: "철제 기둥면과 볼트 접합부 근처에서 검출된 마찰성 긁힘 흔적.",
    details: "철제 접합 기둥에서 최근 무언가를 강하게 지지하거나 조여서 긁힌 금속 가루성 요철 흔적."
  },
  junc_erasedRecord: {
    id: "junc_erasedRecord",
    title: "지워진 상황판 기록",
    room: "3. 당직실 (상황판)",
    text: "상황판 구석에 인위적인 백색 수정액 훼손 도료가 발견되었으며, 빛 반사를 통해 특정 이동 정황이 지워진 흔적을 입수했습니다.",
    details: "수정 분말 너머 정서적 이탈이나 임의 이동 등 당시 당직실 기록부가 왜곡되거나 억지로 변조된 결정적 행정 정황 수집."
  },
  junc_mapDuct: {
    id: "junc_mapDuct",
    title: "환풍구 표시 배치도",
    room: "4. 창고 (숨겨진 은신 부품 상자 안)",
    text: "창고 내부 상자 밑에서 생활관 구조 메모를 발견했다.\n메모에는 생활관 천장 환풍구 위치가 붉은 펜으로 표시되어 있다.\n누군가 특정 환풍구를 중요하게 표시한 것으로 보인다.",
    details: "환풍구를 조사해야 한다."
  },
  junc_tornMemo: {
    id: "junc_tornMemo",
    title: "찢어진 메모 조각",
    room: "1. 생활관 (침상 틈새)",
    text: "05.13이라는 날짜가 중요해 보인다.",
    details: "입대일 05.13 이라고 적혀 있는, 찢어지고 구겨진 종이 조각입니다."
  },
  junc_personnelInfo: {
    id: "junc_personnelInfo",
    title: "이준철 인사기록 카드",
    room: "3. 당직실 (인사 행정 서류고)",
    text: "입대일 2004.05.13 확인. 잠긴 관물대 비밀번호와 연결될 수 있는 날짜다.",
    details: "당직실 행정 수납함에서 발견한 병사 인사기록 카드다.\n기록에는 이준철 이병의 입대일이 2004.05.13으로 표시되어 있다."
  },
  item_storage_key: {
    id: "item_storage_key",
    title: "보일러 공구 창고 열쇠",
    room: "3. 당직실 (인사 캐비닛)",
    text: "비밀스레 잠겨있던 보일러실 및 공구 창고를 열 수 있는 열쇠를 습득했습니다.",
    details: "인사 수납 캐비닛 서류철 뒤편 고리에 고요히 걸려 있던 낡고 거친 금속제 열쇠입니다. 이것으로 잠긴 창고 출입문을 물리력 개방할 수 있습니다."
  }
};

export const LOCATIONS: LocationInfo[] = [
  {
    id: "barracks",
    name: "1. 생활관",
    subtitle: "총기 분실 사건의 시발점이 된 야간 내무반 구역",
    description: "어두운 침상, 철제 구형 관물함, 천장 환풍구 및 적색 조명이 야간의 비극적인 무게감을 드러내는 생활관.",
    time: "2004.07.21 00:10"
  },
  {
    id: "hallway",
    name: "2. 복도",
    subtitle: "생활관 밖 외부 출입 구역 및 긴장감이 엄습하는 연결 통로",
    description: "외부 유출 여부를 파착할 수 있는 지상 통로. 비상등 배면, 외부 출입문의 빗장 및 시멘트 바닥의 수확적 흔적들이 잠겨 있습니다.",
    time: "2004.07.21 00:22"
  },
  {
    id: "duty",
    name: "3. 당직실",
    subtitle: "왜곡된 장부와 숨겨진 보안일지가 공존하는 소대 행정 본부",
    description: "구형 유선 통신기, 백그라운드 무전 수신음, 지워진 총기 보관 기록 및 철제 책상이 놓인 소대의 심장부.",
    time: "2004.07.21 00:35"
  },
  {
    id: "warehouse",
    name: "4. 창고",
    subtitle: "오래된 보일러 배관 및 격리 물자들이 비밀스레 놓여진 격소",
    description: "굳게 잠긴 보관 시설. 흙먼지가 가득 내려앉은 내부 바닥과 오래 누적된 보급 공구 부품 더미가 고요히 숨을 가둡니다.",
    time: "2004.07.21 00:48"
  },
  {
    id: "deduction",
    name: "5. 추리보드",
    subtitle: "모든 비공식 감찰 단서를 융합하여 사건의 배후를 밝혀내는 최종 종합 판단",
    description: "획득한 단서들을 전자기 보드판에 인계 대조하고, 지목 명령 소지 하에 소총 은폐 계획의 모든 퍼즐을 결속시킵니다.",
    time: "2004.07.21 05:20"
  }
];

// For backward compatibility if needed, map LOCATIONS to ROOMS fields or mock ROOMS export
export const ROOMS: any[] = [];

