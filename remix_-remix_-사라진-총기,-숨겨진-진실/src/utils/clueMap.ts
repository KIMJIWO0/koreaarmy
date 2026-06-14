import { Clue } from "../types";

export interface EvidenceItem {
  id: string;
  name: string;
  description: string;
  collected: boolean;
}

export function getNotebookEvidenceList(clues: Clue[]): EvidenceItem[] {
  const isCollected = (ids: string[]) => clues.some((c) => ids.includes(c.id));
  
  return [
    {
      id: "lost_rifle",
      name: "1. 총기 분실 현장",
      description: "생활관 지정 거치대 칸에서 K2 소총이 무단 이탈된 실체적 현장.",
      collected: isCollected(["mq01_lostRifleConfirm"])
    },
    {
      id: "erased_log",
      name: "2. 삭제된 기록",
      description: "당직 상황판 및 무기 일지 구석에서 지우개와 수정액으로 변조된 이동 내역.",
      collected: isCollected(["junc_erasedRecord", "sq1_erasedLog"])
    },
    {
      id: "personnel_card",
      name: "3. 인사기록 카드",
      description: "당직실 행정 수납함에서 발굴된 신병 이준철 이병의 2004.05.13 입대 정보 카드.",
      collected: isCollected(["junc_personnelInfo"])
    },
    {
      id: "diary",
      name: "4. 이준철 일기장",
      description: "잠긴 내무반 관물실에서 보존된 신상 내면 및 고독감이 서려 있는 비망록.",
      collected: isCollected(["sq2_lockedLocker", "junc_tornMemo"])
    },
    {
      id: "hallway_boots",
      name: "5. 복도 군화 자국",
      description: "복도 시멘트 상층 바닥에 선명하게 연장된 275mm 오염된 신발 자국.",
      collected: isCollected(["sq5_storageTrace"])
    },
    {
      id: "warehouse_trace",
      name: "6. 창고의 흔적",
      description: "공구 및 보일러 창고의 이동식 자재 박스 수동 적재 궤적.",
      collected: isCollected(["sq6_warehouseTrace"])
    },
    {
      id: "vent_rifle",
      name: "7. 환풍구 속 총기",
      description: "생활관 천장 배출 그릴 틈새에서 적출 완료된 K2 소총 완제품.",
      collected: isCollected(["sq3_hiddenRifle"])
    },
    {
      id: "bed_scratch",
      name: "8. 침상 프레임 긁힘",
      description: "철제 침상 결속 프레임 너머에 발생된 도정성 긁힘 금속 흔적.",
      collected: isCollected(["junc_bedScratch"])
    },
    {
      id: "bed_movement",
      name: "9. 침상 이동 흔적",
      description: "서랍 침상 하단 먼지 충돌면에서 탐지된 반복적 마찰 흡입 흔적.",
      collected: isCollected(["junc_bedMovement", "junc_bedConf"])
    },
    {
      id: "dvd_memo",
      name: "10. DVD 케이스 메모",
      description: "침상 선반의 오래된 DVD 케이스 속 사전에 전달된 누군가의 감시 경고 쪽지.",
      collected: isCollected(["sq4_dvdSecret"])
    },
    {
      id: "px_receipt",
      name: "11. PX 영수증",
      description: "선반에서 검출된 사고 발생 시점 전후 승인 PX 식품 구매 영출 내역.",
      collected: isCollected(["sq4_dvdSecret"])
    },
    {
      id: "warehouse_log",
      name: "12. 창고 출입 기록",
      description: "공구 창고 수색 연계 중 확보된 생활관 공조 환풍구 계통 구조 배치도 도면.",
      collected: isCollected(["junc_mapDuct"])
    }
  ];
}

export function getCriticalCluesCount(clues: Clue[]): number {
  const isCollected = (ids: string[]) => clues.some((c) => ids.includes(c.id));
  const criticalItems = [
    isCollected(["mq01_lostRifleConfirm"]), // 1. 총기 분실 현장
    isCollected(["junc_erasedRecord", "sq1_erasedLog"]), // 2. 삭제된 기록
    isCollected(["junc_personnelInfo"]), // 3. 인사기록 카드
    isCollected(["sq2_lockedLocker", "junc_tornMemo"]), // 4. 이준철 일기장
    isCollected(["sq5_storageTrace"]), // 5. 복도 군화 자국
    isCollected(["sq6_warehouseTrace"]), // 6. 창고의 흔적
    isCollected(["sq3_hiddenRifle"]), // 7. 환풍구 속 총기
  ];
  return criticalItems.filter(Boolean).length;
}
