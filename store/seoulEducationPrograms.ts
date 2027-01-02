export type SeoulEducationCategory =
  | 'craftMaking'
  | 'cookingFood'
  | 'natureEnvironment'
  | 'urbanAgriculture'
  | 'familyParenting'
  | 'historyCulture'
  | 'scienceDigital'
  | 'healthSportsSafety'
  | 'careerYouth'
  | 'liberalArtsLanguage'
  | 'other';

export type SeoulEducationAudience =
  | 'all'
  | 'children'
  | 'teen'
  | 'youth'
  | 'adult'
  | 'senior'
  | 'family'
  | 'unspecified';

export type SeoulEducationOperationScope =
  | 'insideSeoul'
  | 'seoulOperatedOutside';

export type SeoulEducationProgram = {
  serviceId: string;
  title: string;
  originalCategory: string;
  category: SeoulEducationCategory;
  statusText: string;
  paidType: string;
  targetText: string;
  audienceTags:
    readonly SeoulEducationAudience[];
  receptionStartAt: string | null;
  receptionEndAt: string | null;
  useStartAt: string | null;
  useEndAt: string | null;
  serviceUrl: string;
  imageUrl: string;
  telephone: string;
  detailText: string;
};

export type SeoulEducationPlace = {
  id: string;
  name: string;
  fullPlaceName: string;
  operationScope:
    SeoulEducationOperationScope;
  district: string | null;
  locationLabel: string;
  primaryCategory:
    SeoulEducationCategory;
  categoryNames:
    readonly SeoulEducationCategory[];
  originalCategoryNames:
    readonly string[];
  longitude: number | null;
  latitude: number | null;
  imageUrl: string;
  officialUrl: string;
  programCount: number;
  programs:
    readonly SeoulEducationProgram[];
};

export const SEOUL_EDUCATION_PROGRAM_COUNT =
  105;

export const SEOUL_EDUCATION_PLACE_COUNT =
  49;

export const SEOUL_EDUCATION_PLACES:
  readonly SeoulEducationPlace[] =
[
  {
    "id": "seoul-education-48e10d50",
    "name": "길동생태공원",
    "fullPlaceName": "길동생태공원",
    "operationScope": "insideSeoul",
    "district": "강동구",
    "locationLabel": "서울 강동구",
    "primaryCategory": "natureEnvironment",
    "categoryNames": [
      "natureEnvironment"
    ],
    "originalCategoryNames": [
      "자연/과학"
    ],
    "longitude": 127.15333,
    "latitude": 37.53907,
    "imageUrl": "https://yeyak.seoul.go.kr/web/common/file/FileDown.do?file_id=1797901050406ZSK8JCAE2Z4H90B6CKU81TNZR",
    "officialUrl": "https://yeyak.seoul.go.kr/web/reservation/selectReservView.do?rsv_svc_id=S261222095145494692",
    "programCount": 2,
    "programs": [
      {
        "serviceId": "S261222095145494692",
        "title": "2027 유아생태학교(1월,애벌레관찰)",
        "originalCategory": "자연/과학",
        "category": "natureEnvironment",
        "statusText": "접수중",
        "paidType": "무료",
        "targetText": "유아(어린이집 (5~7세))",
        "audienceTags": [
          "children"
        ],
        "receptionStartAt": "2026-12-25T14:00:00",
        "receptionEndAt": "2027-01-28T17:00:00",
        "useStartAt": "2026-12-23T00:00:00",
        "useEndAt": "2027-01-29T00:00:00",
        "serviceUrl": "https://yeyak.seoul.go.kr/web/reservation/selectReservView.do?rsv_svc_id=S261222095145494692",
        "imageUrl": "https://yeyak.seoul.go.kr/web/common/file/FileDown.do?file_id=1797901050406ZSK8JCAE2Z4H90B6CKU81TNZR",
        "telephone": "02-460-2909(주중 9:00~17:00)",
        "detailText": "1. 공공시설 예약서비스 이용시 필수 준수사항\n모든 서비스의 이용은 담당 기관의 규정에 따릅니다. 각 시설의 규정 및 허가조건을 반드시 준수하여야 합니다.\n각 관리기관의 시설물과 부대시설을 이용함에 있어 담당자들과 협의 후 사용합니다.\n각 관리기관의 사고 발생시 서울시청에서는 어떠한 책임도 지지않습니다.\n시설이용료 납부는 각 관리기관에서 규정에 준 합니다.\n본 사이트와 각 관리기관의 규정을 위반할시에는 시설이용 취소 및 시설이용 불허의 조치를 취할 수 있습니다.\n접수시간을 기준으로 브라우저에서 새로고침을 하면 변경된 정보를 볼 수 있습니다.\n2. 시설예약\n비회원일 경우에는 실명 확인을 통하여 사용하실 수 있으며 서울시 통합 회원에 가입 하시게 되면 서울시에서 제공하는 다양하고 많은 혜택을 받으실 수 있습니다.\n3. 상세내용\n&crarr; &crarr; &crarr; &crarr; &crarr; &crarr; \n\n4. 주의사항\n* 어린이집 규모로 참가자 인원이 적은 경우, 예약전에 담당자와 협의바랍니다.(460-2910) \n\n* 무단 결석은 이용을 원하는 다른 분들에게 피해를 주는 일입니다.\n\n* 원활한 진행을 위해 예약 취소는 프로그램 신청 1일 전까지 꼭 취소해 주세요.\n\n* 프로그램은 그 과정이 사진/영상촬영될 수 있으며, 내부 보고용 및 서울시 홍보목적으로 사용될 수 있습니다.\n\n* 식수, 일회용품 등이 제공되지 않으니 개인 물 등을 지참해주세요.\n\n* 가급적 대중교통을 이용해주세요(주차비는 지원되지 않습니다.) \n\n* 폭설, 한파, 미세먼지, 우천 등 기상 상황, 모집인원 미달 등에 따라 프로그램이 취소 될 수 있습니다. \n\n* 취소수수료는 서울특별시 도시공원조례 제19조(요금 등의 환불) 내용에 따릅니다. \n\n1. 천재지변 및 불가항력 등의 사유로 인하여 취소한 경우: 이용료 전액 반환\n\n2. 사용일 7일 전까지 취소한 경우 또는 예약당일 취소: 이용료 전액 반환\n\n3. 사용일 6일 ~ 3일전까지 취소한 경우: 이용료의 100분의 10을 공제한 나머지 금액 반환\n\n4. 사용일 2일 ~ 1일전까지 취소한 경우: 이용료의 100분의 30을 공제한 나머지 금액 반환 5. 사용일 이후 취소한 경우: 환불불가"
      },
      {
        "serviceId": "S261222102323149290",
        "title": "2027소소한 자연공작소(1월, 양말목리스)",
        "originalCategory": "자연/과학",
        "category": "natureEnvironment",
        "statusText": "예약마감",
        "paidType": "유료",
        "targetText": "가족(7세이상+보호자)",
        "audienceTags": [
          "family"
        ],
        "receptionStartAt": "2026-12-25T14:00:00",
        "receptionEndAt": "2027-01-22T17:00:00",
        "useStartAt": "2026-12-23T00:00:00",
        "useEndAt": "2027-01-24T00:00:00",
        "serviceUrl": "https://yeyak.seoul.go.kr/web/reservation/selectReservView.do?rsv_svc_id=S261222102323149290",
        "imageUrl": "https://yeyak.seoul.go.kr/web/common/file/FileDown.do?file_id=1797988216355FEFG3DNG7YBM9EOEUJBGYFJOS",
        "telephone": "02-460-2909(주중 9:00~16:00)",
        "detailText": "1. 공공시설 예약서비스 이용시 필수 준수사항\n모든 서비스의 이용은 담당 기관의 규정에 따릅니다. 각 시설의 규정 및 허가조건을 반드시 준수하여야 합니다.\n각 관리기관의 시설물과 부대시설을 이용함에 있어 담당자들과 협의 후 사용합니다.\n각 관리기관의 사고 발생시 서울시청에서는 어떠한 책임도 지지않습니다.\n시설이용료 납부는 각 관리기관에서 규정에 준 합니다.\n본 사이트와 각 관리기관의 규정을 위반할시에는 시설이용 취소 및 시설이용 불허의 조치를 취할 수 있습니다.\n접수시간을 기준으로 브라우저에서 새로고침을 하면 변경된 정보를 볼 수 있습니다.\n2. 시설예약\n비회원일 경우에는 실명 확인을 통하여 사용하실 수 있으며 서울시 통합 회원에 가입 하시게 되면 서울시에서 제공하는 다양하고 많은 혜택을 받으실 수 있습니다.\n3. 상세내용\n&crarr; \n\n4. 주의사항\n\n========================================= \n\n* 무단 결석은 이용을 원하는 다른 분들에게 피해를 주는 일입니다 . \n\n* 원활한 진행을 위해 예약 취소는 프로그램 신청 1 일 전까지 꼭 취소해 주세요 . \n\n* 프로그램은 그 과정이 사진 / 영상촬영될 수 있으며 , 내부 보고용 및 서울시 홍보목적으로 사용될 수 있습니다 . \n\n* 식수 , 일회용품 등이 제공되지 않으니 개인 물 등을 지참해주세요 . \n\n* 가급적 대중교통을 이용해주세요 . \n\n* 폭설 , 한파 , 미세먼지 , 우천 등 기상 상황 , 모집인원 미달 등에 따라 프로그램이 취소 될 수 있습니다 . \n\n* 취소수수료는 서울특별시 도시공원조례 제 19 조 ( 요금 등의 환불 ) 내용에 따릅니다 . \n\n[ 도시공원 조례 시행규칙 - 제 19 조 ( 요금 등의 환불 ) ] \n\n1. 천재지변 및 불가항력 등의 사유로 인하여 취소한 경우 : 이용료 전액 반환 \n\n2. 사용일 7 일 전까지 취소한 경우 또는 예약당일 취소 : 이용료 전액 반환 \n\n3. 사용일 6 일 ~ 3 일전까지 취소한 경우 : 이용료의 100 분의 10 을 공제한 나머지 금액 반환 \n\n4. 사용일 2 일 ~ 1 일전까지 취소한 경우 : 이용료의 100 분의 30 을 공제한 나머지 금액 반환 5. 사용일 이후 취소한 경우 : 환불불가 \n\n========================================= \n\n감사합니다 ."
      }
    ]
  },
  {
    "id": "seoul-education-51683c8",
    "name": "(강북구)북한산천문교육센터",
    "fullPlaceName": "(강북구)북한산천문교육센터",
    "operationScope": "insideSeoul",
    "district": "강북구",
    "locationLabel": "서울 강북구",
    "primaryCategory": "craftMaking",
    "categoryNames": [
      "craftMaking",
      "scienceDigital"
    ],
    "originalCategoryNames": [
      "자연/과학"
    ],
    "longitude": 127.00798127314586,
    "latitude": 37.66229670552761,
    "imageUrl": "https://yeyak.seoul.go.kr/web/common/file/FileDown.do?file_id=17972097361555QQC4007C0KWYXAV980JIW5H8",
    "officialUrl": "https://yeyak.seoul.go.kr/web/reservation/selectReservView.do?rsv_svc_id=S260209115119291423",
    "programCount": 2,
    "programs": [
      {
        "serviceId": "S261224142641136876",
        "title": "북한산천문교육센터 (주말) 1일체험",
        "originalCategory": "자연/과학",
        "category": "scienceDigital",
        "statusText": "예약마감",
        "paidType": "무료",
        "targetText": "제한없음",
        "audienceTags": [
          "teen",
          "family"
        ],
        "receptionStartAt": "2026-12-29T15:00:00",
        "receptionEndAt": "2027-01-24T23:55:00",
        "useStartAt": "2026-12-29T00:00:00",
        "useEndAt": "2027-12-26T00:00:00",
        "serviceUrl": "https://yeyak.seoul.go.kr/web/reservation/selectReservView.do?rsv_svc_id=S261224142641136876",
        "imageUrl": "https://yeyak.seoul.go.kr/web/common/file/FileDown.do?file_id=1798090195253IS2PCYZPJ228XJDRSS40IGC4U",
        "telephone": "02-901-2326~7",
        "detailText": "1. 공공시설 예약서비스 이용시 필수 준수사항\n모든 서비스의 이용은 담당 기관의 규정에 따릅니다. 각 시설의 규정 및 허가조건을 반드시 준수하여야 합니다.\n각 관리기관의 시설물과 부대시설을 이용함에 있어 담당자들과 협의 후 사용합니다.\n각 관리기관의 사고 발생시 서울시청에서는 어떠한 책임도 지지않습니다.\n시설이용료 납부는 각 관리기관에서 규정에 준 합니다.\n본 사이트와 각 관리기관의 규정을 위반할시에는 시설이용 취소 및 시설이용 불허의 조치를 취할 수 있습니다.\n접수시간을 기준으로 브라우저에서 새로고침을 하면 변경된 정보를 볼 수 있습니다.\n2. 시설예약\n비회원일 경우에는 실명 확인을 통하여 사용하실 수 있으며 서울시 통합 회원에 가입 하시게 되면 서울시에서 제공하는 다양하고 많은 혜택을 받으실 수 있습니다.\n3. 상세내용\n\n* 매월 첫번째 토,일요일은 관측보강 일정으로 인해 프로그램이 운영되지 않습니다.\n\n* 2026년 12월부터 매월 두번째 토요일은 '강북구민'만 참여할 수 있는 날로 지정하여,\n\n프로그램을 운영합니다. \n\n○ 매월 마지막 화요일 15:00에 오픈됩니다. \n\n○ 이번 2027년 1월 '1일체험' 일정은 2026년 12월 29일(화) 15:00에 오픈됩니다.\n\n○ 다음 2월 '1일체험' 일정은 2027년 1월 26일(화) 15:00에 오픈 될 예정입니다. \n\n○ 아이디 1개당 5명까지 예약 가능합니다. \n\n(신청 인원이 5명을 초과할 경우, 추가 인원에 대해서는 별도의 아이디를 생성하여 신청해주시기\n\n바랍니다.) \n\n4. 주의사항\n\"예약자 안내사항\" \n\n1. 예약취소는 이용예정일 2일전까지 마이페이지를 통해 취소해 주시기 바랍니다. \n\n2. 프로그램 시작시간 10분전까지 도착해주시기 바랍니다.\n\n3. 기상 상황(우천 또는 흐림)에 따라 1일 체험 프로그램이 취소될 수 있으며, 취소 시 사전에 별도 안내를 드릴 예정입니다.\n\n4. 청소년은 보호자 동반 필수입니다.\n\n5. 중복신청 시 자동취소 될 수 있습니다."
      },
      {
        "serviceId": "S260209115119291423",
        "title": "북한산천문교육센터 1월 정기체험 프로그램",
        "originalCategory": "자연/과학",
        "category": "craftMaking",
        "statusText": "예약마감",
        "paidType": "유료",
        "targetText": "초등학생",
        "audienceTags": [
          "children",
          "family"
        ],
        "receptionStartAt": "2026-12-01T15:00:00",
        "receptionEndAt": "2027-01-27T00:00:00",
        "useStartAt": "2026-02-09T00:00:00",
        "useEndAt": "2027-01-27T00:00:00",
        "serviceUrl": "https://yeyak.seoul.go.kr/web/reservation/selectReservView.do?rsv_svc_id=S260209115119291423",
        "imageUrl": "https://yeyak.seoul.go.kr/web/common/file/FileDown.do?file_id=17972097361555QQC4007C0KWYXAV980JIW5H8",
        "telephone": "02-901-2326~7",
        "detailText": "1. 공공시설 예약서비스 이용시 필수 준수사항\n모든 서비스의 이용은 담당 기관의 규정에 따릅니다. 각 시설의 규정 및 허가조건을 반드시 준수하여야 합니다.\n각 관리기관의 시설물과 부대시설을 이용함에 있어 담당자들과 협의 후 사용합니다.\n각 관리기관의 사고 발생시 서울시청에서는 어떠한 책임도 지지않습니다.\n시설이용료 납부는 각 관리기관에서 규정에 준 합니다.\n본 사이트와 각 관리기관의 규정을 위반할시에는 시설이용 취소 및 시설이용 불허의 조치를 취할 수 있습니다.\n접수시간을 기준으로 브라우저에서 새로고침을 하면 변경된 정보를 볼 수 있습니다.\n2. 시설예약\n비회원일 경우에는 실명 확인을 통하여 사용하실 수 있으며 서울시 통합 회원에 가입 하시게 되면 서울시에서 제공하는 다양하고 많은 혜택을 받으실 수 있습니다.\n3. 상세내용\n\n○ 2027년 1월분 정기체험 일정이 2026년 12월 1일(화) 15:00에 오픈됩니다.\n\n○ 다음 2월분 일정은 1월 5일(화) 15:00에 오픈 될 예정입니다.\n\n○ 2027학년도 2학년, 4학년은 4월 프로그램(봄철별자리)부터 신청 가능하며, 예약은 3월 2일 15시부터 진행됩니다. \n\n○ 회원가입은 반드시 보호자 명의로 진행하여 주시기 바랍니다.\n\n○ 결제 단계에서 아동의 학년과 성명을 정확히 기재하여 주시기 바랍니다. \n\n※ 수 강료 감면 대상자는 해당 증빙서류를 반드시 사전에 준비해 주시기 바랍니다.\n\n※ 감면 혜택은 중복 적용이 불가합니다.\n\n※ 감면대상자 예시 \n\n1. 강북구민 &ndash; 자녀의 최근 6개월 이내 발급된 주민등록등본 또는 주민등록초본 스캔본 제출 (20% 감면)\n\n2. 강북구민+다둥이행복카드 &ndash; 최근 6개월 이내 발급된 주민등록등본 스캔본과 다둥이행복카드 전면부 스캔본 둘 다 제출 (30% 감면)\n\n3. 국민기초생활수급자 &ndash; 최근 6개월 이내 발급된 국민기초생활수급자증명서 스캔본 제출 (30% 감면) \n\n4. 한부모가족 &ndash; 최근 6개월 이내 발급된 한부모가족증명서 스캔본 제출 (30% 감면) \n\n5. 장애인 &ndash; 장애인등록증 또는 장애인복지카드 사본 제출 (50% 감면) \n\n감면대상자 온라인 증빙서류 첨부시, 개인정보보호를 위하여 민감한 개인정보는 반드시 가려서(마스킹) 첨부하여 주시기 바랍니다.\n\n※(예시) 강북구 이하의 상세한 도로명주소, 주민등록번호 뒷자리, 신용(체크)카드번호, 유효기간 등\n\n타 지자체(강북구 제외) 주민으로 다둥이행복카드소지자 가정의 경우에는 감면적용되지 않으니 일반요금(15,000원)으로 신청 요망. \n\n4. 주의사항\n\"예약자 안내사항\" \n\n1. 예약취소는 이용예정일 2일전까지 마이페이지를 통해 취소해 주시기 바랍니다.(취소하지 않는 경우 환불 불가)\n\n2. 프로그램 시작시간 10분전까지 도착해주시기 바랍니다.\n\n3. 기상악화로 인해 천체관측이 불가해도 프로그램은 일정대로 실내에서 진행됩니다.\n\n4. 서울시공공예약서비스 신청 시 거주지 인증을 미리 완료 해야, 결제 진행 시 차질없이 진행됩니다.\n\n5. 수강료 감면 기준(첨부문서 확인)에 해당하는 경우 증빙자료를 제출하여 주시기 바랍니다.\n\n※(증빙자료를 제출하지 않는 경우 추후 신청이 어려울 수 있습니다. 2개 이상의 감면 사유에 해당하는 경우 가장 높은 감면율만 적용됩니다.)\n\n6. (주)아스트로캠프와의 협약이 2026년 4월 1일자로 종료되어, 2026년 4월부터 강북구청에서 새로운 커리큘럼으로 직접 운영합니다.\n\n7. 주차장이 이용 불가하오니, 가급적 대중교통 이용을 권장합니다."
      }
    ]
  },
  {
    "id": "seoul-education-1a2067e2",
    "name": "강북청년창업마루",
    "fullPlaceName": "강북청년창업마루",
    "operationScope": "insideSeoul",
    "district": "강북구",
    "locationLabel": "서울 강북구",
    "primaryCategory": "natureEnvironment",
    "categoryNames": [
      "natureEnvironment"
    ],
    "originalCategoryNames": [
      "청년정보"
    ],
    "longitude": 127.01735,
    "latitude": 37.64741,
    "imageUrl": "https://yeyak.seoul.go.kr/web/common/file/FileDown.do?file_id=17986934190449W93K11E9U39UP1TIELPYFXVW",
    "officialUrl": "https://yeyak.seoul.go.kr/web/reservation/selectReservView.do?rsv_svc_id=S261231140242448834",
    "programCount": 1,
    "programs": [
      {
        "serviceId": "S261231140242448834",
        "title": "[서울청년센터 강북] 1월 티톡: 새해, 나를 새로고침! 참여자 모집",
        "originalCategory": "청년정보",
        "category": "natureEnvironment",
        "statusText": "접수중",
        "paidType": "무료",
        "targetText": "청년",
        "audienceTags": [
          "youth"
        ],
        "receptionStartAt": "2026-12-31T00:00:00",
        "receptionEndAt": "2027-01-17T00:00:00",
        "useStartAt": "2026-12-31T00:00:00",
        "useEndAt": "2027-01-22T00:00:00",
        "serviceUrl": "https://yeyak.seoul.go.kr/web/reservation/selectReservView.do?rsv_svc_id=S261231140242448834",
        "imageUrl": "https://yeyak.seoul.go.kr/web/common/file/FileDown.do?file_id=17986934190449W93K11E9U39UP1TIELPYFXVW",
        "telephone": "02-908-8236",
        "detailText": "1. 공공시설 예약서비스 이용시 필수 준수사항\n모든 서비스의 이용은 담당 기관의 규정에 따릅니다. 각 시설의 규정 및 허가조건을 반드시 준수하여야 합니다.\n각 관리기관의 시설물과 부대시설을 이용함에 있어 담당자들과 협의 후 사용합니다.\n각 관리기관의 사고 발생시 서울시청에서는 어떠한 책임도 지지않습니다.\n시설이용료 납부는 각 관리기관에서 규정에 준 합니다.\n본 사이트와 각 관리기관의 규정을 위반할시에는 시설이용 취소 및 시설이용 불허의 조치를 취할 수 있습니다.\n접수시간을 기준으로 브라우저에서 새로고침을 하면 변경된 정보를 볼 수 있습니다.\n2. 시설예약\n비회원일 경우에는 실명 확인을 통하여 사용하실 수 있으며 서울시 통합 회원에 가입 하시게 되면 서울시에서 제공하는 다양하고 많은 혜택을 받으실 수 있습니다.\n3. 상세내용\n\n[서울청년센터 강북] 1월 티톡: 새해, 나를 새로고침! 참여자 모집 🔄✨\n\n안녕하세요! 서울청년센터 강북입니다.\n\n이번 1월 티톡은 청년지원정보를 알아보고, 새로운 마음으로 2027년을 시작해 보는 시간이에요~\n\n매년 반복되는 작심삼일, 버리고 싶은 습관, 미뤄왔던 새해 목표가 있으신가요? 🤔\n\n묵은 습관은 파쇄기로 안녕! 👋\n\n유용한 청년지원정보부터 설레는 새해 다짐까지, 함께 새로운 시작을 만들어 봐요!\n\n버리고 싶은 습관과 행동을 종이에 적어 파쇄기로 시원하게 날려버리고, 나만의 새해 목표와 실천 다짐 카드를 작성해 보아요! 📝✨\n\n다른 청년들과 새해 목표를 공유하고 서로 응원하며 자연스럽게 교류할 수 있어요! 🤝\n\n📅 일시\n\n1회차: 1/21(목) 15:00~16:00\n\n2회차: 1/22(금) 15:00~16:00\n\n*신청회차를 확인해주세요.\n\n📍 장소: 서울청년센터 강북 4층 회의실\n\n🏠 주소: 서울 강북구 노해로23길 123 강북청년창업마루\n\n👥 대상: 각 회차별 청년 10명\n\n🎉 어떤 활동을 하나요?\n\n✔ 2027년 청년지원정보 및 센터 프로그램 알아보기 📋\n\n✔ 파쇄기를 활용해 버리고 싶은 습관과 행동에 작별 인사하기 👋\n\n✔ 나만의 새해 목표 및 실천 다짐 카드 작성하기 🎯\n\n✔ 다른 청년들과 새해 목표를 공유하고 서로 응원하기 💪\n\n✅ 신청 방법\n\n서울공공서비스예약 홈페이지에서 &lsquo;새로고침&rsquo; 검색 후 신청 📲\n\n⚠️ 유의사항\n\n*선정자 대상으로 안내 문자 발송 예정입니다.\n\n*미선정되실 경우, 별도의 연락이 없음을 안내드립니다.\n\n*문자 회신이 있어야 최종 참여 확정됩니다.\n\n*회신이 없거나 미선정 시 참여가 어렵습니다.\n\n*선정되지 않은 경우, 현장 참여는 어렵습니다.\n\n*신청자가 많을 시 조기 마감될 수 있습니다.\n\n💬 이런 분들에게 추천해요\n\n✔ 2027년 새로운 청년지원정보가 필요한 분 📋\n\n✔ 버리고 싶은 습관이나 행동이 있는 분 👋\n\n✔ 새해 목표를 세우고 실천하고 싶은 분 🎯\n\n✔ 작심삼일에서 벗어나 새로운 변화를 만들고 싶은 분 💪\n\n✔ 다른 청년들과 자연스럽게 어울리고 싶은 분 👫\n\n지난해의 아쉬움은 비우고, 새로운 목표와 설렘으로 채우는 2027년! 🌱\n\n새해에는 어떤 모습의 내가 되고 싶은가요?\n\n더 나은 나를 위한 첫걸음, 서울청년센터 강북과 함께 새로고침 해보아요! 🔄💚\n\n여러분의 참여를 기다려요~ 😊 \n\n4. 주의사항\n⚠️ 유의사항 \n\n참여자 선정은 강북구 거주 청년을 우선으로 진행됩니다. \n\n선정 여부는 프로그램 개별 문자로 안내되며, 반드시 회신해주셔야 최종 참여가 확정됩니다. \n\n회신이 없거나 문자를 받지 못한 경우, 프로그램 참여가 어려울 수 있습니다.\n\n무단 불참 시 향후 서울청년센터 강북 프로그램 참여에 제한이 있을 수 있으…"
      }
    ]
  },
  {
    "id": "seoul-education-6f5ffebe",
    "name": "강서습지생태공원안내센터",
    "fullPlaceName": "강서한강공원>강서습지생태공원>강서습지생태공원안내센터",
    "operationScope": "insideSeoul",
    "district": "강서구",
    "locationLabel": "서울 강서구",
    "primaryCategory": "natureEnvironment",
    "categoryNames": [
      "natureEnvironment"
    ],
    "originalCategoryNames": [
      "자연/과학"
    ],
    "longitude": 126.81714580273987,
    "latitude": 37.586039665497296,
    "imageUrl": "https://yeyak.seoul.go.kr/web/common/file/FileDown.do?file_id=1797915187380MWJIRXZXVNGGJ011G3HR3FQOP",
    "officialUrl": "https://yeyak.seoul.go.kr/web/reservation/selectReservView.do?rsv_svc_id=S261222134607543221",
    "programCount": 2,
    "programs": [
      {
        "serviceId": "S261222140056661967",
        "title": "[강서습지]_강서습지 야생조류 시민모니터링",
        "originalCategory": "자연/과학",
        "category": "natureEnvironment",
        "statusText": "접수중",
        "paidType": "무료",
        "targetText": "성인",
        "audienceTags": [
          "adult"
        ],
        "receptionStartAt": "2026-12-22T00:00:00",
        "receptionEndAt": "2027-01-16T00:00:00",
        "useStartAt": "2026-12-22T00:00:00",
        "useEndAt": "2027-12-31T00:00:00",
        "serviceUrl": "https://yeyak.seoul.go.kr/web/reservation/selectReservView.do?rsv_svc_id=S261222140056661967",
        "imageUrl": "https://yeyak.seoul.go.kr/web/common/file/FileDown.do?file_id=1797915880861OGNWY7D34Z3G7VU9X7ZC1LXF2",
        "telephone": "",
        "detailText": "1. 공공시설 예약서비스 이용시 필수 준수사항\n모든 서비스의 이용은 담당 기관의 규정에 따릅니다. 각 시설의 규정 및 허가조건을 반드시 준수하여야 합니다.\n각 관리기관의 시설물과 부대시설을 이용함에 있어 담당자들과 협의 후 사용합니다.\n각 관리기관의 사고 발생시 서울시청에서는 어떠한 책임도 지지않습니다.\n시설이용료 납부는 각 관리기관에서 규정에 준 합니다.\n본 사이트와 각 관리기관의 규정을 위반할시에는 시설이용 취소 및 시설이용 불허의 조치를 취할 수 있습니다.\n접수시간을 기준으로 브라우저에서 새로고침을 하면 변경된 정보를 볼 수 있습니다.\n2. 시설예약\n비회원일 경우에는 실명 확인을 통하여 사용하실 수 있으며 서울시 통합 회원에 가입 하시게 되면 서울시에서 제공하는 다양하고 많은 혜택을 받으실 수 있습니다.\n3. 상세내용\n\n* 야외활동인 만큼 모자, 긴팔, 긴바지, 운동화 착용하고 마실 물 챙기시기 바랍니다.\n\n활동장소 : 강서습지생태공원\n\n모이는 장소 : 강서습지생태공원터 안내센터 3층 생태교실\n\n오시는길 : 방화역 1번 출구 하차 ---> 방화동삼익아파트(16-957) 정류장에서 07번 마을 버스 승차 ---> 생태공원 정류장 하차 ---> 7분 정도 걷기 \n\n4. 주의사항\n\n- 매월 2회 연간운영되는 프로그램 입니다. \n\n50% 이상 참여가능하신분 신청해주세요 \n\n신청 문의 전화 : *** \n\n- 프로그램 시간을 지켜주시기 바랍니다 . \n\n- 기상 및 현장상황에 따라 프로그램이 변동 또는 취소 될 수 있습니다. \n\n* 김포공항 방면 올림픽대로 이용시 오시는 길 안내 * \n\n녹색길을 따라 오시면 됩니다.(연두색길은 인천공항 가는길입니다. 잘못 가면 30분 돌아와야합니다.) \n\n초록선을 따라 오시면 강서습지생태공원으로 진입합니다."
      },
      {
        "serviceId": "S261222134607543221",
        "title": "[강서습지] 강서습지 새를 보다",
        "originalCategory": "자연/과학",
        "category": "natureEnvironment",
        "statusText": "예약마감",
        "paidType": "무료",
        "targetText": "가족(초등이상 포함 가족)",
        "audienceTags": [
          "children",
          "family"
        ],
        "receptionStartAt": "2026-12-22T00:00:00",
        "receptionEndAt": "2027-01-31T00:00:00",
        "useStartAt": "2026-12-22T00:00:00",
        "useEndAt": "2027-01-31T00:00:00",
        "serviceUrl": "https://yeyak.seoul.go.kr/web/reservation/selectReservView.do?rsv_svc_id=S261222134607543221",
        "imageUrl": "https://yeyak.seoul.go.kr/web/common/file/FileDown.do?file_id=1797915187380MWJIRXZXVNGGJ011G3HR3FQOP",
        "telephone": "",
        "detailText": "1. 공공시설 예약서비스 이용시 필수 준수사항\n모든 서비스의 이용은 담당 기관의 규정에 따릅니다. 각 시설의 규정 및 허가조건을 반드시 준수하여야 합니다.\n각 관리기관의 시설물과 부대시설을 이용함에 있어 담당자들과 협의 후 사용합니다.\n각 관리기관의 사고 발생시 서울시청에서는 어떠한 책임도 지지않습니다.\n시설이용료 납부는 각 관리기관에서 규정에 준 합니다.\n본 사이트와 각 관리기관의 규정을 위반할시에는 시설이용 취소 및 시설이용 불허의 조치를 취할 수 있습니다.\n접수시간을 기준으로 브라우저에서 새로고침을 하면 변경된 정보를 볼 수 있습니다.\n2. 시설예약\n비회원일 경우에는 실명 확인을 통하여 사용하실 수 있으며 서울시 통합 회원에 가입 하시게 되면 서울시에서 제공하는 다양하고 많은 혜택을 받으실 수 있습니다.\n3. 상세내용\n\n4. 주의사항\n\n- 접수시 참여가족수를 모두 신청해 주시기 바랍니다 .\n\n초등학생 이상 가족단위로 진행되는 프로그램 입니다 . \n\n- 프로그램 시간을 지켜주시기 바랍니다 . \n\n- 예약인원이 5 명 이하일 경우 프로그램이 취소될 수 있습니다 . \n\n- 기상 및 현장상황에 따라 프로그램이 변동 또는 취소 될 수 있습니다.\n\n- 예약취소는 2일 전까지 해주시기 바랍니다. \n\n* 김포공항 방면 올림픽대로 이용시 오시는 길 안내 * \n\n김포공항 방면 올림픽대로 이용시 초록선과 연두선이 나타나 혼선을 일으킵니다. 초록선을 따라 오세요\n\n(연두선은 인천공항, 청라방면임)​​​​​​ \n\n초록선을 따라 오시면 강서습지생태공원으로 진입합니다. \n\n회전교차로를 돌아 우회전하면 오른쪽에 주차장 진입구가 있습니다.\n\n노란색 화장실 건물 뒷편에 주차하시면 강서안내센터와 가장 가깝습니다. \n\n주차장 끝에서 보면 강서안내센터 건물이 보입니다.\n\n자전거도로는 위험하니 차량도로 왼편 끝으로 붙어서 걸어오세요\n\n계단을 이용해 3층으로 올라오셔서 생태교실로 들어오시면 됩니다."
      }
    ]
  },
  {
    "id": "seoul-education-f553c1e6",
    "name": "서울어린이대공원 녹색교실",
    "fullPlaceName": "서울어린이대공원 녹색교실",
    "operationScope": "insideSeoul",
    "district": "광진구",
    "locationLabel": "서울 광진구",
    "primaryCategory": "craftMaking",
    "categoryNames": [
      "craftMaking"
    ],
    "originalCategoryNames": [
      "공예/취미"
    ],
    "longitude": 127.07640809215353,
    "latitude": 37.54885733182838,
    "imageUrl": "https://yeyak.seoul.go.kr/web/common/file/FileDown.do?file_id=1798593043127FU1ZZB6QWQ2X72UIZR778G6IM",
    "officialUrl": "https://yeyak.seoul.go.kr/web/reservation/selectReservView.do?rsv_svc_id=S261230100054939314",
    "programCount": 1,
    "programs": [
      {
        "serviceId": "S261230100054939314",
        "title": "1/9(토) 서울어린이대공원 자연생태 체험교실_복조리 만들기- 보호자 동반, 오전오후 각1회 운영",
        "originalCategory": "공예/취미",
        "category": "craftMaking",
        "statusText": "접수중",
        "paidType": "유료",
        "targetText": "어린이(6~9세)",
        "audienceTags": [
          "children",
          "family"
        ],
        "receptionStartAt": "2027-01-01T10:00:00",
        "receptionEndAt": "2027-01-08T17:00:00",
        "useStartAt": "2027-01-01T00:00:00",
        "useEndAt": "2027-01-09T00:00:00",
        "serviceUrl": "https://yeyak.seoul.go.kr/web/reservation/selectReservView.do?rsv_svc_id=S261230100054939314",
        "imageUrl": "https://yeyak.seoul.go.kr/web/common/file/FileDown.do?file_id=1798593043127FU1ZZB6QWQ2X72UIZR778G6IM",
        "telephone": "02-450-9338",
        "detailText": "1. 공공시설 예약서비스 이용시 필수 준수사항\n모든 서비스의 이용은 담당 기관의 규정에 따릅니다. 각 시설의 규정 및 허가조건을 반드시 준수하여야 합니다.\n각 관리기관의 시설물과 부대시설을 이용함에 있어 담당자들과 협의 후 사용합니다.\n각 관리기관의 사고 발생시 서울시청에서는 어떠한 책임도 지지않습니다.\n시설이용료 납부는 각 관리기관에서 규정에 준 합니다.\n본 사이트와 각 관리기관의 규정을 위반할시에는 시설이용 취소 및 시설이용 불허의 조치를 취할 수 있습니다.\n접수시간을 기준으로 브라우저에서 새로고침을 하면 변경된 정보를 볼 수 있습니다.\n2. 시설예약\n비회원일 경우에는 실명 확인을 통하여 사용하실 수 있으며 서울시 통합 회원에 가입 하시게 되면 서울시에서 제공하는 다양하고 많은 혜택을 받으실 수 있습니다.\n3. 상세내용\n\n야생탐사대와 함께하는 \"자연생태\" 체험 교실 !! \n\n아이들을 위하여 다양한 프로그램을 준비했습니다.\n\n공원의 자연을 활용한 다양한 체험 수업에 참여해보세요~~!! \n\n<모바일 화면으로는 정보가 일부 표시되지 않을 수 있습니다. PC버전 혹은 Web을 통한 접속을 권장드립니다>\n\n<모집개요> \n\n○ 대 상 : 6세 ~ 9세 어린이 12명 \n\n○ 교 육 일 : 2027년 1월 9일 (토) \n\n○ 교육시간 : <1회차> 11: 00 ~ 12:30 (90분) \n\n<2회차> 14: 00 ~ 15:30 (90분) \n\n○ 접수기간 : 2027년 1월 1일(금) 10:00 ~ 1월 8일(금) 17:00 까지 \n\n○ 금액(참가비) : 3천원/인 (보호자 동반 필수, 어린이의 요금만 내시면 됩니다) \n\nex) 어린이 1인 + 보호자 1인 = 3,000원\n\n어린이 1인 + 보호자 2인 = 3,000원\n\n어린이 2인 + 보호자 2인 = 6,000원 \n\n○ 체험장소 : 어린이대공원 정문 고객센터 뒤 녹색교실 \n\n○ 운영내용 : 복조리 유래알고 옛 조상의 지혜를 살펴본다. 색끈으로 전통 복조리 만들어 보기 \n\n<주의사항> \n\n※ 서울특별시 도시공원조례 제 19조에 따라 취소 수수료가 공제됨을 알려드립니다.\n\n프로그램 7일 전까지 혹은 예약당일 취소 : 이용료 전액 반환,\n\n사용일 6~3일 전까지 취소 : 이용료의 100분의 10을 공제한 나머지 금액 반환,\n\n사용일 2~1일 전까지 취소 : 이용료의 100분의 30을 공제한 나머지 금액 반환\n\n※ 프로그램 1일 전까지만 취소가 가능하며, 당일 취소 환불 불가합니다. (노쇼 지양) \n\n※ 우천 혹은 기상악화 등으로 취소 및 환불처리될 수 있습니다 \n\n※ 결제 시스템 오류 문의는 이용 중인 카드사로 개별문의 바랍니다.\n\n(결제 오류로 인한 접수를 못하신 건에 대하여 추가 접수 불가합니다) \n\n4. 주의사항\n※ 주의사항 \n주차장은 정문,후문,구의문 주차장을 이용하시기 바랍니다. (주차료는 별도) \n\n1. 공원입장료는 무료입니다. \n\n2. 녹색교실은 어린이대공원 정문 고객센터 뒤에 위치하고 있습니다. \n\n3. 상담가능시간 : 오전 10:00 ~ 17 :00 (평일) \n\n** 참여자 주의 사항 ** \n1. 프로그램 예약 시간 10 분 전 도착해주세요 . \n2. 무단결석은 이용을 원하는 다른 분들에게 피해를 주는 일입니다 . \n3. 원활한 진행을 위해 예약 취소는 프로그램 진행 1 일전까지 꼭 취소해 주세요 . \n4. 사전 취소 없이 불참한 경우 , 이후 신청 프로그램에서 제외 될 수 있습니다 . \n5. 취소수수료는 서울특별시 도시공원조례 제 19 조 ( 요금 등의 환불 ) 내용에 따릅니다 . \n6. 프로그램 관련 ( 내용변경 , 취소 등 ) 안내시 문자로 연락드리오니 예약시 휴대폰 SMS 수신거부를 체크하지 마세요 . \n\n*…"
      }
    ]
  },
  {
    "id": "seoul-education-e21e24db",
    "name": "서울어린이대공원 동물원",
    "fullPlaceName": "서울어린이대공원 동물원",
    "operationScope": "insideSeoul",
    "district": "광진구",
    "locationLabel": "서울 광진구",
    "primaryCategory": "craftMaking",
    "categoryNames": [
      "craftMaking",
      "natureEnvironment"
    ],
    "originalCategoryNames": [
      "기타"
    ],
    "longitude": 127.0825583250294,
    "latitude": 37.54831138263055,
    "imageUrl": "https://yeyak.seoul.go.kr/web/common/file/FileDown.do?file_id=1798000555206IAPPRQDBHXSYZYG9N6AN6099C",
    "officialUrl": "https://yeyak.seoul.go.kr/web/reservation/selectReservView.do?rsv_svc_id=S261223132815431581",
    "programCount": 2,
    "programs": [
      {
        "serviceId": "S261223141006909746",
        "title": "[1월 겨울방학]서울어린이대공원 동물친구들 이사가는 날",
        "originalCategory": "기타",
        "category": "craftMaking",
        "statusText": "접수중",
        "paidType": "유료",
        "targetText": "어린이(만 5세 이상~8세(초등저학년))",
        "audienceTags": [
          "children",
          "family"
        ],
        "receptionStartAt": "2027-01-01T09:00:00",
        "receptionEndAt": "2027-01-28T17:00:00",
        "useStartAt": "2027-01-01T00:00:00",
        "useEndAt": "2027-01-30T00:00:00",
        "serviceUrl": "https://yeyak.seoul.go.kr/web/reservation/selectReservView.do?rsv_svc_id=S261223141006909746",
        "imageUrl": "https://yeyak.seoul.go.kr/web/common/file/FileDown.do?file_id=17980028426950ZE37LCOBZKCF4732Y0BVOKX7",
        "telephone": "02-450-9356",
        "detailText": "1. 공공시설 예약서비스 이용시 필수 준수사항\n모든 서비스의 이용은 담당 기관의 규정에 따릅니다. 각 시설의 규정 및 허가조건을 반드시 준수하여야 합니다.\n각 관리기관의 시설물과 부대시설을 이용함에 있어 담당자들과 협의 후 사용합니다.\n각 관리기관의 사고 발생시 서울시청에서는 어떠한 책임도 지지않습니다.\n시설이용료 납부는 각 관리기관에서 규정에 준 합니다.\n본 사이트와 각 관리기관의 규정을 위반할시에는 시설이용 취소 및 시설이용 불허의 조치를 취할 수 있습니다.\n접수시간을 기준으로 브라우저에서 새로고침을 하면 변경된 정보를 볼 수 있습니다.\n2. 시설예약\n비회원일 경우에는 실명 확인을 통하여 사용하실 수 있으며 서울시 통합 회원에 가입 하시게 되면 서울시에서 제공하는 다양하고 많은 혜택을 받으실 수 있습니다.\n3. 상세내용\n\n* 프로그램은 우천시에도 진행됩니다.\n\n* 수업집결지는 동물교실(열대동물관 2층) 입니다. \n\n* 프로그램 이용요금은 어린이 인원수에 맞게 해주시면 됩니다.(5,000원/어린이) \n\n* 수업참여는 부모동반 가능합니다. \n\n* 재료는 인당 1개씩 지급됩니다. \n\n* 2회차 수업 키링만들기는 재료수급상황에 따라 다른 재료로 대체될 수 있음을 미리 안내드립니다. \n\n* 수업시간 엄수 및 편한 복장으로 수업 참여바랍니다. \n\n4. 주의사항\n1. 프로그램 예약 시간 10분 전 도착해주세요.\n\n2. 무단결석은 이용을 원하는 다른 분들에게 피해를 주는 일입니다.\n\n3. 원활한 진행을 위해 예약 취소는 프로그램 진행 1일전까지 꼭 취소해 주세요.\n\n4. 사전 취소 없이 불참한 경우,이후 신청 프로그램에서 제외 될 수 있습니다.\n\n5. 취소수수료는 서울특별시 도시공원조례 제19조(요금 등의 환불) 내용에 따릅니다.\n\n6. 프로그램 관련(내용변경,취소 등) 안내시 문자로 연락드리오니 예약시 휴대폰SMS수신거부를 체크하지 마세요.\n\n7. 프로그램 운영인원 5인 미달 시 서울특별시 도시공원 조례 제8조 및 시행규칙 제6조에 따라 취소됩니다.\n\n**환불규정안내**\n\n「서울특별시 도시공원 조례」 일부 개정에 따라 이용료 환불규정이 변경되었으니 아래 내용을 확인 후 이용 신청 바랍니다.\n\n환불규정안내 \n\n<서울특별시 도시공원 조례>\n\n제19조(요금 등의 환불) ※ 부칙(시행일: 21. 6. 1.)\n\n① 사전 납부된 입장료・이용료는 환불할 수 있으며 이용자가 취소하는 경우에는 다음 각 호의\n\n구분에 따라 납부된 이용료를 반환하여야 한다.\n\n1 .천재지변 및 불가항력 등의 사유로 인하여 취소한 경우: 이용료 전액 반환\n\n2. 사용일 7일 전까지 취소한 경우 또는 예약당일 취소: 이용료 전액 반환\n\n3. 사용일 6일~3일 전까지 취소한 경우: 이용료의 100분의 10을 공제한 나머지 금액 반환\n\n4. 사용일 2일~1일전까지 취소한 경우: 이용료의 100분의 30을 공제한 나머지 금액 반환\n\n5. 사용일 이후 취소한 경우: 환불 불가"
      },
      {
        "serviceId": "S261223132815431581",
        "title": "[1월 23,24/30,31 주말]서울어린이대공원 동물탐정단 시리즈",
        "originalCategory": "기타",
        "category": "natureEnvironment",
        "statusText": "예약마감",
        "paidType": "유료",
        "targetText": "어린이(만 5세 이상~9세)",
        "audienceTags": [
          "children"
        ],
        "receptionStartAt": "2027-01-01T10:00:00",
        "receptionEndAt": "2027-01-30T17:00:00",
        "useStartAt": "2026-12-23T00:00:00",
        "useEndAt": "2027-02-01T00:00:00",
        "serviceUrl": "https://yeyak.seoul.go.kr/web/reservation/selectReservView.do?rsv_svc_id=S261223132815431581",
        "imageUrl": "https://yeyak.seoul.go.kr/web/common/file/FileDown.do?file_id=1798000555206IAPPRQDBHXSYZYG9N6AN6099C",
        "telephone": "02-450-9356",
        "detailText": "1. 공공시설 예약서비스 이용시 필수 준수사항\n모든 서비스의 이용은 담당 기관의 규정에 따릅니다. 각 시설의 규정 및 허가조건을 반드시 준수하여야 합니다.\n각 관리기관의 시설물과 부대시설을 이용함에 있어 담당자들과 협의 후 사용합니다.\n각 관리기관의 사고 발생시 서울시청에서는 어떠한 책임도 지지않습니다.\n시설이용료 납부는 각 관리기관에서 규정에 준 합니다.\n본 사이트와 각 관리기관의 규정을 위반할시에는 시설이용 취소 및 시설이용 불허의 조치를 취할 수 있습니다.\n접수시간을 기준으로 브라우저에서 새로고침을 하면 변경된 정보를 볼 수 있습니다.\n2. 시설예약\n비회원일 경우에는 실명 확인을 통하여 사용하실 수 있으며 서울시 통합 회원에 가입 하시게 되면 서울시에서 제공하는 다양하고 많은 혜택을 받으실 수 있습니다.\n3. 상세내용\n\n* 프로그램은 우천시에도 진행됩니다.\n\n* 수업집결지는 동물교실(열대동물관 2층) 입니다. \n\n* 프로그램 이용요금은 인당입니다(5,000원/인) \n\n* 재료는 인당 1개씩 지급됩니다. \n\n* 수업시간 엄수 및 편한 복장으로 수업 참여바랍니다. \n\n4. 주의사항\n1. 프로그램 예약 시간 10분 전 도착해주세요.\n\n2. 무단결석은 이용을 원하는 다른 분들에게 피해를 주는 일입니다.\n\n3. 원활한 진행을 위해 예약 취소는 프로그램 진행 1일전까지 꼭 취소해 주세요.\n\n4. 사전 취소 없이 불참한 경우,이후 신청 프로그램에서 제외 될 수 있습니다.\n\n5. 취소수수료는 서울특별시 도시공원조례 제19조(요금 등의 환불) 내용에 따릅니다.\n\n6. 프로그램 관련(내용변경,취소 등) 안내시 문자로 연락드리오니 예약시 휴대폰SMS수신거부를 체크하지 마세요.\n\n7. 프로그램 운영인원 5인 미달 시 서울특별시 도시공원 조례 제8조 및 시행규칙 제6조에 따라 취소됩니다.\n\n**환불규정안내**\n\n「서울특별시 도시공원 조례」 일부 개정에 따라 이용료 환불규정이 변경되었으니 아래 내용을 확인 후 이용 신청 바랍니다.\n\n환불규정안내 \n\n<서울특별시 도시공원 조례>\n\n제19조(요금 등의 환불) ※ 부칙(시행일: 21. 6. 1.)\n\n① 사전 납부된 입장료・이용료는 환불할 수 있으며 이용자가 취소하는 경우에는 다음 각 호의\n\n구분에 따라 납부된 이용료를 반환하여야 한다.\n\n1 .천재지변 및 불가항력 등의 사유로 인하여 취소한 경우: 이용료 전액 반환\n\n2. 사용일 7일 전까지 취소한 경우 또는 예약당일 취소: 이용료 전액 반환\n\n3. 사용일 6일~3일 전까지 취소한 경우: 이용료의 100분의 10을 공제한 나머지 금액 반환\n\n4. 사용일 2일~1일전까지 취소한 경우: 이용료의 100분의 30을 공제한 나머지 금액 반환\n\n5. 사용일 이후 취소한 경우: 환불 불가"
      }
    ]
  },
  {
    "id": "seoul-education-e7394f4f",
    "name": "구로구보건소",
    "fullPlaceName": "구로구보건소",
    "operationScope": "insideSeoul",
    "district": "구로구",
    "locationLabel": "서울 구로구",
    "primaryCategory": "healthSportsSafety",
    "categoryNames": [
      "healthSportsSafety"
    ],
    "originalCategoryNames": [
      "기타"
    ],
    "longitude": 126.88933,
    "latitude": 37.50011,
    "imageUrl": "https://yeyak.seoul.go.kr/web/common/file/FileDown.do?file_id=1708046836155PQAG8TEAIMNRNVTN69QVKM73N",
    "officialUrl": "https://yeyak.seoul.go.kr/web/reservation/selectReservView.do?rsv_svc_id=S240216102716521993",
    "programCount": 1,
    "programs": [
      {
        "serviceId": "S240216102716521993",
        "title": "구로구보건소 심폐소생술 상설교육장",
        "originalCategory": "기타",
        "category": "healthSportsSafety",
        "statusText": "예약마감",
        "paidType": "무료",
        "targetText": "성인, 청소년",
        "audienceTags": [
          "teen",
          "adult"
        ],
        "receptionStartAt": "2027-01-01T00:00:00",
        "receptionEndAt": "2027-12-31T00:00:00",
        "useStartAt": "2027-01-01T00:00:00",
        "useEndAt": "2027-12-31T00:00:00",
        "serviceUrl": "https://yeyak.seoul.go.kr/web/reservation/selectReservView.do?rsv_svc_id=S240216102716521993",
        "imageUrl": "https://yeyak.seoul.go.kr/web/common/file/FileDown.do?file_id=1708046836155PQAG8TEAIMNRNVTN69QVKM73N",
        "telephone": "02-860-3263",
        "detailText": "1. 공공시설 예약서비스 이용시 필수 준수사항\n모든 서비스의 이용은 담당 기관의 규정에 따릅니다. 각 시설의 규정 및 허가조건을 반드시 준수하여야 합니다.\n각 관리기관의 시설물과 부대시설을 이용함에 있어 담당자들과 협의 후 사용합니다.\n각 관리기관의 사고 발생시 서울시청에서는 어떠한 책임도 지지않습니다.\n시설이용료 납부는 각 관리기관에서 규정에 준 합니다.\n본 사이트와 각 관리기관의 규정을 위반할시에는 시설이용 취소 및 시설이용 불허의 조치를 취할 수 있습니다.\n접수시간을 기준으로 브라우저에서 새로고침을 하면 변경된 정보를 볼 수 있습니다.\n2. 시설예약\n비회원일 경우에는 실명 확인을 통하여 사용하실 수 있으며 서울시 통합 회원에 가입 하시게 되면 서울시에서 제공하는 다양하고 많은 혜택을 받으실 수 있습니다.\n3. 상세내용\n*구로구 보건소 상설교육장 심폐소생술 교육 안내* \n\n교육내용 : 응급처치 및 심폐소생술 이론 및 실습\n\n교육시간 : 14:00~16:00 (2시간) \n\n교육장소 : 구로구보건소 9층 강당 (주소 : 구로중앙로28길 66)\n\n신청방법 : 상단 캘린더에 신청 가능 한 날짜를 확인 후 신청 4. 주의사항\n○ 주차공간이 매우 협소하오니, 대중교통을 이용하여 방문해 주시기 바랍니다. (주차비 지원 X) \n\n○ 교육시작 10분전까지 입장해 주시기 바랍니다.\n\n○ 심폐소생술 교육 확인증은 1회만 발급 가능 합니다.\n\n○ 5인 미만 신청시 일정이 변경될 수 있습니다. (개별 연락드립니다.) \n\n○ 일반인 대상 교육으로 법정교육의무대상자는 이수 인정되지 않습니다. \n\n(보육교사, 보건교사 등 X, 자동심장충격기 관리책임자 O) \n\n문의사항 구로구보건소 의약과 02-860-3263"
      }
    ]
  },
  {
    "id": "seoul-education-5587710e",
    "name": "서울청년센터 금천",
    "fullPlaceName": "서울청년센터 금천",
    "operationScope": "insideSeoul",
    "district": "금천구",
    "locationLabel": "서울 금천구",
    "primaryCategory": "craftMaking",
    "categoryNames": [
      "craftMaking"
    ],
    "originalCategoryNames": [
      "청년정보"
    ],
    "longitude": 126.88366,
    "latitude": 37.47645,
    "imageUrl": "https://yeyak.seoul.go.kr/web/common/file/FileDown.do?file_id=1661570116662UJNDX1NZGWADSZ9R5VL9NKBM5",
    "officialUrl": "https://yeyak.seoul.go.kr/web/reservation/selectReservView.do?rsv_svc_id=S220827120203289563",
    "programCount": 1,
    "programs": [
      {
        "serviceId": "S220827120203289563",
        "title": "금천오랑 두시티톡 <색연필 컬러링>",
        "originalCategory": "청년정보",
        "category": "craftMaking",
        "statusText": "접수종료",
        "paidType": "무료",
        "targetText": "성인, 청년(만 19세~39세)",
        "audienceTags": [
          "youth",
          "adult"
        ],
        "receptionStartAt": "2022-08-27T12:20:00",
        "receptionEndAt": "2022-09-01T14:00:00",
        "useStartAt": "2022-08-27T00:00:00",
        "useEndAt": "2028-12-30T00:00:00",
        "serviceUrl": "https://yeyak.seoul.go.kr/web/reservation/selectReservView.do?rsv_svc_id=S220827120203289563",
        "imageUrl": "https://yeyak.seoul.go.kr/web/common/file/FileDown.do?file_id=1661570116662UJNDX1NZGWADSZ9R5VL9NKBM5",
        "telephone": "",
        "detailText": "1. 공공시설 예약서비스 이용시 필수 준수사항\n모든 서비스의 이용은 담당 기관의 규정에 따릅니다. 각 시설의 규정 및 허가조건을 반드시 준수하여야 합니다.\n각 관리기관의 시설물과 부대시설을 이용함에 있어 담당자들과 협의 후 사용합니다.\n각 관리기관의 사고 발생시 서울시청에서는 어떠한 책임도 지지않습니다.\n시설이용료 납부는 각 관리기관에서 규정에 준 합니다.\n본 사이트와 각 관리기관의 규정을 위반할시에는 시설이용 취소 및 시설이용 불허의 조치를 취할 수 있습니다.\n접수시간을 기준으로 브라우저에서 새로고침을 하면 변경된 정보를 볼 수 있습니다.\n2. 시설예약\n비회원일 경우에는 실명 확인을 통하여 사용하실 수 있으며 서울시 통합 회원에 가입 하시게 되면 서울시에서 제공하는 다양하고 많은 혜택을 받으실 수 있습니다.\n3. 상세내용\n\n이번 두시티톡에서는\n\n<색연필 컬러링> 을 하며 대화를 나눌 거에요! \n\n원은희 작가님과 함께 대화를 나누며 \n\n각자 다르게 고른 밑그림, 다양한 색을 통해\n\n여러분 자신을 표현하고 이야기를 공유해주세요! \n\n원은희 작가 @hurustar / https://bit.ly/3pNHxcv \n\n꿈을 가지면, 꿈에 대해서 관심 갖고 생각하게 되어 새로운 눈이 열린다. \n\n눈을 뜨고 보는 세상이 달라졌다. \n\n궁금한 것에 대해서 끊임없이 쫓아갈 것이고, \n\n죽을 때까지 꿈을 꾸는 사람이 될 거다. \n\n◆일정◆ \n\n2022.09.01. (목) 오후 2시~4시 \n\n◆장소◆ \n\n서울청년센터 금천 오랑\n\n◆참가비◆ \n\n무료 (신청서를 통해 참여자 선정)\n\n◆참가신청◆ \n\n공공서비스예약 로그인 후 신청\n\n◆문의◆ \n\n***@**.**/ ***\n\n4. 주의사항"
      }
    ]
  },
  {
    "id": "seoul-education-34e3c370",
    "name": "노원수학문화관",
    "fullPlaceName": "노원수학문화관",
    "operationScope": "insideSeoul",
    "district": "노원구",
    "locationLabel": "서울 노원구",
    "primaryCategory": "natureEnvironment",
    "categoryNames": [
      "natureEnvironment"
    ],
    "originalCategoryNames": [
      "자연/과학"
    ],
    "longitude": 127.072350210885,
    "latitude": 37.6578302271754,
    "imageUrl": "https://yeyak.seoul.go.kr/web/common/file/FileDown.do?file_id=17975564272952C3RI1NWP4EC3QZP9PU2I8HN2",
    "officialUrl": "https://yeyak.seoul.go.kr/web/reservation/selectReservView.do?rsv_svc_id=S261218100907448919",
    "programCount": 2,
    "programs": [
      {
        "serviceId": "S261218100907448919",
        "title": "1월 초등 주말가족 프로그램 10일(일) - 저학년",
        "originalCategory": "자연/과학",
        "category": "natureEnvironment",
        "statusText": "예약마감",
        "paidType": "무료",
        "targetText": "가족, 초등학생",
        "audienceTags": [
          "children",
          "teen",
          "adult",
          "family"
        ],
        "receptionStartAt": "2026-12-29T10:00:00",
        "receptionEndAt": "2027-01-09T10:01:00",
        "useStartAt": "2026-12-18T00:00:00",
        "useEndAt": "2027-01-10T00:00:00",
        "serviceUrl": "https://yeyak.seoul.go.kr/web/reservation/selectReservView.do?rsv_svc_id=S261218100907448919",
        "imageUrl": "https://yeyak.seoul.go.kr/web/common/file/FileDown.do?file_id=17975564272952C3RI1NWP4EC3QZP9PU2I8HN2",
        "telephone": "02-2116-2180",
        "detailText": "1. 공공시설 예약서비스 이용시 필수 준수사항\n모든 서비스의 이용은 담당 기관의 규정에 따릅니다. 각 시설의 규정 및 허가조건을 반드시 준수하여야 합니다.\n각 관리기관의 시설물과 부대시설을 이용함에 있어 담당자들과 협의 후 사용합니다.\n각 관리기관의 사고 발생시 서울시청에서는 어떠한 책임도 지지않습니다.\n시설이용료 납부는 각 관리기관에서 규정에 준 합니다.\n본 사이트와 각 관리기관의 규정을 위반할시에는 시설이용 취소 및 시설이용 불허의 조치를 취할 수 있습니다.\n접수시간을 기준으로 브라우저에서 새로고침을 하면 변경된 정보를 볼 수 있습니다.\n2. 시설예약\n비회원일 경우에는 실명 확인을 통하여 사용하실 수 있으며 서울시 통합 회원에 가입 하시게 되면 서울시에서 제공하는 다양하고 많은 혜택을 받으실 수 있습니다.\n3. 상세내용\n2027년도 노원수학문화관 홈페이지에서 예약가능합니다 \n\n공공서비스 예약사이트에서는 절대 예약이 불가합니다. \n\n예약하러가기 \n\n1월 주말 가족 프로그램 (저학년) \n\n★ 내 손안의 퍼즐세상: 펜토미노 퍼즐 아트! \n\n【 프로그램 안내】 \n\n■ 일 시 : 2027. 1. 10.(일) 11:00 ~ 12:30 \n\n■ 장 소 : 노원수학문화관 4층 다목적실 \n\n■ 대 상 : 초등1~3학년 이상 자녀를 포함한 가족 (*26년도 기준) \n\n■ 인 원 : 8가족 (선착순 모집) / 대기 6가족 \n\n■ 재료비 : 무료 \n\n(입장료 별도) - 노원구민은 문화관 입장료 무료 (타 지역 주민 성인 2,000원 / 어린이청소년 1,000원 유료) \n\n【 주제 및 수업내용 】 \n\n■ 활 동내용 : 정사각형 조각이 모여 만드는 무궁무진한 도형 이야기! 연결큐브를 하나씩 이어 붙이며 폴리오미노의 규칙을 찾고, \n\n12조각 펜토미노 퍼즐로 나만의 작품을 완성하는 가족 수학 체험수업입니다. \n\n엄마, 아빠와 머리를 맞대고 퍼즐을 맞추며 수학적 사고력과 공간 감각을 즐겁게 키워 보세요! \n\n【신청 방법 및 절차】 \n\n■ 신청 기간 : 2026. 12. 29.(화) 10:00 ~ 선착순 마감 \n\n■ 신청 방법 : 노원수학문화관 홈페이지 회원가입 후 예약 \n\n■ 예약 절차 : 온라인 신청 접수 - 예약자 대상 확인 문자 발송 - 최종 예약 확인 \n\n【유의사항】 \n\n■ 가족 단위로만 신청 가능합니다. (지인 가족과 팀 구성 불가) \n\n■ 한 ID당 한 명 신청가능 합니다. \n\n■ 예약 인원 \"1명\"은 \"1가족\"으로 간주합니다. \n\n■ 취소를 희망하실 경우, 반드시 담당자에게 전화부탁드립니다. \n\n■ 취소 인원 발생 시, 대기 순번대로 개별 연락을 드립니다. \n\n4. 주의사항"
      },
      {
        "serviceId": "S261218104515457765",
        "title": "1월 초등 주말가족 프로그램 17일(일) - 고학년",
        "originalCategory": "자연/과학",
        "category": "natureEnvironment",
        "statusText": "예약마감",
        "paidType": "무료",
        "targetText": "가족, 초등학생",
        "audienceTags": [
          "children",
          "teen",
          "adult",
          "family"
        ],
        "receptionStartAt": "2026-12-30T10:00:00",
        "receptionEndAt": "2027-01-16T10:00:00",
        "useStartAt": "2026-12-18T00:00:00",
        "useEndAt": "2027-01-16T00:00:00",
        "serviceUrl": "https://yeyak.seoul.go.kr/web/reservation/selectReservView.do?rsv_svc_id=S261218104515457765",
        "imageUrl": "https://yeyak.seoul.go.kr/web/common/file/FileDown.do?file_id=1797558435733DGQNQ29HMF1XD6F35OBD2XFRB",
        "telephone": "02-2116-2180",
        "detailText": "1. 공공시설 예약서비스 이용시 필수 준수사항\n모든 서비스의 이용은 담당 기관의 규정에 따릅니다. 각 시설의 규정 및 허가조건을 반드시 준수하여야 합니다.\n각 관리기관의 시설물과 부대시설을 이용함에 있어 담당자들과 협의 후 사용합니다.\n각 관리기관의 사고 발생시 서울시청에서는 어떠한 책임도 지지않습니다.\n시설이용료 납부는 각 관리기관에서 규정에 준 합니다.\n본 사이트와 각 관리기관의 규정을 위반할시에는 시설이용 취소 및 시설이용 불허의 조치를 취할 수 있습니다.\n접수시간을 기준으로 브라우저에서 새로고침을 하면 변경된 정보를 볼 수 있습니다.\n2. 시설예약\n비회원일 경우에는 실명 확인을 통하여 사용하실 수 있으며 서울시 통합 회원에 가입 하시게 되면 서울시에서 제공하는 다양하고 많은 혜택을 받으실 수 있습니다.\n3. 상세내용\n2027년도 노원수학문화관 홈페이지에서 예약가능합니다 \n\n공공서비스 예약사이트에서는 절대 예약이 불가합니다. \n\n예약하러가기 \n\n1월 주말 가족 프로그램 (고학년) \n\n★ 아빠와 함께하는 도형탐험! \n\n【 프로그램 안내】 \n\n■ 일 시 : 2027. 1. 17.(일) 11:00 ~ 12:30 \n\n■ 장 소 : 노원수학문화관 4층 다목적실 \n\n■ 대 상 : 아빠와 초등4~6학년 자녀와 함께하는 가족 (*26년도 기준) \n\n■ 인 원 : 8가족 (선착순 모집) / 대기 6가족 \n\n■ 재료비 : 무료 \n\n(입장료 별도) - 노원구민은 문화관 입장료 무료 (타 지역 주민 성인 2,000원 / 어린이청소년 1,000원 유료) \n\n【 주제 및 수업내용 】 \n\n■ 활 동내용 : 지오플릭 교구로 정삼각형 조각을 연결하며 델타다면체를 만들고, 숨겨진 규칙을 찾아 정다면체까지 확장해 보는 시간! \n\n눈으로 외우는 수학이 아니라, 아빠와 함께 손을 움직이며 공간지각력과 사고력을 쑥쑥 키워보세요. \n\n【신청 방법 및 절차】 \n\n■ 신청 기간 : 2026. 12. 30.(수) 10:00 ~ 선착순 마감 \n\n■ 신청 방법 : 노원수학문화관 홈페이지 회원가입 후 예약 \n\n■ 예약 절차 : 온라인 신청 접수 - 예약자 대상 확인 문자 발송 - 최종 예약 확인 \n\n【유의사항】 \n\n■ 가족 단위로만 신청 가능합니다. (지인 가족과 팀 구성 불가) \n\n■ 한 ID당 한 명 신청가능 합니다. \n\n■ 예약 인원 \"1명\"은 \"1가족\"으로 간주합니다. \n\n■ 취소를 희망하실 경우, 반드시 담당자에게 전화부탁드립니다. \n\n■ 취소 인원 발생 시, 대기 순번대로 개별 연락을 드립니다. \n\n4. 주의사항"
      }
    ]
  },
  {
    "id": "seoul-education-384c357",
    "name": "북부종합사회복지관",
    "fullPlaceName": "북부종합사회복지관",
    "operationScope": "insideSeoul",
    "district": "노원구",
    "locationLabel": "서울 노원구",
    "primaryCategory": "liberalArtsLanguage",
    "categoryNames": [
      "liberalArtsLanguage"
    ],
    "originalCategoryNames": [
      "교양/어학"
    ],
    "longitude": 127.05242481827993,
    "latitude": 37.67969316468863,
    "imageUrl": "https://yeyak.seoul.go.kr/web/common/file/FileDown.do?file_id=17687868918700Y8AL0TOLTIU7AD1LC5TB6Q33",
    "officialUrl": "https://yeyak.seoul.go.kr/web/reservation/selectReservView.do?rsv_svc_id=S260114180626282983",
    "programCount": 1,
    "programs": [
      {
        "serviceId": "S260114180626282983",
        "title": "북부종합사회복지관 소나무학교 신입생 모집",
        "originalCategory": "교양/어학",
        "category": "liberalArtsLanguage",
        "statusText": "접수중",
        "paidType": "무료",
        "targetText": "어르신",
        "audienceTags": [
          "children",
          "senior"
        ],
        "receptionStartAt": "2026-01-14T00:01:00",
        "receptionEndAt": "2027-02-28T00:02:00",
        "useStartAt": "2026-01-14T00:00:00",
        "useEndAt": "2027-02-28T00:00:00",
        "serviceUrl": "https://yeyak.seoul.go.kr/web/reservation/selectReservView.do?rsv_svc_id=S260114180626282983",
        "imageUrl": "https://yeyak.seoul.go.kr/web/common/file/FileDown.do?file_id=17687868918700Y8AL0TOLTIU7AD1LC5TB6Q33",
        "telephone": "02-934-7711",
        "detailText": "1. 공공시설 예약서비스 이용시 필수 준수사항\n모든 서비스의 이용은 담당 기관의 규정에 따릅니다. 각 시설의 규정 및 허가조건을 반드시 준수하여야 합니다.\n각 관리기관의 시설물과 부대시설을 이용함에 있어 담당자들과 협의 후 사용합니다.\n각 관리기관의 사고 발생시 서울시청에서는 어떠한 책임도 지지않습니다.\n시설이용료 납부는 각 관리기관에서 규정에 준 합니다.\n본 사이트와 각 관리기관의 규정을 위반할시에는 시설이용 취소 및 시설이용 불허의 조치를 취할 수 있습니다.\n접수시간을 기준으로 브라우저에서 새로고침을 하면 변경된 정보를 볼 수 있습니다.\n2. 시설예약\n비회원일 경우에는 실명 확인을 통하여 사용하실 수 있으며 서울시 통합 회원에 가입 하시게 되면 서울시에서 제공하는 다양하고 많은 혜택을 받으실 수 있습니다.\n3. 상세내용\n*모집개요 \n\n- 초등학력 취득 과정 \n\n*교육기간 \n\n- 2026년 3월 ~ 2027년 2월\n\n*모집사항 \n\n- 한글을 배우기를 희망하는 60세 이상 주민 (초등 학력 미인정자)\n\n*접수방법 \n\n- 방문접수 (담당자와 통화 후 방문 / 신청 시 등본&신분증 지참 필수)\n\n*문의 \n\n- ☏ 02-934-7711 (북부종합사회복지관 이현지 사회복지사) 4. 주의사항"
      }
    ]
  },
  {
    "id": "seoul-education-3d819e2",
    "name": "불암산 나비정원",
    "fullPlaceName": "불암산 나비정원",
    "operationScope": "insideSeoul",
    "district": "노원구",
    "locationLabel": "서울 노원구",
    "primaryCategory": "craftMaking",
    "categoryNames": [
      "craftMaking",
      "natureEnvironment"
    ],
    "originalCategoryNames": [
      "자연/과학"
    ],
    "longitude": 127.08065,
    "latitude": 37.65547,
    "imageUrl": "https://yeyak.seoul.go.kr/web/common/file/FileDown.do?file_id=1795583979216YAJS74X4RKP1DSD0RME65QT6I",
    "officialUrl": "https://yeyak.seoul.go.kr/web/reservation/selectReservView.do?rsv_svc_id=S261125141032756677",
    "programCount": 4,
    "programs": [
      {
        "serviceId": "S261211182023733087",
        "title": "(목) 불암산나비정원 네이쳐 LAB - 생태 피라미드",
        "originalCategory": "자연/과학",
        "category": "craftMaking",
        "statusText": "접수중",
        "paidType": "유료",
        "targetText": "초등학생",
        "audienceTags": [
          "children",
          "family"
        ],
        "receptionStartAt": "2026-12-14T09:00:00",
        "receptionEndAt": "2027-02-24T23:00:00",
        "useStartAt": "2026-12-14T00:00:00",
        "useEndAt": "2027-02-25T00:00:00",
        "serviceUrl": "https://yeyak.seoul.go.kr/web/reservation/selectReservView.do?rsv_svc_id=S261211182023733087",
        "imageUrl": "https://yeyak.seoul.go.kr/web/common/file/FileDown.do?file_id=1796981456413QZKCADS1MFTB1C7X25ROKTRL1",
        "telephone": "02-2116-0553",
        "detailText": "1. 공공시설 예약서비스 이용시 필수 준수사항\n모든 서비스의 이용은 담당 기관의 규정에 따릅니다. 각 시설의 규정 및 허가조건을 반드시 준수하여야 합니다.\n각 관리기관의 시설물과 부대시설을 이용함에 있어 담당자들과 협의 후 사용합니다.\n각 관리기관의 사고 발생시 서울시청에서는 어떠한 책임도 지지않습니다.\n시설이용료 납부는 각 관리기관에서 규정에 준 합니다.\n본 사이트와 각 관리기관의 규정을 위반할시에는 시설이용 취소 및 시설이용 불허의 조치를 취할 수 있습니다.\n접수시간을 기준으로 브라우저에서 새로고침을 하면 변경된 정보를 볼 수 있습니다.\n2. 시설예약\n비회원일 경우에는 실명 확인을 통하여 사용하실 수 있으며 서울시 통합 회원에 가입 하시게 되면 서울시에서 제공하는 다양하고 많은 혜택을 받으실 수 있습니다.\n3. 상세내용\n네이쳐 LAB : 불암산 먹이그물의 비밀 \n\n❑ 기 간 : 2027년 1월 3일 ~ 2027년 2월 28일 매주 목요일 \n\n❑ 운영시간 : 14:00 ~ 15:00 (1회 차) \n\n*신청하시려는 요일과 시간을 잘 확인하시어 예약 부탁드립니다. \n\n❑ 장 소 : 불암산나비정원 2층 프로그램실 \n\n❑ 대 상 : 초등학생 \n\n※ 초등학교 재학생만 신청 가능하며, 미취학 형제&middot;자매의 동반 및 수강은 어렵습니다. \n\n❑ 교 육 비 : 10,000원/인 \n\n※ 참가자만 예약, 동행자, 인솔자 참여불가 (인솔자 또는 부모님 결제하지 마세요.) \n\n❑ 참가신청 : 서울시공공서비스예약 업로드 후 선착순 \n\n인터넷 예약 -> 신용카드 결제 -> 예약완료 ( 현장접수 및 당일예약 불가) \n\n예약취소 및 환불 : 교육 1일 전까지 가능 (교육당일 취소 및 환불불가) \n\n❑ 세부내용 \n- 불암산 생태계를 구성하는 생물적/비생물적 요소 이해 \n- 먹이사슬과 구조 탐구 및 구성요소간 상호작용과 균형 이해\n\n- 우드 생태피라미드 만들기 \n\n❑ 문의전화 02-2116-0553 (네이쳐 LAB 문의) \n\n4. 주의사항\n❑ 교육 시작 10분 전까지 나비정원 2층 프로그램실로 모여주세요.\n\n❑ 주차장이 협소하오니 가급적 대중교통 이용을 권장합니다."
      },
      {
        "serviceId": "S261209112602895714",
        "title": "(수/금) 불암산나비정원 겨울방학 특별 프로그램 - 곤충 디스커버리",
        "originalCategory": "자연/과학",
        "category": "natureEnvironment",
        "statusText": "접수중",
        "paidType": "유료",
        "targetText": "초등학생",
        "audienceTags": [
          "children",
          "family"
        ],
        "receptionStartAt": "2026-12-14T09:00:00",
        "receptionEndAt": "2027-02-25T23:00:00",
        "useStartAt": "2026-12-14T00:00:00",
        "useEndAt": "2027-02-26T00:00:00",
        "serviceUrl": "https://yeyak.seoul.go.kr/web/reservation/selectReservView.do?rsv_svc_id=S261209112602895714",
        "imageUrl": "https://yeyak.seoul.go.kr/web/common/file/FileDown.do?file_id=1796783162587UV0NTG9XCR5V0DQCT60RJ53WZ",
        "telephone": "02-2116-0553",
        "detailText": "1. 공공시설 예약서비스 이용시 필수 준수사항\n모든 서비스의 이용은 담당 기관의 규정에 따릅니다. 각 시설의 규정 및 허가조건을 반드시 준수하여야 합니다.\n각 관리기관의 시설물과 부대시설을 이용함에 있어 담당자들과 협의 후 사용합니다.\n각 관리기관의 사고 발생시 서울시청에서는 어떠한 책임도 지지않습니다.\n시설이용료 납부는 각 관리기관에서 규정에 준 합니다.\n본 사이트와 각 관리기관의 규정을 위반할시에는 시설이용 취소 및 시설이용 불허의 조치를 취할 수 있습니다.\n접수시간을 기준으로 브라우저에서 새로고침을 하면 변경된 정보를 볼 수 있습니다.\n2. 시설예약\n비회원일 경우에는 실명 확인을 통하여 사용하실 수 있으며 서울시 통합 회원에 가입 하시게 되면 서울시에서 제공하는 다양하고 많은 혜택을 받으실 수 있습니다.\n3. 상세내용\n겨울방학 특별 교육프로그램 : 곤충 디스커버리 \n\n❑ 기 간 : 2027년 1월 3일 ~ 2027년 2월 28일 매주 수,금요일 \n\n❑ 운영시간 : 14:00 ~ 15:00 (1회 차) \n\n*신청하시려는 요일과 시간을 잘 확인하시어 예약 부탁드립니다. \n\n❑ 장 소 : 불암산나비정원 2층 프로그램실 \n\n❑ 대 상 : 초등학생 \n\n※ 초등학교 재학생만 신청 가능하며, 미취학 형제&middot;자매의 동반 및 수강은 어렵습니다. \n\n❑ 교 육 비 : 10,000원/인 \n\n※ 참가자만 예약, 동행자, 인솔자 참여불가 (인솔자 또는 부모님 결제하지 마세요.) \n\n❑ 참가신청 : 서울시공공서비스예약 업로드 후 선착순 \n\n인터넷 예약 -> 신용카드 결제 -> 예약완료 ( 현장접수 및 당일예약 불가) \n\n예약취소 및 환불 : 교육 1일 전까지 가능 (교육당일 취소 및 환불불가) \n\n❑ 세부내용 \n\n- &lsquo; 이 애벌레가 이 곤충이었어 ?&rsquo; 곤충의 한살이 및 애벌레 특별강의 \n- 다양한 애벌레를 직접 관찰하고 만져보는 체험 \n- 보드게임을 통한 완전탈바꿈/불완전탈바꿈 학습 \n\n❑ 문의전화 02-2116-0553 (방학 특별교육 문의) \n\n4. 주의사항\n❑ 교육 시작 10분 전까지 나비정원 2층 프로그램실로 모여주세요.\n\n❑ 주차장이 협소하오니 가급적 대중교통 이용을 권장합니다."
      },
      {
        "serviceId": "S261211183623485512",
        "title": "(토) 불암산나비정원 네이쳐 LAB - 겨울잠을 자는 동물들",
        "originalCategory": "자연/과학",
        "category": "natureEnvironment",
        "statusText": "예약마감",
        "paidType": "유료",
        "targetText": "어린이",
        "audienceTags": [
          "children",
          "family"
        ],
        "receptionStartAt": "2026-12-14T09:00:00",
        "receptionEndAt": "2027-02-26T23:00:00",
        "useStartAt": "2026-12-14T00:00:00",
        "useEndAt": "2027-02-27T00:00:00",
        "serviceUrl": "https://yeyak.seoul.go.kr/web/reservation/selectReservView.do?rsv_svc_id=S261211183623485512",
        "imageUrl": "https://yeyak.seoul.go.kr/web/common/file/FileDown.do?file_id=1796982033769PTNZ1C4OKUATWAJ4NYKG4DTBD",
        "telephone": "02-2116-0553",
        "detailText": "1. 공공시설 예약서비스 이용시 필수 준수사항\n모든 서비스의 이용은 담당 기관의 규정에 따릅니다. 각 시설의 규정 및 허가조건을 반드시 준수하여야 합니다.\n각 관리기관의 시설물과 부대시설을 이용함에 있어 담당자들과 협의 후 사용합니다.\n각 관리기관의 사고 발생시 서울시청에서는 어떠한 책임도 지지않습니다.\n시설이용료 납부는 각 관리기관에서 규정에 준 합니다.\n본 사이트와 각 관리기관의 규정을 위반할시에는 시설이용 취소 및 시설이용 불허의 조치를 취할 수 있습니다.\n접수시간을 기준으로 브라우저에서 새로고침을 하면 변경된 정보를 볼 수 있습니다.\n2. 시설예약\n비회원일 경우에는 실명 확인을 통하여 사용하실 수 있으며 서울시 통합 회원에 가입 하시게 되면 서울시에서 제공하는 다양하고 많은 혜택을 받으실 수 있습니다.\n3. 상세내용\n네이쳐 LAB : 겨울잠을 자는 동물들 \n\n❑ 기 간 : 2027년 1월 3일 ~ 2027년 2월 28일 매주 토요일 \n\n❑ 운영시간 : 14:00 ~ 15:00 (1회 차) \n\n*신청하시려는 요일과 시간을 잘 확인하시어 예약 부탁드립니다. \n\n❑ 장 소 : 불암산나비정원 2층 프로그램실 \n\n❑ 대 상 : 유치원생(만 4세반 재학생 이상) ~ 초등 저학년 \n\n※ 의사소통 또는 부모님과 분리가 어려운 학생은 참여가 불가합니다. \n\n❑ 교 육 비 : 10,000원/인 \n\n※ 참가자만 예약, 동행자, 인솔자 참여불가 (인솔자 또는 부모님 결제하지 마세요.) \n\n❑ 참가신청 : 서울시공공서비스예약 업로드 후 선착순 \n\n인터넷 예약 -> 신용카드 결제 -> 예약완료 ( 현장접수 및 당일예약 불가) \n\n예약취소 및 환불 : 교육 1일 전까지 가능 (교육당일 취소 및 환불불가) \n\n❑ 세부내용 \n- 곤충 및 다양한 동물들의 겨울잠 방법과 생태적 특징 이해 \n- 겨울잠을 자는 동물을 직접 색칠하고 찾아보는 놀이형 체험 \n\n❑ 문의전화 02-2116-0553 (네이쳐 LAB 문의) \n\n4. 주의사항\n❑ 교육 시작 10분 전까지 나비정원 2층 프로그램실로 모여주세요.\n\n❑ 주차장이 협소하오니 가급적 대중교통 이용을 권장합니다."
      },
      {
        "serviceId": "S261125141032756677",
        "title": "(화,일) 1~2월 불암산나비정원 겨울방학 곤충 표본교실 - 하늘소 표본교실",
        "originalCategory": "자연/과학",
        "category": "craftMaking",
        "statusText": "예약마감",
        "paidType": "유료",
        "targetText": "초등학생",
        "audienceTags": [
          "children",
          "family"
        ],
        "receptionStartAt": "2026-12-07T09:00:00",
        "receptionEndAt": "2027-02-27T23:00:00",
        "useStartAt": "2026-12-07T00:00:00",
        "useEndAt": "2027-02-28T00:00:00",
        "serviceUrl": "https://yeyak.seoul.go.kr/web/reservation/selectReservView.do?rsv_svc_id=S261125141032756677",
        "imageUrl": "https://yeyak.seoul.go.kr/web/common/file/FileDown.do?file_id=1795583979216YAJS74X4RKP1DSD0RME65QT6I",
        "telephone": "02-2116-0558",
        "detailText": "1. 공공시설 예약서비스 이용시 필수 준수사항\n모든 서비스의 이용은 담당 기관의 규정에 따릅니다. 각 시설의 규정 및 허가조건을 반드시 준수하여야 합니다.\n각 관리기관의 시설물과 부대시설을 이용함에 있어 담당자들과 협의 후 사용합니다.\n각 관리기관의 사고 발생시 서울시청에서는 어떠한 책임도 지지않습니다.\n시설이용료 납부는 각 관리기관에서 규정에 준 합니다.\n본 사이트와 각 관리기관의 규정을 위반할시에는 시설이용 취소 및 시설이용 불허의 조치를 취할 수 있습니다.\n접수시간을 기준으로 브라우저에서 새로고침을 하면 변경된 정보를 볼 수 있습니다.\n2. 시설예약\n비회원일 경우에는 실명 확인을 통하여 사용하실 수 있으며 서울시 통합 회원에 가입 하시게 되면 서울시에서 제공하는 다양하고 많은 혜택을 받으실 수 있습니다.\n3. 상세내용\n\n1 \n\n아카데미 운영개요 \n\n❑ 기 간 : 2027년 01월 03일 ~ 2월 28일 매주 화,일요일 \n\n❑ 운영시간 : 14:00 ~ 15:00 (1회차) \n\n*신청하시려는 요일과 시간을 잘 확인하시어 예약 부탁드립니다. \n\n❑ 장 소 : 불암산나비정원 2층 프로그램실 \n\n❑ 대 상 : 초등학생\n\n※ 초등학교 재학생만 신청 가능하며, 미취학 형제&middot;자매의 동반 및 수강은 어렵습니다. 미취학 아동은 수업 참여가 불가능합니다. \n\n❑ 교 육 비 : 10,000원/인 \n\n※ 참가자만 예약, 동행자, 인솔자 참여불가 (인솔자 또는 부모님 결제하지 마세요.) \n\n❑ 참가신청 : 서울시공공서비스예약 개시 후 선착순 \n\n인터넷 예약시 신용카드 선결제 후 예약완료 ( 현장접수 불가) \n\n예약취소 및 환불 : 교육 1일전까지 가능 (교육당일 취소 및 환불불가) \n\n❑ 세부내용 \n\n- 하늘소 표본 만들기 \n\n❑ 문의전화 02-2116-0559 (곤충 표본교실 문의) \n\n4. 주의사항\n❑ 교육 시작 10분 전까지 나비정원 2층 프로그램실로 모여주세요.\n\n❑ 주차장이 협소하오니 가급적 대중교통 이용을 권장합니다."
      }
    ]
  },
  {
    "id": "seoul-education-f0630945",
    "name": "서울시립과학관",
    "fullPlaceName": "서울시립과학관",
    "operationScope": "insideSeoul",
    "district": "노원구",
    "locationLabel": "서울 노원구",
    "primaryCategory": "craftMaking",
    "categoryNames": [
      "craftMaking"
    ],
    "originalCategoryNames": [
      "자연/과학"
    ],
    "longitude": 127.0774368397,
    "latitude": 37.6419955555,
    "imageUrl": "https://yeyak.seoul.go.kr/web/common/file/FileDown.do?file_id=17971348384853M3MZIWF9OB327DXSU8XQRBV4",
    "officialUrl": "https://yeyak.seoul.go.kr/web/reservation/selectReservView.do?rsv_svc_id=S261209162649136153",
    "programCount": 3,
    "programs": [
      {
        "serviceId": "S261209145303949093",
        "title": "(성인 대상 과정) 내 손 안의 과학, 겨울을 담다",
        "originalCategory": "자연/과학",
        "category": "craftMaking",
        "statusText": "접수중",
        "paidType": "유료",
        "targetText": "성인(성인), 장애인(차상위계층, 장애인 등)",
        "audienceTags": [
          "adult"
        ],
        "receptionStartAt": "2026-12-11T10:00:00",
        "receptionEndAt": "2027-01-26T09:00:00",
        "useStartAt": "2026-12-09T00:00:00",
        "useEndAt": "2027-01-26T00:00:00",
        "serviceUrl": "https://yeyak.seoul.go.kr/web/reservation/selectReservView.do?rsv_svc_id=S261209145303949093",
        "imageUrl": "https://yeyak.seoul.go.kr/web/common/file/FileDown.do?file_id=1797134869220NE2LGAPZ0NEKE9OD0PRVA2XZC",
        "telephone": "02-970-4581",
        "detailText": "1. 공공시설 예약서비스 이용시 필수 준수사항\n모든 서비스의 이용은 담당 기관의 규정에 따릅니다. 각 시설의 규정 및 허가조건을 반드시 준수하여야 합니다.\n각 관리기관의 시설물과 부대시설을 이용함에 있어 담당자들과 협의 후 사용합니다.\n각 관리기관의 사고 발생시 서울시청에서는 어떠한 책임도 지지않습니다.\n시설이용료 납부는 각 관리기관에서 규정에 준 합니다.\n본 사이트와 각 관리기관의 규정을 위반할시에는 시설이용 취소 및 시설이용 불허의 조치를 취할 수 있습니다.\n접수시간을 기준으로 브라우저에서 새로고침을 하면 변경된 정보를 볼 수 있습니다.\n2. 시설예약\n비회원일 경우에는 실명 확인을 통하여 사용하실 수 있으며 서울시 통합 회원에 가입 하시게 되면 서울시에서 제공하는 다양하고 많은 혜택을 받으실 수 있습니다.\n3. 상세내용\n\n(성인 대상 과정) 내 손 안의 과학, 겨울을 담다 \n\n🪧교육 프로그램 안내🪧 \n\n내 손 안의 과학, 겨울을 담다.\n\n서울시립과학관이 겨울을 맞아, 다양한 공예 워크숍 프로그램을 운영합니다! \n\n\"솜씨, 정성, 자연, 예술\" 네 가지의 분야를 내 손으로, 과학 원리와 함께 겨울을 담아 보아요! \n\n✓대상: 성인(회차별 16인) \n\n✓비용: 10,000원 \n\n✓일시: 26년 12월 22일~27년 1월 26일 10:00~12:00 (매주 화요일) \n\n✓프로그램 설명: \n\n✓문의: 02-970-4581 \n\n※ 프로그램 참여 자리가 남은 경우, 당일 현장 추가 모집이 진행될 예정입니다. \n\n※ 프로그램에 참여하지 않고 재료만 가져가실 수 없습니다. \n\n4. 주의사항\n문의: 02-970-4581\n\n유의사항 및 안내 📢\n\n1. 취소는 프로그램 이용일 2일 전까지 가능하며, 이후 취소가 불가능한 점 양해 부탁드립니다.\n\n2. 본 프로그램은 성인 대상 강좌로 대상에 맞는 인원만 참여 가능합니다.\n\n3. 각 강좌별 교육실의의 위치가 다르니 강의 시작 전 확인 후 입실 바랍니다.\n\n4. 수업명이 같으면 내용도 동일합니다. 원하는 일정에 맞춰서 신청하세요!\n\n5. 수업 시작 5분 전까지 꼭 입장 바랍니다.\n\n6. 프로그램 정원의 50% 이하 모집 시 폐강될 수 있습니다.\n\n7. 본 프로그램 참여 정원은 16명입니다. 선착순 16명 이후 신청하신 분들은 자동으로 대기자 등록이 된 상태입니다.\n\n※ 프로그램 참여 자리가 남은 경우 당일 현장 추가 모집이 진행될 예정입니다. \n\n※ 프로그램에 참여하지 않고 재료만 가져가실 수 없습니다."
      },
      {
        "serviceId": "S261203103220195107",
        "title": "2027 겨울방학특강 과학 실험 교육 (정원 20명 / 대기 5명)",
        "originalCategory": "자연/과학",
        "category": "craftMaking",
        "statusText": "접수중",
        "paidType": "유료",
        "targetText": "청소년(예비중1~3학년)",
        "audienceTags": [
          "teen"
        ],
        "receptionStartAt": "2026-12-10T10:00:00",
        "receptionEndAt": "2027-01-22T10:01:00",
        "useStartAt": "2026-12-03T00:00:00",
        "useEndAt": "2027-01-22T00:00:00",
        "serviceUrl": "https://yeyak.seoul.go.kr/web/reservation/selectReservView.do?rsv_svc_id=S261203103220195107",
        "imageUrl": "https://yeyak.seoul.go.kr/web/common/file/FileDown.do?file_id=1796261540055HQ4C1C4WG5BYVS149UMCQIFTU",
        "telephone": "02-970-4581",
        "detailText": "1. 공공시설 예약서비스 이용시 필수 준수사항\n모든 서비스의 이용은 담당 기관의 규정에 따릅니다. 각 시설의 규정 및 허가조건을 반드시 준수하여야 합니다.\n각 관리기관의 시설물과 부대시설을 이용함에 있어 담당자들과 협의 후 사용합니다.\n각 관리기관의 사고 발생시 서울시청에서는 어떠한 책임도 지지않습니다.\n시설이용료 납부는 각 관리기관에서 규정에 준 합니다.\n본 사이트와 각 관리기관의 규정을 위반할시에는 시설이용 취소 및 시설이용 불허의 조치를 취할 수 있습니다.\n접수시간을 기준으로 브라우저에서 새로고침을 하면 변경된 정보를 볼 수 있습니다.\n2. 시설예약\n비회원일 경우에는 실명 확인을 통하여 사용하실 수 있으며 서울시 통합 회원에 가입 하시게 되면 서울시에서 제공하는 다양하고 많은 혜택을 받으실 수 있습니다.\n3. 상세내용\n\n모집대상을 꼭 확인하시고, 모집 요강에 맞게 신청 당부드립니다.\n\n- 청소년대상 : 예비 중1~중3 \n\n* 모집대상에 맞지 않을 시 자동 신청 취소 될 수 있습니다. \n\n🌊 2027 겨울방학 🌊\n\n과학관에서 즐기는 알찬 과학특강! 🏖️ \n\n서울시립과학관에서는 겨울방학을 맞이하여 중학생들을 위해 다채로운 실험교육을 준비했습니다. \n\n🔬 직접 실험하고\n\n💡 원리를 탐구하며\n\n🚀 과학과 한 걸음 더 가까워지는 시간!\n\n심도 있는 물리/화학/생명과학/지구과학 실험교육을 통해 과학과 한발 더 가까워져 보세요 ✨ \n\n※ 프로그램별 세부내용 소개 🚀 \n\n과목 \n주제 \n내용 \n\n물리 \n열화상카메라로\n\n보는 세상 \n다양한 빛을 탐구하고 열화상 카메라를 이용하여\n\n열의 이동을 알아보는 실험 프로그램 \n\n물리 \n손으로 탐구하는\n\n전자회로 \n우리 주변의 다양한 전자소자와 회로를 이해하고, 직접 설계&middot;제작하는\n\n과정을 통해 전자회로의 기초를 다지는 실험 프로그램 \n\n지구 \n수질 환경 분석 \n수질 오염에 대해 이해하고, 수질의 상태를 평가하기 위한\n\n지표를 측정하고 분석하는 프로그램 \n\n지구 \n토양 환경 분석 \n토양 오염에 대해 이해하고, 토양의 산성도와 오염물질 검출을\n\n통해 환경을 분석하는 프로그램 \n\n화학 \n음료 속 카페인 분석 \n물질의 양에 따라 빛의 흡수량이 달라지는 관계를 이용해\n\n음료 속 카페인의 양을 찾아보는 프로그램 \n\n화학 \n내가 만드는 약 아스피린 \n제약의 기초인 아스피린 합성 과정을 체험해보는 프로그램. \n\n생명 \nDNA 전기영동을 이용한\n\n범인추리 \nDNA 전기영동 방법을 활용하여\n\n가상의 범죄 사건의 범인을 추리해 보는 프로그램 \n\n생명 \n세포 톺아보기 \n광학현미경을 이용하여 동물세포와 식물세포를 관찰하고,\n\n차이점을 알아보는 프로그램 \n\n-일정-\n\n1/12(화) ~ 1/22(금), 10:00 / 14:00\n\n*월요일은 휴관일로 수업이 진행되지 않습니다.\n\n-대상-\n\n예비중1 ~ 중3학년\n\n-인원-\n\n수업별 선착순 20명\n\n-신청방법-\n\n서울시 공공예약\n\n예약일정 \n\n1차 : 12/10(목) 오전 10시 부터 시작\n\n2차 : 12/22(화) 오전 10시 부터 시작\n\n(⏰ 선착순 접수이므로 조기 마감될 수 있습니다.⏰)\n\n-비용-\n\n수업별 10,000원/1인\n\n-장소-\n\n서울시립과학관 1~4교육실\n\n(2,3교육실 3층 / 4교육실 1층)\n\n-문의-\n\n02-970-4581\n\n유의사항 및 안내 📢\n\n1.취소는 프로그램 이용일 2일전까지 가능하며, 이후 취소가 불가능한 점 양해 부탁드립니다.\n\n2. 본 프로그램은 청소년 대상 강좌로, 중학생(예비중1~중3학년) 학년에 맞는 학생만 참여 가능합니다 .\n\n3. 각 강좌별 교육실의 위치가 다르니 강의 시작 전 반드시 확인 후 입실 바랍니다.\n\n4. 수업명이 같으면 내용도 동일합니…"
      },
      {
        "serviceId": "S261209162649136153",
        "title": "(가족 대상 과정) 내 손 안의 과학, 겨울을 담다",
        "originalCategory": "자연/과학",
        "category": "craftMaking",
        "statusText": "예약마감",
        "paidType": "유료",
        "targetText": "가족(초등 예비 2학년 이상), 장애인(차상위계층, 장애인 등)",
        "audienceTags": [
          "children",
          "family"
        ],
        "receptionStartAt": "2026-12-11T10:00:00",
        "receptionEndAt": "2027-01-22T09:00:00",
        "useStartAt": "2026-12-09T00:00:00",
        "useEndAt": "2027-01-22T00:00:00",
        "serviceUrl": "https://yeyak.seoul.go.kr/web/reservation/selectReservView.do?rsv_svc_id=S261209162649136153",
        "imageUrl": "https://yeyak.seoul.go.kr/web/common/file/FileDown.do?file_id=17971348384853M3MZIWF9OB327DXSU8XQRBV4",
        "telephone": "02-970-4581",
        "detailText": "1. 공공시설 예약서비스 이용시 필수 준수사항\n모든 서비스의 이용은 담당 기관의 규정에 따릅니다. 각 시설의 규정 및 허가조건을 반드시 준수하여야 합니다.\n각 관리기관의 시설물과 부대시설을 이용함에 있어 담당자들과 협의 후 사용합니다.\n각 관리기관의 사고 발생시 서울시청에서는 어떠한 책임도 지지않습니다.\n시설이용료 납부는 각 관리기관에서 규정에 준 합니다.\n본 사이트와 각 관리기관의 규정을 위반할시에는 시설이용 취소 및 시설이용 불허의 조치를 취할 수 있습니다.\n접수시간을 기준으로 브라우저에서 새로고침을 하면 변경된 정보를 볼 수 있습니다.\n2. 시설예약\n비회원일 경우에는 실명 확인을 통하여 사용하실 수 있으며 서울시 통합 회원에 가입 하시게 되면 서울시에서 제공하는 다양하고 많은 혜택을 받으실 수 있습니다.\n3. 상세내용\n\n(가족 대상 과정) 내 손 안의 과학, 겨울을 담다 \n\n🪧교육 프로그램 안내🪧 \n\n내 손 안의 과학, 겨울을 담다.\n\n서울시립과학관이 겨울을 맞아, 다양한 공예 워크숍 프로그램을 운영합니다! \n\n\"솜씨, 정성, 자연, 예술\" 네 가지의 분야를 내 손으로, 과학 원리와 함께 겨울을 담아 보아요! \n\n✓대상: 가족 (2인 이상, 보호자 1인 이상 동반 수강 필수 + 예비 초등 2학년 이상 신청 가능) / (회차별 20인) \n\n✓비용: 인당 10,000원 \n\n✓일시: 26년 12월 19일~27년 1월 22일｜10:00~11:40 ｜ 14:00~15:40 \n\n✓프로그램 설명: \n\n✓문의: 02-970-4581 \n\n※ 본 프로그램은 가족 대상으로 진행되는 프로그램입니다. (2인 이상, 보호자 1인 이상 동반 수강 필수 + 초등 예비 2학년 이상) \n\n예약 확인 후 대상에 맞지 않는 경우 안내 후 취소될 수 있습니다. \n\n※ 프로그램 참여 자리가 남은 경우, 당일 현장 추가 모집이 진행될 예정입니다. \n\n※ 프로그램에 참여하지 않고 재료만 가져가실 수 없습니다. \n\n4. 주의사항\n문의: 02-970-4581\n\n유의사항 및 안내 📢\n\n1. 취소는 프로그램 이용일 2일 전까지 가능하며, 이후 취소가 불가능한 점 양해 부탁드립니다.\n\n2. 본 프로그램은 가족 대상 강좌로 대상에 맞는 인원(2인 이상, 초등 예비 2학년 이상)만 참여 가능합니다.\n\n3. 각 강좌별 교육실의의 위치가 다르니 강의 시작 전 확인 후 입실 바랍니다.\n\n4. 수업명이 같으면 내용도 동일합니다. 원하는 일정에 맞춰서 신청하세요!\n\n5. 수업 시작 5분 전까지 꼭 입장 바랍니다.\n\n6. 프로그램 정원의 50% 이하 모집 시 폐강될 수 있습니다.\n\n7. 본 프로그램 참여 정원은 20명입니다. 가족 단위의 프로그램의 경우 선착순 20명 이후 대기자 등록이 없으니 양해바랍니다.\n\n※ 본 프로그램은 가족 대상으로 진행되는 프로그램입니다. (2인 이상, 보호자 1인 이상 동반 수강 필수 + 초등 예비 2학년 이상)\n\n※ 예약 확인 후 대상에 맞지 않는 경우 안내 후 취소될 수 있습니다. \n\n※ 프로그램 참여 자리가 남은 경우 당일 현장 추가 모집이 진행될 예정입니다.\n\n※ 프로그램에 참여하지 않고 재료만 가져가실 수 없습니다."
      }
    ]
  },
  {
    "id": "seoul-education-9c19045d",
    "name": "도봉구 심폐소생술 교육장",
    "fullPlaceName": "도봉구 심폐소생술 교육장",
    "operationScope": "insideSeoul",
    "district": "도봉구",
    "locationLabel": "서울 도봉구",
    "primaryCategory": "healthSportsSafety",
    "categoryNames": [
      "healthSportsSafety"
    ],
    "originalCategoryNames": [
      "기타"
    ],
    "longitude": 127.04714,
    "latitude": 37.66871,
    "imageUrl": "https://yeyak.seoul.go.kr/web/common/file/FileDown.do?file_id=1797213246848C3PMMBRKTIHFZ74XTIB59YB1H",
    "officialUrl": "https://yeyak.seoul.go.kr/web/reservation/selectReservView.do?rsv_svc_id=S261214102210038786",
    "programCount": 2,
    "programs": [
      {
        "serviceId": "S261214102210038786",
        "title": "도봉구보건소 법정의무 대상자 심폐소생술 교육",
        "originalCategory": "기타",
        "category": "healthSportsSafety",
        "statusText": "접수중",
        "paidType": "무료",
        "targetText": "제한없음",
        "audienceTags": [
          "children"
        ],
        "receptionStartAt": "2026-12-16T00:00:00",
        "receptionEndAt": "2027-12-23T13:00:00",
        "useStartAt": "2026-12-14T00:00:00",
        "useEndAt": "2027-12-31T00:00:00",
        "serviceUrl": "https://yeyak.seoul.go.kr/web/reservation/selectReservView.do?rsv_svc_id=S261214102210038786",
        "imageUrl": "https://yeyak.seoul.go.kr/web/common/file/FileDown.do?file_id=1797213246848C3PMMBRKTIHFZ74XTIB59YB1H",
        "telephone": "02-2091-4510",
        "detailText": "1. 공공시설 예약서비스 이용시 필수 준수사항\n모든 서비스의 이용은 담당 기관의 규정에 따릅니다. 각 시설의 규정 및 허가조건을 반드시 준수하여야 합니다.\n각 관리기관의 시설물과 부대시설을 이용함에 있어 담당자들과 협의 후 사용합니다.\n각 관리기관의 사고 발생시 서울시청에서는 어떠한 책임도 지지않습니다.\n시설이용료 납부는 각 관리기관에서 규정에 준 합니다.\n본 사이트와 각 관리기관의 규정을 위반할시에는 시설이용 취소 및 시설이용 불허의 조치를 취할 수 있습니다.\n접수시간을 기준으로 브라우저에서 새로고침을 하면 변경된 정보를 볼 수 있습니다.\n2. 시설예약\n비회원일 경우에는 실명 확인을 통하여 사용하실 수 있으며 서울시 통합 회원에 가입 하시게 되면 서울시에서 제공하는 다양하고 많은 혜택을 받으실 수 있습니다.\n3. 상세내용\n○ 접수방법\n\n- 인터넷 접수: 서울시 공공서비스예약 홈페이지(도봉 심폐소생술 교육장 검색)\n\n- 도봉구청 홈페이지에서도 예약 가능 (도봉구청>소통참여>인터넷 접수>2027년도 법정의무자 심폐소생술교육(보육교사,유치원교사,운송사업용 운전자 등등))\n\n○ 대상자\n\n관내 보육교사 및 유치원교사 등 법정의무 대상자\n\n※ 어린이집 조리사 선생님, 차량 운전 선생님은 일반교육 신청해주세요.\n\n○ 교육일정\n\n- 둘째, 넷째 주 목요일 오후 2시~6시\n\n○ 교육내용\n\n- 심폐소생술 이론 및 자동심장 충격기 작동법 실습\n\n- 영유아 심폐소생술\n\n- 기도폐쇄 응급처치 방법\n\n- 그 외 응급처치 교육\n\n○ 담당자 연락처\n\n- ☎ 02-2091-4507~10\n\n4. 주의사항\n※ 교육장 위치는 구청 지하 1층입니다. \n\n※ 최소 교육인원 5명 이하일 경우 교육 진행 불가 / 취소시 별도 안내"
      },
      {
        "serviceId": "S261215151427701985",
        "title": "도봉구보건소 심폐소생술 교육",
        "originalCategory": "기타",
        "category": "healthSportsSafety",
        "statusText": "접수중",
        "paidType": "무료",
        "targetText": "제한없음",
        "audienceTags": [
          "all"
        ],
        "receptionStartAt": "2026-12-16T00:00:00",
        "receptionEndAt": "2027-12-30T13:00:00",
        "useStartAt": "2026-12-15T00:00:00",
        "useEndAt": "2027-12-31T00:00:00",
        "serviceUrl": "https://yeyak.seoul.go.kr/web/reservation/selectReservView.do?rsv_svc_id=S261215151427701985",
        "imageUrl": "https://yeyak.seoul.go.kr/web/common/file/FileDown.do?file_id=1797315267603RUZ17OQRASKLENECFAF8OR6GZ",
        "telephone": "02-2091-4510",
        "detailText": "1. 공공시설 예약서비스 이용시 필수 준수사항\n모든 서비스의 이용은 담당 기관의 규정에 따릅니다. 각 시설의 규정 및 허가조건을 반드시 준수하여야 합니다.\n각 관리기관의 시설물과 부대시설을 이용함에 있어 담당자들과 협의 후 사용합니다.\n각 관리기관의 사고 발생시 서울시청에서는 어떠한 책임도 지지않습니다.\n시설이용료 납부는 각 관리기관에서 규정에 준 합니다.\n본 사이트와 각 관리기관의 규정을 위반할시에는 시설이용 취소 및 시설이용 불허의 조치를 취할 수 있습니다.\n접수시간을 기준으로 브라우저에서 새로고침을 하면 변경된 정보를 볼 수 있습니다.\n2. 시설예약\n비회원일 경우에는 실명 확인을 통하여 사용하실 수 있으며 서울시 통합 회원에 가입 하시게 되면 서울시에서 제공하는 다양하고 많은 혜택을 받으실 수 있습니다.\n3. 상세내용\n○ 접수방법\n\n- 인터넷 접수: 서울시 공공서비스예약 홈페이지(도봉 심폐소생술 교육장 검색)\n\n- 도봉구청 홈페이지에서도 예약 가능 (도봉구청>소통참여>인터넷 접수>2027년 심폐소생술 무료 교육)\n\n○ 대상자\n\n- 교육을 희망하는 누구나\n\n○ 교육일정\n\n- 평일 오전 10:00~11:30, 오후 15:00~16:30\n\n- 둘째, 넷쩨주 토요일 오전 10:30~12:00 \n\n○ 교육내용\n\n- 심폐소생술 중요성 및 실습\n\n- 자동심장 충격기 사용방법\n\n- 그 외 응급처치 교육 등\n\n○ 담당자 연락처\n\n- ☎ 02-2091-4507~10 4. 주의사항\n※ 교육장 위치는 구청 지하 1층입니다. \n\n※ 최소 교육인원 5명 이하일 경우 교육 취소될 수 있습니다.\n\n※ 법정의무교육을 대체 수강하고자 하는 경우, 수료증 인정 및 제출 가능 여부는 제출처에 문의해 주시기 바랍니다.\n\n※ 토요일 교육은 10시 30분 시작입니다!"
      }
    ]
  },
  {
    "id": "seoul-education-2e5f67f9",
    "name": "서울로봇인공지능과학관",
    "fullPlaceName": "서울로봇인공지능과학관",
    "operationScope": "insideSeoul",
    "district": "도봉구",
    "locationLabel": "서울 도봉구",
    "primaryCategory": "scienceDigital",
    "categoryNames": [
      "cookingFood",
      "scienceDigital"
    ],
    "originalCategoryNames": [
      "자연/과학"
    ],
    "longitude": 127.04949380045059,
    "latitude": 37.65551817312314,
    "imageUrl": "https://yeyak.seoul.go.kr/web/common/file/FileDown.do?file_id=17958502447251IAOBKNL0DGEMZ7JDHL9RJYEH",
    "officialUrl": "https://yeyak.seoul.go.kr/web/reservation/selectReservView.do?rsv_svc_id=S261128160746712179",
    "programCount": 9,
    "programs": [
      {
        "serviceId": "S261208150306221494",
        "title": "[1월] [아뜰리에] [RAIM] [서울로봇인공지능과학관]",
        "originalCategory": "자연/과학",
        "category": "cookingFood",
        "statusText": "접수중",
        "paidType": "무료",
        "targetText": "제한없음(8세미만 보호자 포함 최소 2명 예약)",
        "audienceTags": [
          "family"
        ],
        "receptionStartAt": "2026-12-10T10:00:00",
        "receptionEndAt": "2027-01-31T16:29:00",
        "useStartAt": "2026-12-10T00:00:00",
        "useEndAt": "2027-01-31T00:00:00",
        "serviceUrl": "https://yeyak.seoul.go.kr/web/reservation/selectReservView.do?rsv_svc_id=S261208150306221494",
        "imageUrl": "https://yeyak.seoul.go.kr/web/common/file/FileDown.do?file_id=1796710042244AFVS7TS97OB91BLWLZ1DCP297",
        "telephone": "02-920-4300~4301",
        "detailText": "1. 공공시설 예약서비스 이용시 필수 준수사항\n모든 서비스의 이용은 담당 기관의 규정에 따릅니다. 각 시설의 규정 및 허가조건을 반드시 준수하여야 합니다.\n각 관리기관의 시설물과 부대시설을 이용함에 있어 담당자들과 협의 후 사용합니다.\n각 관리기관의 사고 발생시 서울시청에서는 어떠한 책임도 지지않습니다.\n시설이용료 납부는 각 관리기관에서 규정에 준 합니다.\n본 사이트와 각 관리기관의 규정을 위반할시에는 시설이용 취소 및 시설이용 불허의 조치를 취할 수 있습니다.\n접수시간을 기준으로 브라우저에서 새로고침을 하면 변경된 정보를 볼 수 있습니다.\n2. 시설예약\n비회원일 경우에는 실명 확인을 통하여 사용하실 수 있으며 서울시 통합 회원에 가입 하시게 되면 서울시에서 제공하는 다양하고 많은 혜택을 받으실 수 있습니다.\n3. 상세내용\n\n4. 주의사항\n※ 주차장 입구는 서울시립사진미술관 옆에 있습니다. 주차장 이용 요금은 5분 당 400원입니다(서울시 산정 기준). \n\n※ 관람에 늦지 않도록 미리 주차를 진행해 주시기 바랍니다. \n\n※ 예약 부도(No-show)의 경우 이 후 6개월 간 이용이 제한됩니다. \n\n※ 프로그램 시작시간 기준 10분 이상 지각시 참여가 제한됩니다. \n\n※ 예약 및 변경은 이용당일 운영 전까지만 가능합니다.\n\n※ 예약 취소는 이용일 1일전까지만 가능합니다. 당일 취소는 02-920-4300/4301으로 문의해 주시기 바랍니다.\n\n※ 예약 취소 방법 : 서울시 공공서비스예약 &rarr; 마이페이지 &rarr; R 예약번호 선택 &rarr; 예약 취소\n\n※ 8세 미만은 보호자 동반입니다. (동반 보호자 예약필수)\n\n※ 단체 예약 접수는 두 달 전 마감입니다. 사전 예약 된 단체 스케줄로 일부 전시해설 스케줄은 진행이 어려울 수 있습니다. \n\n※ 체험시간은 변동이 불가능합니다(시간이동,축소운영, 연장운영 등 불가)\n\n※ 당일 프로그램 이용 대상에 해당하지 않는 경우 프로그램은 현장 취소됩니다(학생 연령, 인원수 등)\n\n※ 과학관 내부에서는 물을 제외한 음료 및 음식물 섭취가 불가능합니다.\n\n※ 운영직원의 안내에 따라 체험활동 및 관람 부탁드립니다.\n\n※ 예약 취소 및 변경 등 문의사항이 있는 경우 02-920-4300/4301으로 문의해 주시기 바랍니다."
      },
      {
        "serviceId": "S261128155611574187",
        "title": "[방학특강/ 중학생] 라임 윈터스쿨 : 로봇손반, 메디컬반, 데이터반, 파이썬반",
        "originalCategory": "자연/과학",
        "category": "scienceDigital",
        "statusText": "예약마감",
        "paidType": "유료",
        "targetText": "청소년(중학생)",
        "audienceTags": [
          "teen"
        ],
        "receptionStartAt": "2026-12-01T10:00:00",
        "receptionEndAt": "2027-01-18T17:00:00",
        "useStartAt": "2026-11-28T00:00:00",
        "useEndAt": "2027-01-22T00:00:00",
        "serviceUrl": "https://yeyak.seoul.go.kr/web/reservation/selectReservView.do?rsv_svc_id=S261128155611574187",
        "imageUrl": "https://yeyak.seoul.go.kr/web/common/file/FileDown.do?file_id=1795849463172OBL0VN7U4DBQZ91I32YWTLWN4",
        "telephone": "02-920-4320",
        "detailText": "1. 공공시설 예약서비스 이용시 필수 준수사항\n모든 서비스의 이용은 담당 기관의 규정에 따릅니다. 각 시설의 규정 및 허가조건을 반드시 준수하여야 합니다.\n각 관리기관의 시설물과 부대시설을 이용함에 있어 담당자들과 협의 후 사용합니다.\n각 관리기관의 사고 발생시 서울시청에서는 어떠한 책임도 지지않습니다.\n시설이용료 납부는 각 관리기관에서 규정에 준 합니다.\n본 사이트와 각 관리기관의 규정을 위반할시에는 시설이용 취소 및 시설이용 불허의 조치를 취할 수 있습니다.\n접수시간을 기준으로 브라우저에서 새로고침을 하면 변경된 정보를 볼 수 있습니다.\n2. 시설예약\n비회원일 경우에는 실명 확인을 통하여 사용하실 수 있으며 서울시 통합 회원에 가입 하시게 되면 서울시에서 제공하는 다양하고 많은 혜택을 받으실 수 있습니다.\n3. 상세내용\n\n겨울방학 특별프로그램 \n\n☃️ 라임 윈터스쿨 🏫 \n\n🎤여러분 오래 기다리셨습니다. \n\n서울로봇인공지능과학관 \n\na.k.a 라임(RAIM) 에서 \n\n겨울방학 특별 프로그램 '라임 윈터스쿨' 로 \n\n여러분들을 다시 만나러 왔습니다!👏👏 \n\n로봇 과 AI , 그리고 메이킹 까지! \n\n이번 겨울방학은 라임(RAIM)에서 만날까요? \n\n🪄 접수 : 26. 12. 1. 10:00 ~ 서울시공공서비스예약 접수시작 \n\n*참여자의 이름 과 나이 를 꼭 적어주세요.* \n\n잠깐! \n\n* 라임 윈터스쿨은 '4차시' 수업입니다.* \n\n*라임 윈터스쿨은 프로그램마다 운영일자가 다르므로 신청시 참고 부탁드 립니다.* \n\n* 라임 썸머스쿨과 유사한 강좌(메디컬반등) 가 있사오니 신청에 참고 부탁드립니다.* \n\n*신청자가 40% 이하 일 경우 폐강 됩니다.* \n\n**** 수료증 은 수업별 회차를 모두 수강 하셨을 경우 수여됩니다**** \n\nㅡㅡㅡㅡㅡㅡㅡㅡㅡㅡㅡㅡㅡㅡㅡㅡㅡㅡㅡㅡㅡㅡㅡㅡㅡㅡ \n\n[로봇손반] \n\n🔎 내용 : 로봇손을 직접 만들며 구조와 움직임을 탐구하고\n\n파이썬으로 제어하며 프로젝트를 구현해봅니다. \n\n🙂 대상 : 중등 1~3학년 (12명) \n\n*대상 연령이 맞지 않을 시 수업 참여 불가합니다.* \n\n📆 일시 : 1월 12일 ~ 15일 (화, 수, 목, 금 / 총 4차시) 오전 10:00- 12:00 \n\n*4차시 완강할 경우 수료증 수여합니다* \n\n📌 장소 : 서울로봇인공지능과학관 2층 세미나실 \n\n💰 수강료 : 1인당 40,000원 (통합 4차시 일괄 예약) \n\nㅡㅡㅡㅡㅡㅡㅡㅡㅡㅡㅡㅡㅡㅡㅡㅡㅡㅡㅡㅡㅡㅡㅡㅡㅡㅡ \n\n[메디컬반] \n\n🔎 내용 : 티쳐블머신을 활용해 인공지능현미경을 직접 만들어 학습시키고\n\n수술보조로봇 다빈치를 체험하며 미래 의료에 대해 배워봅니다. \n\n🙂 대상 : 중등 1 ~ 3학년 (12명) \n\n*대상 연령이 맞지 않을 시 수업 참여 불가합니다.* \n\n📆 일시 : 1월 12일 ~ 15일 (화, 수, 목, 금 / 총 4차시) 오후 2:00- 4:00 \n\n*4차시 완강할 경우 수료증 수여합니다* \n\n📌 장소 : 서울로봇인공지능과학관 2층 세미나실 \n\n💰 수강료 : 1인당 40,000원 (통합 4차시 일괄 예약) \n\nㅡㅡㅡㅡㅡㅡㅡㅡㅡㅡㅡㅡㅡㅡㅡㅡㅡㅡㅡㅡㅡㅡㅡㅡㅡㅡ \n\n[데이터반] \n\n🔎 내용 : 인공지능이 데이터를 활용하는 전 과정을 체험하며\n\n알고리즘을 구현하고 AI활용의 사회 &middot; 윤리적 쟁점을 생각해봅니다. \n\n🙂 대상 : 중등 1 ~ 3학년 (12명) \n\n*대상 연령이 맞지 않을 시 수업 참여 불가합니다.* \n\n📆 일시 : 1월 19일 ~ 22일 (화, 수, 목, 금 / 총 4차시) 오전 10:00- 12:00 \n\n*4차시 완강할 경우 수료증 수여합니다* \n\n📌 장소 : 서울로봇인공지능과학관 2층 세…"
      },
      {
        "serviceId": "S261128160746712179",
        "title": "[방학특강/ 초1-3] 라임 윈터스쿨 : 옥토 스튜디오반, 알파미니반, 아리반",
        "originalCategory": "자연/과학",
        "category": "scienceDigital",
        "statusText": "예약마감",
        "paidType": "유료",
        "targetText": "청소년(초등학생)",
        "audienceTags": [
          "children",
          "teen"
        ],
        "receptionStartAt": "2026-12-01T10:00:00",
        "receptionEndAt": "2027-01-18T17:00:00",
        "useStartAt": "2026-11-28T00:00:00",
        "useEndAt": "2027-01-22T00:00:00",
        "serviceUrl": "https://yeyak.seoul.go.kr/web/reservation/selectReservView.do?rsv_svc_id=S261128160746712179",
        "imageUrl": "https://yeyak.seoul.go.kr/web/common/file/FileDown.do?file_id=17958502447251IAOBKNL0DGEMZ7JDHL9RJYEH",
        "telephone": "02-920-4320",
        "detailText": "1. 공공시설 예약서비스 이용시 필수 준수사항\n모든 서비스의 이용은 담당 기관의 규정에 따릅니다. 각 시설의 규정 및 허가조건을 반드시 준수하여야 합니다.\n각 관리기관의 시설물과 부대시설을 이용함에 있어 담당자들과 협의 후 사용합니다.\n각 관리기관의 사고 발생시 서울시청에서는 어떠한 책임도 지지않습니다.\n시설이용료 납부는 각 관리기관에서 규정에 준 합니다.\n본 사이트와 각 관리기관의 규정을 위반할시에는 시설이용 취소 및 시설이용 불허의 조치를 취할 수 있습니다.\n접수시간을 기준으로 브라우저에서 새로고침을 하면 변경된 정보를 볼 수 있습니다.\n2. 시설예약\n비회원일 경우에는 실명 확인을 통하여 사용하실 수 있으며 서울시 통합 회원에 가입 하시게 되면 서울시에서 제공하는 다양하고 많은 혜택을 받으실 수 있습니다.\n3. 상세내용\n\n겨울방학 특별프로그램 \n\n☃️ 라임 윈터스쿨 🏫 \n\n🎤여러분 오래 기다리셨습니다. \n\n서울로봇인공지능과학관 \n\na.k.a 라임(RAIM) 에서 \n\n겨울방학 특별 프로그램 '라임 윈터스쿨' 로 \n\n여러분들을 다시 만나러 왔습니다!👏👏 \n\n로봇 과 AI , 그리고 메이킹 까지! \n\n이번 겨울방학은 라임(RAIM)에서 만날까요? \n\n🪄 접수 : 26. 12. 1. 10:00 ~ 서울시공공서비스예약 접수시작 \n\n*참여자의 이름 과 나이 를 꼭 적어주세요.* \n\n잠깐! \n\n* 라임 윈터스쿨은 '4차시' 수업입니다.* \n\n*라임 윈터스쿨은 프로그램마다 운영일자가 다르므로 신청시 참고 부탁드 립니다.* \n\n* 라임 썸머스쿨과 유사한 강좌(메디컬반등) 가 있사오니 신청에 참고 부탁드립니다.* \n\n*신청자가 40% 이하 일 경우 폐강 됩니다.* \n\n**** 수료증 은 수업별 회차를 모두 수강 하셨을 경우 수여됩니다**** \n\nㅡㅡㅡㅡㅡㅡㅡㅡㅡㅡㅡㅡㅡㅡㅡㅡㅡㅡㅡㅡㅡㅡㅡㅡㅡㅡ \n\n[옥토 스튜디오반] \n\n🔎 내용 : 실생활 재료들로 나만의 캐릭터를 만들어\n\n디지털 세상(옥토 스튜디오) 안에서 상호작용하며 블록코딩을 배워봅니다. \n\n🙂 대상 : 초등 1~3학년 (12명) \n\n*대상 연령이 맞지 않을 시 수업 참여 불가합니다.* \n\n📆 일시 : 1월 12일 ~ 15일 (화, 수, 목, 금 / 총 4차시) 오전 10:00- 12:00 \n\n*4차시 완강할 경우 수료증 수여합니다* \n\n📌 장소 : 서울로봇인공지능과학관 2층 다목적실 1 \n\n💰 수강료 : 1인당 40,000원 (통합 4차시 일괄 예약) \n\nㅡㅡㅡㅡㅡㅡㅡㅡㅡㅡㅡㅡㅡㅡㅡㅡㅡㅡㅡㅡㅡㅡㅡㅡㅡㅡ \n\n[알파미니반] \n\n🔎 내용 : 서보모터와 센서의 원리를 이해하고 로봇을 제작, 제어하며\n\n휴머노이드 로봇의 구조와 AI 기술을 이해해봅니다. \n\n🙂 대상 : 초등 1 ~ 3학년 (10명) \n\n*대상 연령이 맞지 않을 시 수업 참여 불가합니다.* \n\n📆 일시 : 1월 12일 ~ 15일 (화, 수, 목, 금 / 총 4차시) 오후 2:00- 4:00 \n\n*4차시 완강할 경우 수료증 수여합니다* \n\n📌 장소 : 서울로봇인공지능과학관 2층 다목적실 2 \n\n💰 수강료 : 1인당 40,000원 (통합 4차시 일괄 예약) \n\nㅡㅡㅡㅡㅡㅡㅡㅡㅡㅡㅡㅡㅡㅡㅡㅡㅡㅡㅡㅡㅡㅡㅡㅡㅡㅡ \n\n[아리반] \n\n🔎 내용 : 과학, 지리, 생활 속 기술과 연계된 융합적 사고를 통해\n\n다양한 상황의 원리와 과정을 이해하고 아리 로봇을 활용해 활동해봅니다. \n\n🙂 대상 : 초등 1 ~ 3학년 (10명) \n\n*대상 연령이 맞지 않을 시 수업 참여 불가합니다.* \n\n📆 일시 : 1월 19일 ~ 22일 (화, 수, 목, 금 / 총 4차시) 오후 2:00- 4:00 \n\n*4차시 완강할 경우 수료증 수여합니다* \n\n📌 장소 : 서울로봇인…"
      },
      {
        "serviceId": "S261128140106736589",
        "title": "[방학특강/ 초1-3] 라임 윈터스쿨 : 정크 메이킹반",
        "originalCategory": "자연/과학",
        "category": "scienceDigital",
        "statusText": "예약마감",
        "paidType": "유료",
        "targetText": "청소년(초등학생)",
        "audienceTags": [
          "children",
          "teen"
        ],
        "receptionStartAt": "2026-12-01T10:00:00",
        "receptionEndAt": "2027-01-18T17:00:00",
        "useStartAt": "2026-11-28T00:00:00",
        "useEndAt": "2027-01-22T00:00:00",
        "serviceUrl": "https://yeyak.seoul.go.kr/web/reservation/selectReservView.do?rsv_svc_id=S261128140106736589",
        "imageUrl": "https://yeyak.seoul.go.kr/web/common/file/FileDown.do?file_id=1795844436249Q3Q09B8C9BWQ1K1V35V008FXE",
        "telephone": "02-920-4320",
        "detailText": "1. 공공시설 예약서비스 이용시 필수 준수사항\n모든 서비스의 이용은 담당 기관의 규정에 따릅니다. 각 시설의 규정 및 허가조건을 반드시 준수하여야 합니다.\n각 관리기관의 시설물과 부대시설을 이용함에 있어 담당자들과 협의 후 사용합니다.\n각 관리기관의 사고 발생시 서울시청에서는 어떠한 책임도 지지않습니다.\n시설이용료 납부는 각 관리기관에서 규정에 준 합니다.\n본 사이트와 각 관리기관의 규정을 위반할시에는 시설이용 취소 및 시설이용 불허의 조치를 취할 수 있습니다.\n접수시간을 기준으로 브라우저에서 새로고침을 하면 변경된 정보를 볼 수 있습니다.\n2. 시설예약\n비회원일 경우에는 실명 확인을 통하여 사용하실 수 있으며 서울시 통합 회원에 가입 하시게 되면 서울시에서 제공하는 다양하고 많은 혜택을 받으실 수 있습니다.\n3. 상세내용\n\n겨울방학 특별프로그램 \n\n☃️ 라임 윈터스쿨 🏫 \n\n🎤여러분 오래 기다리셨습니다. \n\n서울로봇인공지능과학관 \n\na.k.a 라임(RAIM) 에서 \n\n겨울방학 특별 프로그램 '라임 윈터스쿨' 로 \n\n여러분들을 다시 만나러 왔습니다!👏👏 \n\n로봇 과 AI , 그리고 메이킹 까지! \n\n이번 겨울방학은 라임(RAIM)에서 만날까요? \n\n🪄 접수 : 26. 12. 1. 10:00 ~ 서울시공공서비스예약 접수시작 \n\n*참여자의 이름 과 나이 를 꼭 적어주세요.* \n\n잠깐! \n\n* 라임 윈터스쿨은 '4차시' 수업입니다.* \n\n*라임 윈터스쿨은 프로그램마다 운영일자가 다르므로 신청시 참고 부탁드 립니다.* \n\n* 라임 썸머스쿨과 유사한 강좌(메디컬반등) 가 있사오니 신청에 참고 부탁드립니다.* \n\n*신청자가 40% 이하 일 경우 폐강 됩니다.* \n\n**** 수료증 은 수업별 회차를 모두 수강 하셨을 경우 수여됩니다**** \n\nㅡㅡㅡㅡㅡㅡㅡㅡㅡㅡㅡㅡㅡㅡㅡㅡㅡㅡㅡㅡㅡㅡㅡㅡㅡㅡ \n\n[정크 메이킹반] \n\n🔎 내용 : 주변의 버려진 물건들을 분류하고 조립하며\n\n기초 과학 원리를 이해하고 나만의 아이디어를 구현해봅니다. \n\n🙂 대상 : 초등 1 ~ 3학년 (10명) \n\n*대상 연령이 맞지 않을 시 수업 참여 불가합니다.* \n\n📆 일시 : 1월 19일 ~ 22일 (화, 수, 목, 금 / 총 4차시) 오전 10:00 - 12:00 \n\n*4차시 완강할 경우 수료증 수여합니다* \n\n📌 장소 : 서울로봇인공지능과학관 2층 다목적실 2 \n\n💰 수강료 : 재료비 포함 1인당 60,000원 (통합 4차시 일괄 예약 ) \n\n📞문의 : 02-920-4320/4342 \n\n4. 주의사항"
      },
      {
        "serviceId": "S261128144527039501",
        "title": "[방학특강/ 초4-6] 라임 윈터스쿨 : 크래프트반",
        "originalCategory": "자연/과학",
        "category": "scienceDigital",
        "statusText": "예약마감",
        "paidType": "유료",
        "targetText": "청소년(초등학생)",
        "audienceTags": [
          "children",
          "teen"
        ],
        "receptionStartAt": "2026-12-01T10:00:00",
        "receptionEndAt": "2027-01-18T17:00:00",
        "useStartAt": "2026-11-28T00:00:00",
        "useEndAt": "2027-01-22T00:00:00",
        "serviceUrl": "https://yeyak.seoul.go.kr/web/reservation/selectReservView.do?rsv_svc_id=S261128144527039501",
        "imageUrl": "https://yeyak.seoul.go.kr/web/common/file/FileDown.do?file_id=1795844955484L4KQU7SK8QKN7RD7VD2Z1RKFS",
        "telephone": "02-920-4320",
        "detailText": "1. 공공시설 예약서비스 이용시 필수 준수사항\n모든 서비스의 이용은 담당 기관의 규정에 따릅니다. 각 시설의 규정 및 허가조건을 반드시 준수하여야 합니다.\n각 관리기관의 시설물과 부대시설을 이용함에 있어 담당자들과 협의 후 사용합니다.\n각 관리기관의 사고 발생시 서울시청에서는 어떠한 책임도 지지않습니다.\n시설이용료 납부는 각 관리기관에서 규정에 준 합니다.\n본 사이트와 각 관리기관의 규정을 위반할시에는 시설이용 취소 및 시설이용 불허의 조치를 취할 수 있습니다.\n접수시간을 기준으로 브라우저에서 새로고침을 하면 변경된 정보를 볼 수 있습니다.\n2. 시설예약\n비회원일 경우에는 실명 확인을 통하여 사용하실 수 있으며 서울시 통합 회원에 가입 하시게 되면 서울시에서 제공하는 다양하고 많은 혜택을 받으실 수 있습니다.\n3. 상세내용\n\n겨울방학 특별프로그램 \n\n☃️ 라임 윈터스쿨 🏫 \n\n🎤여러분 오래 기다리셨습니다. \n\n서울로봇인공지능과학관 \n\na.k.a 라임(RAIM) 에서 \n\n겨울방학 특별 프로그램 '라임 윈터스쿨' 로 \n\n여러분들을 다시 만나러 왔습니다!👏👏 \n\n로봇 과 AI , 그리고 메이킹 까지! \n\n이번 겨울방학은 라임(RAIM)에서 만날까요? \n\n🪄 접수 : 26. 12. 1. 10:00 ~ 서울시공공서비스예약 접수시작 \n\n*참여자의 이름 과 나이 를 꼭 적어주세요.* \n\n잠깐! \n\n* 라임 윈터스쿨은 '4차시' 수업입니다.* \n\n*라임 윈터스쿨은 프로그램마다 운영일자가 다르므로 신청시 참고 부탁드 립니다.* \n\n* 라임 썸머스쿨과 유사한 강좌(메디컬반등) 가 있사오니 신청에 참고 부탁드립니다.* \n\n*신청자가 40% 이하 일 경우 폐강 됩니다.* \n\n**** 수료증 은 수업별 회차를 모두 수강 하셨을 경우 수여됩니다**** \n\nㅡㅡㅡㅡㅡㅡㅡㅡㅡㅡㅡㅡㅡㅡㅡㅡㅡㅡㅡㅡㅡㅡㅡㅡㅡㅡ \n\n[크래프트반] \n\n🔎 내용 : 카드보드지로 로봇의 외형을 만들고\n\n마이크로비트 컨트롤러를 사용해 로봇시스템을 제어해보며\n\n모터와 다관절 구조에 대해 배워봅니다. \n\n🙂 대상 : 초등 4 ~ 6학년 (10명) \n\n*대상 연령이 맞지 않을 시 수업 참여 불가합니다.* \n\n📆 일시 : 1월 19일 ~ 22일 (화, 수, 목, 금 / 총 4차시) 오후 2:00 - 4:00 \n\n*4차시 완강할 경우 수료증 수여합니다* \n\n📌 장소 : 서울로봇인공지능과학관 2층 다목적실 2 \n\n💰 수강료 : 재료비 포함 1인당 80,000원 (통합 4차시 일괄 예약 ) \n\n📞문의 : 02-920-4320/4342 \n\n4. 주의사항"
      },
      {
        "serviceId": "S261128162108899228",
        "title": "[방학특강/ 초4-6] 라임 윈터스쿨 : 피지컬AI반, VIBE:파이썬반, 로보독반",
        "originalCategory": "자연/과학",
        "category": "scienceDigital",
        "statusText": "예약마감",
        "paidType": "유료",
        "targetText": "청소년(초등학생)",
        "audienceTags": [
          "children",
          "teen"
        ],
        "receptionStartAt": "2026-12-01T10:00:00",
        "receptionEndAt": "2027-01-18T17:00:00",
        "useStartAt": "2026-11-28T00:00:00",
        "useEndAt": "2027-01-22T00:00:00",
        "serviceUrl": "https://yeyak.seoul.go.kr/web/reservation/selectReservView.do?rsv_svc_id=S261128162108899228",
        "imageUrl": "https://yeyak.seoul.go.kr/web/common/file/FileDown.do?file_id=1795850817231L8O0ORMAH9P1W1HNOY4Y7KMQX",
        "telephone": "02-920-4320",
        "detailText": "1. 공공시설 예약서비스 이용시 필수 준수사항\n모든 서비스의 이용은 담당 기관의 규정에 따릅니다. 각 시설의 규정 및 허가조건을 반드시 준수하여야 합니다.\n각 관리기관의 시설물과 부대시설을 이용함에 있어 담당자들과 협의 후 사용합니다.\n각 관리기관의 사고 발생시 서울시청에서는 어떠한 책임도 지지않습니다.\n시설이용료 납부는 각 관리기관에서 규정에 준 합니다.\n본 사이트와 각 관리기관의 규정을 위반할시에는 시설이용 취소 및 시설이용 불허의 조치를 취할 수 있습니다.\n접수시간을 기준으로 브라우저에서 새로고침을 하면 변경된 정보를 볼 수 있습니다.\n2. 시설예약\n비회원일 경우에는 실명 확인을 통하여 사용하실 수 있으며 서울시 통합 회원에 가입 하시게 되면 서울시에서 제공하는 다양하고 많은 혜택을 받으실 수 있습니다.\n3. 상세내용\n\n겨울방학 특별프로그램 \n\n☃️ 라임 윈터스쿨 🏫 \n\n🎤여러분 오래 기다리셨습니다. \n\n서울로봇인공지능과학관 \n\na.k.a 라임(RAIM) 에서 \n\n겨울방학 특별 프로그램 '라임 윈터스쿨' 로 \n\n여러분들을 다시 만나러 왔습니다!👏👏 \n\n로봇 과 AI , 그리고 메이킹 까지! \n\n이번 겨울방학은 라임(RAIM)에서 만날까요? \n\n🪄 접수 : 26. 12. 1. 10:00 ~ 서울시공공서비스예약 접수시작 \n\n*참여자의 이름 과 나이 를 꼭 적어주세요.* \n\n잠깐! \n\n* 라임 윈터스쿨은 '4차시' 수업입니다.* \n\n*라임 윈터스쿨은 프로그램마다 운영일자가 다르므로 신청시 참고 부탁드 립니다.* \n\n* 라임 썸머스쿨과 유사한 강좌(메디컬반등) 가 있사오니 신청에 참고 부탁드립니다.* \n\n*신청자가 40% 이하 일 경우 폐강 됩니다.* \n\n**** 수료증 은 수업별 회차를 모두 수강 하셨을 경우 수여됩니다**** \n\nㅡㅡㅡㅡㅡㅡㅡㅡㅡㅡㅡㅡㅡㅡㅡㅡㅡㅡㅡㅡㅡㅡㅡㅡㅡㅡ \n\n[피지컬AI반] \n\n🔎 내용 : 인공지능이 데이터를 수집, 판단하고 물리 세계에서 구동하는 \n\n전 과정을 직접 구현해봅니다. \n\n🙂 대상 : 초등 4~6학년 (10명) \n\n*대상 연령이 맞지 않을 시 수업 참여 불가합니다.* \n\n📆 일시 : 1월 12일 ~ 15일 (화, 수, 목, 금 / 총 4차시) 오전 10:00- 12:00 \n\n*4차시 완강할 경우 수료증 수여합니다* \n\n📌 장소 : 서울로봇인공지능과학관 2층 다목적실 2 \n\n💰 수강료 : 1인당 40,000원 (통합 4차시 일괄 예약) \n\nㅡㅡㅡㅡㅡㅡㅡㅡㅡㅡㅡㅡㅡㅡㅡㅡㅡㅡㅡㅡㅡㅡㅡㅡㅡㅡ \n\n[VIBE:파이썬반] \n\n🔎 내용 : 파이썬의 기본 문법과 구조를 배워보며 인공지능과의 대화를 통해\n\n다양한 프로그래밍 미션을 수행해봅니다. \n\n🙂 대상 : 초등 4 ~ 6학년 (10명) \n\n*대상 연령이 맞지 않을 시 수업 참여 불가합니다.* \n\n📆 일시 : 1월 12일 ~ 15일 (화, 수, 목, 금 / 총 4차시) 오후 2:00- 4:00 \n\n*4차시 완강할 경우 수료증 수여합니다* \n\n📌 장소 : 서울로봇인공지능과학관 2층 다목적실 1 \n\n💰 수강료 : 1인당 40,000원 (통합 4차시 일괄 예약) \n\nㅡㅡㅡㅡㅡㅡㅡㅡㅡㅡㅡㅡㅡㅡㅡㅡㅡㅡㅡㅡㅡㅡㅡㅡㅡㅡ \n\n[로보독반] \n\n🔎 내용 : 4족 보행 로봇의 구조와 움직임의 원리를 이해하고\n\n센서와 인공지능을 활용해봅니다. \n\n🙂 대상 : 초등 4 ~ 6학년 (10명) \n\n*대상 연령이 맞지 않을 시 수업 참여 불가합니다.* \n\n📆 일시 : 1월 19일 ~ 22일 (화, 수, 목, 금 / 총 4차시) 오전 10:00- 12:00 \n\n*4차시 완강할 경우 수료증 수여합니다* \n\n📌 장소 : 서울로봇인공지능과학관 2층 다목적실 1 \n\n💰 수강료 : 1인당 40,0…"
      },
      {
        "serviceId": "S261213162331451982",
        "title": "[일요일/일일교육프로그램] 1-2월 라임:ON",
        "originalCategory": "자연/과학",
        "category": "scienceDigital",
        "statusText": "예약마감",
        "paidType": "유료",
        "targetText": "초등학생(8세 이상~)",
        "audienceTags": [
          "children"
        ],
        "receptionStartAt": "2026-12-15T11:00:00",
        "receptionEndAt": "2027-02-27T17:00:00",
        "useStartAt": "2026-12-13T00:00:00",
        "useEndAt": "2027-02-28T00:00:00",
        "serviceUrl": "https://yeyak.seoul.go.kr/web/reservation/selectReservView.do?rsv_svc_id=S261213162331451982",
        "imageUrl": "https://yeyak.seoul.go.kr/web/common/file/FileDown.do?file_id=17971471354311QWV7WFMTQBL4FNF5LKQKKQCV",
        "telephone": "02-920-4320",
        "detailText": "1. 공공시설 예약서비스 이용시 필수 준수사항\n모든 서비스의 이용은 담당 기관의 규정에 따릅니다. 각 시설의 규정 및 허가조건을 반드시 준수하여야 합니다.\n각 관리기관의 시설물과 부대시설을 이용함에 있어 담당자들과 협의 후 사용합니다.\n각 관리기관의 사고 발생시 서울시청에서는 어떠한 책임도 지지않습니다.\n시설이용료 납부는 각 관리기관에서 규정에 준 합니다.\n본 사이트와 각 관리기관의 규정을 위반할시에는 시설이용 취소 및 시설이용 불허의 조치를 취할 수 있습니다.\n접수시간을 기준으로 브라우저에서 새로고침을 하면 변경된 정보를 볼 수 있습니다.\n2. 시설예약\n비회원일 경우에는 실명 확인을 통하여 사용하실 수 있으며 서울시 통합 회원에 가입 하시게 되면 서울시에서 제공하는 다양하고 많은 혜택을 받으실 수 있습니다.\n3. 상세내용\n\n🏫주말 일일 교육프로그램🎉 \n\n생각의 불을 켜는 시간 💡 \n\n라임:ON(RAIM:ON) \n\n🤖로봇을 직접 조작하며 ,\n\n🔬과학의 원리와 창의력 을 자연스럽게 배워보아요! 📖 \n\n과학이 처음인 친구들도, 로봇이 궁금한 친구들도 \n\n일요일 오전 '라임:ON'🚀에서 만나요!🎟️ \n\n🪄접수 : 26. 12. 15. 11:00~ 서울시공공서비스예약 접수시작 \n\n*참여자의 이름과 나이를 꼭 적어주세요.* \n\nㅡㅡㅡㅡㅡㅡㅡㅡㅡㅡㅡㅡㅡㅡㅡㅡㅡㅡㅡㅡㅡㅡㅡㅡㅡㅡㅡㅡㅡㅡㅡㅡㅡㅡㅡㅡ\n\n🧑&zwj;🚀대상 : 초등학교 1학년 ~ 6학년 \n\n※ 현재 학년 기준으로 참여 가능합니다 ※ \n\n* 참여자 연령이 신청대상과 다를 시 프로그램 참여가 어렵습니다. * \n\n👥인원 : 프로그램 당 10명 \n\n📆일정 : 2027. 1. 10. ~ 2. 28. 매주 일요일 \n\n* 연휴 기간(1월 2일, 2월 6일)은 라임:ON 수업이 없습니다 * \n\n* 라임:ON은 일일 교육프로그램 입니다. * \n\n⏰시간 : 오전 10:00 ~ 12:00 \n\n📌장소 : 서울로봇인공지능과학관 2층 교육실 \n\n🔖교육비 : 1인 10,000원 \n\n❓문의: 02 - 920 - 4320 \n\n4. 주의사항"
      },
      {
        "serviceId": "S261213101452218833",
        "title": "[주말/가족프로그램] 1-2월 라임 위크앤드(로봇 엔지니어링)",
        "originalCategory": "자연/과학",
        "category": "scienceDigital",
        "statusText": "예약마감",
        "paidType": "유료",
        "targetText": "가족(7세 이상)",
        "audienceTags": [
          "adult",
          "family"
        ],
        "receptionStartAt": "2026-12-15T10:00:00",
        "receptionEndAt": "2027-02-26T17:00:00",
        "useStartAt": "2026-12-13T00:00:00",
        "useEndAt": "2027-02-27T00:00:00",
        "serviceUrl": "https://yeyak.seoul.go.kr/web/reservation/selectReservView.do?rsv_svc_id=S261213101452218833",
        "imageUrl": "https://yeyak.seoul.go.kr/web/common/file/FileDown.do?file_id=1797125452523EV786I4AIC6QMO5ODZWK2PR02",
        "telephone": "02-920-4320",
        "detailText": "1. 공공시설 예약서비스 이용시 필수 준수사항\n모든 서비스의 이용은 담당 기관의 규정에 따릅니다. 각 시설의 규정 및 허가조건을 반드시 준수하여야 합니다.\n각 관리기관의 시설물과 부대시설을 이용함에 있어 담당자들과 협의 후 사용합니다.\n각 관리기관의 사고 발생시 서울시청에서는 어떠한 책임도 지지않습니다.\n시설이용료 납부는 각 관리기관에서 규정에 준 합니다.\n본 사이트와 각 관리기관의 규정을 위반할시에는 시설이용 취소 및 시설이용 불허의 조치를 취할 수 있습니다.\n접수시간을 기준으로 브라우저에서 새로고침을 하면 변경된 정보를 볼 수 있습니다.\n2. 시설예약\n비회원일 경우에는 실명 확인을 통하여 사용하실 수 있으며 서울시 통합 회원에 가입 하시게 되면 서울시에서 제공하는 다양하고 많은 혜택을 받으실 수 있습니다.\n3. 상세내용\n\n가족과 함께하는 주말 일일교육프로그램 \n\n☁️ 라임 위.크.앤.드. ☁️ \n\n(We Create robot And Dream) \n\n서울로봇인공지능과학관 , \n\nRAIM 에서 초대장 이 도착했습니다📨\n\n🎉여러분을 주말가족교육프로그램 '라임 위.크.앤.드. ' 에 초대합니다!🎉\n\n🪄 가족 과 함께 주말 을 라임에서 신나게 보내볼까요?🏃&zwj;♂️✨\n\n지금 바로 신청하러 GoGo~~🏃&zwj;♂️&zwj;➡️🏃&zwj;➡️🏃&zwj;♀️&zwj;➡️\n\n💙접 수 : 26. 12. 15. 10:00 ~ 서울시공공서비스예약 \n\n* 미성년 참여자의 이름 과 나이(또는 학년) 를 꼭 적어주세요. * \n\n잠깐!\n\n성인 보호자 포함 2인 이상 신청 필수 \n\n* 미성년 자녀만 신청 시 프로그램 참여가 불가합니다.(성인 보호자 동반 필수)* \n\n보호자 1명당 아이 2명까지 동반 가능합니다.(최대 3인 신청가능, 4인 신청시 보호자 1명, 아이 1명씩 2팀으로 예약) \n\nex) 보호자 1명 + 아이 2명 (O) / 보호자 2명 + 아이 1명 (O)\n\n보호자 1명 + 아이 3명 (X)\n\nㅡㅡㅡㅡㅡㅡㅡㅡㅡㅡㅡㅡㅡㅡㅡㅡㅡㅡㅡㅡㅡㅡㅡㅡㅡㅡㅡㅡㅡㅡㅡㅡ \n\n* 라임 위.크.앤.드.는 &lsquo;일일 강좌&rsquo;로 진행됩니다!* \n\n❤️대 상 : 7세 이상(2021년생) ~\n\n* 27년 나이 기준 \n\n~ 2020년생-> 8살이상 강좌 수강가능\n\n~ 2021년생-> 7살이상 강좌 수강가능 \n\n🩷일 시 : 27. 1. 9. - 2. 27. 매주 토요일\n\n※ 연휴 기간(1월 2일, 2월 6일)은 수업이 없습니다. \n\n오전 10:00 - 12:00\n\n오후 2:00 - 4:00\n\n🧡장 소 : 서울로봇인공지능과학관 2층 교육실\n\n💛참가비 : 미성년 가족구성원 1인당 10,000원 / 성인 보호자 1인당 5,000원 (성인 보호자 동반 필수) \n\n💚 접 수 : 26. 12. 15. 10:00 ~\n\n💙문 의 : 02-920-4320 \n\n4. 주의사항\n\n* 잔여석이 보이지만 접수가 되지 않는 경우 \n\n(ex. 전체 인원이 34/36인데 접수가 안 되는 경우) \n\n&rarr; 각 프로그램의 남은 자리가 1자리씩 있을 경우, 잔여석이 합산되어 2자리로 표시될 수 있습니다. \n\n프로그램별 최소 신청 인원은 2명 이상으로 해당 경우에는 접수가 어렵습니다."
      },
      {
        "serviceId": "S261213153852831522",
        "title": "[주말/가족프로그램] 1-2월 라임 위크앤드(AI 리터러시)",
        "originalCategory": "자연/과학",
        "category": "scienceDigital",
        "statusText": "예약마감",
        "paidType": "유료",
        "targetText": "가족(8세 이상)",
        "audienceTags": [
          "adult",
          "family"
        ],
        "receptionStartAt": "2026-12-15T10:00:00",
        "receptionEndAt": "2027-02-26T17:00:00",
        "useStartAt": "2026-12-13T00:00:00",
        "useEndAt": "2027-02-27T00:00:00",
        "serviceUrl": "https://yeyak.seoul.go.kr/web/reservation/selectReservView.do?rsv_svc_id=S261213153852831522",
        "imageUrl": "https://yeyak.seoul.go.kr/web/common/file/FileDown.do?file_id=17971440484150G6WRO4LGB2RMFRQ0IO6NIPZY",
        "telephone": "02-920-4320",
        "detailText": "1. 공공시설 예약서비스 이용시 필수 준수사항\n모든 서비스의 이용은 담당 기관의 규정에 따릅니다. 각 시설의 규정 및 허가조건을 반드시 준수하여야 합니다.\n각 관리기관의 시설물과 부대시설을 이용함에 있어 담당자들과 협의 후 사용합니다.\n각 관리기관의 사고 발생시 서울시청에서는 어떠한 책임도 지지않습니다.\n시설이용료 납부는 각 관리기관에서 규정에 준 합니다.\n본 사이트와 각 관리기관의 규정을 위반할시에는 시설이용 취소 및 시설이용 불허의 조치를 취할 수 있습니다.\n접수시간을 기준으로 브라우저에서 새로고침을 하면 변경된 정보를 볼 수 있습니다.\n2. 시설예약\n비회원일 경우에는 실명 확인을 통하여 사용하실 수 있으며 서울시 통합 회원에 가입 하시게 되면 서울시에서 제공하는 다양하고 많은 혜택을 받으실 수 있습니다.\n3. 상세내용\n\n가족과 함께하는 주말 일일교육프로그램 \n\n☁️ 라임 위.크.앤.드. ☁️ \n\n(We Create robot And Dream) \n\n서울로봇인공지능과학관 , \n\nRAIM 에서 초대장 이 도착했습니다📨\n\n🎉여러분을 주말가족교육프로그램 '라임 위.크.앤.드. ' 에 초대합니다!🎉\n\n🪄 가족 과 함께 주말 을 라임에서 신나게 보내볼까요?🏃&zwj;♂️✨\n\n지금 바로 신청하러 GoGo~~🏃&zwj;♂️&zwj;➡️🏃&zwj;➡️🏃&zwj;♀️&zwj;➡️\n\n💙접 수 : 26. 12. 15. 10:00 ~ 서울시공공서비스예약 \n\n* 미성년 참여자의 이름 과 나이(또는 학년) 를 꼭 적어주세요. * \n\n잠깐!\n\n성인 보호자 포함 2인 이상 신청 필수 \n\n* 미성년 자녀만 신청 시 프로그램 참여가 불가합니다.(성인 보호자 동반 필수)* \n\n보호자 1명당 아이 2명까지 동반 가능합니다.(최대 3인 신청가능, 4인 신청시 보호자 1명, 아이 1명씩 2팀으로 예약) \n\nex) 보호자 1명 + 아이 2명 (O) / 보호자 2명 + 아이 1명 (O)\n\n보호자 1명 + 아이 3명 (X)\n\nㅡㅡㅡㅡㅡㅡㅡㅡㅡㅡㅡㅡㅡㅡㅡㅡㅡㅡㅡㅡㅡㅡㅡㅡㅡㅡㅡㅡㅡㅡㅡㅡ \n\n* 라임 위.크.앤.드.는 &lsquo;일일 강좌&rsquo;로 진행됩니다!* \n\n❤️대 상 : 7세 이상(2021년생) ~\n\n* 27년 나이 기준 \n\n~ 2020년생-> 8살이상 강좌 수강가능\n\n~ 2021년생-> 7살이상 강좌 수강가능 \n\n🩷일 시 : 27. 1. 9. - 2. 27. 매주 토요일\n\n※ 연휴 기간(1월 2일, 2월 6일)은 수업이 없습니다. \n\n오전 10:00 - 12:00\n\n오후 2:00 - 4:00\n\n🧡장 소 : 서울로봇인공지능과학관 2층 교육실\n\n💛참가비 : 미성년 가족구성원 1인당 10,000원 / 성인 보호자 1인당 5,000원 (성인 보호자 동반 필수) \n\n💚 접 수 : 26. 12. 15. 10:00 ~\n\n💙문 의 : 02-920-4320 \n\n4. 주의사항\n\n* 잔여석이 보이지만 접수가 되지 않는 경우 \n\n(ex. 전체 인원이 34/36인데 접수가 안 되는 경우) \n\n&rarr; 각 프로그램의 남은 자리가 1자리씩 있을 경우, 잔여석이 합산되어 2자리로 표시될 수 있습니다. \n\n프로그램별 최소 신청 인원은 2명 이상으로 해당 경우에는 접수가 어렵습니다."
      }
    ]
  },
  {
    "id": "seoul-education-74b3e4e",
    "name": "동대문구 반려식물클리닉",
    "fullPlaceName": "동대문구 반려식물클리닉",
    "operationScope": "insideSeoul",
    "district": "동대문구",
    "locationLabel": "서울 동대문구",
    "primaryCategory": "urbanAgriculture",
    "categoryNames": [
      "urbanAgriculture"
    ],
    "originalCategoryNames": [
      "도시농업"
    ],
    "longitude": 127.04905,
    "latitude": 37.57098,
    "imageUrl": "https://yeyak.seoul.go.kr/web/common/file/FileDown.do?file_id=17985041468356C6DM9Y6XM369M6DJL51CPWWO",
    "officialUrl": "https://yeyak.seoul.go.kr/web/reservation/selectReservView.do?rsv_svc_id=S261229092653892642",
    "programCount": 1,
    "programs": [
      {
        "serviceId": "S261229092653892642",
        "title": "동대문구 반려식물클리닉(1월)",
        "originalCategory": "도시농업",
        "category": "urbanAgriculture",
        "statusText": "접수중",
        "paidType": "무료",
        "targetText": "제한없음(동대문구민 및 서울시민 누구나)",
        "audienceTags": [
          "all",
          "teen"
        ],
        "receptionStartAt": "2026-12-29T10:00:00",
        "receptionEndAt": "2027-01-29T12:00:00",
        "useStartAt": "2026-12-29T00:00:00",
        "useEndAt": "2027-01-31T00:00:00",
        "serviceUrl": "https://yeyak.seoul.go.kr/web/reservation/selectReservView.do?rsv_svc_id=S261229092653892642",
        "imageUrl": "https://yeyak.seoul.go.kr/web/common/file/FileDown.do?file_id=17985041468356C6DM9Y6XM369M6DJL51CPWWO",
        "telephone": "070-8287-2935, 070-8287-2945",
        "detailText": "1. 공공시설 예약서비스 이용시 필수 준수사항\n모든 서비스의 이용은 담당 기관의 규정에 따릅니다. 각 시설의 규정 및 허가조건을 반드시 준수하여야 합니다.\n각 관리기관의 시설물과 부대시설을 이용함에 있어 담당자들과 협의 후 사용합니다.\n각 관리기관의 사고 발생시 서울시청에서는 어떠한 책임도 지지않습니다.\n시설이용료 납부는 각 관리기관에서 규정에 준 합니다.\n본 사이트와 각 관리기관의 규정을 위반할시에는 시설이용 취소 및 시설이용 불허의 조치를 취할 수 있습니다.\n접수시간을 기준으로 브라우저에서 새로고침을 하면 변경된 정보를 볼 수 있습니다.\n2. 시설예약\n비회원일 경우에는 실명 확인을 통하여 사용하실 수 있으며 서울시 통합 회원에 가입 하시게 되면 서울시에서 제공하는 다양하고 많은 혜택을 받으실 수 있습니다.\n3. 상세내용\n【 운영개요 】 \n\n￭ 운영시간 : 수요일~토요일 10:00~17:00 ( 점심시간 12:00~13:00 제외) **2027년은 1월 27일(수)부터 운영 개시합니다.** \n\n￭ 운영장소 : 동대문구 반려식물클리닉센터 (답십리청소년독서실 건물, 동대문구 천호대로65길 17) \n\n￭ 대 상 : 동대문구민 및 서울시민 누구나 \n\n￭ 신청방법 : 서울시공공서비스 예약시스템에서 신청 \n\n￭ 운영내용 : 반려식물 진단, 상담, 처방, 치료, 교육 \n\n【 이용안내 】 \n\n￭ 전화상담 : 반려식물에 대한 간단한 문제 해결 \n\n- 방 법 : 동대문구 반려식물 클리닉 센터 유선전화 상담( ☎ ***, ***) \n\n- 내 용 : 가정에서 식물을 키울 때 발생되는 궁금증이나, 간단한 진료 상담 \n\n※ 전화로 해결이 어려울 시 센터로 방문하여 진행 \n\n￭ 방문진료 : 방문치료가 필요한 병든 식물 \n\n- 방 법 : 서울시 공공서비스 예약시스템 사전 접수 ☞ https://yeyak.seoul.go.kr/ \n\n- 시 간 : 수 요일~토요일 10:00~16:30 중 30 분 단위로 인터넷 예약 후 방문 \n\n- 내 용 : 반려식물 생리장해, 병해충 등 진단, 처방, 치료\n\n※ 접수 가능 화분 수는 1 인 3 개 이하 , 신청 시 반려식물 치료동의서 작성 제출 후 예약시간 방문 \n\n※ 치료동의 서( 식물명, 증상, 키우는 장소, 물주는 횟수, 특이사항 및 동의서 작성)와 식물사진 파일 첨부\n\n※ 화분이 식물보다 많이 작거나, 치료 후 분갈이가 필요할 경우에는 화분을 준비해 오셔야 하오니 센터로 문의 바랍니다. \n\n※ 식물 지지대가 필요한 경우 지지대를 준비해 오시기 바랍니다. \n\n￭ 밴드가입 : 반려식물에 대한 궁금증을 알아 볼 수 있는(동대문구청에서 운영하는) 밴드 .\n\n여기를 클릭해 보세요 https://band.us/band/91591249 \n\n￭ 방문치료 제외대상 \n\n&bull; 고가식물( 시가 50 만원 이상 ) \n\n&bull; 시중에서 일반적으로 구입할 수 없는 희귀식물 \n\n&bull; 분재류 일체 및 수고 100cm 이상 수목류 \n\n&bull; 화분지름 50cm 이상 대형화분 등 \n\n&bull; 실외에서 재배하는 식물류 \n\n【 신청자 사전 안내사항 】 \n\n￭ 진료, 치료, 교육은 사전 예약제로 운영됩니다 . \n\n￭ 예약한 시간 10분 전에는 도착해주시기 바랍니다.\n\n￭ 방문이 어려우시면 사전 예약취소해주시기 바랍니다.\n\n￭ 예약접수 후 전화로 통화하여 상담결과 해결이 어려운 경우 방문하여 진행합니다.\n\n￭ 예약접수 시 반려식물 치료동의서가 등록되지 않았을 경우 센터에 오셔서 작성할 수 있습니다.\n\n￭ 반려식물 치료 후 직접 챙겨 이동하실 경우 에코백 등을 지참하시고 본인 과실로 파손 시 책임지지 않습니다. \n\n￭ 방문 시 발열, 호흡기 증상 등 증상여부를 확인…"
      }
    ]
  },
  {
    "id": "seoul-education-ad52ecdf",
    "name": "동대문구보건소 보건교육실",
    "fullPlaceName": "동대문구보건소 보건교육실",
    "operationScope": "insideSeoul",
    "district": "동대문구",
    "locationLabel": "서울 동대문구",
    "primaryCategory": "healthSportsSafety",
    "categoryNames": [
      "healthSportsSafety"
    ],
    "originalCategoryNames": [
      "스포츠"
    ],
    "longitude": 127.0399,
    "latitude": 37.5744,
    "imageUrl": "https://yeyak.seoul.go.kr/web/common/file/FileDown.do?file_id=1749451160807JS5I3OOZP83E8UCOX5TKL739G",
    "officialUrl": "https://yeyak.seoul.go.kr/web/reservation/selectReservView.do?rsv_svc_id=S231020172159310591",
    "programCount": 1,
    "programs": [
      {
        "serviceId": "S231020172159310591",
        "title": "동대문구보건소 심폐소생술교육",
        "originalCategory": "스포츠",
        "category": "healthSportsSafety",
        "statusText": "접수중",
        "paidType": "무료",
        "targetText": "제한없음",
        "audienceTags": [
          "all"
        ],
        "receptionStartAt": "2025-01-01T00:00:00",
        "receptionEndAt": "2027-12-31T17:00:00",
        "useStartAt": "2025-01-01T00:00:00",
        "useEndAt": "2027-12-31T00:00:00",
        "serviceUrl": "https://yeyak.seoul.go.kr/web/reservation/selectReservView.do?rsv_svc_id=S231020172159310591",
        "imageUrl": "https://yeyak.seoul.go.kr/web/common/file/FileDown.do?file_id=1749451160807JS5I3OOZP83E8UCOX5TKL739G",
        "telephone": "02-2127-5389",
        "detailText": "1. 공공시설 예약서비스 이용시 필수 준수사항\n모든 서비스의 이용은 담당 기관의 규정에 따릅니다. 각 시설의 규정 및 허가조건을 반드시 준수하여야 합니다.\n각 관리기관의 시설물과 부대시설을 이용함에 있어 담당자들과 협의 후 사용합니다.\n각 관리기관의 사고 발생시 서울시청에서는 어떠한 책임도 지지않습니다.\n시설이용료 납부는 각 관리기관에서 규정에 준 합니다.\n본 사이트와 각 관리기관의 규정을 위반할시에는 시설이용 취소 및 시설이용 불허의 조치를 취할 수 있습니다.\n접수시간을 기준으로 브라우저에서 새로고침을 하면 변경된 정보를 볼 수 있습니다.\n2. 시설예약\n비회원일 경우에는 실명 확인을 통하여 사용하실 수 있으며 서울시 통합 회원에 가입 하시게 되면 서울시에서 제공하는 다양하고 많은 혜택을 받으실 수 있습니다.\n3. 상세내용\n○ 접수방법 \n\n- 인터넷 접수 : 서울시 공공서비스예약 홈페이지 ( 동대문구 심폐소생술 교육장 검색 ) \n\n○ 대상자 \n\n- 동대문구 구민 누구나 신청 가능합니다 . \n\n※ 총 신청인원 5 명 미만일 경우 진행되지 않으므로 참고 바랍니다 . (2 일전 연락드립니다 .) \n\n- 교육수료증 요청시 발급해드리겠습니다 . ( 성함 / 생년월일 / 핸드폰 번호 / 이메일 주소 필요 ) \n\n○ 교육일정 \n\n- 매주 화요일 15시~17시 ( 공휴일 제외 ) \n\n- 교육 캘린더 참고 바랍니다. \n\n○ 교육내용 \n\n- 심폐소생술 이론 및 자동심장 충격기 작동법 실습\n\n- 기도폐쇄 응급처치\n\n- 여름철 온열질환 예방 및 응급처치 교육(7월~8월 말 진행) \n\n○ 담당자 연락처 \n\n- ☎ 02-2127-5389 \n\n4. 주의사항\n○ 주의사항 \n\n-교육 10분전까지 입실해주세요.\n\n-실습교육이 있으니 편한 옷, 머리끈 지참해주세요.\n\n-법정이수교육 대체 수강시 수료증 제출처에 미리 확인 후 신청해주세요 .\n\n※자동심장충격기 관리자 대상 교육은 추후 공지 예정입니다.\n\n○ 15인 이상 단체교육은 반드시 사전연락 바랍니다. (☎02-2127-5389)"
      }
    ]
  },
  {
    "id": "seoul-education-77892539",
    "name": "보라매공원 정원문화센터",
    "fullPlaceName": "보라매공원 정원문화센터",
    "operationScope": "insideSeoul",
    "district": "동작구",
    "locationLabel": "서울 동작구",
    "primaryCategory": "craftMaking",
    "categoryNames": [
      "craftMaking",
      "natureEnvironment"
    ],
    "originalCategoryNames": [
      "공예/취미",
      "자연/과학"
    ],
    "longitude": 126.91945700031397,
    "latitude": 37.49483898546161,
    "imageUrl": "https://yeyak.seoul.go.kr/web/common/file/FileDown.do?file_id=1797914825069L3HUTNPJJOPZWKB2GWRQCIC8F",
    "officialUrl": "https://yeyak.seoul.go.kr/web/reservation/selectReservView.do?rsv_svc_id=S261214125738557482",
    "programCount": 4,
    "programs": [
      {
        "serviceId": "S261214130929310184",
        "title": "[보라매공원 정원문화센터]  소소한 즐거움 가족가드닝 (1월)",
        "originalCategory": "자연/과학",
        "category": "natureEnvironment",
        "statusText": "예약마감",
        "paidType": "유료",
        "targetText": "가족(초등학생)",
        "audienceTags": [
          "children",
          "family"
        ],
        "receptionStartAt": "2026-12-28T10:00:00",
        "receptionEndAt": "2027-01-22T17:00:00",
        "useStartAt": "2026-12-28T00:00:00",
        "useEndAt": "2027-01-23T00:00:00",
        "serviceUrl": "https://yeyak.seoul.go.kr/web/reservation/selectReservView.do?rsv_svc_id=S261214130929310184",
        "imageUrl": "https://yeyak.seoul.go.kr/web/common/file/FileDown.do?file_id=1797914915594A0CI4Z6K2T6VD3RCP0P2EFLD3",
        "telephone": "02-2181-1177, 02-300-5574",
        "detailText": "1. 공공시설 예약서비스 이용시 필수 준수사항\n모든 서비스의 이용은 담당 기관의 규정에 따릅니다. 각 시설의 규정 및 허가조건을 반드시 준수하여야 합니다.\n각 관리기관의 시설물과 부대시설을 이용함에 있어 담당자들과 협의 후 사용합니다.\n각 관리기관의 사고 발생시 서울시청에서는 어떠한 책임도 지지않습니다.\n시설이용료 납부는 각 관리기관에서 규정에 준 합니다.\n본 사이트와 각 관리기관의 규정을 위반할시에는 시설이용 취소 및 시설이용 불허의 조치를 취할 수 있습니다.\n접수시간을 기준으로 브라우저에서 새로고침을 하면 변경된 정보를 볼 수 있습니다.\n2. 시설예약\n비회원일 경우에는 실명 확인을 통하여 사용하실 수 있으며 서울시 통합 회원에 가입 하시게 되면 서울시에서 제공하는 다양하고 많은 혜택을 받으실 수 있습니다.\n3. 상세내용\n[ 보라매공원 ] 소소한 즐거움 가족가드닝 \n\n- 1월; 지구를 구하는 '이끼 화분' \n\n- 일 시 : 1월 16일 (토), 23일 (토 ) 10:30~12:00 \n\n- 대 상 : 7 세 이상 어린이 가족 \n\n- 인 원 : 8 가족 / 회 (* 최대 3 명 / 1 가족 ) \n\n- 운영장소 : 보라매공원 정원문화센터 ( 관리사무소 2 층 ) \n\n- 참 가 비 : 5,000 원 / 가족 (**재료는 가족당 1개 제공 ) \n\n- 예약방법 : 서울시 공공서비스예약을 통한 선착순 접수 \n\n- 문의전화 : 02-2181-1177, 02-300-5574 \n\n*** 주차장이 매우 협소하오니 가급적 대중교통을 이용해 주시기 바랍니다 . \n\n4. 주의사항\n< 참여자 주의사항 > \n\n1. 프로그램 예약 시간 5 분 전 도착 해주세요 . \n\n2. 무단결석은 이용을 원하는 다른 분들에게 피해를 주는 일입니다 . \n\n3. 원활한 진행을 위해 예약 취소는 프로그램 진행 1 일전까지 꼭 취소해 주세요 . \n\n4. 「 서울특별시 도시공원조례 제 19 조 ( 요금 등의 환불 ) 」 일부 개정에 따라 취소 수수료 가 발생합니다 (2021.6.1. 일부터 ). \n\n취소일 \n환불비율 \n\n이용예정일 7 일전 \n전액 환불 \n\n이용예정일 6~3 일전 \n사전 납부된 금액의 10% 공제 후 환불 \n\n이용예정일 2~1 일전 \n사전 납부된 금액의 30% 공제 후 환불 \n\n이용 당일 \n환불 불가 \n\n5. 사전 취소 없이 불참한 경우 , 이후 신청 프로그램에서 제외 될 수 있습니다 . \n\n6. 프로그램 관련 ( 내용변경 , 취소 등 ) 안내시 문자로 연락드리오니 예약시 휴대폰 SMS 수신거부를 체크하지 마세요 . \n\n7. 프로그램 참여 현장에서 촬영된 사진이나 동영상은 서울시 홍보자료로 사용될 수 있으니 , 원하시지 않는 분은 프로그램 시작 전에 말씀하여 주시기 바랍니다. \n\n8. 프로그램 예약은 전달25일 10시에 접수 시작됩니다.( 주말, 공휴일일 경우에는 익일 접수)\n\n<오시는 길> \n\n보라매공원역(신림선) - 1번출구 도보3분 \n\n보라매공원관리사무소 2층 정원문화센터"
      },
      {
        "serviceId": "S261214125738557482",
        "title": "[보라매공원 정원문화센터] 힐링원예교실_ (1월)",
        "originalCategory": "공예/취미",
        "category": "craftMaking",
        "statusText": "예약마감",
        "paidType": "유료",
        "targetText": "성인",
        "audienceTags": [
          "adult"
        ],
        "receptionStartAt": "2026-12-28T10:00:00",
        "receptionEndAt": "2027-01-20T17:00:00",
        "useStartAt": "2026-12-28T00:00:00",
        "useEndAt": "2027-01-21T00:00:00",
        "serviceUrl": "https://yeyak.seoul.go.kr/web/reservation/selectReservView.do?rsv_svc_id=S261214125738557482",
        "imageUrl": "https://yeyak.seoul.go.kr/web/common/file/FileDown.do?file_id=1797914825069L3HUTNPJJOPZWKB2GWRQCIC8F",
        "telephone": "02-2181-1177, 02-300-5574",
        "detailText": "1. 공공시설 예약서비스 이용시 필수 준수사항\n모든 서비스의 이용은 담당 기관의 규정에 따릅니다. 각 시설의 규정 및 허가조건을 반드시 준수하여야 합니다.\n각 관리기관의 시설물과 부대시설을 이용함에 있어 담당자들과 협의 후 사용합니다.\n각 관리기관의 사고 발생시 서울시청에서는 어떠한 책임도 지지않습니다.\n시설이용료 납부는 각 관리기관에서 규정에 준 합니다.\n본 사이트와 각 관리기관의 규정을 위반할시에는 시설이용 취소 및 시설이용 불허의 조치를 취할 수 있습니다.\n접수시간을 기준으로 브라우저에서 새로고침을 하면 변경된 정보를 볼 수 있습니다.\n2. 시설예약\n비회원일 경우에는 실명 확인을 통하여 사용하실 수 있으며 서울시 통합 회원에 가입 하시게 되면 서울시에서 제공하는 다양하고 많은 혜택을 받으실 수 있습니다.\n3. 상세내용\n[ 보라매공원 정원문화센터 힐링원예교실 ] \n\n- 1월: 행운을 품은 소철 이끼볼 \n\n- 일 시 : 1월 7일, 14일, 21일 (목요일) /10:30~12:00\n\n- 대 상 : 성인\n\n- 인 원 : 12명/회 \n\n- 운영장소 : 보라매공원 정원문화센터 (보라매공원관리사무소 2층) \n\n- 참 가 비 : 5,000원/인 \n\n- 준 비 물 : 화분 담아갈 가방\n\n- 예약방법 : 서울시 공공서비스예약을 통한 선착순 접수\n\n- 문의전화 : 02-2181-1177, 02-300-5574\n\n4. 주의사항\n< 참여자 주의사항 > \n\n1. 프로그램 예약 시간 5 분 전 도착 해주세요 . \n\n2. 무단결석은 이용을 원하는 다른 분들에게 피해를 주는 일입니다 . \n\n3. 원활한 진행을 위해 예약 취소는 프로그램 진행 1 일전까지 꼭 취소해 주세요 . \n\n4. 「 서울특별시 도시공원조례 제 19 조 ( 요금 등의 환불 ) 」 일부 개정에 따라 취소 수수료가 발생합니다 (2021.6.1. 일부터 ). \n\n취소일 \n환불비율 \n\n이용예정일 7 일전 \n전액 환불 \n\n이용예정일 6~3 일전 \n사전 납부된 금액의 10% 공제 후 환불 \n\n이용예정일 2~1 일전 \n사전 납부된 금액의 30% 공제 후 환불 \n\n이용 당일 \n환불 불가 \n\n5. 사전 취소 없이 불참한 경우 , 이후 신청 프로그램에서 제외 될 수 있습니다 . \n\n6. 프로그램 관련 ( 내용변경 , 취소 등 ) 안내시 문자로 연락드리오니 예약시 휴대폰 SMS 수신거부를 체크하지 마세요 . \n\n7. 프로그램 참여 현장에서 촬영된 사진이나 동영상은 서울시 홍보자료로 사용될 수 있으니 , 원하시지 않는 분은 프로그램 시작 전에 말씀하여 주시기 바랍니다. \n\n<오시는 길 >\n\n보라매공원역(신림선) - 1번출구 도보3분 \n\n보라매공원관리사무소 2층, 정원문화센터"
      },
      {
        "serviceId": "S261214130500090634",
        "title": "[보라매공원 정원문화센터] 힐링원예교실_ 관엽식물 알아보기 (1월)",
        "originalCategory": "공예/취미",
        "category": "craftMaking",
        "statusText": "예약마감",
        "paidType": "유료",
        "targetText": "성인",
        "audienceTags": [
          "adult"
        ],
        "receptionStartAt": "2026-12-28T10:00:00",
        "receptionEndAt": "2027-01-18T17:00:00",
        "useStartAt": "2026-12-28T00:00:00",
        "useEndAt": "2027-01-19T00:00:00",
        "serviceUrl": "https://yeyak.seoul.go.kr/web/reservation/selectReservView.do?rsv_svc_id=S261214130500090634",
        "imageUrl": "https://yeyak.seoul.go.kr/web/common/file/FileDown.do?file_id=1797915088568Q956XHW97YA6LNJFOTL32GFT2",
        "telephone": "02-2181-1177, 02-300-5574",
        "detailText": "1. 공공시설 예약서비스 이용시 필수 준수사항\n모든 서비스의 이용은 담당 기관의 규정에 따릅니다. 각 시설의 규정 및 허가조건을 반드시 준수하여야 합니다.\n각 관리기관의 시설물과 부대시설을 이용함에 있어 담당자들과 협의 후 사용합니다.\n각 관리기관의 사고 발생시 서울시청에서는 어떠한 책임도 지지않습니다.\n시설이용료 납부는 각 관리기관에서 규정에 준 합니다.\n본 사이트와 각 관리기관의 규정을 위반할시에는 시설이용 취소 및 시설이용 불허의 조치를 취할 수 있습니다.\n접수시간을 기준으로 브라우저에서 새로고침을 하면 변경된 정보를 볼 수 있습니다.\n2. 시설예약\n비회원일 경우에는 실명 확인을 통하여 사용하실 수 있으며 서울시 통합 회원에 가입 하시게 되면 서울시에서 제공하는 다양하고 많은 혜택을 받으실 수 있습니다.\n3. 상세내용\n[ 보라매공원 정원문화센터 힐링원예교실 ] \n\n- 1월: 실내에서 키우기 쉬운 관엽식물 알아보기 \n\n- 일 시 : 1월 12일, 19일 (화요일) /10:30~12:00\n\n- 대 상 : 성인\n\n- 인 원 : 12명/회 \n\n- 운영장소 : 보라매공원 정원문화센터 (보라매공원관리사무소 2층) \n\n- 참 가 비 : 3,000원/인 \n\n- 준 비 물 : 화분 담아갈 가방\n\n- 예약방법 : 서울시 공공서비스예약을 통한 선착순 접수\n\n- 문의전화 : 02-2181-1177, 02-300-5574\n\n4. 주의사항\n< 참여자 주의사항 > \n\n1. 프로그램 예약 시간 5 분 전 도착 해주세요 . \n\n2. 무단결석은 이용을 원하는 다른 분들에게 피해를 주는 일입니다 . \n\n3. 원활한 진행을 위해 예약 취소는 프로그램 진행 1 일전까지 꼭 취소해 주세요 . \n\n4. 「 서울특별시 도시공원조례 제 19 조 ( 요금 등의 환불 ) 」 일부 개정에 따라 취소 수수료가 발생합니다 (2021.6.1. 일부터 ). \n\n취소일 \n환불비율 \n\n이용예정일 7 일전 \n전액 환불 \n\n이용예정일 6~3 일전 \n사전 납부된 금액의 10% 공제 후 환불 \n\n이용예정일 2~1 일전 \n사전 납부된 금액의 30% 공제 후 환불 \n\n이용 당일 \n환불 불가 \n\n5. 사전 취소 없이 불참한 경우 , 이후 신청 프로그램에서 제외 될 수 있습니다 . \n\n6. 프로그램 관련 ( 내용변경 , 취소 등 ) 안내시 문자로 연락드리오니 예약시 휴대폰 SMS 수신거부를 체크하지 마세요 . \n\n7. 프로그램 참여 현장에서 촬영된 사진이나 동영상은 서울시 홍보자료로 사용될 수 있으니 , 원하시지 않는 분은 프로그램 시작 전에 말씀하여 주시기 바랍니다. \n\n<오시는 길 >\n\n보라매공원역(신림선) - 1번출구 도보3분 \n\n보라매공원관리사무소 2층, 정원문화센터"
      },
      {
        "serviceId": "S261214131325455612",
        "title": "[보라매공원 정원문화센터] 힐링원예교실; 달빛클래스_ (1월)",
        "originalCategory": "공예/취미",
        "category": "craftMaking",
        "statusText": "예약마감",
        "paidType": "유료",
        "targetText": "성인",
        "audienceTags": [
          "adult"
        ],
        "receptionStartAt": "2026-12-28T10:00:00",
        "receptionEndAt": "2027-01-08T12:00:00",
        "useStartAt": "2026-12-28T00:00:00",
        "useEndAt": "2027-01-09T00:00:00",
        "serviceUrl": "https://yeyak.seoul.go.kr/web/reservation/selectReservView.do?rsv_svc_id=S261214131325455612",
        "imageUrl": "https://yeyak.seoul.go.kr/web/common/file/FileDown.do?file_id=1798411527119Y52N14W9QYZN1DF5QK8TVW7X9",
        "telephone": "02-2181-1177, 02-300-5574",
        "detailText": "1. 공공시설 예약서비스 이용시 필수 준수사항\n모든 서비스의 이용은 담당 기관의 규정에 따릅니다. 각 시설의 규정 및 허가조건을 반드시 준수하여야 합니다.\n각 관리기관의 시설물과 부대시설을 이용함에 있어 담당자들과 협의 후 사용합니다.\n각 관리기관의 사고 발생시 서울시청에서는 어떠한 책임도 지지않습니다.\n시설이용료 납부는 각 관리기관에서 규정에 준 합니다.\n본 사이트와 각 관리기관의 규정을 위반할시에는 시설이용 취소 및 시설이용 불허의 조치를 취할 수 있습니다.\n접수시간을 기준으로 브라우저에서 새로고침을 하면 변경된 정보를 볼 수 있습니다.\n2. 시설예약\n비회원일 경우에는 실명 확인을 통하여 사용하실 수 있으며 서울시 통합 회원에 가입 하시게 되면 서울시에서 제공하는 다양하고 많은 혜택을 받으실 수 있습니다.\n3. 상세내용\n[ 보라매공원 정원문화센터 힐링원예교실; 달빛클래스 ] \n\n- 1월: 행운을 품은 소철 이끼볼 \n\n- 일 시 : 1월 9일(토요일) /10:30~12:00\n\n- 대 상 : 성인\n\n- 인 원 : 12명/회 \n\n- 운영장소 : 보라매공원 정원문화센터 (보라매공원관리사무소 2층) \n\n- 참 가 비 : 5,000원/인 \n\n- 준 비 물 : 화분 담아갈 가방\n\n- 예약방법 : 서울시 공공서비스예약을 통한 선착순 접수\n\n- 문의전화 : 02-2181-1177, 02-300-5574\n\n4. 주의사항\n< 참여자 주의사항 > \n\n1. 프로그램 예약 시간 5 분 전 도착 해주세요 . \n\n2. 무단결석은 이용을 원하는 다른 분들에게 피해를 주는 일입니다 . \n\n3. 원활한 진행을 위해 예약 취소는 프로그램 진행 1 일전까지 꼭 취소해 주세요 . \n\n4. 「 서울특별시 도시공원조례 제 19 조 ( 요금 등의 환불 ) 」 일부 개정에 따라 취소 수수료가 발생합니다 (2021.6.1. 일부터 ). \n\n취소일 \n환불비율 \n\n이용예정일 7 일전 \n전액 환불 \n\n이용예정일 6~3 일전 \n사전 납부된 금액의 10% 공제 후 환불 \n\n이용예정일 2~1 일전 \n사전 납부된 금액의 30% 공제 후 환불 \n\n이용 당일 \n환불 불가 \n\n5. 사전 취소 없이 불참한 경우 , 이후 신청 프로그램에서 제외 될 수 있습니다 . \n\n6. 프로그램 관련 ( 내용변경 , 취소 등 ) 안내시 문자로 연락드리오니 예약시 휴대폰 SMS 수신거부를 체크하지 마세요 . \n\n7. 프로그램 참여 현장에서 촬영된 사진이나 동영상은 서울시 홍보자료로 사용될 수 있으니 , 원하시지 않는 분은 프로그램 시작 전에 말씀하여 주시기 바랍니다. \n\n<오시는 길 >\n\n보라매공원역(신림선) - 1번출구 도보3분 \n\n보라매공원관리사무소 2층, 정원문화센터"
      }
    ]
  },
  {
    "id": "seoul-education-5f874f0a",
    "name": "노을에코교실(구, 노을여가센터)",
    "fullPlaceName": "노을에코교실(구, 노을여가센터)",
    "operationScope": "insideSeoul",
    "district": "마포구",
    "locationLabel": "서울 마포구",
    "primaryCategory": "cookingFood",
    "categoryNames": [
      "cookingFood"
    ],
    "originalCategoryNames": [
      "자연/과학"
    ],
    "longitude": 126.88003583253355,
    "latitude": 37.569671397299146,
    "imageUrl": "https://yeyak.seoul.go.kr/web/common/file/FileDown.do?file_id=1798084968605RTOHABOF8QW5G71I2T6Q0BFKW",
    "officialUrl": "https://yeyak.seoul.go.kr/web/reservation/selectReservView.do?rsv_svc_id=S261224124847592522",
    "programCount": 2,
    "programs": [
      {
        "serviceId": "S261224132607075195",
        "title": "[월드컵공원]  가든 스톱모션 애니메이션 (1월)",
        "originalCategory": "자연/과학",
        "category": "cookingFood",
        "statusText": "예약마감",
        "paidType": "유료",
        "targetText": "제한없음(개인단위(명))",
        "audienceTags": [
          "children",
          "family"
        ],
        "receptionStartAt": "2026-12-28T10:00:00",
        "receptionEndAt": "2027-01-29T17:00:00",
        "useStartAt": "2026-12-28T00:00:00",
        "useEndAt": "2027-01-30T00:00:00",
        "serviceUrl": "https://yeyak.seoul.go.kr/web/reservation/selectReservView.do?rsv_svc_id=S261224132607075195",
        "imageUrl": "https://yeyak.seoul.go.kr/web/common/file/FileDown.do?file_id=1798086815140669LI2WO3LBB8H7T0XS0JBCB8",
        "telephone": "02-302-6678, 02-300-5574",
        "detailText": "1. 공공시설 예약서비스 이용시 필수 준수사항\n모든 서비스의 이용은 담당 기관의 규정에 따릅니다. 각 시설의 규정 및 허가조건을 반드시 준수하여야 합니다.\n각 관리기관의 시설물과 부대시설을 이용함에 있어 담당자들과 협의 후 사용합니다.\n각 관리기관의 사고 발생시 서울시청에서는 어떠한 책임도 지지않습니다.\n시설이용료 납부는 각 관리기관에서 규정에 준 합니다.\n본 사이트와 각 관리기관의 규정을 위반할시에는 시설이용 취소 및 시설이용 불허의 조치를 취할 수 있습니다.\n접수시간을 기준으로 브라우저에서 새로고침을 하면 변경된 정보를 볼 수 있습니다.\n2. 시설예약\n비회원일 경우에는 실명 확인을 통하여 사용하실 수 있으며 서울시 통합 회원에 가입 하시게 되면 서울시에서 제공하는 다양하고 많은 혜택을 받으실 수 있습니다.\n3. 상세내용\n[ 월드컵공원 ] \n\n- 1월 : 가든 스톱모션 애니메이션 제작\n\n거인의 정원 동화책을 읽고 내가 생각하는 정원을 꿈꾸며\n\n공원의 자연물과 다양한 재료를 활용하여 애니메니션 제작하기 \n\n- 일 시 : 1월 23일, 30일 (토요일) \n\n- 대 상 : 7세 이상 어린이를 포함한 가족 \n\n- 인 원 : 10가족/회 (*최대 3명/가족) \n\n- 운영장소 : 노을 에코교실 요리방 ( 노을공원 주차장 앞) \n\n- 참 가 비 : 3,000원 \n\n- 예약방법 : 서울시 공공서비스예약을 통한 선착순 접수 \n\n- 문의전화 : 02-302-6687, 02-300-5574 \n\n4. 주의사항\n< 참여자 주의사항 > \n\n1. 프로그램 예약 시간 5 분 전 도착 해주세요 . \n\n2. 무단결석은 이용을 원하는 다른 분들에게 피해를 주는 일입니다 . \n\n3. 원활한 진행을 위해 예약 취소는 프로그램 진행 1 일전까지 꼭 취소해 주세요 . \n\n4. 「 서울특별시 도시공원조례 제 19 조 ( 요금 등의 환불 ) 」 일부 개정에 따라 취소 수수료 가 발생합니다 (2021.6.1. 일부터 ). \n\n취소일 \n환불비율 \n\n이용예정일 7 일전 \n전액 환불 \n\n이용예정일 6~3 일전 \n사전 납부된 금액의 10% 공제 후 환불 \n\n이용예정일 2~1 일전 \n사전 납부된 금액의 30% 공제 후 환불 \n\n이용 당일 \n환불 불가 \n\n5. 사전 취소 없이 불참한 경우 , 이후 신청 프로그램에서 제외 될 수 있습니다 . \n\n6. 프로그램 관련 ( 내용변경 , 취소 등 ) 안내시 문자로 연락드리오니 예약시 휴대폰 SMS 수신거부를 체크하지 마세요 . \n\n7. 프로그램 참여 현장에서 촬영된 사진이나 동영상은 서울시 홍보자료로 사용될 수 있으니 , 원하시지 않는 분은 프로그램 시작 전에 말씀하여 주시기 바랍니다. \n\n8. 프로그램 예약은 전달25일 10시에 접수 시작됩니다.( 주말, 공휴일일 경우에는 익일 접수)"
      },
      {
        "serviceId": "S261224124847592522",
        "title": "[월드컵공원]  액운을 막고 행운을 가져오는 마크라메 만들기 (1월)",
        "originalCategory": "자연/과학",
        "category": "cookingFood",
        "statusText": "예약마감",
        "paidType": "유료",
        "targetText": "성인",
        "audienceTags": [
          "adult"
        ],
        "receptionStartAt": "2026-12-28T10:00:00",
        "receptionEndAt": "2027-01-08T17:00:00",
        "useStartAt": "2026-12-28T00:00:00",
        "useEndAt": "2027-01-09T00:00:00",
        "serviceUrl": "https://yeyak.seoul.go.kr/web/reservation/selectReservView.do?rsv_svc_id=S261224124847592522",
        "imageUrl": "https://yeyak.seoul.go.kr/web/common/file/FileDown.do?file_id=1798084968605RTOHABOF8QW5G71I2T6Q0BFKW",
        "telephone": "02-302-6678, 02-300-5574",
        "detailText": "1. 공공시설 예약서비스 이용시 필수 준수사항\n모든 서비스의 이용은 담당 기관의 규정에 따릅니다. 각 시설의 규정 및 허가조건을 반드시 준수하여야 합니다.\n각 관리기관의 시설물과 부대시설을 이용함에 있어 담당자들과 협의 후 사용합니다.\n각 관리기관의 사고 발생시 서울시청에서는 어떠한 책임도 지지않습니다.\n시설이용료 납부는 각 관리기관에서 규정에 준 합니다.\n본 사이트와 각 관리기관의 규정을 위반할시에는 시설이용 취소 및 시설이용 불허의 조치를 취할 수 있습니다.\n접수시간을 기준으로 브라우저에서 새로고침을 하면 변경된 정보를 볼 수 있습니다.\n2. 시설예약\n비회원일 경우에는 실명 확인을 통하여 사용하실 수 있으며 서울시 통합 회원에 가입 하시게 되면 서울시에서 제공하는 다양하고 많은 혜택을 받으실 수 있습니다.\n3. 상세내용\n[ 월드컵공원 ] \n\n- 1월 : 액운을 막고 행운을 가져오는 마크라메 만들기 \n\n- 일 시 : 1월 6일 (수요일), 9일 (토요일) \n\n- 대 상 : 성인 \n\n- 인 원 : 15명 \n\n- 운영장소 : 노을 에코교실 요리방 ( 노을공원 주차장 앞) \n\n- 참 가 비 : 3,000원 \n\n- 예약방법 : 서울시 공공서비스예약을 통한 선착순 접수 \n\n- 문의전화 : 02-302-6687, 02-300-5574 \n\n4. 주의사항\n< 참여자 주의사항 > \n\n1. 프로그램 예약 시간 5 분 전 도착 해주세요 . \n\n2. 무단결석은 이용을 원하는 다른 분들에게 피해를 주는 일입니다 . \n\n3. 원활한 진행을 위해 예약 취소는 프로그램 진행 1 일전까지 꼭 취소해 주세요 . \n\n4. 「 서울특별시 도시공원조례 제 19 조 ( 요금 등의 환불 ) 」 일부 개정에 따라 취소 수수료 가 발생합니다 (2021.6.1. 일부터 ). \n\n취소일 \n환불비율 \n\n이용예정일 7 일전 \n전액 환불 \n\n이용예정일 6~3 일전 \n사전 납부된 금액의 10% 공제 후 환불 \n\n이용예정일 2~1 일전 \n사전 납부된 금액의 30% 공제 후 환불 \n\n이용 당일 \n환불 불가 \n\n5. 사전 취소 없이 불참한 경우 , 이후 신청 프로그램에서 제외 될 수 있습니다 . \n\n6. 프로그램 관련 ( 내용변경 , 취소 등 ) 안내시 문자로 연락드리오니 예약시 휴대폰 SMS 수신거부를 체크하지 마세요 . \n\n7. 프로그램 참여 현장에서 촬영된 사진이나 동영상은 서울시 홍보자료로 사용될 수 있으니 , 원하시지 않는 분은 프로그램 시작 전에 말씀하여 주시기 바랍니다. \n\n8. 프로그램 예약은 전달25일 10시에 접수 시작됩니다.( 주말, 공휴일일 경우에는 익일 접수)"
      }
    ]
  },
  {
    "id": "seoul-education-89f4bd9b",
    "name": "마포365천문대",
    "fullPlaceName": "마포365천문대",
    "operationScope": "insideSeoul",
    "district": "마포구",
    "locationLabel": "서울 마포구",
    "primaryCategory": "scienceDigital",
    "categoryNames": [
      "scienceDigital"
    ],
    "originalCategoryNames": [
      "자연/과학"
    ],
    "longitude": 126.92187459263444,
    "latitude": 37.5444003978931,
    "imageUrl": "https://yeyak.seoul.go.kr/web/common/file/FileDown.do?file_id=1793060083019V6T8MUUCH0CEKX6KKHH06QERY",
    "officialUrl": "https://yeyak.seoul.go.kr/web/reservation/selectReservView.do?rsv_svc_id=S261019141333223259",
    "programCount": 3,
    "programs": [
      {
        "serviceId": "S261023161639685459",
        "title": "★마포365천문대_평일 야간 관측 프로그램_초등학생 이상",
        "originalCategory": "자연/과학",
        "category": "scienceDigital",
        "statusText": "접수중",
        "paidType": "유료",
        "targetText": "성인, 청소년(초등학생 ~ 고등학생)",
        "audienceTags": [
          "children",
          "teen",
          "adult",
          "family"
        ],
        "receptionStartAt": "2026-10-25T09:00:00",
        "receptionEndAt": "2027-01-31T23:00:00",
        "useStartAt": "2026-10-23T00:00:00",
        "useEndAt": "2027-01-31T00:00:00",
        "serviceUrl": "https://yeyak.seoul.go.kr/web/reservation/selectReservView.do?rsv_svc_id=S261023161639685459",
        "imageUrl": "https://yeyak.seoul.go.kr/web/common/file/FileDown.do?file_id=17930602367066J7FR9IOLU4YQ1REK1DDEQHOM",
        "telephone": "02-6958-7056",
        "detailText": "1. 공공시설 예약서비스 이용시 필수 준수사항\n모든 서비스의 이용은 담당 기관의 규정에 따릅니다. 각 시설의 규정 및 허가조건을 반드시 준수하여야 합니다.\n각 관리기관의 시설물과 부대시설을 이용함에 있어 담당자들과 협의 후 사용합니다.\n각 관리기관의 사고 발생시 서울시청에서는 어떠한 책임도 지지않습니다.\n시설이용료 납부는 각 관리기관에서 규정에 준 합니다.\n본 사이트와 각 관리기관의 규정을 위반할시에는 시설이용 취소 및 시설이용 불허의 조치를 취할 수 있습니다.\n접수시간을 기준으로 브라우저에서 새로고침을 하면 변경된 정보를 볼 수 있습니다.\n2. 시설예약\n비회원일 경우에는 실명 확인을 통하여 사용하실 수 있으며 서울시 통합 회원에 가입 하시게 되면 서울시에서 제공하는 다양하고 많은 혜택을 받으실 수 있습니다.\n3. 상세내용\n\n4. 주의사항\n※ 신청 시 유의 사항 ※ \n\n&bull; 본 프로그램은 초등학생 이상(만 7세 이상) 신청 가능합니다. (미취악 아동은 신청 불가합니다 &rarr; 신청 시 자동 취소 처리 됨)\n\n&bull; 미성년자는 반드시 보호자를 포함하여 신청하여 주시고, 미성년자는 보호자 자격으로 신청이 불가합니다. \n\n&bull; 정규프로그램은 정원미달 시 폐강처리됩니다.(최소 운영 인원: 5명) \n\n&bull; 신청 시 학년을 표기하지 않은 경우 자동취소 처리됩니다. \n\n&bull; 날이 흐리거나, 우천 시 인공천체 수업으로 대체됩니다. \n\n&bull; 위의 유의 사항을 준수하지 않은 경우, 자동취소처리 되오니 유의하시기 바랍니다."
      },
      {
        "serviceId": "S261019141333223259",
        "title": "★마포365천문대_평일 주간 관측 프로그램_초등학생 이상",
        "originalCategory": "자연/과학",
        "category": "scienceDigital",
        "statusText": "접수중",
        "paidType": "유료",
        "targetText": "성인, 청소년(초등학생 ~ 고등학생)",
        "audienceTags": [
          "children",
          "teen",
          "adult",
          "family"
        ],
        "receptionStartAt": "2026-10-25T09:00:00",
        "receptionEndAt": "2027-01-31T23:00:00",
        "useStartAt": "2026-10-23T00:00:00",
        "useEndAt": "2027-01-31T00:00:00",
        "serviceUrl": "https://yeyak.seoul.go.kr/web/reservation/selectReservView.do?rsv_svc_id=S261019141333223259",
        "imageUrl": "https://yeyak.seoul.go.kr/web/common/file/FileDown.do?file_id=1793060083019V6T8MUUCH0CEKX6KKHH06QERY",
        "telephone": "02-6958-7056",
        "detailText": "1. 공공시설 예약서비스 이용시 필수 준수사항\n모든 서비스의 이용은 담당 기관의 규정에 따릅니다. 각 시설의 규정 및 허가조건을 반드시 준수하여야 합니다.\n각 관리기관의 시설물과 부대시설을 이용함에 있어 담당자들과 협의 후 사용합니다.\n각 관리기관의 사고 발생시 서울시청에서는 어떠한 책임도 지지않습니다.\n시설이용료 납부는 각 관리기관에서 규정에 준 합니다.\n본 사이트와 각 관리기관의 규정을 위반할시에는 시설이용 취소 및 시설이용 불허의 조치를 취할 수 있습니다.\n접수시간을 기준으로 브라우저에서 새로고침을 하면 변경된 정보를 볼 수 있습니다.\n2. 시설예약\n비회원일 경우에는 실명 확인을 통하여 사용하실 수 있으며 서울시 통합 회원에 가입 하시게 되면 서울시에서 제공하는 다양하고 많은 혜택을 받으실 수 있습니다.\n3. 상세내용\n\n4. 주의사항\n※ 신청 시 유의 사항 ※ \n\n&bull; 본 프로그램은 초등학생 이상(만 7세 이상) 신청 가능합니다. (미취악 아동은 신청 불가합니다 &rarr; 신청 시 자동 취소 처리 됨)\n\n&bull; 미성년자는 반드시 보호자를 포함하여 신청하여 주시고, 미성년자는 보호자 자격으로 신청이 불가합니다. \n\n&bull; 정규프로그램은 정원미달 시 폐강처리됩니다.(최소 운영 인원: 5명) \n\n&bull; 신청 시 학년을 표기하지 않은 경우 자동취소 처리됩니다. \n\n&bull; 날이 흐리거나, 우천 시 인공천체 수업으로 대체됩니다. \n\n&bull; 위의 유의 사항을 준수하지 않은 경우, 자동취소처리 되오니 유의하시기 바랍니다."
      },
      {
        "serviceId": "S261023162909946017",
        "title": "★마포365천문대_주말 관측 프로그램_초등학생 이상",
        "originalCategory": "자연/과학",
        "category": "scienceDigital",
        "statusText": "예약마감",
        "paidType": "유료",
        "targetText": "성인, 청소년(초등학생 ~ 고등학생)",
        "audienceTags": [
          "children",
          "teen",
          "adult",
          "family"
        ],
        "receptionStartAt": "2026-10-25T09:00:00",
        "receptionEndAt": "2027-01-31T23:00:00",
        "useStartAt": "2026-10-23T00:00:00",
        "useEndAt": "2027-01-31T00:00:00",
        "serviceUrl": "https://yeyak.seoul.go.kr/web/reservation/selectReservView.do?rsv_svc_id=S261023162909946017",
        "imageUrl": "https://yeyak.seoul.go.kr/web/common/file/FileDown.do?file_id=179306037068557ZQXRFNIQJ5GDM1PRSFQBXCQ",
        "telephone": "02-6958-7056",
        "detailText": "1. 공공시설 예약서비스 이용시 필수 준수사항\n모든 서비스의 이용은 담당 기관의 규정에 따릅니다. 각 시설의 규정 및 허가조건을 반드시 준수하여야 합니다.\n각 관리기관의 시설물과 부대시설을 이용함에 있어 담당자들과 협의 후 사용합니다.\n각 관리기관의 사고 발생시 서울시청에서는 어떠한 책임도 지지않습니다.\n시설이용료 납부는 각 관리기관에서 규정에 준 합니다.\n본 사이트와 각 관리기관의 규정을 위반할시에는 시설이용 취소 및 시설이용 불허의 조치를 취할 수 있습니다.\n접수시간을 기준으로 브라우저에서 새로고침을 하면 변경된 정보를 볼 수 있습니다.\n2. 시설예약\n비회원일 경우에는 실명 확인을 통하여 사용하실 수 있으며 서울시 통합 회원에 가입 하시게 되면 서울시에서 제공하는 다양하고 많은 혜택을 받으실 수 있습니다.\n3. 상세내용\n\n4. 주의사항\n※ 신청 시 유의 사항 ※ \n\n&bull; 본 프로그램은 초등학생 이상(만 7세 이상) 신청 가능합니다. (미취악 아동은 신청 불가합니다 &rarr; 신청 시 자동 취소 처리 됨)\n\n&bull; 미성년자는 반드시 보호자를 포함하여 신청하여 주시고, 미성년자는 보호자 자격으로 신청이 불가합니다. \n\n&bull; 정규프로그램은 정원미달 시 폐강처리됩니다.(최소 운영 인원: 5명) \n\n&bull; 신청 시 학년을 표기하지 않은 경우 자동취소 처리됩니다. \n\n&bull; 날이 흐리거나, 우천 시 인공천체 수업으로 대체됩니다. \n\n&bull; 위의 유의 사항을 준수하지 않은 경우, 자동취소처리 되오니 유의하시기 바랍니다."
      }
    ]
  },
  {
    "id": "seoul-education-be92cc16",
    "name": "마포365천문대 방학특강(1~2학년)",
    "fullPlaceName": "마포365천문대 방학특강(1~2학년)",
    "operationScope": "insideSeoul",
    "district": "마포구",
    "locationLabel": "서울 마포구",
    "primaryCategory": "scienceDigital",
    "categoryNames": [
      "scienceDigital"
    ],
    "originalCategoryNames": [
      "자연/과학"
    ],
    "longitude": 126.92192145382099,
    "latitude": 37.54410402749946,
    "imageUrl": "https://yeyak.seoul.go.kr/web/common/file/FileDown.do?file_id=17979311394707Q0Q8VHFPWYMLQYGP3GMAK334",
    "officialUrl": "https://yeyak.seoul.go.kr/web/reservation/selectReservView.do?rsv_svc_id=S261222175736374896",
    "programCount": 1,
    "programs": [
      {
        "serviceId": "S261222175736374896",
        "title": "마포365천문대 겨울방학 어린이 천문교실 (1~2학년 대상)",
        "originalCategory": "자연/과학",
        "category": "scienceDigital",
        "statusText": "안내중",
        "paidType": "유료",
        "targetText": "어린이(초등학생 1학년~2학년 대상)",
        "audienceTags": [
          "children"
        ],
        "receptionStartAt": "2027-01-04T09:00:00",
        "receptionEndAt": "2027-01-12T23:00:00",
        "useStartAt": "2026-12-22T00:00:00",
        "useEndAt": "2027-01-15T00:00:00",
        "serviceUrl": "https://yeyak.seoul.go.kr/web/reservation/selectReservView.do?rsv_svc_id=S261222175736374896",
        "imageUrl": "https://yeyak.seoul.go.kr/web/common/file/FileDown.do?file_id=17979311394707Q0Q8VHFPWYMLQYGP3GMAK334",
        "telephone": "",
        "detailText": "1. 공공시설 예약서비스 이용시 필수 준수사항\n모든 서비스의 이용은 담당 기관의 규정에 따릅니다. 각 시설의 규정 및 허가조건을 반드시 준수하여야 합니다.\n각 관리기관의 시설물과 부대시설을 이용함에 있어 담당자들과 협의 후 사용합니다.\n각 관리기관의 사고 발생시 서울시청에서는 어떠한 책임도 지지않습니다.\n시설이용료 납부는 각 관리기관에서 규정에 준 합니다.\n본 사이트와 각 관리기관의 규정을 위반할시에는 시설이용 취소 및 시설이용 불허의 조치를 취할 수 있습니다.\n접수시간을 기준으로 브라우저에서 새로고침을 하면 변경된 정보를 볼 수 있습니다.\n2. 시설예약\n비회원일 경우에는 실명 확인을 통하여 사용하실 수 있으며 서울시 통합 회원에 가입 하시게 되면 서울시에서 제공하는 다양하고 많은 혜택을 받으실 수 있습니다.\n3. 상세내용\n4. 주의사항\n※ 신청기준\n\n1) 2018~2019년생만 해당\n\n2) 2027년도 입학예정자는 불가함(2020년생 불가)\n\n3) 만일 조기 입학자의 경우, 입학증명서 제출 필요(문의요망)\n\n4) 형제/자매일지라도 학년구분이 다른 경우, 해당 학년에 맞게 수강신청하여야함\n\n&rarr; 1학년 자녀 > 1~2학년 프로그램 / 3학년 자녀 > 3~4학년 프로그램\n\n5) 각 구역별 1명만 신청가능하므로, 해당 프로그램에 형제, 자매, 남매, 쌍둥이인 경우 추가 신청하여야함\n\n※ 자동취소처리 대상자 기준\n\n1) 연령 및 학년구분에 맞지 않게 신청한 경우\n\n2) 할인 적용 수강생이 증빙자료(등본)를 첨부하지 않은 경우\n\n3) 자녀의 성명을 기재하지 않은 경우\n\n4) 다른 자녀의 대리신청 불가\n\n5) 대리수강이 확인된 경우\n\n위의 취소 기준에 해당하는 경우, 예외 없이 자동 취소 처리되오니, 신청 시 유의하시기 바랍니다."
      }
    ]
  },
  {
    "id": "seoul-education-c2b4be12",
    "name": "마포365천문대 방학특강(3~4학년)",
    "fullPlaceName": "마포365천문대 방학특강(3~4학년)",
    "operationScope": "insideSeoul",
    "district": "마포구",
    "locationLabel": "서울 마포구",
    "primaryCategory": "scienceDigital",
    "categoryNames": [
      "scienceDigital"
    ],
    "originalCategoryNames": [
      "자연/과학"
    ],
    "longitude": 126.92189348350296,
    "latitude": 37.54445823353483,
    "imageUrl": "https://yeyak.seoul.go.kr/web/common/file/FileDown.do?file_id=1797931152065XWKMIQ60R8OTD3MIR1GQY7L9U",
    "officialUrl": "https://yeyak.seoul.go.kr/web/reservation/selectReservView.do?rsv_svc_id=S261222180606456537",
    "programCount": 1,
    "programs": [
      {
        "serviceId": "S261222180606456537",
        "title": "마포365천문대 겨울방학 어린이 천문교실 (3~4학년 대상)",
        "originalCategory": "자연/과학",
        "category": "scienceDigital",
        "statusText": "안내중",
        "paidType": "유료",
        "targetText": "어린이(초등학생 3학년~4학년 대상)",
        "audienceTags": [
          "children"
        ],
        "receptionStartAt": "2027-01-04T09:00:00",
        "receptionEndAt": "2027-01-12T23:00:00",
        "useStartAt": "2026-12-22T00:00:00",
        "useEndAt": "2027-01-15T00:00:00",
        "serviceUrl": "https://yeyak.seoul.go.kr/web/reservation/selectReservView.do?rsv_svc_id=S261222180606456537",
        "imageUrl": "https://yeyak.seoul.go.kr/web/common/file/FileDown.do?file_id=1797931152065XWKMIQ60R8OTD3MIR1GQY7L9U",
        "telephone": "",
        "detailText": "1. 공공시설 예약서비스 이용시 필수 준수사항\n모든 서비스의 이용은 담당 기관의 규정에 따릅니다. 각 시설의 규정 및 허가조건을 반드시 준수하여야 합니다.\n각 관리기관의 시설물과 부대시설을 이용함에 있어 담당자들과 협의 후 사용합니다.\n각 관리기관의 사고 발생시 서울시청에서는 어떠한 책임도 지지않습니다.\n시설이용료 납부는 각 관리기관에서 규정에 준 합니다.\n본 사이트와 각 관리기관의 규정을 위반할시에는 시설이용 취소 및 시설이용 불허의 조치를 취할 수 있습니다.\n접수시간을 기준으로 브라우저에서 새로고침을 하면 변경된 정보를 볼 수 있습니다.\n2. 시설예약\n비회원일 경우에는 실명 확인을 통하여 사용하실 수 있으며 서울시 통합 회원에 가입 하시게 되면 서울시에서 제공하는 다양하고 많은 혜택을 받으실 수 있습니다.\n3. 상세내용\n4. 주의사항\n※ 신청기준 \n\n1) 2016~2017년생만 해당(18~19년생 신청 불가)\n\n2) 형제/자매일지라도 학년구분이 다른 경우, 해당 학년에 맞게 수강신청하여야함\n\n&rarr; 1학년 자녀 > 1~2학년 프로그램 / 3학년 자녀 > 3~4학년 프로그램\n\n3) 각 구역별 1명만 신청가능하므로, 해당 프로그램에 형제, 자매, 남매, 쌍둥이인 경우 추가 신청하여야함 \n\n※ 자동취소처리 대상자 기준 \n\n1) 연령 및 학년구분에 맞지 않게 신청한 경우\n\n2) 할인 적용 수강생이 증빙자료(등본)를 첨부하지 않은 경우\n\n3) 자녀의 성명을 기재하지 않은 경우\n\n4) 다른 자녀의 대리신청 불가\n\n5) 대리수강이 확인된 경우 \n\n위의 취소 기준에 해당하는 경우, 예외 없이 자동 취소 처리되오니, 신청 시 유의하시기 바랍니다."
      }
    ]
  },
  {
    "id": "seoul-education-d6af3c8e",
    "name": "마포365천문대 방학특강(5~6학년)",
    "fullPlaceName": "마포365천문대 방학특강(5~6학년)",
    "operationScope": "insideSeoul",
    "district": "마포구",
    "locationLabel": "서울 마포구",
    "primaryCategory": "scienceDigital",
    "categoryNames": [
      "scienceDigital"
    ],
    "originalCategoryNames": [
      "자연/과학"
    ],
    "longitude": 126.92185771761879,
    "latitude": 37.54438679505204,
    "imageUrl": "https://yeyak.seoul.go.kr/web/common/file/FileDown.do?file_id=1797931162508R3AIC7HM0DASS30ZTM46XRCJV",
    "officialUrl": "https://yeyak.seoul.go.kr/web/reservation/selectReservView.do?rsv_svc_id=S261222180954380180",
    "programCount": 1,
    "programs": [
      {
        "serviceId": "S261222180954380180",
        "title": "마포365천문대 겨울방학 어린이 천문교실 (5~6학년 대상)",
        "originalCategory": "자연/과학",
        "category": "scienceDigital",
        "statusText": "안내중",
        "paidType": "유료",
        "targetText": "어린이(초등학생 3학년~4학년 대상)",
        "audienceTags": [
          "children"
        ],
        "receptionStartAt": "2027-01-04T09:00:00",
        "receptionEndAt": "2027-01-12T23:00:00",
        "useStartAt": "2026-12-22T00:00:00",
        "useEndAt": "2027-01-15T00:00:00",
        "serviceUrl": "https://yeyak.seoul.go.kr/web/reservation/selectReservView.do?rsv_svc_id=S261222180954380180",
        "imageUrl": "https://yeyak.seoul.go.kr/web/common/file/FileDown.do?file_id=1797931162508R3AIC7HM0DASS30ZTM46XRCJV",
        "telephone": "",
        "detailText": "1. 공공시설 예약서비스 이용시 필수 준수사항\n모든 서비스의 이용은 담당 기관의 규정에 따릅니다. 각 시설의 규정 및 허가조건을 반드시 준수하여야 합니다.\n각 관리기관의 시설물과 부대시설을 이용함에 있어 담당자들과 협의 후 사용합니다.\n각 관리기관의 사고 발생시 서울시청에서는 어떠한 책임도 지지않습니다.\n시설이용료 납부는 각 관리기관에서 규정에 준 합니다.\n본 사이트와 각 관리기관의 규정을 위반할시에는 시설이용 취소 및 시설이용 불허의 조치를 취할 수 있습니다.\n접수시간을 기준으로 브라우저에서 새로고침을 하면 변경된 정보를 볼 수 있습니다.\n2. 시설예약\n비회원일 경우에는 실명 확인을 통하여 사용하실 수 있으며 서울시 통합 회원에 가입 하시게 되면 서울시에서 제공하는 다양하고 많은 혜택을 받으실 수 있습니다.\n3. 상세내용\n4. 주의사항\n※ 신청기준 및 방법 \n\n1) 2014~2015년생만 해당(16~19년생 신청 불가)\n\n2) 형제/자매일지라도 학년구분이 다른 경우, 해당 학년에 맞게 수강신청하여야함\n\n&rarr; 1학년 자녀 > 1~2학년 프로그램 / 3학년 자녀 > 3~4학년 프로그램\n\n3) 각 구역별 1명만 신청가능하므로, 해당 프로그램에 형제, 자매, 남매, 쌍둥이인 경우 추가 신청하여야함\n\n※ 자동취소처리 대상자 기준 \n\n1) 연령 및 학년구분에 맞지 않게 신청한 경우\n\n2) 할인 적용 수강생이 증빙자료(등본)를 첨부하지 않은 경우\n\n3) 자녀의 성명을 기재하지 않은 경우\n\n4) 다른 자녀의 대리신청 불가\n\n5) 대리수강이 확인된 경우\n\n위의 취소 기준에 해당하는 경우, 예외 없이 자동 취소 처리되오니, 신청 시 유의하시기 바랍니다."
      }
    ]
  },
  {
    "id": "seoul-education-e1f1a0d5",
    "name": "반딧불이 생태관",
    "fullPlaceName": "월드컵공원 노을파크골프장(기존)>반딧불이 생태관",
    "operationScope": "insideSeoul",
    "district": "마포구",
    "locationLabel": "서울 마포구",
    "primaryCategory": "craftMaking",
    "categoryNames": [
      "craftMaking"
    ],
    "originalCategoryNames": [
      "자연/과학"
    ],
    "longitude": 126.88004,
    "latitude": 37.5697,
    "imageUrl": "https://yeyak.seoul.go.kr/web/common/file/FileDown.do?file_id=1798086046482SJATVU2EKWKHRQLEAFTKJIR2K",
    "officialUrl": "https://yeyak.seoul.go.kr/web/reservation/selectReservView.do?rsv_svc_id=S261224130942194692",
    "programCount": 1,
    "programs": [
      {
        "serviceId": "S261224130942194692",
        "title": "[월드컵공원]  반딧불이 무드등 만들기 (1월)",
        "originalCategory": "자연/과학",
        "category": "craftMaking",
        "statusText": "예약마감",
        "paidType": "유료",
        "targetText": "가족(초등학생)",
        "audienceTags": [
          "children",
          "family"
        ],
        "receptionStartAt": "2026-12-28T10:00:00",
        "receptionEndAt": "2027-01-15T17:00:00",
        "useStartAt": "2026-12-28T00:00:00",
        "useEndAt": "2027-01-16T00:00:00",
        "serviceUrl": "https://yeyak.seoul.go.kr/web/reservation/selectReservView.do?rsv_svc_id=S261224130942194692",
        "imageUrl": "https://yeyak.seoul.go.kr/web/common/file/FileDown.do?file_id=1798086046482SJATVU2EKWKHRQLEAFTKJIR2K",
        "telephone": "02-302-6678, 02-300-5574",
        "detailText": "1. 공공시설 예약서비스 이용시 필수 준수사항\n모든 서비스의 이용은 담당 기관의 규정에 따릅니다. 각 시설의 규정 및 허가조건을 반드시 준수하여야 합니다.\n각 관리기관의 시설물과 부대시설을 이용함에 있어 담당자들과 협의 후 사용합니다.\n각 관리기관의 사고 발생시 서울시청에서는 어떠한 책임도 지지않습니다.\n시설이용료 납부는 각 관리기관에서 규정에 준 합니다.\n본 사이트와 각 관리기관의 규정을 위반할시에는 시설이용 취소 및 시설이용 불허의 조치를 취할 수 있습니다.\n접수시간을 기준으로 브라우저에서 새로고침을 하면 변경된 정보를 볼 수 있습니다.\n2. 시설예약\n비회원일 경우에는 실명 확인을 통하여 사용하실 수 있으며 서울시 통합 회원에 가입 하시게 되면 서울시에서 제공하는 다양하고 많은 혜택을 받으실 수 있습니다.\n3. 상세내용\n[ 월드컵공원 ] \n\n- 1월: 반딧불이 무드등 만들기 \n\n재미있는 반딧불이 해설과 반딧불이 유충 교감 체험도 함께 진행합니다. \n\n- 일 시 : 1월 13일(수), 16일(토) 10시30분~11시30분 \n\n- 대 상 : 7세이상 어린이 가족 \n\n- 인 원 : 8가족/회 (*최대 3명 / 1가족) \n\n- 운영장소 : 반딧불이 생태관 ( 노을공원 주차장 앞) \n\n- 참 가 비 : 1,000원/가족 (**재료는 가족당 1개 제공) \n\n- 예약방법 : 서울시 공공서비스예약을 통한 선착순 접수 \n\n- 문의전화 : 02-302-6687. 02-300-5574 \n\n4. 주의사항\n< 참여자 주의사항 > \n\n1. 프로그램 예약 시간 5 분 전 도착 해주세요 . \n\n2. 무단결석은 이용을 원하는 다른 분들에게 피해를 주는 일입니다 . \n\n3. 원활한 진행을 위해 예약 취소는 프로그램 진행 1 일전까지 꼭 취소해 주세요 . \n\n4. 「 서울특별시 도시공원조례 제 19 조 ( 요금 등의 환불 ) 」 일부 개정에 따라 취소 수수료 가 발생합니다 (2021.6.1. 일부터 ). \n\n취소일 \n환불비율 \n\n이용예정일 7 일전 \n전액 환불 \n\n이용예정일 6~3 일전 \n사전 납부된 금액의 10% 공제 후 환불 \n\n이용예정일 2~1 일전 \n사전 납부된 금액의 30% 공제 후 환불 \n\n이용 당일 \n환불 불가 \n\n5. 사전 취소 없이 불참한 경우 , 이후 신청 프로그램에서 제외 될 수 있습니다 . \n\n6. 프로그램 관련 ( 내용변경 , 취소 등 ) 안내시 문자로 연락드리오니 예약시 휴대폰 SMS 수신거부를 체크하지 마세요 . \n\n7. 프로그램 참여 현장에서 촬영된 사진이나 동영상은 서울시 홍보자료로 사용될 수 있으니 , 원하시지 않는 분은 프로그램 시작 전에 말씀하여 주시기 바랍니다. \n\n8. 프로그램 예약은 전달25일 10시에 접수 시작됩니다.( 주말, 공휴일일 경우에는 익일 접수)"
      }
    ]
  },
  {
    "id": "seoul-education-afffbb3b",
    "name": "반딧불이생태관",
    "fullPlaceName": "서울특별시 산악문화체험센터>반딧불이생태관",
    "operationScope": "insideSeoul",
    "district": "마포구",
    "locationLabel": "서울 마포구",
    "primaryCategory": "natureEnvironment",
    "categoryNames": [
      "natureEnvironment"
    ],
    "originalCategoryNames": [
      "자연/과학"
    ],
    "longitude": 126.87948,
    "latitude": 37.57006,
    "imageUrl": "https://yeyak.seoul.go.kr/web/common/file/FileDown.do?file_id=1798087441359R0ZPWOU5AUWM8PJUDIE3J4AZ5",
    "officialUrl": "https://yeyak.seoul.go.kr/web/reservation/selectReservView.do?rsv_svc_id=S261224134115874194",
    "programCount": 1,
    "programs": [
      {
        "serviceId": "S261224134115874194",
        "title": "[월드컵공원] 꽁지 불빛 반딧불이 해설(1월)",
        "originalCategory": "자연/과학",
        "category": "natureEnvironment",
        "statusText": "접수중",
        "paidType": "무료",
        "targetText": "제한없음",
        "audienceTags": [
          "all"
        ],
        "receptionStartAt": "2026-12-28T10:00:00",
        "receptionEndAt": "2027-01-25T17:00:00",
        "useStartAt": "2026-12-28T00:00:00",
        "useEndAt": "2027-01-26T00:00:00",
        "serviceUrl": "https://yeyak.seoul.go.kr/web/reservation/selectReservView.do?rsv_svc_id=S261224134115874194",
        "imageUrl": "https://yeyak.seoul.go.kr/web/common/file/FileDown.do?file_id=1798087441359R0ZPWOU5AUWM8PJUDIE3J4AZ5",
        "telephone": "02-302-6687",
        "detailText": "1. 공공시설 예약서비스 이용시 필수 준수사항\n모든 서비스의 이용은 담당 기관의 규정에 따릅니다. 각 시설의 규정 및 허가조건을 반드시 준수하여야 합니다.\n각 관리기관의 시설물과 부대시설을 이용함에 있어 담당자들과 협의 후 사용합니다.\n각 관리기관의 사고 발생시 서울시청에서는 어떠한 책임도 지지않습니다.\n시설이용료 납부는 각 관리기관에서 규정에 준 합니다.\n본 사이트와 각 관리기관의 규정을 위반할시에는 시설이용 취소 및 시설이용 불허의 조치를 취할 수 있습니다.\n접수시간을 기준으로 브라우저에서 새로고침을 하면 변경된 정보를 볼 수 있습니다.\n2. 시설예약\n비회원일 경우에는 실명 확인을 통하여 사용하실 수 있으며 서울시 통합 회원에 가입 하시게 되면 서울시에서 제공하는 다양하고 많은 혜택을 받으실 수 있습니다.\n3. 상세내용\n\n환경지표곤충, \n\n\"꽁지 불빛\" 반딧불이 해설 프로그램 \n\n- 운영장소 : 월드컵공원 반딧불이 생태관 (노을공원 주차장 입구 위치) \n\n- 운영일시 : 2027년 1월 5,12,19,26일 ( 화요일) / 10시 30분 (30~40분)\n\n* 단체예약 시 일자 및 시간 변경은 담당자(02-302-6687)와 조율 후 가능합니다. \n\n* 해설 및 반딧불이 관리 시간에는 전화연결이 어려울 수 있습니다.\n\n- 접수일시 : 2026년 12월 28일 10시~ 2027년 1월 25일 17시\n\n- 모집대상 : 누구나 (20명) \n\n- 문의처 : 02-302-6687 \n\n- 매월 일요일 , 월요일 , 공휴일은 정기휴관 \n\n< 프로그램 내용 > \n\n1. 생태와 특성 \n\n- 빛나는 별 개똥벌레 이야기\n\n- 환경지표곤충\n\n- 사자성어 형설지공 유래\n\n2. 우리나라 반딧불이 \n\n- 우리나라에서 살고 있는 반딧불이 특성 비교\n\n- 애반딧불이, 늦반딧불이, 파파리반딧불이\n\n3. 관찰 \n\n- 시기별 반딧불이 관찰 (1월 : 유충 관찰)\n\n- 표본 현미경 관찰\n\n- 인공증식하는 방법 안내\n\n* 프로그램시간 외 자유관람 가능 합니다 . \n\n4. 주의사항\n\n<대중교통> \n\n- 버스, 도보 이용\n\n월드컵파크 3단지 (난지천공원) 또는 서부면허시험장 하차 -> 노을공원 주차장 (도보 약 15분~20분) \n\n당산역(9호선) 8번 출구에서 광역9707탑승 &rarr; 난지한강공원 정류장 하차 &rarr; 노을공원 주차장 입구(도보 약 5분) \n\n- 지하철 , 유료 전기차 이용\n\n현장 사정에 따라 노을공원까지 전기차 운행이 안될 수 있으니 사전 확인 필수 (문의전화 : ***) \n\n6호선 월드컵경기장역 1번출구 -> 월드컵경기장 4거리(약 800m/도보 약 10분) -> 난지천공원 주차장에서 맹꽁이 전기차 탑승(유로/약10분) \n\n  [ 자가용 ] \n\n- 자가용 이용 시 노을공원 주차장으로 오시면 됩니다 . ( 주소 : 서울시 마포구 하늘공원로 108 / 구주소 : 서울시 마포구 상암동 481-6) \n\n--> \n\n--> \n\n--> \n\n-->"
      }
    ]
  },
  {
    "id": "seoul-education-8efc23f8",
    "name": "서부공원여가센터 1층 다목적영상실",
    "fullPlaceName": "서부공원여가센터 1층 다목적영상실",
    "operationScope": "insideSeoul",
    "district": "마포구",
    "locationLabel": "서울 마포구",
    "primaryCategory": "natureEnvironment",
    "categoryNames": [
      "natureEnvironment"
    ],
    "originalCategoryNames": [
      "자연/과학"
    ],
    "longitude": 126.89844,
    "latitude": 37.56353,
    "imageUrl": "https://yeyak.seoul.go.kr/web/common/file/FileDown.do?file_id=1796172001166670JCBBYM77SOMSZN34HFB66F",
    "officialUrl": "https://yeyak.seoul.go.kr/web/reservation/selectReservView.do?rsv_svc_id=S261202093518623102",
    "programCount": 1,
    "programs": [
      {
        "serviceId": "S261202093518623102",
        "title": "[월드컵공원/겨울방학 특별] 공원의 새는 어떻게 겨울을 날까?(27년 1~2월)",
        "originalCategory": "자연/과학",
        "category": "natureEnvironment",
        "statusText": "접수중",
        "paidType": "유료",
        "targetText": "초등학생(저학년)",
        "audienceTags": [
          "children"
        ],
        "receptionStartAt": "2026-12-28T10:00:00",
        "receptionEndAt": "2027-02-18T00:00:00",
        "useStartAt": "2026-12-04T00:00:00",
        "useEndAt": "2027-02-18T00:00:00",
        "serviceUrl": "https://yeyak.seoul.go.kr/web/reservation/selectReservView.do?rsv_svc_id=S261202093518623102",
        "imageUrl": "https://yeyak.seoul.go.kr/web/common/file/FileDown.do?file_id=1796172001166670JCBBYM77SOMSZN34HFB66F",
        "telephone": "02-300-5574",
        "detailText": "1. 공공시설 예약서비스 이용시 필수 준수사항\n모든 서비스의 이용은 담당 기관의 규정에 따릅니다. 각 시설의 규정 및 허가조건을 반드시 준수하여야 합니다.\n각 관리기관의 시설물과 부대시설을 이용함에 있어 담당자들과 협의 후 사용합니다.\n각 관리기관의 사고 발생시 서울시청에서는 어떠한 책임도 지지않습니다.\n시설이용료 납부는 각 관리기관에서 규정에 준 합니다.\n본 사이트와 각 관리기관의 규정을 위반할시에는 시설이용 취소 및 시설이용 불허의 조치를 취할 수 있습니다.\n접수시간을 기준으로 브라우저에서 새로고침을 하면 변경된 정보를 볼 수 있습니다.\n2. 시설예약\n비회원일 경우에는 실명 확인을 통하여 사용하실 수 있으며 서울시 통합 회원에 가입 하시게 되면 서울시에서 제공하는 다양하고 많은 혜택을 받으실 수 있습니다.\n3. 상세내용\n< 월드컵공원 겨울방학 프로그램 > \n\n공원의 새는 어떻게 겨울을 날까? (1~2월) \n\n- 일 시 : 1월 14 일(목), 28일(목), 2월 4일(목), 17일 (수) / 10:00~12:30 \n\n※ 야외 이동수업 이오니 원활한 진행을 위해 10분 전까지 도착 하시기 바랍니다. \n\n- 대 상 : 초등학생 저학년\n\n- 인 원 : 15명/회 \n\n* 본 프로그램은 예약인원 10명 미만 시 취소될 수 있습니다. \n\n- 운영장소 : 월드컵공원(평화의공원) 일대\n\n- 집결장소 : 월드컵공원 1층 다목적영상실 \n\n- 참 가 비 : 1,000원/인 \n\n- 예약방법 : 서울시 공공서비스예약을 통한 선착순 접수\n\n- 문의전화 : 02-300-5574 \n\n4. 주의사항\n\n<참여자 주의사항>\n\n1. 프로그램 예약 시간 5 분 전 도착 해주세요.\n\n2. 무단결석은 이용을 원하는 다른 분들에게 피해를 주는 일입니다.\n\n3. 원활한 진행을 위해 예약 취소는 프로그램 진행 1일전까지 꼭 취소해 주세요.\n\n4. 「서울특별시 도시공원조례 제19조(요금 등의 환불)」 일부 개정에 따라 취소 수수료가 발생합니다(2021.6.1.일부터).\n\n취소일 \n환불비율 \n\n이용예정일 7일전 \n전액 환불 \n\n이용예정일 6~3일전 \n사전 납부된 금액의 10% 공제 후 환불 \n\n이용예정일 2~1일전 \n\n사전 납부된 금액의 30% 공제 후 환 \n\n이용 당일 \n\n환불 불가 \n\n5. 사전 취소 없이 불참한 경우, 이후 신청 프로그램에서 제외 될 수 있습니다.\n\n6. 프로그램 관련 (내용변경, 취소 등) 안내시 문자로 연락드리오니 예약시 휴대폰 SMS 수신거부를 체크하지 마세요.\n\n7. 프로그램 참여 현장에서 촬영된 사진이나 동영상은 서울시 홍보자료로 사용될 수 있으니, 원하시지 않는 분은 프로그램 시작 전에 말씀하여 주시기 바랍니다.\n\n<오시는 길>\n\n마포구청역 10번 출구에서 도보로 10분(마포구 월드컵로 243-60, 서부공원여가센터) 1층"
      }
    ]
  },
  {
    "id": "seoul-education-fb6e961",
    "name": "서울시 강북노동자복지관",
    "fullPlaceName": "서울시 강북노동자복지관",
    "operationScope": "insideSeoul",
    "district": "마포구",
    "locationLabel": "서울 마포구",
    "primaryCategory": "scienceDigital",
    "categoryNames": [
      "scienceDigital"
    ],
    "originalCategoryNames": [
      "정보통신"
    ],
    "longitude": 126.9602,
    "latitude": 37.55701,
    "imageUrl": "https://yeyak.seoul.go.kr/web/common/file/FileDown.do?file_id=1786610545431AI0HB720THEV3LVL323ET4SJ8",
    "officialUrl": "https://yeyak.seoul.go.kr/web/reservation/selectReservView.do?rsv_svc_id=S260813174031294845",
    "programCount": 1,
    "programs": [
      {
        "serviceId": "S260813174031294845",
        "title": "AI 레벨업",
        "originalCategory": "정보통신",
        "category": "scienceDigital",
        "statusText": "접수종료",
        "paidType": "무료",
        "targetText": "제한없음",
        "audienceTags": [
          "adult"
        ],
        "receptionStartAt": "2026-08-19T00:00:00",
        "receptionEndAt": "2026-08-28T23:59:00",
        "useStartAt": "2026-08-13T00:00:00",
        "useEndAt": "2027-01-19T00:00:00",
        "serviceUrl": "https://yeyak.seoul.go.kr/web/reservation/selectReservView.do?rsv_svc_id=S260813174031294845",
        "imageUrl": "https://yeyak.seoul.go.kr/web/common/file/FileDown.do?file_id=1786610545431AI0HB720THEV3LVL323ET4SJ8",
        "telephone": "",
        "detailText": "1. 공공시설 예약서비스 이용시 필수 준수사항\n모든 서비스의 이용은 담당 기관의 규정에 따릅니다. 각 시설의 규정 및 허가조건을 반드시 준수하여야 합니다.\n각 관리기관의 시설물과 부대시설을 이용함에 있어 담당자들과 협의 후 사용합니다.\n각 관리기관의 사고 발생시 서울시청에서는 어떠한 책임도 지지않습니다.\n시설이용료 납부는 각 관리기관에서 규정에 준 합니다.\n본 사이트와 각 관리기관의 규정을 위반할시에는 시설이용 취소 및 시설이용 불허의 조치를 취할 수 있습니다.\n접수시간을 기준으로 브라우저에서 새로고침을 하면 변경된 정보를 볼 수 있습니다.\n2. 시설예약\n비회원일 경우에는 실명 확인을 통하여 사용하실 수 있으며 서울시 통합 회원에 가입 하시게 되면 서울시에서 제공하는 다양하고 많은 혜택을 받으실 수 있습니다.\n3. 상세내용\n\n신청하기 - > 홈페이지 신청(클릭!) \n\n직장인을 위한 AI레벨업 입문 클라스 \n\n구글로 끝내는 업무혁신 \n\n세부 안내 \n\n일정 및 교육장소 \n\n2026. 9 . 1. ~ 11. 24. 매주 화요일 19:00 ~ 20:30 \n강북노동자복지관 2층 201호 시청각교육실 \n※9 월29일 휴강 \n\n모집대상 \n\n1순위 : 노동자(사무직,서비스직,프리랜서, 자영업자,공무원,교사,보험설계사,방문강사 ,대리운전기사,퀵서비스기사,택배기사, 예술인,방문판매원,기타 노동자 등 포함) \n2순위 : 재취업준비,은퇴자,주부,기타 비노동자등 \n※ 신청자중 2순위는 1순위 선발후 정원 미달된 경우에 선착순으로 선발됩니다. \n\n수강료 \n\n참여자 무료 \n\n모집기간 \n\n2026. 8. 19. ~ 8. 28. \n\n신청하기 \n\n아래 '프로그램 신청하기' 버튼 누르셔서 신청하시면 됩니다. \n모집인원 40명 \n유의사항) 신청 후 연락없이 불참 하시는 경우, 이후 참여에 제한이 있으니 이점 참고해주시기 바랍니다. \n교육과정(커리큘럼 참조) \n\n결과통보 \n\n개별 문자 또는 알림톡 안내 \n\n준비물 \n\n소지하신 노트북 혹은 테블릿 PC (가급적 노트북을 지참해주시기 바랍니다.) \n\n문의 및 협조 \n\n02-2088-0567 \n주차는 불가 합니다 \n\n신청하기 - > 홈페이지 신청(클릭!) \n\n4. 주의사항"
      }
    ]
  },
  {
    "id": "seoul-education-4242cfe",
    "name": "서울청년센터 마포",
    "fullPlaceName": "서울청년센터 마포",
    "operationScope": "insideSeoul",
    "district": "마포구",
    "locationLabel": "서울 마포구",
    "primaryCategory": "natureEnvironment",
    "categoryNames": [
      "natureEnvironment"
    ],
    "originalCategoryNames": [
      "기타"
    ],
    "longitude": 126.91224,
    "latitude": 37.55009,
    "imageUrl": "https://yeyak.seoul.go.kr/web/common/file/FileDown.do?file_id=1798426674945KRPROW6Z9WAP47V70104X00RG",
    "officialUrl": "https://yeyak.seoul.go.kr/web/reservation/selectReservView.do?rsv_svc_id=S261224101327473442",
    "programCount": 1,
    "programs": [
      {
        "serviceId": "S261224101327473442",
        "title": "[서울청년센터 마포] HSP 취창업 청년으로 살아남기",
        "originalCategory": "기타",
        "category": "natureEnvironment",
        "statusText": "접수중",
        "paidType": "무료",
        "targetText": "청년(19세~39세)",
        "audienceTags": [
          "children",
          "youth",
          "adult"
        ],
        "receptionStartAt": "2026-12-28T00:00:00",
        "receptionEndAt": "2027-01-17T00:00:00",
        "useStartAt": "2026-12-28T00:00:00",
        "useEndAt": "2027-01-22T00:00:00",
        "serviceUrl": "https://yeyak.seoul.go.kr/web/reservation/selectReservView.do?rsv_svc_id=S261224101327473442",
        "imageUrl": "https://yeyak.seoul.go.kr/web/common/file/FileDown.do?file_id=1798426674945KRPROW6Z9WAP47V70104X00RG",
        "telephone": "",
        "detailText": "1. 공공시설 예약서비스 이용시 필수 준수사항\n모든 서비스의 이용은 담당 기관의 규정에 따릅니다. 각 시설의 규정 및 허가조건을 반드시 준수하여야 합니다.\n각 관리기관의 시설물과 부대시설을 이용함에 있어 담당자들과 협의 후 사용합니다.\n각 관리기관의 사고 발생시 서울시청에서는 어떠한 책임도 지지않습니다.\n시설이용료 납부는 각 관리기관에서 규정에 준 합니다.\n본 사이트와 각 관리기관의 규정을 위반할시에는 시설이용 취소 및 시설이용 불허의 조치를 취할 수 있습니다.\n접수시간을 기준으로 브라우저에서 새로고침을 하면 변경된 정보를 볼 수 있습니다.\n2. 시설예약\n비회원일 경우에는 실명 확인을 통하여 사용하실 수 있으며 서울시 통합 회원에 가입 하시게 되면 서울시에서 제공하는 다양하고 많은 혜택을 받으실 수 있습니다.\n3. 상세내용\n\n📢 [서울청년센터 마포] 27년 내일 설계실「예민해서 너무 지칠 때, 마음 편해지는 방법 &ndash; HSP 취창업 청년으로 살아남기」 참여자 모집 \n\n안녕하세요 :)\n\n서울청년센터 마포 햇살(지혜) 매니저입니다 ☀️\n\n서울청년센터 마포에서는 청년들의 건강한 일상과 안정적인 사회진입을 지원하기 위한 다양한 프로그램을 운영하고 있습니다 🤝\n\n이번에는 한양대학교 아동심리치료학과와 함께, 감각처리에 민감한 청년들이 자신의 기질적 특성을 이해하고\n\n이를 고유한 강점으로 재해석할 수 있도록 돕는 5주 과정의 긍정심리 프로그램을 진행합니다 🌱\n\n&ldquo;평소 남들보다 자극을 더 예민하게 느끼고, 쉽게 지치나요?&rdquo;\n\n&ldquo;작은 일에도 깊이 고민하고, 타인의 감정을 금방 알아차리시나요?&rdquo;\n\n&ldquo;취업과 직장생활을 준비하면서 주변 환경이나 인간관계에 쉽게 지치나요?&rdquo;\n\n&ldquo;나의 예민함을 단점이 아닌 강점으로 바라보고 싶나요?&rdquo;\n\n일상 속 과자극과 긴장을 조절하는 방법부터 나만의 에너지 관리, 건강한 의사소통, 마음을 돌보는 방법까지!\n\n나의 기질을 이해하고, 예민함을 나만의 강점으로 바라보며 건강한 일상을 만들어가는 시간을 마련했습니다 🙌\n\n🌿 내일 설계실 : 예민해서 너무 지칠 때, 마음 편해지는 방법\n\n&ndash; HSP 취창업 청년으로 살아남기 &ndash;\n\n📅 교육일시\n\n📢 수요일 그룹 (8명)\n\n매주 수요일 19:00~20:30\n\n2027년 1월 20일 / 1월 27일 / 2월 3일 / 2월 10일 / 2월 17일\n\n📢 금요일 그룹 (8명)\n\n매주 금요일 19:00~20:30\n\n2027년 1월 22일 / 1월 29일 / 2월 5일 / 2월 12일 / 2월 19일\n\n※ 총 5회기 대면 프로그램으로 진행됩니다.\n\n※ 수요일과 금요일 중 참여 가능한 일정을 선택하여 신청해주세요.\n\n📍 장소\n\n서울청년센터 마포 성장공간\n\n👥 모집대상\n\n만 19세~39세 청년 총 16명\n\n※ 취업&middot;창업 준비 청년, 대학생 모두 환영합니다!\n\n※ 심각한 정신과적 위기를 겪고 있거나 다른 심리상담&middot;정신과 치료를 병행하는 경우, 특정 약물을 복용 중인 경우에는 참여가 제한될 수 있습니다.\n\n📚 교육내용\n\n1️⃣ 1회기 : 나를 이해하는 첫걸음\n\n✔ 감각처리 민감성 및 긍정심리 개념 이해\n\n✔ 나의 기질적 특성 알아보기\n\n✔ 나의 대표 강점 찾기\n\n2️⃣ 2회기 : 나만의 에너지 관리\n\n✔ 일상 속 에너지 관리 루틴 설계\n\n✔ 과자극과 긴장을 조절하는 방법 알아보기\n\n✔ 감각 안정화 도구 제작(천연 향주머니&middot;워리스톤)\n\n3️⃣ 3회기 : 마음의 중심 잡기\n\n✔ 건강한 관계를 위한 경계선 긋기\n\n✔ 나의 감정과 마음을 돌보는 방법\n\n✔ 긍정적 의사소통(…"
      }
    ]
  },
  {
    "id": "seoul-education-78c21161",
    "name": "서울특별시산악문화체험센터",
    "fullPlaceName": "서울특별시산악문화체험센터",
    "operationScope": "insideSeoul",
    "district": "마포구",
    "locationLabel": "서울 마포구",
    "primaryCategory": "healthSportsSafety",
    "categoryNames": [
      "healthSportsSafety"
    ],
    "originalCategoryNames": [
      "스포츠"
    ],
    "longitude": 126.87995,
    "latitude": 37.56928,
    "imageUrl": "https://yeyak.seoul.go.kr/web/common/file/FileDown.do?file_id=1776910628894OZUJJBDFCUVETG1L1Y184MD3C",
    "officialUrl": "https://yeyak.seoul.go.kr/web/reservation/selectReservView.do?rsv_svc_id=S260423111358970582",
    "programCount": 1,
    "programs": [
      {
        "serviceId": "S260423111358970582",
        "title": "서울시산악문화체험센터(클라이밍) 홈페이지 예약제 02-303-8858",
        "originalCategory": "스포츠",
        "category": "healthSportsSafety",
        "statusText": "접수중",
        "paidType": "유료(요금안내문의)",
        "targetText": "제한없음(8세 이상)",
        "audienceTags": [
          "unspecified"
        ],
        "receptionStartAt": "2026-04-23T00:00:00",
        "receptionEndAt": "2027-04-30T00:00:00",
        "useStartAt": "2026-04-23T00:00:00",
        "useEndAt": "2027-04-30T00:00:00",
        "serviceUrl": "https://yeyak.seoul.go.kr/web/reservation/selectReservView.do?rsv_svc_id=S260423111358970582",
        "imageUrl": "https://yeyak.seoul.go.kr/web/common/file/FileDown.do?file_id=1776910628894OZUJJBDFCUVETG1L1Y184MD3C",
        "telephone": "02-303-8858",
        "detailText": "1. 공공시설 예약서비스 이용시 필수 준수사항\n모든 서비스의 이용은 담당 기관의 규정에 따릅니다. 각 시설의 규정 및 허가조건을 반드시 준수하여야 합니다.\n각 관리기관의 시설물과 부대시설을 이용함에 있어 담당자들과 협의 후 사용합니다.\n각 관리기관의 사고 발생시 서울시청에서는 어떠한 책임도 지지않습니다.\n시설이용료 납부는 각 관리기관에서 규정에 준 합니다.\n본 사이트와 각 관리기관의 규정을 위반할시에는 시설이용 취소 및 시설이용 불허의 조치를 취할 수 있습니다.\n접수시간을 기준으로 브라우저에서 새로고침을 하면 변경된 정보를 볼 수 있습니다.\n2. 시설예약\n비회원일 경우에는 실명 확인을 통하여 사용하실 수 있으며 서울시 통합 회원에 가입 하시게 되면 서울시에서 제공하는 다양하고 많은 혜택을 받으실 수 있습니다.\n3. 상세내용\n- 공공서비스에서 예약불가 \n\n- 예약 바로가시 홈페이지 바로가기 : https://seoulmccenter.kr/ \n\n1. 프로그램 개인별, 단체별 이용 문의 및 장소대여/대관 문의전화: 02-303-8858 \n4. 주의사항"
      }
    ]
  },
  {
    "id": "seoul-education-7e14a743",
    "name": "매헌시민의숲 관리사무소 앞",
    "fullPlaceName": "매헌시민의숲 관리사무소 앞",
    "operationScope": "insideSeoul",
    "district": "서초구",
    "locationLabel": "서울 서초구",
    "primaryCategory": "craftMaking",
    "categoryNames": [
      "craftMaking",
      "natureEnvironment"
    ],
    "originalCategoryNames": [
      "자연/과학"
    ],
    "longitude": 127.03655,
    "latitude": 37.46961,
    "imageUrl": "https://yeyak.seoul.go.kr/web/common/file/FileDown.do?file_id=1797825573212JESY5L4B9T7GUNBIUVBSONL5L",
    "officialUrl": "https://yeyak.seoul.go.kr/web/reservation/selectReservView.do?rsv_svc_id=S261221125825438168",
    "programCount": 4,
    "programs": [
      {
        "serviceId": "S261222100703493871",
        "title": "(매헌시민의숲)(겨울방학)뽀드득 손비누만들기(금,11시)/1월",
        "originalCategory": "자연/과학",
        "category": "craftMaking",
        "statusText": "예약마감",
        "paidType": "유료",
        "targetText": "가족(7세이상 어린이와 보호자)",
        "audienceTags": [
          "children",
          "family"
        ],
        "receptionStartAt": "2026-12-25T09:00:00",
        "receptionEndAt": "2027-01-21T16:00:00",
        "useStartAt": "2026-12-22T00:00:00",
        "useEndAt": "2027-01-22T00:00:00",
        "serviceUrl": "https://yeyak.seoul.go.kr/web/reservation/selectReservView.do?rsv_svc_id=S261222100703493871",
        "imageUrl": "https://yeyak.seoul.go.kr/web/common/file/FileDown.do?file_id=17979029395214HR9PUFGCY6AJJ53WX84ZAPTN",
        "telephone": "02-460-2910",
        "detailText": "1. 공공시설 예약서비스 이용시 필수 준수사항\n모든 서비스의 이용은 담당 기관의 규정에 따릅니다. 각 시설의 규정 및 허가조건을 반드시 준수하여야 합니다.\n각 관리기관의 시설물과 부대시설을 이용함에 있어 담당자들과 협의 후 사용합니다.\n각 관리기관의 사고 발생시 서울시청에서는 어떠한 책임도 지지않습니다.\n시설이용료 납부는 각 관리기관에서 규정에 준 합니다.\n본 사이트와 각 관리기관의 규정을 위반할시에는 시설이용 취소 및 시설이용 불허의 조치를 취할 수 있습니다.\n접수시간을 기준으로 브라우저에서 새로고침을 하면 변경된 정보를 볼 수 있습니다.\n2. 시설예약\n비회원일 경우에는 실명 확인을 통하여 사용하실 수 있으며 서울시 통합 회원에 가입 하시게 되면 서울시에서 제공하는 다양하고 많은 혜택을 받으실 수 있습니다.\n3. 상세내용\n- 프로그램명 ; 뽀드득 손비누만들기\n\n- 주제 : 도토리와 잎모양 비누만들기\n\n- 운영일 : 1월 15,22일(금)/11시~12시30분\n\n- 인원/대상 : 8명(7세이상 어린이+보호자)-보호자도 예약인원에 포함해 주세요.\n\n- 참가비 : 이천원/인 \n\n- 내용 : 도토리 모양의 비누 (1인당 2개) 를 만들어 보고,\n\n굳는 동안 도토리 새싹을 찾아라, 도토리 놀이등을 합니다. \n\n- 만나는곳 : 윤봉길기념관 뒷쪽 매헌시민의숲 관리사무소앞 커뮤니티센터 \n\n*우천,폭염,폭설,한파, 최소 인원(2인)예약시 취소 될 수 있습니다. 4. 주의사항\n** 참여자 주의 사항 ** \n\n1. 프로그램 예약 시간 10 분 전 도착해주세요 . \n\n2. 무단결석은 이용을 원하는 다른 분들에게 피해를 주는 일입니다 . \n\n3. 원활한 진행을 위해 예약 취소는 프로그램 진행 1 일전까지 꼭 취소해 주세요 . \n\n4. 사전 취소 없이 불참한 경우 , 이후 신청 프로그램에서 제외 될 수 있습니다 . \n\n5. 취소수수료는 서울특별시 도시공원조례 제 19 조 ( 요금 등의 환불 ) 내용에 따릅니다 . \n\n6. 프로그램 관련 ( 내용변경 , 취소 등 ) 안내시 문자로 연락드리오니 예약시 휴대폰 SMS 수신거부를 체크하지 마세요 . \n\n7. 프로그램 참여 현장에서 촬영된 사진이나 동영상은 서울시 홍보자료로 사용될 수 있으니 , 원하시지 않는 분은 프로그램 시작 전에 말씀하여 주시기 바랍니다 . \n\n** 환불규정안내 ** \n\n「 서울특별시 도시공원 조례 」 일부 개정에 따라 이용료 환불규정이 변경되었으니 아래 내용을 확인 후 이용 신청 바랍니다 . \n\n< 서울특별시 도시공원 조례 > \n\n제 19 조 ( 요금 등의 환불 ) ※ 부칙 ( 시행일 : 21. 6. 1.) \n\n① 사전 납부된 입장료 ・ 이용료는 환불할 수 있으며 이용자가 취소하는 경우에는 다음 각 호의 \n\n구분에 따라 납부된 이용료를 반환하여야 한다 . \n\n1 . 천재지변 및 불가항력 등의 사유로 인하여 취소한 경우 : 이용료 전액 반환 \n\n2. 사용일 7 일 전까지 취소한 경우 또는 예약당일 취소 : 이용료 전액 반환 \n\n3. 사용일 6 일 ~3 일 전까지 취소한 경우 : 이용료의 100 분의 10 을 공제 한 나머지 금액 반환 \n\n4. 사용일 2 일 ~1 일전까지 취소한 경우 : 이용료의 100 분의 30 을 공제 한 나머지 금액 반환 \n\n5. 사용일 이후 취소한 경우 : 환불 불가"
      },
      {
        "serviceId": "S261222091221977643",
        "title": "(매헌시민의숲)(겨울방학특별)도전! 나무카드왕/1월",
        "originalCategory": "자연/과학",
        "category": "craftMaking",
        "statusText": "예약마감",
        "paidType": "유료",
        "targetText": "가족(7세이상어린이+보호자)",
        "audienceTags": [
          "children",
          "family"
        ],
        "receptionStartAt": "2026-12-25T09:00:00",
        "receptionEndAt": "2027-01-27T16:00:00",
        "useStartAt": "2026-12-22T00:00:00",
        "useEndAt": "2027-01-28T00:00:00",
        "serviceUrl": "https://yeyak.seoul.go.kr/web/reservation/selectReservView.do?rsv_svc_id=S261222091221977643",
        "imageUrl": "https://yeyak.seoul.go.kr/web/common/file/FileDown.do?file_id=1797900441071NRRG0E51H5PP4JMHJCPX9CR4A",
        "telephone": "02-460-2910",
        "detailText": "1. 공공시설 예약서비스 이용시 필수 준수사항\n모든 서비스의 이용은 담당 기관의 규정에 따릅니다. 각 시설의 규정 및 허가조건을 반드시 준수하여야 합니다.\n각 관리기관의 시설물과 부대시설을 이용함에 있어 담당자들과 협의 후 사용합니다.\n각 관리기관의 사고 발생시 서울시청에서는 어떠한 책임도 지지않습니다.\n시설이용료 납부는 각 관리기관에서 규정에 준 합니다.\n본 사이트와 각 관리기관의 규정을 위반할시에는 시설이용 취소 및 시설이용 불허의 조치를 취할 수 있습니다.\n접수시간을 기준으로 브라우저에서 새로고침을 하면 변경된 정보를 볼 수 있습니다.\n2. 시설예약\n비회원일 경우에는 실명 확인을 통하여 사용하실 수 있으며 서울시 통합 회원에 가입 하시게 되면 서울시에서 제공하는 다양하고 많은 혜택을 받으실 수 있습니다.\n3. 상세내용\n*프로그램명 : 도전!나무카드왕 (매월 동일한 내용의 프로그램입니다.구)재미가쏠쏠~ 나무이야기) \n\n- 주제 : 나무 카드로 놀아요\n\n- 운영일 : 7일,14일,28일(목) 11시~12시30분\n\n- 대상 : 7세이상 어린이와 보호자\n\n- 참가비 : 2,000원/팀(가족) \n\n- 내용 : 매헌시민의숲에 터 잡고 살아가는 주요 50종의 나무그림카드로 즐겨보는 프로그램.\n\n1.내 손안에 쥐어진 나무카드의 사진을 보고 20~30분정도 공원을 돌며 찾아보고 재미있는 놀이도 합니다.\n\n2.실내에서 나무이름 맞추기, 미션카드를 이용한 질문에 답하기등 신나는 카드게임을 배워봅니다.\n\n이전 참여자 후기모음 \n\n4. 주의사항\n** 참여자 주의 사항 ** \n\n1. 프로그램 예약 시간 10 분 전 도착해주세요 . \n\n2. 무단결석은 이용을 원하는 다른 분들에게 피해를 주는 일입니다 . \n\n3. 원활한 진행을 위해 예약 취소는 프로그램 진행 1 일전까지 꼭 취소해 주세요 . \n\n4. 사전 취소 없이 불참한 경우 , 이후 신청 프로그램에서 제외 될 수 있습니다 . \n\n5. 취소수수료는 서울특별시 도시공원조례 제 19 조 ( 요금 등의 환불 ) 내용에 따릅니다 . \n\n6. 프로그램 관련 ( 내용변경 , 취소 등 ) 안내시 문자로 연락드리오니 예약시 휴대폰 SMS 수신거부를 체크하지 마세요 . \n\n7. 프로그램 참여 현장에서 촬영된 사진이나 동영상은 서울시 홍보자료로 사용될 수 있으니 , 원하시지 않는 분은 프로그램 시작 전에 말씀하여 주시기 바랍니다 . \n\n** 환불규정안내 ** \n\n「 서울특별시 도시공원 조례 」 일부 개정에 따라 이용료 환불규정이 변경되었으니 아래 내용을 확인 후 이용 신청 바랍니다 . \n\n< 서울특별시 도시공원 조례 > \n\n제 19 조 ( 요금 등의 환불 ) ※ 부칙 ( 시행일 : 21. 6. 1.) \n\n① 사전 납부된 입장료 ・ 이용료는 환불할 수 있으며 이용자가 취소하는 경우에는 다음 각 호의 \n\n구분에 따라 납부된 이용료를 반환하여야 한다 . \n\n1 . 천재지변 및 불가항력 등의 사유로 인하여 취소한 경우 : 이용료 전액 반환 \n\n2. 사용일 7 일 전까지 취소한 경우 또는 예약당일 취소 : 이용료 전액 반환 \n\n3. 사용일 6 일 ~3 일 전까지 취소한 경우 : 이용료의 100 분의 10 을 공제 한 나머지 금액 반환 \n\n4. 사용일 2 일 ~1 일전까지 취소한 경우 : 이용료의 100 분의 30 을 공제 한 나머지 금액 반환 \n\n5. 사용일 이후 취소한 경우 : 환불 불가"
      },
      {
        "serviceId": "S261221125825438168",
        "title": "(매헌시민의숲)(토,오전)사계절 숲 속 놀이터/1월",
        "originalCategory": "자연/과학",
        "category": "craftMaking",
        "statusText": "예약마감",
        "paidType": "유료",
        "targetText": "가족(6세이상 어린이와 보호자)",
        "audienceTags": [
          "children",
          "family"
        ],
        "receptionStartAt": "2026-12-25T09:00:00",
        "receptionEndAt": "2027-01-22T16:00:00",
        "useStartAt": "2026-12-21T00:00:00",
        "useEndAt": "2027-01-23T00:00:00",
        "serviceUrl": "https://yeyak.seoul.go.kr/web/reservation/selectReservView.do?rsv_svc_id=S261221125825438168",
        "imageUrl": "https://yeyak.seoul.go.kr/web/common/file/FileDown.do?file_id=1797825573212JESY5L4B9T7GUNBIUVBSONL5L",
        "telephone": "02-460-2910",
        "detailText": "1. 공공시설 예약서비스 이용시 필수 준수사항\n모든 서비스의 이용은 담당 기관의 규정에 따릅니다. 각 시설의 규정 및 허가조건을 반드시 준수하여야 합니다.\n각 관리기관의 시설물과 부대시설을 이용함에 있어 담당자들과 협의 후 사용합니다.\n각 관리기관의 사고 발생시 서울시청에서는 어떠한 책임도 지지않습니다.\n시설이용료 납부는 각 관리기관에서 규정에 준 합니다.\n본 사이트와 각 관리기관의 규정을 위반할시에는 시설이용 취소 및 시설이용 불허의 조치를 취할 수 있습니다.\n접수시간을 기준으로 브라우저에서 새로고침을 하면 변경된 정보를 볼 수 있습니다.\n2. 시설예약\n비회원일 경우에는 실명 확인을 통하여 사용하실 수 있으며 서울시 통합 회원에 가입 하시게 되면 서울시에서 제공하는 다양하고 많은 혜택을 받으실 수 있습니다.\n3. 상세내용\n- 프로그램명 ; 사계절 숲 속 놀이터\n\n- 주제 : 겨울생물 숨바꼭질 놀이터\n\n- 운영일 : 1월 16,23일(토)/11시~12시30분\n\n- 인원/대상 : 15명(6세이상 어린이+보호자)-보호자도 예약인원에 포함해 주세요.\n\n- 참가비 : 천원/인 \n\n- 내용 : \n\n- 구르는 재주가 있는 애벌레,\n\n- 꼭꼭 숨어있는 신기한 사마귀 알,\n\n- 뽕나무에서만 볼 수 있는 멧누에알등\n\n숨바꼭질 처럼 숨어있는 생물들의 겨울나기를 찾아보고\n\n딩동댕 골든벨, 신나는 놀이와 만들기로 생물의 신비함을 알아봅니다. \n\n- 만나는곳 : 윤봉길기념관 뒷쪽 매헌시민의숲 관리사무소앞 커뮤니티센터 \n\n*우천,폭염,폭설,한파, 최소 인원(2인)예약시 취소 될 수 있습니다. 4. 주의사항\n** 참여자 주의 사항 ** \n\n1. 프로그램 예약 시간 10 분 전 도착해주세요 . \n\n2. 무단결석은 이용을 원하는 다른 분들에게 피해를 주는 일입니다 . \n\n3. 원활한 진행을 위해 예약 취소는 프로그램 진행 1 일전까지 꼭 취소해 주세요 . \n\n4. 사전 취소 없이 불참한 경우 , 이후 신청 프로그램에서 제외 될 수 있습니다 . \n\n5. 취소수수료는 서울특별시 도시공원조례 제 19 조 ( 요금 등의 환불 ) 내용에 따릅니다 . \n\n6. 프로그램 관련 ( 내용변경 , 취소 등 ) 안내시 문자로 연락드리오니 예약시 휴대폰 SMS 수신거부를 체크하지 마세요 . \n\n7. 프로그램 참여 현장에서 촬영된 사진이나 동영상은 서울시 홍보자료로 사용될 수 있으니 , 원하시지 않는 분은 프로그램 시작 전에 말씀하여 주시기 바랍니다 . \n\n** 환불규정안내 ** \n\n「 서울특별시 도시공원 조례 」 일부 개정에 따라 이용료 환불규정이 변경되었으니 아래 내용을 확인 후 이용 신청 바랍니다 . \n\n< 서울특별시 도시공원 조례 > \n\n제 19 조 ( 요금 등의 환불 ) ※ 부칙 ( 시행일 : 21. 6. 1.) \n\n① 사전 납부된 입장료 ・ 이용료는 환불할 수 있으며 이용자가 취소하는 경우에는 다음 각 호의 \n\n구분에 따라 납부된 이용료를 반환하여야 한다 . \n\n1 . 천재지변 및 불가항력 등의 사유로 인하여 취소한 경우 : 이용료 전액 반환 \n\n2. 사용일 7 일 전까지 취소한 경우 또는 예약당일 취소 : 이용료 전액 반환 \n\n3. 사용일 6 일 ~3 일 전까지 취소한 경우 : 이용료의 100 분의 10 을 공제 한 나머지 금액 반환 \n\n4. 사용일 2 일 ~1 일전까지 취소한 경우 : 이용료의 100 분의 30 을 공제 한 나머지 금액 반환 \n\n5. 사용일 이후 취소한 경우 : 환불 불가"
      },
      {
        "serviceId": "S261221132439984330",
        "title": "(매헌시민의숲)(토,오후)숲에서 배우다/1월",
        "originalCategory": "자연/과학",
        "category": "natureEnvironment",
        "statusText": "예약마감",
        "paidType": "유료",
        "targetText": "가족(초등생+보호자)",
        "audienceTags": [
          "children",
          "family"
        ],
        "receptionStartAt": "2026-12-25T09:00:00",
        "receptionEndAt": "2027-01-22T16:00:00",
        "useStartAt": "2026-12-21T00:00:00",
        "useEndAt": "2027-01-23T00:00:00",
        "serviceUrl": "https://yeyak.seoul.go.kr/web/reservation/selectReservView.do?rsv_svc_id=S261221132439984330",
        "imageUrl": "https://yeyak.seoul.go.kr/web/common/file/FileDown.do?file_id=1797828955271O8WELDJEBXP1ENJQXGSEA3OHP",
        "telephone": "02-460-2910",
        "detailText": "1. 공공시설 예약서비스 이용시 필수 준수사항\n모든 서비스의 이용은 담당 기관의 규정에 따릅니다. 각 시설의 규정 및 허가조건을 반드시 준수하여야 합니다.\n각 관리기관의 시설물과 부대시설을 이용함에 있어 담당자들과 협의 후 사용합니다.\n각 관리기관의 사고 발생시 서울시청에서는 어떠한 책임도 지지않습니다.\n시설이용료 납부는 각 관리기관에서 규정에 준 합니다.\n본 사이트와 각 관리기관의 규정을 위반할시에는 시설이용 취소 및 시설이용 불허의 조치를 취할 수 있습니다.\n접수시간을 기준으로 브라우저에서 새로고침을 하면 변경된 정보를 볼 수 있습니다.\n2. 시설예약\n비회원일 경우에는 실명 확인을 통하여 사용하실 수 있으며 서울시 통합 회원에 가입 하시게 되면 서울시에서 제공하는 다양하고 많은 혜택을 받으실 수 있습니다.\n3. 상세내용\n*프로그램명 : 숲에서 배우다\n\n- 주제 ; 생물의 겨울나기를 배우다\n\n- 운영일 :16,23일(토)/15시~16시30분\n\n- 인원 : 12명\n\n- 대상 : 초등생 + 보호자(보호자도 예약인원에 포함해 주세요.)\n\n- 내용 : 생물들은 겨울에 어떤 모습으로 겨울을 이겨내는지\n\n알아보며 추위를 이기는 재미있는 놀이도 함께 합니다.\n\n기상상황을 고려하여 실내외 활동을 조절하여 진행합니다. \n\n*우천, 기상악화시 또는 2인이하 예약시 취소될 수 있습니다. \n\n*시작하는곳 : 윤봉길의사 기념관 뒷편에 위치한 매헌시민의숲관리사무소앞 커뮤니티센터\n\n* 주변주차장이 매우 혼잡하여 주차가 어려울 수 있으니 대중교통을 이용하시기 바랍니다. 4. 주의사항\n** 참여자 주의 사항 ** \n\n1. 프로그램 예약 시간 10 분 전 도착해주세요 . \n\n2. 무단결석은 이용을 원하는 다른 분들에게 피해를 주는 일입니다 . \n\n3. 원활한 진행을 위해 예약 취소는 프로그램 진행 1 일전까지 꼭 취소해 주세요 . \n\n4. 사전 취소 없이 불참한 경우 , 이후 신청 프로그램에서 제외 될 수 있습니다 . \n\n5. 취소수수료는 서울특별시 도시공원조례 제 19 조 ( 요금 등의 환불 ) 내용에 따릅니다 . \n\n6. 프로그램 관련 ( 내용변경 , 취소 등 ) 안내시 문자로 연락드리오니 예약시 휴대폰 SMS 수신거부를 체크하지 마세요 . \n\n7. 프로그램 참여 현장에서 촬영된 사진이나 동영상은 서울시 홍보자료로 사용될 수 있으니 , 원하시지 않는 분은 프로그램 시작 전에 말씀하여 주시기 바랍니다 . \n\n** 환불규정안내 ** \n\n「 서울특별시 도시공원 조례 」 일부 개정에 따라 이용료 환불규정이 변경되었으니 아래 내용을 확인 후 이용 신청 바랍니다 . \n\n< 서울특별시 도시공원 조례 > \n\n제 19 조 ( 요금 등의 환불 ) ※ 부칙 ( 시행일 : 21. 6. 1.) \n\n① 사전 납부된 입장료 ・ 이용료는 환불할 수 있으며 이용자가 취소하는 경우에는 다음 각 호의 \n\n구분에 따라 납부된 이용료를 반환하여야 한다 . \n\n1 . 천재지변 및 불가항력 등의 사유로 인하여 취소한 경우 : 이용료 전액 반환 \n\n2. 사용일 7 일 전까지 취소한 경우 또는 예약당일 취소 : 이용료 전액 반환 \n\n3. 사용일 6 일 ~3 일 전까지 취소한 경우 : 이용료의 100 분의 10 을 공제 한 나머지 금액 반환 \n\n4. 사용일 2 일 ~1 일전까지 취소한 경우 : 이용료의 100 분의 30 을 공제 한 나머지 금액 반환 \n\n5. 사용일 이후 취소한 경우 : 환불 불가"
      }
    ]
  },
  {
    "id": "seoul-education-b589af30",
    "name": "서울숲 군마상",
    "fullPlaceName": "서울숲 군마상",
    "operationScope": "insideSeoul",
    "district": "성동구",
    "locationLabel": "서울 성동구",
    "primaryCategory": "natureEnvironment",
    "categoryNames": [
      "natureEnvironment"
    ],
    "originalCategoryNames": [
      "자연/과학"
    ],
    "longitude": 127.04222621863212,
    "latitude": 37.54402920865942,
    "imageUrl": "https://yeyak.seoul.go.kr/web/common/file/FileDown.do?file_id=1797897699852Z6O8PL5K1PFDL2SQS2A1EHYK2",
    "officialUrl": "https://yeyak.seoul.go.kr/web/reservation/selectReservView.do?rsv_svc_id=S261222090021329042",
    "programCount": 1,
    "programs": [
      {
        "serviceId": "S261222090021329042",
        "title": "Tue오 정원산책(겨울 나무)",
        "originalCategory": "자연/과학",
        "category": "natureEnvironment",
        "statusText": "접수중",
        "paidType": "유료",
        "targetText": "성인",
        "audienceTags": [
          "adult"
        ],
        "receptionStartAt": "2026-12-25T09:00:00",
        "receptionEndAt": "2027-01-18T17:00:00",
        "useStartAt": "2026-12-23T00:00:00",
        "useEndAt": "2027-01-19T00:00:00",
        "serviceUrl": "https://yeyak.seoul.go.kr/web/reservation/selectReservView.do?rsv_svc_id=S261222090021329042",
        "imageUrl": "https://yeyak.seoul.go.kr/web/common/file/FileDown.do?file_id=1797897699852Z6O8PL5K1PFDL2SQS2A1EHYK2",
        "telephone": "02-460-2909(주중 9:00~16:00)",
        "detailText": "1. 공공시설 예약서비스 이용시 필수 준수사항\n모든 서비스의 이용은 담당 기관의 규정에 따릅니다. 각 시설의 규정 및 허가조건을 반드시 준수하여야 합니다.\n각 관리기관의 시설물과 부대시설을 이용함에 있어 담당자들과 협의 후 사용합니다.\n각 관리기관의 사고 발생시 서울시청에서는 어떠한 책임도 지지않습니다.\n시설이용료 납부는 각 관리기관에서 규정에 준 합니다.\n본 사이트와 각 관리기관의 규정을 위반할시에는 시설이용 취소 및 시설이용 불허의 조치를 취할 수 있습니다.\n접수시간을 기준으로 브라우저에서 새로고침을 하면 변경된 정보를 볼 수 있습니다.\n2. 시설예약\n비회원일 경우에는 실명 확인을 통하여 사용하실 수 있으며 서울시 통합 회원에 가입 하시게 되면 서울시에서 제공하는 다양하고 많은 혜택을 받으실 수 있습니다.\n3. 상세내용\n2\n\n&crarr; \n\n4. 주의사항\n*최소인원 2인예약시 취소될 수 있습니다. \n\n* 무단 결석은 이용을 원하는 다른 분들에게 피해를 주는 일입니다.\n\n* 원활한 진행을 위해 예약 취소는 프로그램 신청 1일 전까지 꼭 취소해 주세요.\n\n* 프로그램은 그 과정이 사진/영상촬영될 수 있으며, 내부 보고용 및 서울시 홍보목적으로 사용될 수 있습니다.\n\n* 식수, 일회용품 등이 제공되지 않으니 개인 물 등을 지참해주세요.\n\n* 가급적 대중교통을 이용해주세요(주차비는 지원되지 않습니다.) \n\n* 폭설, 한파, 미세먼지, 우천 등 기상 상황, 모집인원 미달 등에 따라 프로그램이 취소 될 수 있습니다. \n\n* 취소수수료는 서울특별시 도시공원조례 제19조(요금 등의 환불) 내용에 따릅니다. \n\n1. 천재지변 및 불가항력 등의 사유로 인하여 취소한 경우: 이용료 전액 반환\n\n2. 사용일 7일 전까지 취소한 경우 또는 예약당일 취소: 이용료 전액 반환\n\n3. 사용일 6일 ~ 3일전까지 취소한 경우: 이용료의 100분의 10을 공제한 나머지 금액 반환\n\n4. 사용일 2일 ~ 1일전까지 취소한 경우: 이용료의 100분의 30을 공제한 나머지 금액 반환 5. 사용일 이후 취소한 경우: 환불불가\n\n오시는 길\n\n공원 2번 출입구로 들어서면 보이는 서울숲의 상징 조형물입니다.\n\n1. 대중교통 이용 시 \n\n* 수인분당선 서울숲역\n\n4번 출구 (언더스탠드 에비뉴로 나와서 우측으로 횡단보도 건너면 바로 정면에 군마상 위치) \n\n3번 출구 (90m직진 후 사거리에서 우회전, 100m 직진하여 횡단보도 건너면 방문자센터, 방문자센터 바라본 상태에서 우측으로 200m이동 하면 군마상)\n\n2. 차량 이용 시 \n\n네비게이션에 '서울숲 주차장' 검색. 주차장에서 군마상까지 도보로 약10분 소요\n\n주차비 유료 _ 이용객이 많은 계절, 특히 주말에는 주차장이 혼잡하여 주차가 어려울 수 있음"
      }
    ]
  },
  {
    "id": "seoul-education-5ccf14b5",
    "name": "서울숲 생태학습장",
    "fullPlaceName": "서울숲 생태학습장",
    "operationScope": "insideSeoul",
    "district": "성동구",
    "locationLabel": "서울 성동구",
    "primaryCategory": "natureEnvironment",
    "categoryNames": [
      "natureEnvironment"
    ],
    "originalCategoryNames": [
      "자연/과학"
    ],
    "longitude": 127.03863224396437,
    "latitude": 37.5485985959661,
    "imageUrl": "https://yeyak.seoul.go.kr/web/common/file/FileDown.do?file_id=1797899332577L352NU8I6OYMD1LNZBAS1SYDR",
    "officialUrl": "https://yeyak.seoul.go.kr/web/reservation/selectReservView.do?rsv_svc_id=S261222091722101764",
    "programCount": 1,
    "programs": [
      {
        "serviceId": "S261222091722101764",
        "title": "서울숲, 휴휴산방(1월 위빙직조)",
        "originalCategory": "자연/과학",
        "category": "natureEnvironment",
        "statusText": "예약마감",
        "paidType": "유료",
        "targetText": "성인(성인)",
        "audienceTags": [
          "adult"
        ],
        "receptionStartAt": "2026-12-25T09:00:00",
        "receptionEndAt": "2027-01-26T17:00:00",
        "useStartAt": "2026-12-23T00:00:00",
        "useEndAt": "2027-01-27T00:00:00",
        "serviceUrl": "https://yeyak.seoul.go.kr/web/reservation/selectReservView.do?rsv_svc_id=S261222091722101764",
        "imageUrl": "https://yeyak.seoul.go.kr/web/common/file/FileDown.do?file_id=1797899332577L352NU8I6OYMD1LNZBAS1SYDR",
        "telephone": "02-460-2909(주중 9:00~16:00)",
        "detailText": "1. 공공시설 예약서비스 이용시 필수 준수사항\n모든 서비스의 이용은 담당 기관의 규정에 따릅니다. 각 시설의 규정 및 허가조건을 반드시 준수하여야 합니다.\n각 관리기관의 시설물과 부대시설을 이용함에 있어 담당자들과 협의 후 사용합니다.\n각 관리기관의 사고 발생시 서울시청에서는 어떠한 책임도 지지않습니다.\n시설이용료 납부는 각 관리기관에서 규정에 준 합니다.\n본 사이트와 각 관리기관의 규정을 위반할시에는 시설이용 취소 및 시설이용 불허의 조치를 취할 수 있습니다.\n접수시간을 기준으로 브라우저에서 새로고침을 하면 변경된 정보를 볼 수 있습니다.\n2. 시설예약\n비회원일 경우에는 실명 확인을 통하여 사용하실 수 있으며 서울시 통합 회원에 가입 하시게 되면 서울시에서 제공하는 다양하고 많은 혜택을 받으실 수 있습니다.\n3. 상세내용\n&crarr; \n\n4. 주의사항\n* 무단 결석은 이용을 원하는 다른 분들에게 피해를 주는 일입니다.\n\n* 원활한 진행을 위해 예약 취소는 프로그램 신청 1일 전까지 꼭 취소해 주세요.\n\n* 프로그램은 그 과정이 사진/영상촬영될 수 있으며, 내부 보고용 및 서울시 홍보목적으로 사용될 수 있습니다.\n\n* 식수, 일회용품 등이 제공되지 않으니 개인 물 등을 지참해주세요.\n\n* 가급적 대중교통을 이용해주세요(주차비는 지원되지 않습니다.) \n\n* 폭설, 한파, 미세먼지, 우천 등 기상 상황, 모집인원 미달 등에 따라 프로그램이 취소 될 수 있습니다. \n\n* 취소수수료는 서울특별시 도시공원조례 제19조(요금 등의 환불) 내용에 따릅니다. \n\n1. 천재지변 및 불가항력 등의 사유로 인하여 취소한 경우: 이용료 전액 반환\n\n2. 사용일 7일 전까지 취소한 경우 또는 예약당일 취소: 이용료 전액 반환\n\n3. 사용일 6일 ~ 3일전까지 취소한 경우: 이용료의 100분의 10을 공제한 나머지 금액 반환\n\n4. 사용일 2일 ~ 1일전까지 취소한 경우: 이용료의 100분의 30을 공제한 나머지 금액 반환 5. 사용일 이후 취소한 경우: 환불불가\n\n오시는 길"
      }
    ]
  },
  {
    "id": "seoul-education-42f46665",
    "name": "서울숲 칠엽수 마당",
    "fullPlaceName": "서울숲 칠엽수 마당",
    "operationScope": "insideSeoul",
    "district": "성동구",
    "locationLabel": "서울 성동구",
    "primaryCategory": "natureEnvironment",
    "categoryNames": [
      "natureEnvironment"
    ],
    "originalCategoryNames": [
      "자연/과학"
    ],
    "longitude": 127.04138680412831,
    "latitude": 37.5432579357941,
    "imageUrl": "https://yeyak.seoul.go.kr/web/common/file/FileDown.do?file_id=1798007094864XWWOQR8UF956DF0IWIIZAUMCE",
    "officialUrl": "https://yeyak.seoul.go.kr/web/reservation/selectReservView.do?rsv_svc_id=S261223152155584419",
    "programCount": 1,
    "programs": [
      {
        "serviceId": "S261223152155584419",
        "title": "(서울숲) 정원이 즐겁다(수, 10시) / 1월",
        "originalCategory": "자연/과학",
        "category": "natureEnvironment",
        "statusText": "접수중",
        "paidType": "무료",
        "targetText": "제한없음(일반 단체 및 개인)",
        "audienceTags": [
          "all",
          "family"
        ],
        "receptionStartAt": "2026-12-25T09:00:00",
        "receptionEndAt": "2027-01-26T16:00:00",
        "useStartAt": "2026-12-25T00:00:00",
        "useEndAt": "2027-01-27T00:00:00",
        "serviceUrl": "https://yeyak.seoul.go.kr/web/reservation/selectReservView.do?rsv_svc_id=S261223152155584419",
        "imageUrl": "https://yeyak.seoul.go.kr/web/common/file/FileDown.do?file_id=1798007094864XWWOQR8UF956DF0IWIIZAUMCE",
        "telephone": "02-460-2945",
        "detailText": "1. 공공시설 예약서비스 이용시 필수 준수사항\n모든 서비스의 이용은 담당 기관의 규정에 따릅니다. 각 시설의 규정 및 허가조건을 반드시 준수하여야 합니다.\n각 관리기관의 시설물과 부대시설을 이용함에 있어 담당자들과 협의 후 사용합니다.\n각 관리기관의 사고 발생시 서울시청에서는 어떠한 책임도 지지않습니다.\n시설이용료 납부는 각 관리기관에서 규정에 준 합니다.\n본 사이트와 각 관리기관의 규정을 위반할시에는 시설이용 취소 및 시설이용 불허의 조치를 취할 수 있습니다.\n접수시간을 기준으로 브라우저에서 새로고침을 하면 변경된 정보를 볼 수 있습니다.\n2. 시설예약\n비회원일 경우에는 실명 확인을 통하여 사용하실 수 있으며 서울시 통합 회원에 가입 하시게 되면 서울시에서 제공하는 다양하고 많은 혜택을 받으실 수 있습니다.\n3. 상세내용\n\n<서울숲, 정원이 즐겁다 > \n\n고즈넉한 겨울 숲길과 정원을 걸으며 숲해설가와 함께 식물과 곤충의 생태 이야기,\n\n정원에 담긴 디자인과 숨은 의미를 쉽고 재미있게 알아보는 프로그램입니다.\n\n숲과 정원에 관심이 있는 시민 누구나 참여하실 수 있습니다. \n\n- 운영 일정 - \n\n&middot; 날짜: 수요일 오전 10:00~11:00 ( 60 분 진행 ) \n\n&middot; 대상 : 가족, 단체\n\n&middot; 인원 : 12명/회 \n\n&middot; 참가 비 : 무료 \n\n&middot; 집결장소 : 서울숲 칠엽수마당 (지도 어플에서 '서울숲 방문자센터'검색) \n\n&middot; 예약방법 : 선착순 온라인 예약\n\n&middot; 단체예약 시 전화로 문의해주세요. \n\n&middot; 문 의 : 02- 460-2945 ( 연결 가능 시간 08:50~17:00 ) \n\n* 예약 취소 는 2일 전까지 가능, 당일에는 유선으로 연락 바랍니다.\n\n* 불참하시는 경우 예약을 원하는 다른 참여자를 위해 미리 취소 바랍니다.\n\n* 예약인원이 3명 미만일 경우 프로그램이 취소될 수 있습니다. \n\n<집결장소> \n\n지도 어플에서 '서울숲 방문자 센터 또는 서울숲 1번 출입구' 검색\n\n(서울숲 역 3번 출입구에서 직진 100m 오신 후 우회전 해서 직진으로 도보 150m) \n\n4. 주의사항\n\n► 사전 취소 없이 불참한 경우 , 이후 신청 프로그램에서 제외될 수 있습니다 . \n\n► 예약 취소는 프로그램 진행 하루 전 16 시 까지 반드시 하셔야 합니다 . (이후 유선으로 연락) \n\n► 미세먼지 저감 조치 발생 시 등 기상 상황에 따라 프로그램이 취소될 수 있습니다 . \n\n► 프로그램중 촬영된 사진은 서울시 홍보 목적으로 사용될 수 있습니다."
      }
    ]
  },
  {
    "id": "seoul-education-7fd97f5d",
    "name": "서울숲 커뮤니티센터",
    "fullPlaceName": "서울숲>서울숲 커뮤니티센터",
    "operationScope": "insideSeoul",
    "district": "성동구",
    "locationLabel": "서울 성동구",
    "primaryCategory": "natureEnvironment",
    "categoryNames": [
      "craftMaking",
      "natureEnvironment"
    ],
    "originalCategoryNames": [
      "자연/과학"
    ],
    "longitude": 127.03793027199953,
    "latitude": 37.544718569858595,
    "imageUrl": "https://yeyak.seoul.go.kr/web/common/file/FileDown.do?file_id=179789750528650QOAKER5EA679GS6UVPVS0CD",
    "officialUrl": "https://yeyak.seoul.go.kr/web/reservation/selectReservView.do?rsv_svc_id=S261221170615197580",
    "programCount": 9,
    "programs": [
      {
        "serviceId": "S261221170615197580",
        "title": "(서울숲)(미션,놀이로 알아보는)겨울눈이 궁금해(화,15시)/1월",
        "originalCategory": "자연/과학",
        "category": "natureEnvironment",
        "statusText": "접수중",
        "paidType": "유료",
        "targetText": "가족(6세이상 어린이+보호자)",
        "audienceTags": [
          "children",
          "family"
        ],
        "receptionStartAt": "2026-12-25T09:00:00",
        "receptionEndAt": "2027-01-18T16:00:00",
        "useStartAt": "2026-12-21T00:00:00",
        "useEndAt": "2027-01-19T00:00:00",
        "serviceUrl": "https://yeyak.seoul.go.kr/web/reservation/selectReservView.do?rsv_svc_id=S261221170615197580",
        "imageUrl": "https://yeyak.seoul.go.kr/web/common/file/FileDown.do?file_id=179789750528650QOAKER5EA679GS6UVPVS0CD",
        "telephone": "02-460-2910",
        "detailText": "1. 공공시설 예약서비스 이용시 필수 준수사항\n모든 서비스의 이용은 담당 기관의 규정에 따릅니다. 각 시설의 규정 및 허가조건을 반드시 준수하여야 합니다.\n각 관리기관의 시설물과 부대시설을 이용함에 있어 담당자들과 협의 후 사용합니다.\n각 관리기관의 사고 발생시 서울시청에서는 어떠한 책임도 지지않습니다.\n시설이용료 납부는 각 관리기관에서 규정에 준 합니다.\n본 사이트와 각 관리기관의 규정을 위반할시에는 시설이용 취소 및 시설이용 불허의 조치를 취할 수 있습니다.\n접수시간을 기준으로 브라우저에서 새로고침을 하면 변경된 정보를 볼 수 있습니다.\n2. 시설예약\n비회원일 경우에는 실명 확인을 통하여 사용하실 수 있으며 서울시 통합 회원에 가입 하시게 되면 서울시에서 제공하는 다양하고 많은 혜택을 받으실 수 있습니다.\n3. 상세내용\n*프로그램명 : (미션,놀이로 알아보는)겨울눈이 궁금해\n\n- 운영일 : 1월 12일,19일(화)\n\n- 시간 : 15시~16시30분\n\n- 대상: 6세이상 어린이 + 보호자\n\n- 참가비 : 1,000원\n\n- 만나는 장소 : 서울숲 커뮤니티센터 1층(카페 안쪽) 프로그램실\n\n- 내용 : 추운 겨울을 씩씩하게 이겨내고 있는 다양한 겨울눈(꽃눈, 잎눈, 혼합눈)들을 알아보고,\n\n재미있는 겨울눈 놀이들과와 나만의 겨울눈 액자도 만들어 봅니다. \n\n*기상악화시 또는 최소인원(2명)예약시 취소될 수 있습니다. \n\n4. 주의사항\n** 참여자 주의 사항 ** \n\n1. 프로그램 예약 시간 10 분 전 도착해주세요 . \n\n2. 무단결석은 이용을 원하는 다른 분들에게 피해를 주는 일입니다 . \n\n3. 원활한 진행을 위해 예약 취소는 프로그램 진행 1 일전까지 꼭 취소해 주세요 . \n\n4. 사전 취소 없이 불참한 경우 , 이후 신청 프로그램에서 제외 될 수 있습니다 . \n\n5. 취소수수료는 서울특별시 도시공원조례 제 19 조 ( 요금 등의 환불 ) 내용에 따릅니다 . \n\n6. 프로그램 관련 ( 내용변경 , 취소 등 ) 안내시 문자로 연락드리오니 예약시 휴대폰 SMS 수신거부를 체크하지 마세요 . \n\n7. 프로그램 참여 현장에서 촬영된 사진이나 동영상은 서울시 홍보자료로 사용될 수 있으니 , 원하시지 않는 분은 프로그램 시작 전에 말씀하여 주시기 바랍니다 . \n\n** 환불규정안내 ** \n\n「 서울특별시 도시공원 조례 」 일부 개정에 따라 이용료 환불규정이 변경되었으니 아래 내용을 확인 후 이용 신청 바랍니다 . \n\n< 서울특별시 도시공원 조례 > \n\n제 19 조 ( 요금 등의 환불 ) ※ 부칙 ( 시행일 : 21. 6. 1.) \n\n① 사전 납부된 입장료 ・ 이용료는 환불할 수 있으며 이용자가 취소하는 경우에는 다음 각 호의 \n\n구분에 따라 납부된 이용료를 반환하여야 한다 . \n\n1 . 천재지변 및 불가항력 등의 사유로 인하여 취소한 경우 : 이용료 전액 반환 \n\n2. 사용일 7 일 전까지 취소한 경우 또는 예약당일 취소 : 이용료 전액 반환 \n\n3. 사용일 6 일 ~3 일 전까지 취소한 경우 : 이용료의 100 분의 10 을 공제한 나머지 금액 반환 \n\n4. 사용일 2 일 ~1 일전까지 취소한 경우 : 이용료의 100 분의 30 을 공제한 나머지 금액 반환 \n\n5. 사용일 이후 취소한 경우 : 환불 불가"
      },
      {
        "serviceId": "S261223153923182980",
        "title": "[방학특별] 서울숲 곤충표본체험교실 (1월) -목",
        "originalCategory": "자연/과학",
        "category": "natureEnvironment",
        "statusText": "접수중",
        "paidType": "유료",
        "targetText": "어린이(8세 이상 어린이)",
        "audienceTags": [
          "children"
        ],
        "receptionStartAt": "2026-12-25T09:00:00",
        "receptionEndAt": "2027-01-27T16:00:00",
        "useStartAt": "2026-12-25T00:00:00",
        "useEndAt": "2027-01-28T00:00:00",
        "serviceUrl": "https://yeyak.seoul.go.kr/web/reservation/selectReservView.do?rsv_svc_id=S261223153923182980",
        "imageUrl": "https://yeyak.seoul.go.kr/web/common/file/FileDown.do?file_id=17980080455040DT7CDQPY8RROPWK9V7HIVHAT",
        "telephone": "02-460-2945",
        "detailText": "1. 공공시설 예약서비스 이용시 필수 준수사항\n모든 서비스의 이용은 담당 기관의 규정에 따릅니다. 각 시설의 규정 및 허가조건을 반드시 준수하여야 합니다.\n각 관리기관의 시설물과 부대시설을 이용함에 있어 담당자들과 협의 후 사용합니다.\n각 관리기관의 사고 발생시 서울시청에서는 어떠한 책임도 지지않습니다.\n시설이용료 납부는 각 관리기관에서 규정에 준 합니다.\n본 사이트와 각 관리기관의 규정을 위반할시에는 시설이용 취소 및 시설이용 불허의 조치를 취할 수 있습니다.\n접수시간을 기준으로 브라우저에서 새로고침을 하면 변경된 정보를 볼 수 있습니다.\n2. 시설예약\n비회원일 경우에는 실명 확인을 통하여 사용하실 수 있으며 서울시 통합 회원에 가입 하시게 되면 서울시에서 제공하는 다양하고 많은 혜택을 받으실 수 있습니다.\n3. 상세내용\n&crarr; &crarr; &crarr; \n\n4. 주의사항\n► 프로그램 이용 시 1회용품이 제공되지 않으니 물병, 손수건 및 물티슈, 핫팩 등는 개인 지참 부탁드립니다.\n\n► 프로그램 예약 후 필히 프로그램 운영장소를 지도 상에서 확인해 주세요. \n\n► 무단 결석은 이용을 원하는 다른 분들에게 피해를 주는 일입니다. \n\n► 원활한 진행을 위해 예약 취소는 프로그램 신청 1일 전까지 꼭 취소해 주세요. \n\n► 프로그램은 그 과정이 사진/영상촬영될 수 있으며, 내부 보고용 및 서울시 홍보목적으로 사용될 수 있습니다. \n\n► 식수, 일회용품 등이 제공되지 않으니 개인 물 등을 지참해주세요. \n\n► 가급적 대중교통을 이용해주세요. (주차비는 지원되지 않습니다.) \n\n► 폭설, 한파, 미세먼지, 우천 등 기상 상황, 모집인원 미달 등에 따라 프로그램이 취소 될 수 있습니다. \n\n► 취소수수료는 서울특별시 도시공원조례 제19조(요금 등의 환불) 내용에 따릅니다. \n\n[도시공원 조례 시행규칙 - 제19조 (요금 등의 환불) ] \n\n1. 천재지변 및 불가항력 등의 사유로 인하여 취소한 경우: 이용료 전액 반환 \n\n2. 사용일 7일 전까지 취소한 경우 또는 예약당일 취소: 이용료 전액 반환 \n\n3. 사용일 6일 ~ 3일전까지 취소한 경우: 이용료의 100분의 10을 공제한 나머지 금액 반환 \n\n4. 사용일 2일 ~ 1일전까지 취소한 경우: 이용료의 100분의 30을 공제한 나머지 금액 반환 5. 사용일 이후 취소한 경우: 환불불가 \n\n<집합장소>\n\n지도 어플에서 '서울숲 커뮤니티센터' 검색"
      },
      {
        "serviceId": "S261223163147459036",
        "title": "[서울숲] 공원생물탐사대: 겨울눈과 로제트 (1월)-금",
        "originalCategory": "자연/과학",
        "category": "natureEnvironment",
        "statusText": "접수중",
        "paidType": "유료",
        "targetText": "가족(7세 이상 어린이와 보호자)",
        "audienceTags": [
          "children",
          "family"
        ],
        "receptionStartAt": "2026-12-25T09:00:00",
        "receptionEndAt": "2027-01-28T16:00:00",
        "useStartAt": "2026-12-25T00:00:00",
        "useEndAt": "2027-01-29T00:00:00",
        "serviceUrl": "https://yeyak.seoul.go.kr/web/reservation/selectReservView.do?rsv_svc_id=S261223163147459036",
        "imageUrl": "https://yeyak.seoul.go.kr/web/common/file/FileDown.do?file_id=17980111742114X8VTJBIT5AV88BPON6H4F40V",
        "telephone": "02-460-2945",
        "detailText": "1. 공공시설 예약서비스 이용시 필수 준수사항\n모든 서비스의 이용은 담당 기관의 규정에 따릅니다. 각 시설의 규정 및 허가조건을 반드시 준수하여야 합니다.\n각 관리기관의 시설물과 부대시설을 이용함에 있어 담당자들과 협의 후 사용합니다.\n각 관리기관의 사고 발생시 서울시청에서는 어떠한 책임도 지지않습니다.\n시설이용료 납부는 각 관리기관에서 규정에 준 합니다.\n본 사이트와 각 관리기관의 규정을 위반할시에는 시설이용 취소 및 시설이용 불허의 조치를 취할 수 있습니다.\n접수시간을 기준으로 브라우저에서 새로고침을 하면 변경된 정보를 볼 수 있습니다.\n2. 시설예약\n비회원일 경우에는 실명 확인을 통하여 사용하실 수 있으며 서울시 통합 회원에 가입 하시게 되면 서울시에서 제공하는 다양하고 많은 혜택을 받으실 수 있습니다.\n3. 상세내용\n&crarr; &crarr; &crarr; \n\n4. 주의사항\n\n► 프로그램 이용 시 1회용품이 제공되지 않으니 물병, 손수건 및 물티슈, 핫팩 등는 개인 지참 부탁드립니다.\n\n► 프로그램 예약 후 필히 프로그램 운영장소를 지도 상에서 확인해 주세요. \n\n► 무단 결석은 이용을 원하는 다른 분들에게 피해를 주는 일입니다. \n\n► 원활한 진행을 위해 예약 취소는 프로그램 신청 1일 전까지 꼭 취소해 주세요. \n\n► 프로그램은 그 과정이 사진/영상촬영될 수 있으며, 내부 보고용 및 서울시 홍보목적으로 사용될 수 있습니다. \n\n► 식수, 일회용품 등이 제공되지 않으니 개인 물 등을 지참해주세요. \n\n► 가급적 대중교통을 이용해주세요. (주차비는 지원되지 않습니다.) \n\n► 폭설, 한파, 미세먼지, 우천 등 기상 상황, 모집인원 미달 등에 따라 프로그램이 취소 될 수 있습니다. \n\n► 취소수수료는 서울특별시 도시공원조례 제19조(요금 등의 환불) 내용에 따릅니다. \n\n[도시공원 조례 시행규칙 - 제19조 (요금 등의 환불) ] \n\n1. 천재지변 및 불가항력 등의 사유로 인하여 취소한 경우: 이용료 전액 반환 \n\n2. 사용일 7일 전까지 취소한 경우 또는 예약당일 취소: 이용료 전액 반환 \n\n3. 사용일 6일 ~ 3일전까지 취소한 경우: 이용료의 100분의 10을 공제한 나머지 금액 반환 \n\n4. 사용일 2일 ~ 1일전까지 취소한 경우: 이용료의 100분의 30을 공제한 나머지 금액 반환 5. 사용일 이후 취소한 경우: 환불불가 \n\n<집합장소>\n\n지도 어플에서 '서울숲 커뮤니티센터' 검색"
      },
      {
        "serviceId": "S261223162202226224",
        "title": "[서울숲] 공원생물탐사대: 곤충들의 겨울나기 (1월)-금",
        "originalCategory": "자연/과학",
        "category": "natureEnvironment",
        "statusText": "접수중",
        "paidType": "유료",
        "targetText": "가족(7세 이상 어린이와 보호자)",
        "audienceTags": [
          "children",
          "family"
        ],
        "receptionStartAt": "2026-12-25T09:00:00",
        "receptionEndAt": "2027-01-14T16:00:00",
        "useStartAt": "2026-12-25T00:00:00",
        "useEndAt": "2027-01-15T00:00:00",
        "serviceUrl": "https://yeyak.seoul.go.kr/web/reservation/selectReservView.do?rsv_svc_id=S261223162202226224",
        "imageUrl": "https://yeyak.seoul.go.kr/web/common/file/FileDown.do?file_id=17980106023959NRW91Y6O1WZ0GTCQ2NF9CWUG",
        "telephone": "02-460-2945",
        "detailText": "1. 공공시설 예약서비스 이용시 필수 준수사항\n모든 서비스의 이용은 담당 기관의 규정에 따릅니다. 각 시설의 규정 및 허가조건을 반드시 준수하여야 합니다.\n각 관리기관의 시설물과 부대시설을 이용함에 있어 담당자들과 협의 후 사용합니다.\n각 관리기관의 사고 발생시 서울시청에서는 어떠한 책임도 지지않습니다.\n시설이용료 납부는 각 관리기관에서 규정에 준 합니다.\n본 사이트와 각 관리기관의 규정을 위반할시에는 시설이용 취소 및 시설이용 불허의 조치를 취할 수 있습니다.\n접수시간을 기준으로 브라우저에서 새로고침을 하면 변경된 정보를 볼 수 있습니다.\n2. 시설예약\n비회원일 경우에는 실명 확인을 통하여 사용하실 수 있으며 서울시 통합 회원에 가입 하시게 되면 서울시에서 제공하는 다양하고 많은 혜택을 받으실 수 있습니다.\n3. 상세내용\n&crarr; &crarr; &crarr; \n\n4. 주의사항\n\n► 프로그램 이용 시 1회용품이 제공되지 않으니 물병, 손수건 및 물티슈, 핫팩 등는 개인 지참 부탁드립니다.\n\n► 프로그램 예약 후 필히 프로그램 운영장소를 지도 상에서 확인해 주세요. \n\n► 무단 결석은 이용을 원하는 다른 분들에게 피해를 주는 일입니다. \n\n► 원활한 진행을 위해 예약 취소는 프로그램 신청 1일 전까지 꼭 취소해 주세요. \n\n► 프로그램은 그 과정이 사진/영상촬영될 수 있으며, 내부 보고용 및 서울시 홍보목적으로 사용될 수 있습니다. \n\n► 식수, 일회용품 등이 제공되지 않으니 개인 물 등을 지참해주세요. \n\n► 가급적 대중교통을 이용해주세요. (주차비는 지원되지 않습니다.) \n\n► 폭설, 한파, 미세먼지, 우천 등 기상 상황, 모집인원 미달 등에 따라 프로그램이 취소 될 수 있습니다. \n\n► 취소수수료는 서울특별시 도시공원조례 제19조(요금 등의 환불) 내용에 따릅니다. \n\n[도시공원 조례 시행규칙 - 제19조 (요금 등의 환불) ] \n\n1. 천재지변 및 불가항력 등의 사유로 인하여 취소한 경우: 이용료 전액 반환 \n\n2. 사용일 7일 전까지 취소한 경우 또는 예약당일 취소: 이용료 전액 반환 \n\n3. 사용일 6일 ~ 3일전까지 취소한 경우: 이용료의 100분의 10을 공제한 나머지 금액 반환 \n\n4. 사용일 2일 ~ 1일전까지 취소한 경우: 이용료의 100분의 30을 공제한 나머지 금액 반환 5. 사용일 이후 취소한 경우: 환불불가 \n\n<집합장소>\n\n지도 어플에서 '서울숲 커뮤니티센터' 검색"
      },
      {
        "serviceId": "S261223160459619278",
        "title": "[서울숲] 마이크로생물탐험 (1월)-화",
        "originalCategory": "자연/과학",
        "category": "natureEnvironment",
        "statusText": "접수중",
        "paidType": "유료",
        "targetText": "어린이(9세 이상 어린이)",
        "audienceTags": [
          "children"
        ],
        "receptionStartAt": "2026-12-25T09:00:00",
        "receptionEndAt": "2027-01-25T16:00:00",
        "useStartAt": "2026-12-25T00:00:00",
        "useEndAt": "2027-01-26T00:00:00",
        "serviceUrl": "https://yeyak.seoul.go.kr/web/reservation/selectReservView.do?rsv_svc_id=S261223160459619278",
        "imageUrl": "https://yeyak.seoul.go.kr/web/common/file/FileDown.do?file_id=1798010290638UWH14WKHGMMOWMQ2URF9NYTTZ",
        "telephone": "02-460-2945",
        "detailText": "1. 공공시설 예약서비스 이용시 필수 준수사항\n모든 서비스의 이용은 담당 기관의 규정에 따릅니다. 각 시설의 규정 및 허가조건을 반드시 준수하여야 합니다.\n각 관리기관의 시설물과 부대시설을 이용함에 있어 담당자들과 협의 후 사용합니다.\n각 관리기관의 사고 발생시 서울시청에서는 어떠한 책임도 지지않습니다.\n시설이용료 납부는 각 관리기관에서 규정에 준 합니다.\n본 사이트와 각 관리기관의 규정을 위반할시에는 시설이용 취소 및 시설이용 불허의 조치를 취할 수 있습니다.\n접수시간을 기준으로 브라우저에서 새로고침을 하면 변경된 정보를 볼 수 있습니다.\n2. 시설예약\n비회원일 경우에는 실명 확인을 통하여 사용하실 수 있으며 서울시 통합 회원에 가입 하시게 되면 서울시에서 제공하는 다양하고 많은 혜택을 받으실 수 있습니다.\n3. 상세내용\n&crarr; &crarr; \n\n4. 주의사항\n► 프로그램 이용 시 1회용품이 제공되지 않으니 물병, 손수건 및 물티슈는 개인 지참 부탁드립니다.\n\n► 프로그램 예약 후 필히 프로그램 운영장소를 지도 상에서 확인해 주세요. \n\n► 무단 결석은 이용을 원하는 다른 분들에게 피해를 주는 일입니다.\n\n► 원활한 진행을 위해 예약 취소는 프로그램 신청 1일 전까지 꼭 취소해 주세요.\n\n► 프로그램은 그 과정이 사진/영상촬영될 수 있으며, 내부 보고용 및 서울시 홍보목적으로 사용될 수 있습니다.\n\n► 식수, 일회용품 등이 제공되지 않으니 개인 물 등을 지참해주세요.\n\n► 가급적 대중교통을 이용해주세요. (주차비는 지원되지 않습니다.) \n\n► 폭설, 한파, 미세먼지, 우천 등 기상 상황, 모집인원 미달 등에 따라 프로그램이 취소 될 수 있습니다.\n\n► 취소수수료는 서울특별시 도시공원조례 제19조(요금 등의 환불) 내용에 따릅니다. \n\n[도시공원 조례 시행규칙 - 제19조 (요금 등의 환불) ] \n\n1. 천재지변 및 불가항력 등의 사유로 인하여 취소한 경우: 이용료 전액 반환 \n\n2. 사용일 7일 전까지 취소한 경우 또는 예약당일 취소: 이용료 전액 반환 \n\n3. 사용일 6일 ~ 3일전까지 취소한 경우: 이용료의 100분의 10을 공제한 나머지 금액 반환 \n\n4. 사용일 2일 ~ 1일전까지 취소한 경우: 이용료의 100분의 30을 공제한 나머지 금액 반환 5. 사용일 이후 취소한 경우: 환불불가 \n\n<집합장소>\n\n지도 어플에서 '서울숲 커뮤니티센터' 검색"
      },
      {
        "serviceId": "S261222162229380425",
        "title": "(서울숲)(방학특별)짚이랑 놀자(화,15시)/1월",
        "originalCategory": "자연/과학",
        "category": "craftMaking",
        "statusText": "예약마감",
        "paidType": "유료",
        "targetText": "가족(9세이상 어린이+보호자 ), 성인",
        "audienceTags": [
          "children",
          "adult",
          "family"
        ],
        "receptionStartAt": "2026-12-25T09:00:00",
        "receptionEndAt": "2027-01-25T16:00:00",
        "useStartAt": "2026-12-25T00:00:00",
        "useEndAt": "2027-01-26T00:00:00",
        "serviceUrl": "https://yeyak.seoul.go.kr/web/reservation/selectReservView.do?rsv_svc_id=S261222162229380425",
        "imageUrl": "https://yeyak.seoul.go.kr/web/common/file/FileDown.do?file_id=17979260119894YOQ4R4ENQW4BN8GVY311BCPC",
        "telephone": "02-460-2910",
        "detailText": "1. 공공시설 예약서비스 이용시 필수 준수사항\n모든 서비스의 이용은 담당 기관의 규정에 따릅니다. 각 시설의 규정 및 허가조건을 반드시 준수하여야 합니다.\n각 관리기관의 시설물과 부대시설을 이용함에 있어 담당자들과 협의 후 사용합니다.\n각 관리기관의 사고 발생시 서울시청에서는 어떠한 책임도 지지않습니다.\n시설이용료 납부는 각 관리기관에서 규정에 준 합니다.\n본 사이트와 각 관리기관의 규정을 위반할시에는 시설이용 취소 및 시설이용 불허의 조치를 취할 수 있습니다.\n접수시간을 기준으로 브라우저에서 새로고침을 하면 변경된 정보를 볼 수 있습니다.\n2. 시설예약\n비회원일 경우에는 실명 확인을 통하여 사용하실 수 있으며 서울시 통합 회원에 가입 하시게 되면 서울시에서 제공하는 다양하고 많은 혜택을 받으실 수 있습니다.\n3. 상세내용\n*프로그램명 : 짚이랑 놀자\n\n- 운영일 : 1월 26일(화)\n\n- 시간 : 15시~16시30분\n\n- 대상: 9세이상 어린이 + 보호자(어린이는 보호자 동반,보호자도 예약인원에 포함해 주세요) 또는성인\n\n- 참가비 : 1,000원\n\n- 만나는 장소 : 서울숲 커뮤니티센터 1층(카페 안쪽) 프로그램실\n\n- 내용 : '벼 한톨의 모험'의 연계 프로그램으로 논에서 얻어지는\n\n짚으로 새끼꼬기, 메주걸이 장식품, 행운을 가져다 주는 물고기등 만들기를 하고\n\n짚공예를 이용한 놀이등 재미있는 놀이도 해봅니다. \n\n*기상악화시 또는 최소인원(2명)예약시 취소될 수 있습니다. \n\n4. 주의사항\n** 참여자 주의 사항 ** \n\n1. 프로그램 예약 시간 10 분 전 도착해주세요 . \n\n2. 무단결석은 이용을 원하는 다른 분들에게 피해를 주는 일입니다 . \n\n3. 원활한 진행을 위해 예약 취소는 프로그램 진행 1 일전까지 꼭 취소해 주세요 . \n\n4. 사전 취소 없이 불참한 경우 , 이후 신청 프로그램에서 제외 될 수 있습니다 . \n\n5. 취소수수료는 서울특별시 도시공원조례 제 19 조 ( 요금 등의 환불 ) 내용에 따릅니다 . \n\n6. 프로그램 관련 ( 내용변경 , 취소 등 ) 안내시 문자로 연락드리오니 예약시 휴대폰 SMS 수신거부를 체크하지 마세요 . \n\n7. 프로그램 참여 현장에서 촬영된 사진이나 동영상은 서울시 홍보자료로 사용될 수 있으니 , 원하시지 않는 분은 프로그램 시작 전에 말씀하여 주시기 바랍니다 . \n\n** 환불규정안내 ** \n\n「 서울특별시 도시공원 조례 」 일부 개정에 따라 이용료 환불규정이 변경되었으니 아래 내용을 확인 후 이용 신청 바랍니다 . \n\n< 서울특별시 도시공원 조례 > \n\n제 19 조 ( 요금 등의 환불 ) ※ 부칙 ( 시행일 : 21. 6. 1.) \n\n① 사전 납부된 입장료 ・ 이용료는 환불할 수 있으며 이용자가 취소하는 경우에는 다음 각 호의 \n\n구분에 따라 납부된 이용료를 반환하여야 한다 . \n\n1 . 천재지변 및 불가항력 등의 사유로 인하여 취소한 경우 : 이용료 전액 반환 \n\n2. 사용일 7 일 전까지 취소한 경우 또는 예약당일 취소 : 이용료 전액 반환 \n\n3. 사용일 6 일 ~3 일 전까지 취소한 경우 : 이용료의 100 분의 10 을 공제한 나머지 금액 반환 \n\n4. 사용일 2 일 ~1 일전까지 취소한 경우 : 이용료의 100 분의 30 을 공제한 나머지 금액 반환 \n\n5. 사용일 이후 취소한 경우 : 환불 불가"
      },
      {
        "serviceId": "S261223154531685696",
        "title": "[방학특별] 곤충과 친구가 되어요 (1월)- (일)",
        "originalCategory": "자연/과학",
        "category": "natureEnvironment",
        "statusText": "예약마감",
        "paidType": "유료",
        "targetText": "가족(8세 이상 어린이와 보호자)",
        "audienceTags": [
          "children",
          "family"
        ],
        "receptionStartAt": "2026-12-25T09:00:00",
        "receptionEndAt": "2027-01-22T16:00:00",
        "useStartAt": "2026-12-25T00:00:00",
        "useEndAt": "2027-01-24T00:00:00",
        "serviceUrl": "https://yeyak.seoul.go.kr/web/reservation/selectReservView.do?rsv_svc_id=S261223154531685696",
        "imageUrl": "https://yeyak.seoul.go.kr/web/common/file/FileDown.do?file_id=1798008415995MBTYC2B09LFN8U9MRU1CZ9HIU",
        "telephone": "02-460-2945",
        "detailText": "1. 공공시설 예약서비스 이용시 필수 준수사항\n모든 서비스의 이용은 담당 기관의 규정에 따릅니다. 각 시설의 규정 및 허가조건을 반드시 준수하여야 합니다.\n각 관리기관의 시설물과 부대시설을 이용함에 있어 담당자들과 협의 후 사용합니다.\n각 관리기관의 사고 발생시 서울시청에서는 어떠한 책임도 지지않습니다.\n시설이용료 납부는 각 관리기관에서 규정에 준 합니다.\n본 사이트와 각 관리기관의 규정을 위반할시에는 시설이용 취소 및 시설이용 불허의 조치를 취할 수 있습니다.\n접수시간을 기준으로 브라우저에서 새로고침을 하면 변경된 정보를 볼 수 있습니다.\n2. 시설예약\n비회원일 경우에는 실명 확인을 통하여 사용하실 수 있으며 서울시 통합 회원에 가입 하시게 되면 서울시에서 제공하는 다양하고 많은 혜택을 받으실 수 있습니다.\n3. 상세내용\n&crarr; &crarr; \n\n4. 주의사항\n► 프로그램 이용 시 1회용품이 제공되지 않으니 물병, 손수건 및 물티슈는 개인 지참 부탁드립니다.\n\n► 프로그램 예약 후 필히 프로그램 운영장소를 지도 상에서 확인해 주세요. \n\n► 무단 결석은 이용을 원하는 다른 분들에게 피해를 주는 일입니다.\n\n► 원활한 진행을 위해 예약 취소는 프로그램 신청 1일 전까지 꼭 취소해 주세요.\n\n► 프로그램은 그 과정이 사진/영상촬영될 수 있으며, 내부 보고용 및 서울시 홍보목적으로 사용될 수 있습니다.\n\n► 식수, 일회용품 등이 제공되지 않으니 개인 물 등을 지참해주세요.\n\n► 가급적 대중교통을 이용해주세요. (주차비는 지원되지 않습니다.) \n\n► 폭설, 한파, 미세먼지, 우천 등 기상 상황, 모집인원 미달 등에 따라 프로그램이 취소 될 수 있습니다.\n\n► 취소수수료는 서울특별시 도시공원조례 제19조(요금 등의 환불) 내용에 따릅니다. \n\n[도시공원 조례 시행규칙 - 제19조 (요금 등의 환불) ] \n\n1. 천재지변 및 불가항력 등의 사유로 인하여 취소한 경우: 이용료 전액 반환 \n\n2. 사용일 7일 전까지 취소한 경우 또는 예약당일 취소: 이용료 전액 반환 \n\n3. 사용일 6일 ~ 3일전까지 취소한 경우: 이용료의 100분의 10을 공제한 나머지 금액 반환 \n\n4. 사용일 2일 ~ 1일전까지 취소한 경우: 이용료의 100분의 30을 공제한 나머지 금액 반환 5. 사용일 이후 취소한 경우: 환불불가 \n\n<집합장소>\n\n지도 어플에서 '서울숲 커뮤니티센터' 검색"
      },
      {
        "serviceId": "S261223152811038633",
        "title": "[방학특별] 서울숲 곤충표본체험교실 (1월) -일",
        "originalCategory": "자연/과학",
        "category": "natureEnvironment",
        "statusText": "예약마감",
        "paidType": "유료",
        "targetText": "어린이(8세 이상 어린이)",
        "audienceTags": [
          "children"
        ],
        "receptionStartAt": "2026-12-25T09:00:00",
        "receptionEndAt": "2027-01-22T16:00:00",
        "useStartAt": "2026-12-25T00:00:00",
        "useEndAt": "2027-01-24T00:00:00",
        "serviceUrl": "https://yeyak.seoul.go.kr/web/reservation/selectReservView.do?rsv_svc_id=S261223152811038633",
        "imageUrl": "https://yeyak.seoul.go.kr/web/common/file/FileDown.do?file_id=1798007632616KDB8IJPIMPMA47GB7CIYKIM3S",
        "telephone": "02-460-2945",
        "detailText": "1. 공공시설 예약서비스 이용시 필수 준수사항\n모든 서비스의 이용은 담당 기관의 규정에 따릅니다. 각 시설의 규정 및 허가조건을 반드시 준수하여야 합니다.\n각 관리기관의 시설물과 부대시설을 이용함에 있어 담당자들과 협의 후 사용합니다.\n각 관리기관의 사고 발생시 서울시청에서는 어떠한 책임도 지지않습니다.\n시설이용료 납부는 각 관리기관에서 규정에 준 합니다.\n본 사이트와 각 관리기관의 규정을 위반할시에는 시설이용 취소 및 시설이용 불허의 조치를 취할 수 있습니다.\n접수시간을 기준으로 브라우저에서 새로고침을 하면 변경된 정보를 볼 수 있습니다.\n2. 시설예약\n비회원일 경우에는 실명 확인을 통하여 사용하실 수 있으며 서울시 통합 회원에 가입 하시게 되면 서울시에서 제공하는 다양하고 많은 혜택을 받으실 수 있습니다.\n3. 상세내용\n&crarr; &crarr; &crarr; \n\n4. 주의사항\n► 본 프로그램은 야외 탐사 프로그램 입니다. 야외활동에 맞는 복장 (운동화, 모자 등 )으로 참여 부탁드립니다.\n\n► 프로그램 이용 시 1회용품이 제공되지 않으니 물병, 손수건 및 물티슈, 핫팩 등는 개인 지참 부탁드립니다.\n\n► 프로그램 예약 후 필히 프로그램 운영장소를 지도 상에서 확인해 주세요. \n\n► 무단 결석은 이용을 원하는 다른 분들에게 피해를 주는 일입니다. \n\n► 원활한 진행을 위해 예약 취소는 프로그램 신청 1일 전까지 꼭 취소해 주세요. \n\n► 프로그램은 그 과정이 사진/영상촬영될 수 있으며, 내부 보고용 및 서울시 홍보목적으로 사용될 수 있습니다. \n\n► 식수, 일회용품 등이 제공되지 않으니 개인 물 등을 지참해주세요. \n\n► 가급적 대중교통을 이용해주세요. (주차비는 지원되지 않습니다.) \n\n► 폭설, 한파, 미세먼지, 우천 등 기상 상황, 모집인원 미달 등에 따라 프로그램이 취소 될 수 있습니다. \n\n► 취소수수료는 서울특별시 도시공원조례 제19조(요금 등의 환불) 내용에 따릅니다. \n\n[도시공원 조례 시행규칙 - 제19조 (요금 등의 환불) ] \n\n1. 천재지변 및 불가항력 등의 사유로 인하여 취소한 경우: 이용료 전액 반환 \n\n2. 사용일 7일 전까지 취소한 경우 또는 예약당일 취소: 이용료 전액 반환 \n\n3. 사용일 6일 ~ 3일전까지 취소한 경우: 이용료의 100분의 10을 공제한 나머지 금액 반환 \n\n4. 사용일 2일 ~ 1일전까지 취소한 경우: 이용료의 100분의 30을 공제한 나머지 금액 반환 5. 사용일 이후 취소한 경우: 환불불가 \n\n<집합장소>\n\n지도 어플에서 '서울숲 커뮤니티센터' 검색"
      },
      {
        "serviceId": "S261223162802243105",
        "title": "[서울숲] 공원생물탐사대: 탐조와 인공새집 달기(1월)-금",
        "originalCategory": "자연/과학",
        "category": "natureEnvironment",
        "statusText": "예약마감",
        "paidType": "유료",
        "targetText": "가족(7세 이상 어린이와 보호자)",
        "audienceTags": [
          "children",
          "family"
        ],
        "receptionStartAt": "2026-12-25T09:00:00",
        "receptionEndAt": "2027-01-21T16:00:00",
        "useStartAt": "2026-12-25T00:00:00",
        "useEndAt": "2027-01-22T00:00:00",
        "serviceUrl": "https://yeyak.seoul.go.kr/web/reservation/selectReservView.do?rsv_svc_id=S261223162802243105",
        "imageUrl": "https://yeyak.seoul.go.kr/web/common/file/FileDown.do?file_id=1798012626025TBAADMO2TKSZSL0T3PLY8ZF3W",
        "telephone": "02-460-2945",
        "detailText": "1. 공공시설 예약서비스 이용시 필수 준수사항\n모든 서비스의 이용은 담당 기관의 규정에 따릅니다. 각 시설의 규정 및 허가조건을 반드시 준수하여야 합니다.\n각 관리기관의 시설물과 부대시설을 이용함에 있어 담당자들과 협의 후 사용합니다.\n각 관리기관의 사고 발생시 서울시청에서는 어떠한 책임도 지지않습니다.\n시설이용료 납부는 각 관리기관에서 규정에 준 합니다.\n본 사이트와 각 관리기관의 규정을 위반할시에는 시설이용 취소 및 시설이용 불허의 조치를 취할 수 있습니다.\n접수시간을 기준으로 브라우저에서 새로고침을 하면 변경된 정보를 볼 수 있습니다.\n2. 시설예약\n비회원일 경우에는 실명 확인을 통하여 사용하실 수 있으며 서울시 통합 회원에 가입 하시게 되면 서울시에서 제공하는 다양하고 많은 혜택을 받으실 수 있습니다.\n3. 상세내용\n&crarr; &crarr; &crarr; \n\n4. 주의사항\n\n► 프로그램 이용 시 1회용품이 제공되지 않으니 물병, 손수건 및 물티슈, 핫팩 등는 개인 지참 부탁드립니다.\n\n► 프로그램 예약 후 필히 프로그램 운영장소를 지도 상에서 확인해 주세요. \n\n► 무단 결석은 이용을 원하는 다른 분들에게 피해를 주는 일입니다. \n\n► 원활한 진행을 위해 예약 취소는 프로그램 신청 1일 전까지 꼭 취소해 주세요. \n\n► 프로그램은 그 과정이 사진/영상촬영될 수 있으며, 내부 보고용 및 서울시 홍보목적으로 사용될 수 있습니다. \n\n► 식수, 일회용품 등이 제공되지 않으니 개인 물 등을 지참해주세요. \n\n► 가급적 대중교통을 이용해주세요. (주차비는 지원되지 않습니다.) \n\n► 폭설, 한파, 미세먼지, 우천 등 기상 상황, 모집인원 미달 등에 따라 프로그램이 취소 될 수 있습니다. \n\n► 취소수수료는 서울특별시 도시공원조례 제19조(요금 등의 환불) 내용에 따릅니다. \n\n[도시공원 조례 시행규칙 - 제19조 (요금 등의 환불) ] \n\n1. 천재지변 및 불가항력 등의 사유로 인하여 취소한 경우: 이용료 전액 반환 \n\n2. 사용일 7일 전까지 취소한 경우 또는 예약당일 취소: 이용료 전액 반환 \n\n3. 사용일 6일 ~ 3일전까지 취소한 경우: 이용료의 100분의 10을 공제한 나머지 금액 반환 \n\n4. 사용일 2일 ~ 1일전까지 취소한 경우: 이용료의 100분의 30을 공제한 나머지 금액 반환 5. 사용일 이후 취소한 경우: 환불불가 \n\n<집합장소>\n\n지도 어플에서 '서울숲 커뮤니티센터' 검색"
      }
    ]
  },
  {
    "id": "seoul-education-8a9fabbd",
    "name": "서울숲 커뮤니티센터 1층",
    "fullPlaceName": "서울숲 커뮤니티센터 1층",
    "operationScope": "insideSeoul",
    "district": "성동구",
    "locationLabel": "서울 성동구",
    "primaryCategory": "natureEnvironment",
    "categoryNames": [
      "natureEnvironment"
    ],
    "originalCategoryNames": [
      "자연/과학"
    ],
    "longitude": 127.03798290386987,
    "latitude": 37.54467066937503,
    "imageUrl": "https://yeyak.seoul.go.kr/web/common/file/FileDown.do?file_id=1797829981760UJT3SI73T6RJ4KLZG8XCNJBW2",
    "officialUrl": "https://yeyak.seoul.go.kr/web/reservation/selectReservView.do?rsv_svc_id=S260123134318852685",
    "programCount": 1,
    "programs": [
      {
        "serviceId": "S260123134318852685",
        "title": "(서울숲)카드로 배우는 정원속 나무친구들(수,13시)/1월",
        "originalCategory": "자연/과학",
        "category": "natureEnvironment",
        "statusText": "접수중",
        "paidType": "유료",
        "targetText": "가족(7세이상 어린이와 보호자)",
        "audienceTags": [
          "children",
          "family"
        ],
        "receptionStartAt": "2026-12-25T09:00:00",
        "receptionEndAt": "2027-01-19T16:00:00",
        "useStartAt": "2026-12-21T00:00:00",
        "useEndAt": "2027-01-20T00:00:00",
        "serviceUrl": "https://yeyak.seoul.go.kr/web/reservation/selectReservView.do?rsv_svc_id=S260123134318852685",
        "imageUrl": "https://yeyak.seoul.go.kr/web/common/file/FileDown.do?file_id=1797829981760UJT3SI73T6RJ4KLZG8XCNJBW2",
        "telephone": "02-460-2910",
        "detailText": "1. 공공시설 예약서비스 이용시 필수 준수사항\n모든 서비스의 이용은 담당 기관의 규정에 따릅니다. 각 시설의 규정 및 허가조건을 반드시 준수하여야 합니다.\n각 관리기관의 시설물과 부대시설을 이용함에 있어 담당자들과 협의 후 사용합니다.\n각 관리기관의 사고 발생시 서울시청에서는 어떠한 책임도 지지않습니다.\n시설이용료 납부는 각 관리기관에서 규정에 준 합니다.\n본 사이트와 각 관리기관의 규정을 위반할시에는 시설이용 취소 및 시설이용 불허의 조치를 취할 수 있습니다.\n접수시간을 기준으로 브라우저에서 새로고침을 하면 변경된 정보를 볼 수 있습니다.\n2. 시설예약\n비회원일 경우에는 실명 확인을 통하여 사용하실 수 있으며 서울시 통합 회원에 가입 하시게 되면 서울시에서 제공하는 다양하고 많은 혜택을 받으실 수 있습니다.\n3. 상세내용\n*프로그램명 : (카드로 배우는)정원 속 나무친구들\n\n- 시간 : 1월 6,13,20일(수) 1300~14:30\n\n- 대상 : 7세이상 어린이와 보호자\n\n- 내용 : 나무카드 읽는법을 배워보고(실내,PPT)\n\n내가 가진 카드와 나무를 비교해 보고, 놀이로 기억하고(실외) 재미있는 나무카드게임방법을 배워봅니다.(실내)\n\n나만의 방문패도 만들어요^^ \n\n- 인원 : 4팀(4가족)\n\n- 참가비 : 2,000원/팀(가족)\n\n- 만나는 장소 : 서울숲 커뮤니티센터 1층 \n\n*최소인원(2인) 예약시 취소 될 수 있습니다. \n\n4. 주의사항\n**참여자 주의 사항**\n\n1. 프로그램 예약 시간 10분 전 도착해주세요.\n\n2. 무단결석은 이용을 원하는 다른 분들에게 피해를 주는 일입니다.\n\n3. 원활한 진행을 위해 예약 취소는 프로그램 진행 1일전까지 꼭 취소해 주세요.\n\n4. 사전 취소 없이 불참한 경우, 이후 신청 프로그램에서 제외 될 수 있습니다.\n\n5. 취소수수료는 서울특별시 도시공원조례 제19조(요금 등의 환불) 내용에 따릅니다.\n\n6. 프로그램 관련 (내용변경, 취소 등) 안내시 문자로 연락드리오니 예약시 휴대폰 SMS 수신거부를 체크하지 마세요.\n\n7. 프로그램 참여 현장에서 촬영된 사진이나 동영상은 서울시 홍보자료로 사용될 수 있으니, 원하시지 않는 분은 프로그램 시작 전에 말씀하여 주시기 바랍니다.\n\n**환불규정안내**\n\n「서울특별시 도시공원 조례」 일부 개정에 따라 이용료 환불규정이 변경되었으니 아래 내용을 확인 후 이용 신청 바랍니다.\n\n<서울특별시 도시공원 조례>\n\n제19조(요금 등의 환불) ※ 부칙(시행일: 21. 6. 1.)\n\n① 사전 납부된 입장료・이용료는 환불할 수 있으며 이용자가 취소하는 경우에는 다음 각 호의\n\n구분에 따라 납부된 이용료를 반환하여야 한다.\n\n1 .천재지변 및 불가항력 등의 사유로 인하여 취소한 경우: 이용료 전액 반환\n\n2. 사용일 7일 전까지 취소한 경우 또는 예약당일 취소: 이용료 전액 반환\n\n3. 사용일 6일~3일 전까지 취소한 경우: 이용료의 100분의 10을 공제한 나머지 금액 반환\n\n4. 사용일 2일~1일전까지 취소한 경우: 이용료의 100분의 30을 공제한 나머지 금액 반환\n\n5. 사용일 이후 취소한 경우: 환불 불가"
      }
    ]
  },
  {
    "id": "seoul-education-87fff5bc",
    "name": "서울하수도과학관(주차료 변경)",
    "fullPlaceName": "서울하수도과학관(주차료 변경)",
    "operationScope": "insideSeoul",
    "district": "성동구",
    "locationLabel": "서울 성동구",
    "primaryCategory": "craftMaking",
    "categoryNames": [
      "craftMaking",
      "natureEnvironment"
    ],
    "originalCategoryNames": [
      "자연/과학"
    ],
    "longitude": 127.0578533064005,
    "latitude": 37.55790352366885,
    "imageUrl": "https://yeyak.seoul.go.kr/web/common/file/FileDown.do?file_id=1797646650776LPT3Z2RVHSACTLG329T000F3B",
    "officialUrl": "https://yeyak.seoul.go.kr/web/reservation/selectReservView.do?rsv_svc_id=S261219111633720670",
    "programCount": 9,
    "programs": [
      {
        "serviceId": "S261219111633720670",
        "title": "[겨울방학특별/화,목 오후/유아 동반 가족]모두 안녕하수?",
        "originalCategory": "자연/과학",
        "category": "craftMaking",
        "statusText": "접수중",
        "paidType": "무료",
        "targetText": "가족('21년 이전 출생 유아 동반 가족)",
        "audienceTags": [
          "children",
          "family"
        ],
        "receptionStartAt": "2026-12-29T10:00:00",
        "receptionEndAt": "2027-02-04T09:00:00",
        "useStartAt": "2026-12-19T00:00:00",
        "useEndAt": "2027-02-04T00:00:00",
        "serviceUrl": "https://yeyak.seoul.go.kr/web/reservation/selectReservView.do?rsv_svc_id=S261219111633720670",
        "imageUrl": "https://yeyak.seoul.go.kr/web/common/file/FileDown.do?file_id=1797646650776LPT3Z2RVHSACTLG329T000F3B",
        "telephone": "02-2211-2556",
        "detailText": "1. 공공시설 예약서비스 이용시 필수 준수사항\n모든 서비스의 이용은 담당 기관의 규정에 따릅니다. 각 시설의 규정 및 허가조건을 반드시 준수하여야 합니다.\n각 관리기관의 시설물과 부대시설을 이용함에 있어 담당자들과 협의 후 사용합니다.\n각 관리기관의 사고 발생시 서울시청에서는 어떠한 책임도 지지않습니다.\n시설이용료 납부는 각 관리기관에서 규정에 준 합니다.\n본 사이트와 각 관리기관의 규정을 위반할시에는 시설이용 취소 및 시설이용 불허의 조치를 취할 수 있습니다.\n접수시간을 기준으로 브라우저에서 새로고침을 하면 변경된 정보를 볼 수 있습니다.\n2. 시설예약\n비회원일 경우에는 실명 확인을 통하여 사용하실 수 있으며 서울시 통합 회원에 가입 하시게 되면 서울시에서 제공하는 다양하고 많은 혜택을 받으실 수 있습니다.\n3. 상세내용\n\n2027년 서울하수도과학관 \n\n겨울방학 교육프로그램 \n\n<모두 안녕하수? > \n\n● 교육일시 ● \n\n2027년 1월 12일 ~ 2월 4일 중 \n\n화요일, 목요일 오후 2:00~3:40(100분) \n\n● 교육대상 ● \n\n2021년 이전 출생 미취학 유아 동반 가족 \n\n*보호자 필참! \n\n● 교육인원 ● \n\n1회당 8가족 \n\n(ID 계정당 1명(1가족)만 신청 가능, 8가족 대기 등록 가능 ) \n\n● 교육내용 ● \n\n물을 이용한 과학실험으로 알아보는 물의 순환 과정 이해 \n\n물순환 교구재 를 이용한 스토리텔링 체험 \n\n깨끗한 물을 닮은 ' 유리 풍경 ' 만들기 \n\n● 유의사항 ● \n\n본 교육은 일회성 프로그램입니다.\n\n교육 예약 시 '1명'은 '1가족'을 의미 합니다. \n\n( 시스템 여건 상 대기자를 받기 위한 조치이므로 양해바랍니다.) \n\n교육 예약 시 '추가항목'란에 교육에 참여하는 가족 (유아+보호자) 인원을 적어주세요. \n\n가족 대상 교육으로 만 5세 이상 유아 동반 시 형제자매 유아도 참여가 가능 합니다.\n\n다만, 공예재료는 가족 당 1세트 씩 제공하오니 양해바랍니다. \n\n보호자는 반드시 함 께 교육에 참여해야 합니다. \n\n4. 주의사항\n▶ 하나의 계정(ID)당 1명만 신청할 수 있습니다. \n\n본 예약에서 '1명'은 '1가족'을 의미합니다. 시스템 여건 상 대기자를 받기 위한 조치이오니 양해바랍니다. \n\n교육에는 1가족은 보호자를 포함하여 최대 4명까지 참석 가능합니다. 교육 예약 시 '추가항목'란에 가족 전체 인원을 기재해주세요. \n\n4명 이상의 인원이 참여해야 할 경우, 다른 보호자의 계정을 이용하시거나 교육생 어린이의 계정을 생성하시어 예약바랍니다. \n\n▶ 예약시 예약 확정 인지, 예약 대기 상태 인지 반드시 확인 후 방문 부탁드립니다.\n\n예약 후에는 카카오톡 내 '서울톡'에서 대기접수 또는 예약 확정 예약 현황을 확인하실 수 있습니다.\n\n▶ 이 교육은 서울하수도과학관 7~9월 주말 교육프로그램 '모두 안녕하수?'와 동일한 내용으로 진행됩니다. \n\n▶ 예약 후 부득이 방문이 어려우신 경우, 수업 참여를 대기하시는 분들을 위하여 반드시 취소 부탁드립니다. \n\n▶ 예약 후 교육 당일 연락 없이 불참 시 *예약 부도*에 해당 합니다.\n\n예약 부도자는 불참한 교육일로부터 60일 간 우리 관 교육프로그램 예약 이용이 불가 합니다.\n\n예약 접수 시 입력하신 연락처로 안내문자가 발송되오니 연락처 오기재에 유의해주세요.\n\n관련 문의는 02-2211-2556으로 연락바랍니다. \n\n▶ 본 교육프로그램은 일회성 교육입니다. \n\n▶ 더욱 많은 교육생이 수업에 참여할 수 있도록 최대 1회까지 참여 가능합니다. \n\n▶ 교육 중 촬영된 사진은 서울하수도과학관 홍보 및 발간물 등의 자료로 활용될 수 있습니다.\n\n▶ 교육 대상 연령이 아닌 경우, 예약하셔도 교육…"
      },
      {
        "serviceId": "S261226122253429435",
        "title": "[연간/6세 이상~성인]서울하수도과학관 2026년 전시해설 프로그램(전시실+재이용수 처리실)",
        "originalCategory": "자연/과학",
        "category": "natureEnvironment",
        "statusText": "접수중",
        "paidType": "무료",
        "targetText": "성인(20세 이상), 어린이(8~13세 ), 유아(6~7세), 청소년(14~19세)",
        "audienceTags": [
          "all",
          "children",
          "teen",
          "adult"
        ],
        "receptionStartAt": "2026-12-27T10:00:00",
        "receptionEndAt": "2027-12-26T15:00:00",
        "useStartAt": "2026-12-26T00:00:00",
        "useEndAt": "2027-12-31T00:00:00",
        "serviceUrl": "https://yeyak.seoul.go.kr/web/reservation/selectReservView.do?rsv_svc_id=S261226122253429435",
        "imageUrl": "https://yeyak.seoul.go.kr/web/common/file/FileDown.do?file_id=17983345013827PI3UN31PWTKF5KR686MJY61A",
        "telephone": "02-2211-2556",
        "detailText": "1. 공공시설 예약서비스 이용시 필수 준수사항\n모든 서비스의 이용은 담당 기관의 규정에 따릅니다. 각 시설의 규정 및 허가조건을 반드시 준수하여야 합니다.\n각 관리기관의 시설물과 부대시설을 이용함에 있어 담당자들과 협의 후 사용합니다.\n각 관리기관의 사고 발생시 서울시청에서는 어떠한 책임도 지지않습니다.\n시설이용료 납부는 각 관리기관에서 규정에 준 합니다.\n본 사이트와 각 관리기관의 규정을 위반할시에는 시설이용 취소 및 시설이용 불허의 조치를 취할 수 있습니다.\n접수시간을 기준으로 브라우저에서 새로고침을 하면 변경된 정보를 볼 수 있습니다.\n2. 시설예약\n비회원일 경우에는 실명 확인을 통하여 사용하실 수 있으며 서울시 통합 회원에 가입 하시게 되면 서울시에서 제공하는 다양하고 많은 혜택을 받으실 수 있습니다.\n3. 상세내용\n서울하수도과학관은 국내 최초 하수도 전문 과학관입니다.\n\n전시해설프로그램은 초등학생 이상이라면 누구나 참여 가능한 상설 교육 프로그램으로\n\n전시해설사와 함께 하수도의 발달과정 및 하수처리 방법 및 미래상을 함께 살펴보는 내용으로 구성되어 있습니다. \n\n* 30명 이상 단체 혹은 통역 동반 외국인 해설이 필요하신 경우는 아래 링크의 서식을 먼저 작성하시어 제출 후 전화 문의 부탁드립니다. \n\n원하시는 내용 및 연락 가능한 번호를 기재 부탁드립니다. (모든 일정의 확정은 상호 협의 후 진행되며 상황에 따라 희망 일정 및 프로그램 진행이 어려울 수 있습니다.) \n\n사전 방문 신청서 바로 가기 (<- 글씨를 클릭하시면 해당 서식으로 이동합니다.)\n\n전화문의: 02-2211-2556 \n\n* 이용안내 \n\nㅇ신청대상: 6세 이상 어린이 ~ 일반 성인 \n\nㅇ운영시간: 매일 화~토 \nㅇ신청인원: 최소 1인 ~ 최대 30인 \nㅇ해설내용\n\n- 초등학생 ~ 성인 : 하수도의 발달과정 및 하수처리 방법 및 미래상 확인(1층 상설전시실) \n\n- 6~7세 어린이 : 2층 어린이전시실 체험 및 애니메이션 시청(2층 어린이전시실) \n\n* 유의사항 \n\nㅇ 상업적 목적을 가지고 운영하는 해설 단체는 본 프로그램을 이용할 수 없습니다.\n\nㅇ 해설 소요시간은 약 40분~45분 내외입니다.\n\nㅇ 1월1일, 설날, 추석 명절 당일, 매주 월요일은 과학관 휴관이며, 공휴일에는 해설 프로그램이 운영되지 않습니다.\n\nㅇ 예약 후 사전 통보 없이 해설 시작 시간 10분이 지나도 도착하지 않을시 자동 예약취소 됩니다.\n\nㅇ 예약 후 사전 통보 없이 참석하지 않으면 예약불량자로 등록되며, 2개월간 하수도과학관의 모든 프로그램 예약이 불가할 수 있습니다. \n\nㅇ 예약 취소는 이용 하루 전까지 마이페이지에서 직접 하실 수 있습니다. 취소 기한이 지난 이후에는 전화주시면 취소 처리 도와드립니다.\n\nㅇ 관람료 : 무료\n\nㅇ 오시는길 : 서울시 성동구 자동차시장 3길 64 중랑물재생센터 서울하수도과학관\n\nㅇ 주차: 최초 30분 무료, 추가 10분당 300원씩 과금 *주차 공간이 협소합니다. 되도록이면 대중교통 이용을 권장합니다. \n\nㅇ 문의 : 02) 2211-2540 (서울하수도과학관 대표번호) \n\n4. 주의사항\n\n1. 전시해설 프로그램은 공휴일 및 기관 내부 행사 등의 특수한 일정이 있는 경우 진행되지 않습니다. 이용에 참고 부탁드립니다.\n\n2. 프로그램 운영 중 촬영된 사진은 과학관 홍보 및 발간물 등의 자료로 활용될 수 있습니다."
      },
      {
        "serviceId": "S261227103333146567",
        "title": "[유아단체]하수야! 어디 가?",
        "originalCategory": "자연/과학",
        "category": "craftMaking",
        "statusText": "접수중",
        "paidType": "무료",
        "targetText": "유아(만 4세~6세 유아 단체)",
        "audienceTags": [
          "children"
        ],
        "receptionStartAt": "2026-12-31T10:00:00",
        "receptionEndAt": "2027-06-22T00:00:00",
        "useStartAt": "2026-12-27T00:00:00",
        "useEndAt": "2027-06-24T00:00:00",
        "serviceUrl": "https://yeyak.seoul.go.kr/web/reservation/selectReservView.do?rsv_svc_id=S261227103333146567",
        "imageUrl": "https://yeyak.seoul.go.kr/web/common/file/FileDown.do?file_id=17983367195915OC25IS2VMH5XQID4VYKPJM30",
        "telephone": "02-2211-2556",
        "detailText": "1. 공공시설 예약서비스 이용시 필수 준수사항\n모든 서비스의 이용은 담당 기관의 규정에 따릅니다. 각 시설의 규정 및 허가조건을 반드시 준수하여야 합니다.\n각 관리기관의 시설물과 부대시설을 이용함에 있어 담당자들과 협의 후 사용합니다.\n각 관리기관의 사고 발생시 서울시청에서는 어떠한 책임도 지지않습니다.\n시설이용료 납부는 각 관리기관에서 규정에 준 합니다.\n본 사이트와 각 관리기관의 규정을 위반할시에는 시설이용 취소 및 시설이용 불허의 조치를 취할 수 있습니다.\n접수시간을 기준으로 브라우저에서 새로고침을 하면 변경된 정보를 볼 수 있습니다.\n2. 시설예약\n비회원일 경우에는 실명 확인을 통하여 사용하실 수 있으며 서울시 통합 회원에 가입 하시게 되면 서울시에서 제공하는 다양하고 많은 혜택을 받으실 수 있습니다.\n3. 상세내용\n\n서울하수도과학관 연간교육프로그램 \n\n하수야! 어디 가? \n\n● 교육 기간 ● \n\n[상반기 : 2027. 1. 12. (화) ~ 6. 24. (목)]\n\n1. 12. ~ 2. 25. 기간 중 \n\n매주 화, 목 오전 10:30~12:10 (100분) \n\n3. 25. ~ 6. 24. 기간 중 \n\n매주 목 오전 10:30~12:10 (100분) \n\n● 교육 대상 ● \n\n만 4~6세 유아 단체\n\n(*2022년 출생 유아부터 참여 가능) \n\n● 교육 인원 ● \n\n최소 15명~ 최대 30명 , 1회 1팀 운영 \n\n● 교육 내용 ● \n\n서울하수도과학관 어린이 체험전 \n\n'하수도야, 고마워!' 전시 관람 \n\n과학관 선생님과 함께\n\n중랑물재생센터의 하수처리과정 탐구 \n\n(활동지 활용, 애니메이션 시청 및 신체활동, 공예활동 등등 ) \n\n● 접수 일정 ● \n\n2026. 12. 31. (목) 오전 10:00 ~ 선착순 접수 \n\n4. 주의사항\n▶ 교육은 현장 대면 방식으로 운영됩니다. \n\n○ \n\n▶ 본 교육은 상반기, 하반기 접수 일정이 다릅니다.\n\n상반기(1~6월)는 2026년 12월 31일 (목) 10:00 부터 선착순으로 접수가 진행되며, 하반기(7~12월) 교육은 6월 중 접수 일정이 안내될 예정입니다. \n\n○ \n\n▶ 기관의 상황에 따라 만들기(꼬물꼬물 종이 미생물 만들기, 물감으로 미생물 만들기 등) 및 체험 프로그램이 변경될 수 있습니다.\n\n○ \n\n▶ 신청 후 취소를 희망하시는 경우 반드시 전화연락 부탁드립니다.\n\n○ \n\n▶ 신청 후 사전 연락 없이 교육 당일 불참 시 *예약 부도*에 해당합니다. \n\n예약 부도 시, 예약불량 기관으로 등록되며 예약 부도한 날로부터 2027년에 운영되는 모든 수업 참여가 제한됩니다. \n\n○ \n\n▶ 예약 접수 시 입력하신 연락처로 안내 연락을 드리고 있으니, 연락처 오기재에 유의해주세요.\n\n기관 견학 담당자 변경 등으로 인한 예약 부도 시의 책임은 예약 접수한 기관에 있습니다.\n\n관련 문의는 02) 2211-2556으로 연락바랍니다.\n\n○ \n\n▶ 본 교육은 일회성 교육이며, 2026년 유아단체 대상 '하수야 어디 가?' 프로그램과 유사한 내용으로 진행됩니다. 예약 시 참고해주세요. \n\n○ \n\n▶ 교육 중 촬영된 사진은 과학관 홍보 및 발간물 등의 자료로 활용될 수 있습니다."
      },
      {
        "serviceId": "S261219145101760960",
        "title": "[주말/토 오전/유아 동반 가족]모두 안녕하수?",
        "originalCategory": "자연/과학",
        "category": "craftMaking",
        "statusText": "접수중",
        "paidType": "무료",
        "targetText": "가족(2021년 이전 출생 유아 동반 가족)",
        "audienceTags": [
          "children",
          "family"
        ],
        "receptionStartAt": "2026-12-30T10:00:00",
        "receptionEndAt": "2027-03-27T00:00:00",
        "useStartAt": "2026-12-19T00:00:00",
        "useEndAt": "2027-03-27T00:00:00",
        "serviceUrl": "https://yeyak.seoul.go.kr/web/reservation/selectReservView.do?rsv_svc_id=S261219145101760960",
        "imageUrl": "https://yeyak.seoul.go.kr/web/common/file/FileDown.do?file_id=1797659664366QUWSESXVLL5LYRRM0N7GYC69H",
        "telephone": "02-2211-2556",
        "detailText": "1. 공공시설 예약서비스 이용시 필수 준수사항\n모든 서비스의 이용은 담당 기관의 규정에 따릅니다. 각 시설의 규정 및 허가조건을 반드시 준수하여야 합니다.\n각 관리기관의 시설물과 부대시설을 이용함에 있어 담당자들과 협의 후 사용합니다.\n각 관리기관의 사고 발생시 서울시청에서는 어떠한 책임도 지지않습니다.\n시설이용료 납부는 각 관리기관에서 규정에 준 합니다.\n본 사이트와 각 관리기관의 규정을 위반할시에는 시설이용 취소 및 시설이용 불허의 조치를 취할 수 있습니다.\n접수시간을 기준으로 브라우저에서 새로고침을 하면 변경된 정보를 볼 수 있습니다.\n2. 시설예약\n비회원일 경우에는 실명 확인을 통하여 사용하실 수 있으며 서울시 통합 회원에 가입 하시게 되면 서울시에서 제공하는 다양하고 많은 혜택을 받으실 수 있습니다.\n3. 상세내용\n\n2027년 서울하수도과학관 \n\n1~3월 주말 교육프로그램 \n\n<모두 안녕하수? > \n\n● 교육일시 ● \n\n2027년 1월 23일 ~ 3월 27일 중 \n\n□ \n\n매주 토 오전 10:30~12:10 (100분) \n\n□ \n\n● 교육대상 ● \n\n□ \n\n2021년 이전 출생 유아 동반 가족 \n\n*보호자 필참! \n\n□ \n\n● 교육인원 ● \n\n□ \n\n1회당 8가족 \n\n(ID 계정당 1명(1가족)만 신청 가능, 8가족 대기 등록 가능 )\n\n* 4명 이상 예약이 필요한 경우,\n\n다른 보호자의 계정 이용하여 예약하세요. \n\n□ \n\n● 교육내용 ● \n\n□ \n\n다양한 과학실험을 통한 물의 순환 이해 \n\n물순환 교구재로 어린이 스토리텔링 체험 \n\n깨끗한 물을 닮은 ' 유리 풍경 ' 만들기 \n\n□ \n\n● 유의사항 ● \n\n□ \n\n본 교육은 일회성 프로그램입니다.\n\n교육 예약 시 '1명'은 '1가족'을 의미 합니다.\n\n( 시스템 여건 상 대기자를 받기위한 조치이므로 양해바랍니다.) \n\n교육 예약 시 '추가항목'란에 교육에 참여하는 가족 (유아+보호자) 인원을 적어주세요. \n\n가족 대상 교육으로 2021년 이전 출생 미취학 아동 동반 시 형제자매 유아도 참여가 가능 합니다.\n\n다만, 공예재료는 가족 당 1세트 씩 제공하오니 양해바랍니다. \n\n또한 보호자가 반드시 교육에 함께 참여해야 합니다. \n\n□ □ □\n\n□ □\n\n□\n\n□\n\n□\n\n□ \n\n□ \n\n4. 주의사항\n▶ 하나의 계정(ID)당 1명만 신청할 수 있습니다. \n\n본 예약에서 '1명'은 '1가족'을 의미합니다. 시스템 여건 상 대기자를 받기 위한 조치이오니 양해바랍니다. \n\n교육에는 1가족은 보호자를 포함하여 최대 4명까지 참석 가능합니다. 교육 예약 시 '추가항목'란에 가족 전체 인원을 기재해주세요. \n\n4명 이상의 인원이 참여해야 할 경우, 다른 보호자의 계정을 이용하시거나 교육생 어린이의 계정을 생성하시어 예약바랍니다. \n\n▶ 예약시 예약 확정 인지, 예약 대기 상태 인지 반드시 확인 후 방문 부탁드립니다.\n\n예약 후에는 카카오톡 내 '서울톡'에서 대기접수 또는 예약 확정 예약 현황을 확인하실 수 있습니다. \n\n▶ 예약 후 부득이 방문이 어려우신 경우, 수업 참여를 대기하시는 분들을 위하여 반드시 취소 부탁드립니다. \n\n▶ 예약 후 교육 당일 연락 없이 불참 시 *예약 부도*에 해당 합니다.\n\n예약 부도자는 불참한 교육일로부터 60일 간 우리 관 교육프로그램 예약 이용이 불가 합니다.\n\n예약 접수 시 입력하신 연락처로 안내문자가 발송되오니 연락처 오기재에 유의해주세요.\n\n관련 문의는 02-2211-2556으로 연락바랍니다. \n\n▶ 본 교육프로그램은 일회성 교육입니다. \n\n▶ 더욱 많은 교육생이 수업에 참여할 수 있도록 최대 1회까지 참여 가능합니다. \n\n▶ 교육 중 촬영된 사진은 서울하수도과학관 홍보 및 발간물 등…"
      },
      {
        "serviceId": "S261219144310844273",
        "title": "[주말/토 오전/초등 3~6학년]내 손 안의 미생물: 미생물 배양하기",
        "originalCategory": "자연/과학",
        "category": "craftMaking",
        "statusText": "접수중",
        "paidType": "무료",
        "targetText": "어린이(2026년 기준 초등3~6학년)",
        "audienceTags": [
          "children",
          "family"
        ],
        "receptionStartAt": "2026-12-30T10:00:00",
        "receptionEndAt": "2027-03-27T00:00:00",
        "useStartAt": "2026-12-19T00:00:00",
        "useEndAt": "2027-03-27T00:00:00",
        "serviceUrl": "https://yeyak.seoul.go.kr/web/reservation/selectReservView.do?rsv_svc_id=S261219144310844273",
        "imageUrl": "https://yeyak.seoul.go.kr/web/common/file/FileDown.do?file_id=17976592078458HEBV2QFSAV0L8DD2OLMQWD2H",
        "telephone": "02-2211-2556",
        "detailText": "1. 공공시설 예약서비스 이용시 필수 준수사항\n모든 서비스의 이용은 담당 기관의 규정에 따릅니다. 각 시설의 규정 및 허가조건을 반드시 준수하여야 합니다.\n각 관리기관의 시설물과 부대시설을 이용함에 있어 담당자들과 협의 후 사용합니다.\n각 관리기관의 사고 발생시 서울시청에서는 어떠한 책임도 지지않습니다.\n시설이용료 납부는 각 관리기관에서 규정에 준 합니다.\n본 사이트와 각 관리기관의 규정을 위반할시에는 시설이용 취소 및 시설이용 불허의 조치를 취할 수 있습니다.\n접수시간을 기준으로 브라우저에서 새로고침을 하면 변경된 정보를 볼 수 있습니다.\n2. 시설예약\n비회원일 경우에는 실명 확인을 통하여 사용하실 수 있으며 서울시 통합 회원에 가입 하시게 되면 서울시에서 제공하는 다양하고 많은 혜택을 받으실 수 있습니다.\n3. 상세내용\n\n2027년 서울하수도과학관 \n\n1~3월 주말 교육프로그램 \n\n<내 손 안의 미생물: 미생물 배양하기 > \n\n● 교육일시 ● \n\n2027년 1월 23일 ~ 3월 27일 중 \n\n매주 토요일 오전 10:00~12:00(120분) \n\n● 교육대상 ● \n\n2026년 기준 초등학생 3~6학년 \n\n● 교육인원 ● \n\n1회당 최대 20명 \n\n(ID 계정당 교육생 1명 신청 가능)\n\n* 2명 이상 예약이 필요한 경우,\n\n다른 보호자의 계정이용 또는 교육생 본인의 계정을 생성하시어 예약해주세요. \n\n● 교육내용 ● \n\n서울하수도과학관 상설전시 관람\n\n하수처리과정을 알아보고,\n\n하수의 정화 과정 속 미생물의 역할 이해하기\n\n미생물의 다양한 특징과 일상 속 이용 사례 찾아보기\n\n내 손 안의 미생물 배양 실험 \n\n● 유의사항 ● \n\n본 교육은 일회성 프로그램입니다.\n\n교육 중 모둠 활동이 포함되어 있으며, 해당 교육 연령이 아닌 경우\n\n교육생 스스로 참여에 어려움을 느낄 수 있습니다.\n\n모두에게 만족도 높은 교육 환경이 제공될 수 있도록\n\n교육 연령을 반드시 준수하여 주시기 바랍니다. \n\n□ \n\n□ \n\n4. 주의사항\n▶ 하나의 계정(ID)당 1명씩 신청할 수 있습니다.\n\n2명 이상 예약이 필요한 보호자께서는 다른 보호자의 계정을 이용하시거나 교육생 본인의 계정을 생성하시어 예약바랍니다. \n\n▶ 예약시 예약 확정 인지, 예약 대기 상태 인지 반드시 확인 후 방문 부탁드립니다.\n\n예약 후에는 카카오톡 내 '서울톡'에서 대기접수 또는 예약 확정 예약 현황을 확인하실 수 있습니다. \n\n▶ 예약 후 부득이 방문이 어려우신 경우, 수업 참여를 대기하시는 분들을 위하여 반드시 취소 부탁드립니다. \n\n▶ 예약 후 교육 당일 연락 없이 불참 시 *예약 부도*에 해당 합니다.\n\n예약 부도자는 불참한 교육일로부터 60일 간 우리 관 교육프로그램 예약 이용이 불가 합니다.\n\n예약 접수 시 입력하신 연락처로 안내문자가 발송되오니 연락처 오기재에 유의해주세요.\n\n관련 문의는 02-2211-2556으로 연락바랍니다. \n\n▶ 본 교육프로그램은 일회성 교육입니다. \n\n▶ 더욱 많은 교육생이 수업에 참여할 수 있도록 최대 1회까지 참여 가능합니다. \n\n▶ 교육 중 촬영된 사진은 서울하수도과학관 홍보 및 발간물 등의 자료로 활용될 수 있습니다.\n\n▶ 교육 대상 연령이 아닌 경우, 예약하셔도 교육 참여가 불가합니다."
      },
      {
        "serviceId": "S261219145739780092",
        "title": "[주말/토 오후/초등 1~3학년]물방울의 변신",
        "originalCategory": "자연/과학",
        "category": "craftMaking",
        "statusText": "접수중",
        "paidType": "무료",
        "targetText": "어린이(2026년 기준 초등1~3학년)",
        "audienceTags": [
          "children",
          "family"
        ],
        "receptionStartAt": "2026-12-30T10:00:00",
        "receptionEndAt": "2027-03-27T09:00:00",
        "useStartAt": "2026-12-19T00:00:00",
        "useEndAt": "2027-03-27T00:00:00",
        "serviceUrl": "https://yeyak.seoul.go.kr/web/reservation/selectReservView.do?rsv_svc_id=S261219145739780092",
        "imageUrl": "https://yeyak.seoul.go.kr/web/common/file/FileDown.do?file_id=1797660019245EXCD607BVIH7RVWOFYZP7VV16",
        "telephone": "02-2211-2556",
        "detailText": "1. 공공시설 예약서비스 이용시 필수 준수사항\n모든 서비스의 이용은 담당 기관의 규정에 따릅니다. 각 시설의 규정 및 허가조건을 반드시 준수하여야 합니다.\n각 관리기관의 시설물과 부대시설을 이용함에 있어 담당자들과 협의 후 사용합니다.\n각 관리기관의 사고 발생시 서울시청에서는 어떠한 책임도 지지않습니다.\n시설이용료 납부는 각 관리기관에서 규정에 준 합니다.\n본 사이트와 각 관리기관의 규정을 위반할시에는 시설이용 취소 및 시설이용 불허의 조치를 취할 수 있습니다.\n접수시간을 기준으로 브라우저에서 새로고침을 하면 변경된 정보를 볼 수 있습니다.\n2. 시설예약\n비회원일 경우에는 실명 확인을 통하여 사용하실 수 있으며 서울시 통합 회원에 가입 하시게 되면 서울시에서 제공하는 다양하고 많은 혜택을 받으실 수 있습니다.\n3. 상세내용\n\n2027년 서울하수도과학관 \n\n1~3월 토요일 교육프로그램 \n\n<물방울의 변신 > \n\n● 교육일시 ● \n\n2027년 1월 23일 ~ 3월 27일 중 \n\n매주 토요일 오후 2:30~4:10(100분) \n\n● 교육대상 ● \n\n초등학생 1~3학년 \n\n● 교육인원 ● \n\n1회당 최대 20명 \n\n(ID 계정당 교육생 1명 신청 가능)\n\n* 2명 이상 예약이 필요한 경우,\n\n다른 보호자의 계정이용 또는 교육생 본인의 계정을 생성하시어 예약해주세요. \n\n● 교육내용 ● \n\n서울하수도과학관 상설전시 관람\n\n어린이 취재기자가 되어 \n\n물의 성질(용해성, 비중, 표면장력)을 실험으로 이해하고,\n\n물방울의 변신 취재하기 미션 \n\n하수처리과정을 알아보고, 깨끗한 물의 순환 중요성 이해하기 \n\n● 유의사항 ● \n\n본 교육은 일회성 프로그램입니다.\n\n교육 중 모둠 활동이 포함되어 있으며, 해당 교육 연령이 아닌 경우\n\n교육생 스스로 참여에 어려움을 느낄 수 있습니다.\n\n모두에게 만족도 높은 교육 환경이 제공될 수 있도록\n\n교육 연령을 반드시 준수하여 주시기 바랍니다. \n\n4. 주의사항\n▶ 하나의 계정(ID)당 1명씩 신청할 수 있습니다.\n\n2명 이상 예약이 필요한 보호자께서는 다른 보호자의 계정을 이용하시거나 교육생 본인의 계정을 생성하시어 예약바랍니다. \n\n▶ 예약시 예약 확정 인지, 예약 대기 상태 인지 반드시 확인 후 방문 부탁드립니다.\n\n예약 후에는 카카오톡 내 '서울톡'에서 대기접수 또는 예약 확정 예약 현황을 확인하실 수 있습니다. \n\n▶ 예약 후 부득이 방문이 어려우신 경우, 수업 참여를 대기하시는 분들을 위하여 반드시 취소 부탁드립니다. \n\n▶ 예약 후 교육 당일 연락 없이 불참 시 *예약 부도*에 해당 합니다.\n\n예약 부도자는 불참한 교육일로부터 60일 간 우리 관 교육프로그램 예약 이용이 불가 합니다.\n\n예약 접수 시 입력하신 연락처로 안내문자가 발송되오니 연락처 오기재에 유의해주세요.\n\n관련 문의는 02-2211-2556으로 연락바랍니다. \n\n▶ 본 교육프로그램은 일회성 교육입니다. \n\n▶ 더욱 많은 교육생이 수업에 참여할 수 있도록 최대 1회까지 참여 가능합니다. \n\n▶ 교육 중 촬영된 사진은 서울하수도과학관 홍보 및 발간물 등의 자료로 활용될 수 있습니다.\n\n▶ 교육 대상 연령이 아닌 경우, 예약하셔도 교육 참여가 불가합니다."
      },
      {
        "serviceId": "S261226124922377273",
        "title": "[현장/초4 이상]하수처리장 견학(70분)",
        "originalCategory": "자연/과학",
        "category": "natureEnvironment",
        "statusText": "접수중",
        "paidType": "무료",
        "targetText": "성인(20세 이상 성인), 어린이(초등 4학년 이상), 청소년(중, 고등학생)",
        "audienceTags": [
          "all",
          "children",
          "teen",
          "adult"
        ],
        "receptionStartAt": "2026-12-27T10:00:00",
        "receptionEndAt": "2027-11-25T14:00:00",
        "useStartAt": "2026-12-26T00:00:00",
        "useEndAt": "2027-11-25T00:00:00",
        "serviceUrl": "https://yeyak.seoul.go.kr/web/reservation/selectReservView.do?rsv_svc_id=S261226124922377273",
        "imageUrl": "https://yeyak.seoul.go.kr/web/common/file/FileDown.do?file_id=1798334617426ULU22J5256IB7LI80DF48JSC7",
        "telephone": "02-2211-2556",
        "detailText": "1. 공공시설 예약서비스 이용시 필수 준수사항\n모든 서비스의 이용은 담당 기관의 규정에 따릅니다. 각 시설의 규정 및 허가조건을 반드시 준수하여야 합니다.\n각 관리기관의 시설물과 부대시설을 이용함에 있어 담당자들과 협의 후 사용합니다.\n각 관리기관의 사고 발생시 서울시청에서는 어떠한 책임도 지지않습니다.\n시설이용료 납부는 각 관리기관에서 규정에 준 합니다.\n본 사이트와 각 관리기관의 규정을 위반할시에는 시설이용 취소 및 시설이용 불허의 조치를 취할 수 있습니다.\n접수시간을 기준으로 브라우저에서 새로고침을 하면 변경된 정보를 볼 수 있습니다.\n2. 시설예약\n비회원일 경우에는 실명 확인을 통하여 사용하실 수 있으며 서울시 통합 회원에 가입 하시게 되면 서울시에서 제공하는 다양하고 많은 혜택을 받으실 수 있습니다.\n3. 상세내용\n\n서울하수도과학관은 국내 최초 하수도 전문 과학관입니다.\n\n<하수처리장 견학> 프로그램은 초등 4학년 이상이라면 누구나 참여 가능한 현장 견학이 포함된 해설 프로그램으로\n\n전시해설사와 함께 서울하수도과학관 전시실 관람 및 하수처리장 견학을 함께 살펴보는 내용으로 구성되어 있습니다. \n\n* 이용안내\n\nㅇ신청대상: 초등 4학년 어린이 ~ 일반 성인 개인 또는 단체 최소 1명~ 최대 30명 \n\nㅇ운영시간: \n\n* 2~7월, 9~11월, 야외 현장의 특성상 기상 이변(폭설, 폭염, 강우, 미세먼지 등)이 있을 경우 축소운영되거나 취소될 수 있습니다. \n\n* 운영 기간 수요일 오전 10시 ~11시 10분 / 목요일 오후 14시 ~15시 10분 (예정)\n\n* 2월 추가 편성 금요일 오후 14시 ~15시 10분 (예정) \n\nㅇ신청인원: 최소 1인 ~ 최대 30인\n\nㅇ해설내용: 하수도의 발달과정 및 하수처리 방법 및 미래상 확인(1층 상설전시실) + 하수처리장 견학\n\n* 통역 동반 외국인 해설이 필요하신 경우는 아래 링크의 서식을 먼저 작성하시어 제출 후 전화 문의 부탁드립니다. \n\n원하시는 내용 및 연락 가능한 번호를 기재 부탁드립니다. (모든 일정의 확정은 상호 협의 후 진행되며 상황에 따라 희망 일정 및 프로그램 진행이 어려울 수 있습니다.) \n\n사전 방문 신청서 바로 가기 (<- 글씨를 클릭하시면 해당 서식으로 이동합니다.) \n\n* 유의사항\n\nㅇ 상업적 목적을 가지고 운영하는 해설 단체는 본 프로그램을 이용할 수 없습니다\n\nㅇ 해설 소요시간은 약 70분~80분 내외입니다\n\nㅇ 1월1일, 설날, 추석 명절 당일, 매주 월요일은 과학관 휴관일이며, 공휴일에는 해설 프로그램이 운영되지 않습니다.\n\nㅇ 해설 이용 연령이 아닌 경우 예약 후 방문하더라도 이용할 수 없습니다. \n\nㅇ 예약 후 사전 통보 없이 해설 시작 시간 10분이 지나도 도착하지 않을시 자동 예약취소 됩니다.\n\nㅇ 예약 후 사전 통보 없이 참석하지 않으면 예약불량자로 등록되며, 60일간 하수도과학관의 모든 프로그램의 이용이 제한됩니다.\n\nㅇ 예약 취소는 해설 1일 전까지 마이페이지에서 직접 하실 수 있습니다\n\nㅇ 전시물 보호 및 관내 질서 유지를 위해 반드시 해설사의 인솔을 받으셔야 합니다\n\nㅇ 관람료 : 무료\n\nㅇ 오시는길 : 서울시 성동구 자동차시장 3길 64 중랑물재생센터 서울하수도과학관\n\nㅇ 문의 : 02) 2211-2540 (서울하수도과학관 대표번호) 4. 주의사항\n1. 해당 프로그램은 개인, 단체 모두 참여 가능합니다.\n\n2. 전시해설 프로그램은 공휴일 및 기관 내부 행사 등의 특수한 일정이 있는 경우 진행되지 않습니다. 이용에 참고 부탁드립니다.\n\n3. 프로그램 운영 중 촬영된 사진은 과학관 홍보 및 발간물 등의 자료로 활용될 수 있습니다."
      },
      {
        "serviceId": "S261219143600504667",
        "title": "[겨울방학특별/수, 금 오후/초등학생]변기 속 사이펀의 원리",
        "originalCategory": "자연/과학",
        "category": "craftMaking",
        "statusText": "예약마감",
        "paidType": "무료",
        "targetText": "어린이(초등학생(2026년도 기준))",
        "audienceTags": [
          "children",
          "family"
        ],
        "receptionStartAt": "2026-12-29T10:00:00",
        "receptionEndAt": "2027-02-05T09:00:00",
        "useStartAt": "2026-12-19T00:00:00",
        "useEndAt": "2027-02-05T00:00:00",
        "serviceUrl": "https://yeyak.seoul.go.kr/web/reservation/selectReservView.do?rsv_svc_id=S261219143600504667",
        "imageUrl": "https://yeyak.seoul.go.kr/web/common/file/FileDown.do?file_id=17976587528399W19VEUBAUJF2LNU5SURA7SRH",
        "telephone": "02-2211-2556",
        "detailText": "1. 공공시설 예약서비스 이용시 필수 준수사항\n모든 서비스의 이용은 담당 기관의 규정에 따릅니다. 각 시설의 규정 및 허가조건을 반드시 준수하여야 합니다.\n각 관리기관의 시설물과 부대시설을 이용함에 있어 담당자들과 협의 후 사용합니다.\n각 관리기관의 사고 발생시 서울시청에서는 어떠한 책임도 지지않습니다.\n시설이용료 납부는 각 관리기관에서 규정에 준 합니다.\n본 사이트와 각 관리기관의 규정을 위반할시에는 시설이용 취소 및 시설이용 불허의 조치를 취할 수 있습니다.\n접수시간을 기준으로 브라우저에서 새로고침을 하면 변경된 정보를 볼 수 있습니다.\n2. 시설예약\n비회원일 경우에는 실명 확인을 통하여 사용하실 수 있으며 서울시 통합 회원에 가입 하시게 되면 서울시에서 제공하는 다양하고 많은 혜택을 받으실 수 있습니다.\n3. 상세내용\n\n2027년 서울하수도과학관 \n\n겨울방학 교육프로그램 \n\n< 변기 속 사이펀의 원리 > \n\n● 교육일시 ● \n\n2027년 1월 13일 ~ 2월 5일 중\n\n매주 수, 금 오후 2:00~4:00(120분) \n\n● 교육대상 ● \n\n*2026년도 기준 초등학생 1~6학년 \n\n● 교육인원 ● \n\n1회당 최대 20명 \n\n(ID 계정당 교육생 1명 신청 가능)\n\n* 2명 이상 예약이 필요한 경우,\n\n다른 보호자의 계정이용 또는 교육생 본인의 계정을 생성하시어 예약해주세요. \n\n● 교육내용 ● \n\n서울하수도과학관 상설전시 관람\n\n변기 속 사이펀의 원리 이해, 하수처리 중 사이펀의 원리 적용 사례 이해\n\n사이펀의 원리를 이용한 실험 \n\n● 접수일정 ● \n\n2026. 12. 29. (화) 오전 10시 ~ 선착순 접수 \n\n● 유의사항 ● \n\n본 교육은 일회성 프로그램입니다.\n\n교육 중 모둠별 실험 활동이 포함되어 있습니다. \n\n교육의 원활한 진행을 위하여 미취학 아동은 교육 참여가 어렵습니다. 양해부탁드립니다. \n\n4. 주의사항\n▶ 하나의 계정(ID)당 1명씩 신청할 수 있습니다.\n\n2명 이상 예약이 필요한 보호자께서는 다른 보호자의 계정을 이용하시거나 교육생 본인의 계정을 생성하시어 예약바랍니다. \n\n▶ 예약시 예약 확정 인지, 예약 대기 상태 인지 반드시 확인 후 방문 부탁드립니다.\n\n예약 후에는 카카오톡 내 '서울톡'에서 대기접수 또는 예약 확정 예약 현황을 확인하실 수 있습니다. \n\n▶ 예약 후 부득이 방문이 어려우신 경우, 수업 참여를 대기하시는 분들을 위하여 반드시 취소 부탁드립니다. \n\n▶ 예약 후 교육 당일 연락 없이 불참 시 *예약 부도*에 해당 합니다.\n\n예약 부도자는 불참한 교육일로부터 60일 간 우리 관 교육프로그램 예약 이용이 불가 합니다.\n\n예약 접수 시 입력하신 연락처로 안내문자가 발송되오니 연락처 오기재에 유의해주세요.\n\n관련 문의는 02-2211-2556으로 연락바랍니다. \n\n▶ 본 교육프로그램은 일회성 교육입니다. \n\n▶ 더욱 많은 교육생이 수업에 참여할 수 있도록 최대 1회까지 참여 가능합니다. \n\n▶ 교육 중 촬영된 사진은 서울하수도과학관 홍보 및 발간물 등의 자료로 활용될 수 있습니다.\n\n▶ 교육 대상 연령이 아닌 경우, 예약하셔도 교육 참여가 불가합니다.\n\n1~3월 주말 교육프로그램은 2025년도 기준을 따르며, 2026년도 기준 1학년은 참여가 어렵습니다."
      },
      {
        "serviceId": "S261219143213377827",
        "title": "[겨울방학특별/수,금 오전/초등학생]하수가 목욕하는 날:하수처리와 활성탄",
        "originalCategory": "자연/과학",
        "category": "craftMaking",
        "statusText": "예약마감",
        "paidType": "무료",
        "targetText": "어린이(초등학생(2026년도 기준))",
        "audienceTags": [
          "children",
          "family"
        ],
        "receptionStartAt": "2026-12-29T10:00:00",
        "receptionEndAt": "2027-02-05T00:00:00",
        "useStartAt": "2026-12-19T00:00:00",
        "useEndAt": "2027-02-05T00:00:00",
        "serviceUrl": "https://yeyak.seoul.go.kr/web/reservation/selectReservView.do?rsv_svc_id=S261219143213377827",
        "imageUrl": "https://yeyak.seoul.go.kr/web/common/file/FileDown.do?file_id=1797658387863BWVCAE0NXGFZX4RXSL56GE3EZ",
        "telephone": "02-2211-2556",
        "detailText": "1. 공공시설 예약서비스 이용시 필수 준수사항\n모든 서비스의 이용은 담당 기관의 규정에 따릅니다. 각 시설의 규정 및 허가조건을 반드시 준수하여야 합니다.\n각 관리기관의 시설물과 부대시설을 이용함에 있어 담당자들과 협의 후 사용합니다.\n각 관리기관의 사고 발생시 서울시청에서는 어떠한 책임도 지지않습니다.\n시설이용료 납부는 각 관리기관에서 규정에 준 합니다.\n본 사이트와 각 관리기관의 규정을 위반할시에는 시설이용 취소 및 시설이용 불허의 조치를 취할 수 있습니다.\n접수시간을 기준으로 브라우저에서 새로고침을 하면 변경된 정보를 볼 수 있습니다.\n2. 시설예약\n비회원일 경우에는 실명 확인을 통하여 사용하실 수 있으며 서울시 통합 회원에 가입 하시게 되면 서울시에서 제공하는 다양하고 많은 혜택을 받으실 수 있습니다.\n3. 상세내용\n\n□\n\n2027년 서울하수도과학관 \n\n겨울방학 특별교육프로그램 \n\n<하수가 목욕하는 날 : 하수처리와 활성탄> \n\n● 교육일시 ● \n\n2027년 1월 13일 ~ 2월 5일 중\n\n매주 수, 금 오전 10:30~ 12:10(100분) \n\n● 교육대상 ● \n\n*2026년도 기준 초등학생 1~6학년 \n\n● 교육인원 ● \n\n1회당 최대 20명 \n\n(ID 계정당 교육생 1명 신청 가능)\n\n* 2명 이상 예약이 필요한 경우,\n\n다른 보호자의 계정이용 또는 교육생 본인의 계정을 생성하시어 예약해주세요. \n\n● 교육내용 ● \n\n서울하수도과학관 상설전시 관람\n\n하수처리 과정 이해 & 하수처리 과정 중 활성탄의 역할 이해\n\n활성탄 활용 콜라 정수 실험 \n\n● 유의사항 ● \n\n교육 중 매우 미세한 입자를 가진 활성탄으로 정수 실험을 진행합니다.\n\n참여자는 가급적 어두운 색상의 옷 을 착용하시고, 어린이용 마스크 지참 을 권장드립니다. \n\n□ □ □\n\n□ □\n\n□\n\n□\n\n□\n\n□ \n\n□ \n\n4. 주의사항\n▶ 하나의 계정(ID)당 1명씩 신청할 수 있습니다.\n\n2명 이상 예약이 필요한 보호자께서는 다른 보호자의 계정을 이용하시거나 교육생 본인의 계정을 생성하시어 예약바랍니다. \n\n▶ 예약시 예약 확정 인지, 예약 대기 상태 인지 반드시 확인 후 방문 부탁드립니다.\n\n예약 후에는 카카오톡 내 '서울톡'에서 대기접수 또는 예약 확정 예약 현황을 확인하실 수 있습니다. \n\n▶ 예약 후 부득이 방문이 어려우신 경우, 수업 참여를 대기하시는 분들을 위하여 반드시 취소 부탁드립니다. \n\n▶ 예약 후 교육 당일 연락 없이 불참 시 *예약 부도*에 해당 합니다.\n\n예약 부도자는 불참한 교육일로부터 60일 간 우리 관 교육프로그램 예약 이용이 불가 합니다.\n\n예약 접수 시 입력하신 연락처로 안내문자가 발송되오니 연락처 오기재에 유의해주세요.\n\n관련 문의는 02-2211-2556으로 연락바랍니다. \n\n▶ 본 교육프로그램은 일회성 교육입니다. \n\n▶ 더욱 많은 교육생이 수업에 참여할 수 있도록 최대 1회까지 참여 가능합니다. \n\n▶ 교육 중 촬영된 사진은 서울하수도과학관 홍보 및 발간물 등의 자료로 활용될 수 있습니다.\n\n▶ 교육 대상 연령이 아닌 경우, 예약하셔도 교육 참여가 불가합니다.\n\n겨울방학교육은 2025년도 기준을 따르며, 현재 입학하지 않은 미취학아동은 참여가 어렵습니다."
      }
    ]
  },
  {
    "id": "seoul-education-a2665b7f",
    "name": "서울백제어린이박물관",
    "fullPlaceName": "서울백제어린이박물관",
    "operationScope": "insideSeoul",
    "district": "송파구",
    "locationLabel": "서울 송파구",
    "primaryCategory": "historyCulture",
    "categoryNames": [
      "historyCulture"
    ],
    "originalCategoryNames": [
      "역사"
    ],
    "longitude": 127.12430724494273,
    "latitude": 37.52386710929202,
    "imageUrl": "https://yeyak.seoul.go.kr/web/common/file/FileDown.do?file_id=17984490820317NYIELRQVTWHGG5QR58G6OU0D",
    "officialUrl": "https://yeyak.seoul.go.kr/web/reservation/selectReservView.do?rsv_svc_id=S261228164819844439",
    "programCount": 2,
    "programs": [
      {
        "serviceId": "S261231151453122502",
        "title": "[서울백제어린이박물관] 어린이 양육자 대상 겨울방학 교육2 ＂뚝딱뚝딱! 옛날 마을 탐험: 신석기부터 백제까지＂",
        "originalCategory": "역사",
        "category": "historyCulture",
        "statusText": "안내중",
        "paidType": "무료",
        "targetText": "어린이(초등 1-3학년 어린이(2026년 기준))",
        "audienceTags": [
          "children"
        ],
        "receptionStartAt": "2027-01-05T10:00:00",
        "receptionEndAt": "2027-01-14T08:00:00",
        "useStartAt": "2026-12-31T00:00:00",
        "useEndAt": "2027-02-28T00:00:00",
        "serviceUrl": "https://yeyak.seoul.go.kr/web/reservation/selectReservView.do?rsv_svc_id=S261231151453122502",
        "imageUrl": "https://yeyak.seoul.go.kr/web/common/file/FileDown.do?file_id=17986976925920UVHROA1FUALNYIPDO6IE5JQ6",
        "telephone": "02-2152-5899/5895/5889",
        "detailText": "1. 공공시설 예약서비스 이용시 필수 준수사항\n모든 서비스의 이용은 담당 기관의 규정에 따릅니다. 각 시설의 규정 및 허가조건을 반드시 준수하여야 합니다.\n각 관리기관의 시설물과 부대시설을 이용함에 있어 담당자들과 협의 후 사용합니다.\n각 관리기관의 사고 발생시 서울시청에서는 어떠한 책임도 지지않습니다.\n시설이용료 납부는 각 관리기관에서 규정에 준 합니다.\n본 사이트와 각 관리기관의 규정을 위반할시에는 시설이용 취소 및 시설이용 불허의 조치를 취할 수 있습니다.\n접수시간을 기준으로 브라우저에서 새로고침을 하면 변경된 정보를 볼 수 있습니다.\n2. 시설예약\n비회원일 경우에는 실명 확인을 통하여 사용하실 수 있으며 서울시 통합 회원에 가입 하시게 되면 서울시에서 제공하는 다양하고 많은 혜택을 받으실 수 있습니다.\n3. 상세내용\n[모집안내] 뚝딱뚝딱! 옛날 마을 탐험: 신석기부터 백제까지 \n\n한성백제박물관 부속시설인 서울백제어린이박물관에서 1월 19일(화)부터 22일(금)까지 초등 1~3학년 어린이 대상 으로 \"뚝딱뚝딱! 옛날 마을 참험: 신석기부터 백제까지\"를 운영합니다. \n\n본 교육은 신석기, 청동기, 철기(백제) 사람들의 생활에 대해 시청각 교육과 전시실 활동을 통해 알아보고, 시대별 특징과 대표 유물을 탐색한 뒤, 배운 내용을 바탕으로 옛날 마을 조명을 만들어 볼 수 있게 구성된 교육입니다. \n\n역사 흐름에 대해 알아볼 수 있는 교육에 초등 1~3.학년 어린이의 많은 관심과 참여 부탁드립니다. \n\n1) 교육개요 \n\n○교육이름: \"뚝딱뚝딱! 옛날 마을 탐험: 신석기부터 백제까지\" \n\n○교육대상: 회차별 초등 1~3학년 어린이 24명, 대기 10명 \n\n※2026년 기준 학년으로 신청해주세요. \n\n○모집일정: 27.1.5.(화) 오전 10:00 ~ 1.14.(목) 오전 8:00 \n\n○교육일정: 27.1.19.(화)~1.22.(금) 오전 10:00~11:30, 오후 1:30~3:00 \n\n○모집방법: 서울시공공서비스예약 선착순 접수 \n\n○교육주제: 신석기부터 백제까지 시간에 따라 달라지는 옛날 사람들의 생활 \n\n○교육장소: 서울백제어린이박물관 교육실, 전시실\n\n○수 강 료: 없음.\n\n○준 비 물: 별도의 준비물 없음.\n\n2) 교육일정 및 내용 \n\n3) 문의처 \n\n○서울백제어린이박물관 학예연구실: 02-2152-5899/5889/5900\n\n○서울백제어린이박물관 누리집(홈페이지): http://baekjemuseum.go.kr/dreamvillage \n4. 주의사항\n▶ (2026 년 기준 ) 초등 1~3 학년 어린이 대상 교육입니다 . \n\n▶ 1 시간 30 분 동안 참여가 가능한 어린이만 신청 가능합니다 . \n\n▶ 2 번 이상 당일 취소 및 무단 결석 시 향후 진행되는 교육 및 행사 참여에 불이익이 있을 수 있습니다 . \n\n▶ 당일 교육 취소는 어렵습니다 . 교육 확정 후 일정에 변동이 생기면 늦어도 2 일 전까지 미리 알려주어 다른 참여자에게 기회가 가도록 배려해 주시기 바랍니다 . \n\n( 서울백제어린이박물관 학예연구실 02-2152-5899/5889/5900) \n\n▶ 교육의 임의 양도는 인정되지 않습니다 . \n\n▶ 교육 참여 시 초상권 활용에 동의한 것으로 간주하여 교육 중 촬영한 동영상과 사진은 누리집 , SNS, 블로그 , 홍보기사 , 발간물 등에 활용될 수 있습니다 ."
      },
      {
        "serviceId": "S261228164819844439",
        "title": "[서울백제어린이박물관] 어린이 동반 가족 대상  겨울방학 교육1 ＂쿵쿵! 매머드와 함께 떠나는 구석기 시간 여행＂",
        "originalCategory": "역사",
        "category": "historyCulture",
        "statusText": "예약마감",
        "paidType": "무료",
        "targetText": "가족(초등 1-3학년 어린이 동반 가족)",
        "audienceTags": [
          "children",
          "family"
        ],
        "receptionStartAt": "2026-12-29T10:00:00",
        "receptionEndAt": "2027-01-08T08:00:00",
        "useStartAt": "2026-12-28T00:00:00",
        "useEndAt": "2027-02-28T00:00:00",
        "serviceUrl": "https://yeyak.seoul.go.kr/web/reservation/selectReservView.do?rsv_svc_id=S261228164819844439",
        "imageUrl": "https://yeyak.seoul.go.kr/web/common/file/FileDown.do?file_id=17984490820317NYIELRQVTWHGG5QR58G6OU0D",
        "telephone": "02-2152-5899/5899/5900",
        "detailText": "1. 공공시설 예약서비스 이용시 필수 준수사항\n모든 서비스의 이용은 담당 기관의 규정에 따릅니다. 각 시설의 규정 및 허가조건을 반드시 준수하여야 합니다.\n각 관리기관의 시설물과 부대시설을 이용함에 있어 담당자들과 협의 후 사용합니다.\n각 관리기관의 사고 발생시 서울시청에서는 어떠한 책임도 지지않습니다.\n시설이용료 납부는 각 관리기관에서 규정에 준 합니다.\n본 사이트와 각 관리기관의 규정을 위반할시에는 시설이용 취소 및 시설이용 불허의 조치를 취할 수 있습니다.\n접수시간을 기준으로 브라우저에서 새로고침을 하면 변경된 정보를 볼 수 있습니다.\n2. 시설예약\n비회원일 경우에는 실명 확인을 통하여 사용하실 수 있으며 서울시 통합 회원에 가입 하시게 되면 서울시에서 제공하는 다양하고 많은 혜택을 받으실 수 있습니다.\n3. 상세내용\n[모집안내] 쿵쿵! 매머드와 함께 떠나는 구석기 시간 여행 \n\n한성백제박물관 부속시설인 서울백제어린이박물관에서 1월 12일(화)부터 15일(금)까지 초등 1~3학년 어린이 동반 가족 대상으로 특별전 연계 교육 \"매머드와 함께 떠나는 구석기 시간 여행\"을 운영합니다. \n\n\"매머드와 함께 떠나는 구석기 시간 여행\"은 매머드가 살았던 시대와 환경, 구석기 사람들의 생활에 대해 알아볼 수 있는 교육입니다. 시청각 교육과 전시실 활동을 통해 매머드와 빙하기, 구석기에 대해 탐색한 뒤, 매머드 종이 퍼즐을 조립하고, 클레이와 모형을 활용하여 매머드가 살았던 환경과 구석기 시대 사람들의 생활모습을 꾸며보는 체험활동으로 구성했습니다. \n\n초등 1~3학년 어린이 동반가족의 많은 관심과 참여 부탁드립니다. \n\n1) 교육개요 \n\n○교육이름: \"쿵쿵! 매머드와 함께 떠나는 구석기 시간 여행\" \n\n○교육대상: (2026년 기준)초등 1~3학년 어린이 동반 10가족 (가족별 2~4명, 보호자 1명 이상 포함) , 대기 5가족\n\n※ 대기 가족은 취소 가족이 발생할 경우에 교육 참여 가능 \n\n○모집일정: 26.12.29.(화) 오전 10:00~27.1.8.(금) 오전 8:00 \n\n○교육일정: 27.1.12.(화)~1.15.(금) 오전 10:00~11:30, 오후 1:30~3:00 \n\n○모집방법: 서울시공공서비스예약 선착순 접수 \n\n○교육주제: 매머드가 살았던 시대와 환경을 살펴보고, 옛날(구석기) 사람들의 먹거리와 도구, 생활모습 탐색\n\n○교육장소: 서울백제어린이박물관 교육실, 전시실\n\n○수 강 료: 없음.\n\n○준 비 물: 별도의 준비물 없음. \n\n2) 교육일정 및 내용 \n\n3) 문의처 \n\n○서울백제어린이박물관 학예연구실: 02-2152-5899/5889/5900\n\n○서울백제어린이박물관 누리집(홈페이지): http://baekjemuseum.go.kr/dreamvillage \n\n4. 주의사항\n▶ (2026 년 기준 ) 초등 1~3 학년 어린이 동반 가족 대상 교육입니다 . \n\n▶ 1 시간 30 분 동안 참여가 가능한 가족만 신청 가능합니다 . \n\n▶ 교육 키트는 가족당 1 개만 제공됩니다 . \n\n▶ 2 번 이상 당일 취소 및 무단 결석 시 향후 진행되는 교육 및 행사 참여에 불이익이 있을 수 있습니다 . \n\n▶ 당일 교육 취소는 어렵습니다 . 교육 확정 후 일정에 변동이 생기면 늦어도 2 일 전까지 미리 알려주어 다른 참여자에게 기회가 가도록 배려해 주시기 바랍니다 . \n\n( 서울백제어린이박물관 학예연구실 02-2152-5899/5889/5900) \n\n▶ 교육의 임의 양도는 인정되지 않습니다 . \n\n▶ 교육 참여 시 초상권 활용에 동의한 것으로 간주하여 교육 중 촬영한 동영상과 사진은 누리집 , SNS, 블로그 , 홍보기사 , 발간물 등에 활용될 수 있습니다 ."
      }
    ]
  },
  {
    "id": "seoul-education-db5c71b3",
    "name": "송파구청",
    "fullPlaceName": "송파구청",
    "operationScope": "insideSeoul",
    "district": "송파구",
    "locationLabel": "서울 송파구",
    "primaryCategory": "historyCulture",
    "categoryNames": [
      "historyCulture"
    ],
    "originalCategoryNames": [
      "역사"
    ],
    "longitude": 127.10585873800203,
    "latitude": 37.51447565189202,
    "imageUrl": "https://yeyak.seoul.go.kr/web/common/file/FileDown.do?file_id=1717739761181BC7P6ULR2ZSUU3849W9623RZI",
    "officialUrl": "https://yeyak.seoul.go.kr/web/reservation/selectReservView.do?rsv_svc_id=S240607144250707220",
    "programCount": 5,
    "programs": [
      {
        "serviceId": "S251113145022939566",
        "title": "송파문화관광 해설(루미나리에 호수길)",
        "originalCategory": "역사",
        "category": "historyCulture",
        "statusText": "접수중",
        "paidType": "무료",
        "targetText": "제한없음(초등6학년까지 보호자 동반 필수)",
        "audienceTags": [
          "children",
          "family"
        ],
        "receptionStartAt": "2025-11-17T00:01:00",
        "receptionEndAt": "2027-03-07T23:59:00",
        "useStartAt": "2025-11-17T00:00:00",
        "useEndAt": "2027-03-07T00:00:00",
        "serviceUrl": "https://yeyak.seoul.go.kr/web/reservation/selectReservView.do?rsv_svc_id=S251113145022939566",
        "imageUrl": "https://yeyak.seoul.go.kr/web/common/file/FileDown.do?file_id=1763013087863RCZZJQVXVTB6MTA36YBNIGD17",
        "telephone": "02-2147-2110",
        "detailText": "1. 공공시설 예약서비스 이용시 필수 준수사항\n모든 서비스의 이용은 담당 기관의 규정에 따릅니다. 각 시설의 규정 및 허가조건을 반드시 준수하여야 합니다.\n각 관리기관의 시설물과 부대시설을 이용함에 있어 담당자들과 협의 후 사용합니다.\n각 관리기관의 사고 발생시 서울시청에서는 어떠한 책임도 지지않습니다.\n시설이용료 납부는 각 관리기관에서 규정에 준 합니다.\n본 사이트와 각 관리기관의 규정을 위반할시에는 시설이용 취소 및 시설이용 불허의 조치를 취할 수 있습니다.\n접수시간을 기준으로 브라우저에서 새로고침을 하면 변경된 정보를 볼 수 있습니다.\n2. 시설예약\n비회원일 경우에는 실명 확인을 통하여 사용하실 수 있으며 서울시 통합 회원에 가입 하시게 되면 서울시에서 제공하는 다양하고 많은 혜택을 받으실 수 있습니다.\n3. 상세내용\n\n송파문화관광 해설 ( 루미나리에 호수길 ) \n\n■ 운영코스 : 루미나리에 호수길 ( 거리 2.5km) \n\n- 만남 장소 : 잠실역 11번출구 앞 롯데월드몰 \n\n- 주요 코스 : 잠실역 11번출구 &rarr; 송파관광정보센터 &rarr; 삼전도비 &rarr; 석촌호수 포토존 &rarr; 왕명석 &middot; 기마상 &rarr; 석촌호수 카페거리 \n\n&rarr; 더 스피어 &rarr; 송파나루터 및 송리단길 &rarr; 더 갤러리 호수 &rarr; 루미나리에 메인게이트 \n\n- 소요 시간 : 2시간 내외 \n\n※ 코스 세부 일정은 사정에 따라 변경될 수 있습니다 . \n\n■ 운영일시 : 매일 17시 ~ 19시 ( 해설 시간은 해설사와 협의 시 변경 가능 ) \n\n※ 매주 월요일 휴무 \n\n■ 예약 방법 : 일주일 전 온라인 예약 ( 서울시공공서비스예약 홈페이지 ) \n\n* 해설 6 인 미만 예약 시 다른 참가자와 함께 해설프로그램을 진행할 수 있으며 , 예약 없이 당일 현장 참여시 예약인원에 따라 참여가 불가할 수 있음 . \n\n* 해설 예약 확정 및 해설사 배정 시 문자메시지로 안내 \n\n■ 신청대상 : 제한 없음 ( 단 , 초등 6 학년까지 보호자 동반 필수 ) \n\n■ 신청인원 : 20 명 이내 \n\n■ 문의연락 : 송파구청 관광진흥과 ☎ 02-2147-2110 \n\n4. 주의사항\n※ 해설 7일 전까지 신청자가 2인 미만일 경우 해설이 취소될 수 있습니다. (취소될 경우 문자메시지로 안내) \n\n※ 해설프로그램 시작 시각보다 10 분 이상 늦게 도착 시 해설 참여 불가합니다 . 원활한 진행을 위해 시간 엄수 바랍니다 . \n\n※ 해설 진행 시 발생하는 안전사고에 대한 책임은 탐방객에게 있습니다 . \n\n※ 미세먼지경보와 호우경보 발령 시 해설프로그램 운영은 취소됩니다 . \n\n※ 사전취소 없이 당일 노쇼 시 향후 예약이 제한될 수 있습니다."
      },
      {
        "serviceId": "S240607145943269835",
        "title": "송파문화관광 해설(몽촌토성길)",
        "originalCategory": "역사",
        "category": "historyCulture",
        "statusText": "접수중",
        "paidType": "무료",
        "targetText": "제한없음(초등6학년까지 보호자 동반 필수)",
        "audienceTags": [
          "children",
          "family"
        ],
        "receptionStartAt": "2024-06-07T00:01:00",
        "receptionEndAt": "2027-12-31T00:00:00",
        "useStartAt": "2024-06-07T00:00:00",
        "useEndAt": "2027-12-31T00:00:00",
        "serviceUrl": "https://yeyak.seoul.go.kr/web/reservation/selectReservView.do?rsv_svc_id=S240607145943269835",
        "imageUrl": "https://yeyak.seoul.go.kr/web/common/file/FileDown.do?file_id=1717740460082DQZ2I7HIZ8LIOIUSZU1VP0RO7",
        "telephone": "02-2147-2110",
        "detailText": "1. 공공시설 예약서비스 이용시 필수 준수사항\n모든 서비스의 이용은 담당 기관의 규정에 따릅니다. 각 시설의 규정 및 허가조건을 반드시 준수하여야 합니다.\n각 관리기관의 시설물과 부대시설을 이용함에 있어 담당자들과 협의 후 사용합니다.\n각 관리기관의 사고 발생시 서울시청에서는 어떠한 책임도 지지않습니다.\n시설이용료 납부는 각 관리기관에서 규정에 준 합니다.\n본 사이트와 각 관리기관의 규정을 위반할시에는 시설이용 취소 및 시설이용 불허의 조치를 취할 수 있습니다.\n접수시간을 기준으로 브라우저에서 새로고침을 하면 변경된 정보를 볼 수 있습니다.\n2. 시설예약\n비회원일 경우에는 실명 확인을 통하여 사용하실 수 있으며 서울시 통합 회원에 가입 하시게 되면 서울시에서 제공하는 다양하고 많은 혜택을 받으실 수 있습니다.\n3. 상세내용\n\n송파문화관광 해설 ( 몽촌토성길 ) \n\n■ 운영코스 : 몽촌토성길 ( 거리 1.7km) \n\n- 만남 장소 : 세계 평화의 문 아래 평화의 성화 앞 \n\n- 주요 코스 : [ 방이맛골 ] &rarr; 평화의 문 &rarr; 곰말다리 &rarr; 망월봉 &rarr; 발굴 현장 ( 외부 관람 ) &rarr; 백제집자리전시관 \n\n- 소요 시간 : 2 시간 내외 \n\n※ 백제집자리전시관은 2027 년 7 월까지 임시 휴관으로 내부 관람은 불가하며 , 백제집자리전시관에 도착하여 해설을 마칩니다 . \n\n※ [ 방이맛골 ] 은 해설사의 안내 해설로 갈음합니다 . \n\n※ 코스 세부 일정은 사정에 따라 변경될 수 있습니다 . \n\n■ 운영일시 : 월요일 ~ 일요일 10 시 , 15 시 ( 해설 시간은 해설사와 협의 시 변경 가능 ) \n\n■ 예약 방법 : 일주일 전 온라인 예약 ( 서울시공공서비스예약 홈페이지 ) \n\n* 해설 10 인 미만 예약 시 다른 참가자와 함께 해설프로그램을 진행할 수 있으며 , 예약 없이 당일 현장 참여시 예약인원에 따라 참여가 불가할 수 있음 . \n\n* 해설 예약 확정 및 해설사 배정 시 문자메시지로 안내 \n\n■ 신청대상 : 제한 없음 ( 단 , 초등 6 학년까지 보호자 동반 필수 ) \n\n■ 신청인원 : 20 명 이내 \n\n■ 문의연락 : 송파구청 관광진흥과 ☎ 02-2147-2110 \n\n4. 주의사항\n※ 해설 7일 전까지 신청자가 2인 미만일 경우 해설이 취소될 수 있습니다. (취소될 경우 문자메시지로 안내)\n\n※ 해설프로그램 시작 시각보다 10 분 이상 늦게 도착 시 해설 참여 불가합니다 . 원활한 진행을 위해 시간 엄수 바랍니다 . \n\n※ 해설 진행 시 발생하는 안전사고에 대한 책임은 탐방객에게 있습니다 . \n\n※ 미세먼지경보와 호우경보 발령 시 해설프로그램 운영은 취소됩니다 . \n\n※ 사전취소 없이 당일 노쇼 시 향후 예약이 제한될 수 있습니다."
      },
      {
        "serviceId": "S240607152152531185",
        "title": "송파문화관광 해설(석촌동고분군길)",
        "originalCategory": "역사",
        "category": "historyCulture",
        "statusText": "접수중",
        "paidType": "무료",
        "targetText": "제한없음(초등6학년까지 보호자 동반 필수)",
        "audienceTags": [
          "children",
          "family"
        ],
        "receptionStartAt": "2024-06-07T00:01:00",
        "receptionEndAt": "2027-12-31T00:02:00",
        "useStartAt": "2024-06-07T00:00:00",
        "useEndAt": "2027-12-31T00:00:00",
        "serviceUrl": "https://yeyak.seoul.go.kr/web/reservation/selectReservView.do?rsv_svc_id=S240607152152531185",
        "imageUrl": "https://yeyak.seoul.go.kr/web/common/file/FileDown.do?file_id=1717742238665RFKPCSL37HD2PGISFH7R9QTBT",
        "telephone": "02-2147-2110",
        "detailText": "1. 공공시설 예약서비스 이용시 필수 준수사항\n모든 서비스의 이용은 담당 기관의 규정에 따릅니다. 각 시설의 규정 및 허가조건을 반드시 준수하여야 합니다.\n각 관리기관의 시설물과 부대시설을 이용함에 있어 담당자들과 협의 후 사용합니다.\n각 관리기관의 사고 발생시 서울시청에서는 어떠한 책임도 지지않습니다.\n시설이용료 납부는 각 관리기관에서 규정에 준 합니다.\n본 사이트와 각 관리기관의 규정을 위반할시에는 시설이용 취소 및 시설이용 불허의 조치를 취할 수 있습니다.\n접수시간을 기준으로 브라우저에서 새로고침을 하면 변경된 정보를 볼 수 있습니다.\n2. 시설예약\n비회원일 경우에는 실명 확인을 통하여 사용하실 수 있으며 서울시 통합 회원에 가입 하시게 되면 서울시에서 제공하는 다양하고 많은 혜택을 받으실 수 있습니다.\n3. 상세내용\n\n송파문화관광 해설 프로그램 ( 석촌동고분군길) \n\n■ 운영코스 : 석촌동고분군길 ( 거리 2km) \n\n- 만남 장소 : 잠실역 11 번 출구 앞 \n\n- 주요 코스 : 롯데월드몰 외부광장 &rarr; 서울 삼전도비 &rarr; The Sphere &rarr; 석촌호수 카페거리 &rarr; 왕명석 / 기마상 &rarr; 석촌동 고분군 &rarr; [ 송파책박물관 ] &rarr; [ 석촌시장 ] \n\n- 소요 시간 : 2 시간 내외 \n\n※ [ 송파책박물관 ], [ 석촌시장 ] 은 해설사의 안내 해설로 갈음합니다 . \n\n※ 코스 세부 일정은 사정에 따라 변경될 수 있습니다 . \n\n■ 운영일시 : 월요일 ~ 일요일 10 시 , 15 시 ( 해설 시간은 해설사와 협의 시 변경 가능 ) \n\n■ 예약 방법 : 일주일 전 온라인 예약 ( 서울시공공서비스예약 홈페이지 ) \n\n* 해설 10 인 미만 예약 시 다른 참가자와 함께 해설프로그램을 진행할 수 있으며 , 예약 없이 당일 현장 참여시 예약인원에 따라 참여가 불가할 수 있음 . \n\n* 해설 예약 확정 및 해설사 배정 시 문자메시지로 안내 \n\n■ 신청대상 : 제한 없음 ( 단 , 초등 6 학년까지 보호자 동반 필수 ) \n\n■ 신청인원 : 20 명 이내 \n\n■ 문의연락 : 송파구청 관광진흥과 ☎ 02-2147-2110 \n\n4. 주의사항\n※ 해설 7일 전까지 신청자가 2인 미만일 경우 해설이 취소될 수 있습니다. (취소될 경우 문자메시지로 안내)\n\n※ 해설프로그램 시작 시간보다 10 분 이상 늦게 도착 시 해설 참여 불가합니다 . 원활한 진행을 위해 시간 엄수 바랍니다 . \n\n※ 해설 진행 시 발생하는 안전사고에 대한 책임은 탐방객에게 있습니다 . \n\n※ 미세먼지경보와 호우경보 발령 시 해설프로그램 운영은 취소됩니다 . \n\n※ 사전취소 없이 당일 노쇼 시 향후 예약이 제한될 수 있습니다."
      },
      {
        "serviceId": "S240607144250707220",
        "title": "송파문화관광 해설(풍납동토성길)",
        "originalCategory": "역사",
        "category": "historyCulture",
        "statusText": "접수중",
        "paidType": "무료",
        "targetText": "제한없음(초등6학년까지 보호자 동반 필수)",
        "audienceTags": [
          "children",
          "family"
        ],
        "receptionStartAt": "2024-06-07T00:01:00",
        "receptionEndAt": "2027-12-31T00:02:00",
        "useStartAt": "2024-06-07T00:00:00",
        "useEndAt": "2027-12-31T00:00:00",
        "serviceUrl": "https://yeyak.seoul.go.kr/web/reservation/selectReservView.do?rsv_svc_id=S240607144250707220",
        "imageUrl": "https://yeyak.seoul.go.kr/web/common/file/FileDown.do?file_id=1717739761181BC7P6ULR2ZSUU3849W9623RZI",
        "telephone": "02-2147-2110",
        "detailText": "1. 공공시설 예약서비스 이용시 필수 준수사항\n모든 서비스의 이용은 담당 기관의 규정에 따릅니다. 각 시설의 규정 및 허가조건을 반드시 준수하여야 합니다.\n각 관리기관의 시설물과 부대시설을 이용함에 있어 담당자들과 협의 후 사용합니다.\n각 관리기관의 사고 발생시 서울시청에서는 어떠한 책임도 지지않습니다.\n시설이용료 납부는 각 관리기관에서 규정에 준 합니다.\n본 사이트와 각 관리기관의 규정을 위반할시에는 시설이용 취소 및 시설이용 불허의 조치를 취할 수 있습니다.\n접수시간을 기준으로 브라우저에서 새로고침을 하면 변경된 정보를 볼 수 있습니다.\n2. 시설예약\n비회원일 경우에는 실명 확인을 통하여 사용하실 수 있으며 서울시 통합 회원에 가입 하시게 되면 서울시에서 제공하는 다양하고 많은 혜택을 받으실 수 있습니다.\n3. 상세내용\n\n송파문화관광 해설 ( 풍납동토성길 ) \n\n■ 운영코스 : 풍납동토성길 ( 거리 2.6km) \n\n- 만남 장소 : 풍납 근린공원 빨간 풍차 앞 ( 천호역 10 번 출구에서 직진 50m) \n\n- 주요 코스 : 풍납 근린공원 &rarr; 풍납시장 &rarr; 경당 역사공원 &rarr; 풍납 백제문화공원 &rarr; 풍납동토성 동성벽 &rarr; 백제 우물 &rarr; 동성벽공원 \n\n- 소요 시간 : 2 시간 내외 \n\n※ 코스 세부 일정은 사정에 따라 변경될 수 있습니다 . \n\n■ 운영일시 : 월요일 ~ 일요일 10 시 , 15 시 ( 해설 시간은 해설사와 협의 시 변경 가능 ) \n\n■ 예약 방법 : 일주일 전 온라인 예약 ( 서울시공공서비스예약 홈페이지 ) \n\n* 해설 10 인 미만 예약 시 다른 참가자와 함께 해설프로그램을 진행할 수 있으며 , 예약 없이 당일 현장 참여시 예약인원에 따라 참여가 불가할 수 있음 . \n\n* 해설 예약 확정 및 해설사 배정 시 문자메시지로 안내 \n\n■ 신청대상 : 제한 없음 ( 단 , 초등 6 학년까지 보호자 동반 필수 ) \n\n■ 신청인원 : 20 명 이내 \n\n■ 문의연락 : 송파구청 관광진흥과 ☎ 02-2147-2110 \n\n4. 주의사항\n※ 해설 7일 전까지 신청자가 2인 미만일 경우 해설이 취소될 수 있습니다. (취소될 경우 문자메시지로 안내) \n\n※ 해설프로그램 시작 시각보다 10 분 이상 늦게 도착 시 해설 참여 불가합니다 . 원활한 진행을 위해 시간 엄수 바랍니다 . \n\n※ 해설 진행 시 발생하는 안전사고에 대한 책임은 탐방객에게 있습니다 . \n\n※ 미세먼지경보와 호우경보 발령 시 해설프로그램 운영은 취소됩니다 . \n\n※ 사전취소 없이 당일 노쇼 시 향후 예약이 제한될 수 있습니다."
      },
      {
        "serviceId": "S240607151203731220",
        "title": "송파문화관광 해설(한성백제박물관길)",
        "originalCategory": "역사",
        "category": "historyCulture",
        "statusText": "접수중",
        "paidType": "무료",
        "targetText": "제한없음(초등6학년까지 보호자 동반 필수)",
        "audienceTags": [
          "children",
          "family"
        ],
        "receptionStartAt": "2024-06-07T00:01:00",
        "receptionEndAt": "2027-12-31T00:02:00",
        "useStartAt": "2024-06-07T00:00:00",
        "useEndAt": "2027-12-31T00:00:00",
        "serviceUrl": "https://yeyak.seoul.go.kr/web/reservation/selectReservView.do?rsv_svc_id=S240607151203731220",
        "imageUrl": "https://yeyak.seoul.go.kr/web/common/file/FileDown.do?file_id=1717741113322Q425Q8DXLRR7Q9N5NEB4ISAW1",
        "telephone": "02-2147-2110",
        "detailText": "1. 공공시설 예약서비스 이용시 필수 준수사항\n모든 서비스의 이용은 담당 기관의 규정에 따릅니다. 각 시설의 규정 및 허가조건을 반드시 준수하여야 합니다.\n각 관리기관의 시설물과 부대시설을 이용함에 있어 담당자들과 협의 후 사용합니다.\n각 관리기관의 사고 발생시 서울시청에서는 어떠한 책임도 지지않습니다.\n시설이용료 납부는 각 관리기관에서 규정에 준 합니다.\n본 사이트와 각 관리기관의 규정을 위반할시에는 시설이용 취소 및 시설이용 불허의 조치를 취할 수 있습니다.\n접수시간을 기준으로 브라우저에서 새로고침을 하면 변경된 정보를 볼 수 있습니다.\n2. 시설예약\n비회원일 경우에는 실명 확인을 통하여 사용하실 수 있으며 서울시 통합 회원에 가입 하시게 되면 서울시에서 제공하는 다양하고 많은 혜택을 받으실 수 있습니다.\n3. 상세내용\n\n송파문화관광 해설 ( 한성백제박물관길) \n\n■ 운영코스 : 한성백제박물관길 ( 거리 1.5 km) \n\n- 만남 장소 : 한성백제박물관 앞 ( 올림픽공원 내 ) \n\n- 주요 코스 : 한성백제박물관 &rarr; 방이시장 &rarr; 방이동고분군 \n\n- 소요 시간 : 2 시간 내외 \n\n※ 박물관 운영 상황에 따라 내부 관람이 제한될 수 있습니다 . \n\n※ 코스 세부 일정은 사정에 따라 변경될 수 있습니다 . \n\n■ 운영일시 : 화요일 ~ 일요일 10시, 15시 (해설 시간은 해설사와 협의 시 변경 가능) \n\n※ 매주 월요일 휴무 \n\n■ 예약 방법 : 일주일 전 온라인 예약 ( 서울시공공서비스예약 홈페이지 ) \n\n* 해설 10 인 미만 예약 시 다른 참가자와 함께 해설프로그램을 진행할 수 있으며 , 예약 없이 당일 현장 참여시 예약인원에 따라 참여가 불가할 수 있음 . \n\n* 해설 예약 확정 및 해설사 배정 시 문자메시지로 안내 \n\n■ 신청대상 : 제한 없음 ( 단 , 초등 6 학년까지 보호자 동반 필수 ) \n\n■ 신청인원 : 20 명 이내 \n\n■ 문의연락 : 송파구청 관광진흥과 ☎ 02-2147-2110 \n\n4. 주의사항\n※ 해설 7일 전까지 신청자가 3인 미만일 경우 해설이 취소될 수 있습니다. (취소될 경우 문자메시지로 안내)\n\n※ 해설프로그램 시작 시간보다 10분 이상 늦게 도착 시 해설 참여 불가합니다 . 원활한 진행을 위해 시간 엄수 바랍니다 . \n\n※ 해설 진행 시 발생하는 안전사고에 대한 책임은 탐방객에게 있습니다 . \n\n※ 미세먼지경보와 호우경보 발령 시 해설프로그램 운영은 취소됩니다 . \n\n※ 사전취소 없이 당일 노쇼 시 향후 예약이 제한될 수 있습니다."
      }
    ]
  },
  {
    "id": "seoul-education-8fcd6670",
    "name": "올림픽공원역",
    "fullPlaceName": "올림픽공원역",
    "operationScope": "insideSeoul",
    "district": "송파구",
    "locationLabel": "서울 송파구",
    "primaryCategory": "historyCulture",
    "categoryNames": [
      "historyCulture"
    ],
    "originalCategoryNames": [
      "역사"
    ],
    "longitude": 127.13051284362078,
    "latitude": 37.516198096425576,
    "imageUrl": "https://yeyak.seoul.go.kr/web/common/file/FileDown.do?file_id=1787189269220RXZUL21L2U3UEIW1V7CJNPRFU",
    "officialUrl": "https://yeyak.seoul.go.kr/web/reservation/selectReservView.do?rsv_svc_id=S260424135839671424",
    "programCount": 1,
    "programs": [
      {
        "serviceId": "S260424135839671424",
        "title": "송파문화관광 해설(올림픽산책길)",
        "originalCategory": "역사",
        "category": "historyCulture",
        "statusText": "접수중",
        "paidType": "무료",
        "targetText": "제한없음",
        "audienceTags": [
          "children",
          "family"
        ],
        "receptionStartAt": "2026-09-01T00:01:00",
        "receptionEndAt": "2027-12-30T00:02:00",
        "useStartAt": "2026-09-01T00:00:00",
        "useEndAt": "2027-12-31T00:00:00",
        "serviceUrl": "https://yeyak.seoul.go.kr/web/reservation/selectReservView.do?rsv_svc_id=S260424135839671424",
        "imageUrl": "https://yeyak.seoul.go.kr/web/common/file/FileDown.do?file_id=1787189269220RXZUL21L2U3UEIW1V7CJNPRFU",
        "telephone": "02-2147-2110",
        "detailText": "1. 공공시설 예약서비스 이용시 필수 준수사항\n모든 서비스의 이용은 담당 기관의 규정에 따릅니다. 각 시설의 규정 및 허가조건을 반드시 준수하여야 합니다.\n각 관리기관의 시설물과 부대시설을 이용함에 있어 담당자들과 협의 후 사용합니다.\n각 관리기관의 사고 발생시 서울시청에서는 어떠한 책임도 지지않습니다.\n시설이용료 납부는 각 관리기관에서 규정에 준 합니다.\n본 사이트와 각 관리기관의 규정을 위반할시에는 시설이용 취소 및 시설이용 불허의 조치를 취할 수 있습니다.\n접수시간을 기준으로 브라우저에서 새로고침을 하면 변경된 정보를 볼 수 있습니다.\n2. 시설예약\n비회원일 경우에는 실명 확인을 통하여 사용하실 수 있으며 서울시 통합 회원에 가입 하시게 되면 서울시에서 제공하는 다양하고 많은 혜택을 받으실 수 있습니다.\n3. 상세내용\n\n송파문화관광 해설 ( 올림픽산책길) \n\n■ 운영코스: 올림픽산책길(거리 2km)\n\n- 만남 장소: 한성백제박물관 앞 \n\n- 주요 코스: 한성백제박물관 외관 &rarr; 대화조각상 &rarr; 김구묘역 &rarr; 정이품송장자목 &rarr; 88서울올림픽 조각상 &rarr; 엄지손가락 조각상 &rarr; 올림픽공원역 \n\n- 소요 시간: 2시간 내외\n\n※ 코스 세부 일정은 사정에 따라 변경될 수 있습니다.\n\n■ 운영일시: 월요일 ~ 일요일 10시, 15시 (해설 시간은 해설사와 협의 시 변경 가능)\n\n■ 예약 방법: 일주일 전 온라인 예약 (서울시공공서비스예약 홈페이지)\n\n* 해설 10인 미만 예약 시 다른 참가자와 함께 해설프로그램을 진행할 수 있으며, 예약 없이 당일 현장 참여시 예약인원에 따라 참여가 불가할 수 있음.\n\n* 해설 예약 확정 및 해설사 배정 시 문자메시지로 안내\n\n■ 신청대상: 제한 없음 (단, 초등 6학년까지 보호자 동반 필수)\n\n■ 신청인원: 20명 이내\n\n■ 문의연락: 송파구청 관광진흥과 ☎02-2147-2110 \n\n4. 주의사항\n※ 해설 7일 전까지 신청자가 2인 미만일 경우 해설이 취소될 수 있습니다. (취소될 경우 문자메시지로 안내)\n\n※ 해설프로그램 시작 시각보다 10분 이상 늦게 도착 시 해설 참여 불가합니다. 원활한 진행을 위해 시간 엄수 바랍니다.\n\n※ 해설 진행 시 발생하는 안전사고에 대한 책임은 탐방객에게 있습니다.\n\n※ 미세먼지경보와 호우경보 발령 시 해설프로그램 운영은 취소됩니다.\n\n※ 사전취소 없이 당일 노쇼 시 향후 예약이 제한될 수 있습니다."
      }
    ]
  },
  {
    "id": "seoul-education-35cfc4d6",
    "name": "한성백제박물관",
    "fullPlaceName": "한성백제박물관",
    "operationScope": "insideSeoul",
    "district": "송파구",
    "locationLabel": "서울 송파구",
    "primaryCategory": "craftMaking",
    "categoryNames": [
      "craftMaking"
    ],
    "originalCategoryNames": [
      "역사"
    ],
    "longitude": 127.12080002579839,
    "latitude": 37.51542719175843,
    "imageUrl": "https://yeyak.seoul.go.kr/web/common/file/FileDown.do?file_id=1796705459718D199NJ7C4JN0JDH23OQXO6MZU",
    "officialUrl": "https://yeyak.seoul.go.kr/web/reservation/selectReservView.do?rsv_svc_id=S261208133827350573",
    "programCount": 2,
    "programs": [
      {
        "serviceId": "S261208133827350573",
        "title": "[한성백제박물관] 특별전 연계 청소년 자율체험 활동지 <펼쳐라! 삼국의 기록>",
        "originalCategory": "역사",
        "category": "craftMaking",
        "statusText": "접수중",
        "paidType": "무료",
        "targetText": "청소년(학급 및 동아리 등 청소년 단체, 개인은 별도 예약 없이 안내데스크에서 활동지 수령 후 개별 참가)",
        "audienceTags": [
          "children",
          "teen"
        ],
        "receptionStartAt": "2026-12-04T23:59:00",
        "receptionEndAt": "2027-02-21T00:00:00",
        "useStartAt": "2026-12-04T00:00:00",
        "useEndAt": "2027-02-21T00:00:00",
        "serviceUrl": "https://yeyak.seoul.go.kr/web/reservation/selectReservView.do?rsv_svc_id=S261208133827350573",
        "imageUrl": "https://yeyak.seoul.go.kr/web/common/file/FileDown.do?file_id=1796705459718D199NJ7C4JN0JDH23OQXO6MZU",
        "telephone": "02-2152-5839, 02-2152-5832",
        "detailText": "1. 공공시설 예약서비스 이용시 필수 준수사항\n모든 서비스의 이용은 담당 기관의 규정에 따릅니다. 각 시설의 규정 및 허가조건을 반드시 준수하여야 합니다.\n각 관리기관의 시설물과 부대시설을 이용함에 있어 담당자들과 협의 후 사용합니다.\n각 관리기관의 사고 발생시 서울시청에서는 어떠한 책임도 지지않습니다.\n시설이용료 납부는 각 관리기관에서 규정에 준 합니다.\n본 사이트와 각 관리기관의 규정을 위반할시에는 시설이용 취소 및 시설이용 불허의 조치를 취할 수 있습니다.\n접수시간을 기준으로 브라우저에서 새로고침을 하면 변경된 정보를 볼 수 있습니다.\n2. 시설예약\n비회원일 경우에는 실명 확인을 통하여 사용하실 수 있으며 서울시 통합 회원에 가입 하시게 되면 서울시에서 제공하는 다양하고 많은 혜택을 받으실 수 있습니다.\n3. 상세내용\n\n전시실에서 발견하는 역사의 단서, \n\n한 글자씩 옮겨 쓰는 삼국의 이야기. \n\n읽고, 쓰고, 엮으며 \n\n나만의 역사책을 완성해 보세요! \n\n📅 프로그램 소개 \n\n기획전시 《삼국사기&middot;삼국유사: 백제를 기록하다》 연계 청소년 자율체험 펼쳐라! 삼국의 기록 \n\n&bull; 기간: 2026. 12. 4.(금) ~ 2027. 2. 21.(일) ※ 매주 월요일, 1월 1일 휴관 \n\n&bull; 장소: 안내데스크, 기획전시실, 중층 필사공간 \n\n&bull; 대상: 초등학생~고등학생(초등학생 고학년 이상 권장) \n\n&bull; 기타: 별도의 예약 없이 안내데스크에서 활동지를 수령하여 진행하는 청소년 자율체험입니다. \n\n※ 30인 이상 단체의 경우 사전 연락 요망\n\n(단체 예약의 경우 화~금요일 중 일정 협의, 예약 인원&middot;횟수에 따라 조기 종료될 수 있습니다. ) \n\n📖 체험 소개 \n\n이번 겨울방학, 옛 책에 담긴 삼국의 이야기를 만나 볼까요? \n\n『삼국사기』와 『삼국유사』를 살펴보며 활동지 속 문제를 풀어 보세요. \n\n나선계단을 따라 올라가면 만날 수 있는 필사공간! \n\n옛 기록을 직접 옮겨 쓰고 활동지와 함께 엮어 나만의 필사책을 만들어 보세요. \n\n🎁 활동 연계 이벤트 \n\n삼국의 기록을 펼치고, 선물도 받아 가세요! \n\n&bull; 기간: 2026. 12. 4.(금) ~ 2027. 2. 21.(일) ※휴관일 제외 \n\n&bull; 참여 방법 \n\n① 안내데스크에서 활동지 받기 \n\n② 기획전시를 관람하며 활동지 완성하기 \n\n③ 중층 필사공간에서 나만의 필사책 만들기 \n\n④ 안내데스크에서 완성한 활동지를 제시하고 설문에 참여하기 \n\n(QR코드 설문 완료 화면 제시 또는 종이 설문지 제출) \n\n🎁 일반 운영 리워드 ( 수령 가능 시간 09:00~18:00) \n\n&bull; 동물 모양 펜(청소년 1인 1개) \n\n🎁 금요일 특별 리워드 ( 수령 가능 시간 09:00~18:00) \n\n&bull; 박물관 유물 클리커(청소년 1인 1개) \n\n※ 금요일 하루 10개 한정 \n\n4. 주의사항\nㅇ 교육강사가 동행하지 않는 자율관람형 교육 입니다.\n\nㅇ 별도의 예약 없이 안내데스크에서 활동지를 수령하여 진행하는 청소년 자율체험입니다.\n\nㅇ 30인 이상 단체 의 경우 최소 7일 전 유선으로 사전 연락 바랍니다.\n\n※ 단체 예약의 경우 화~금요일 중 일정 협의(예약 인원, 횟수에 따라 조기 종료될 수 있습니다.)"
      },
      {
        "serviceId": "S261218151924062192",
        "title": "[한성백제박물관] 겨울방학교실1 [백제왕성, 수상한 우물의 비밀]",
        "originalCategory": "역사",
        "category": "craftMaking",
        "statusText": "예약마감",
        "paidType": "무료",
        "targetText": "가족(초등학생 포함 가족)",
        "audienceTags": [
          "children",
          "adult",
          "family"
        ],
        "receptionStartAt": "2026-12-22T10:00:00",
        "receptionEndAt": "2027-01-22T17:00:00",
        "useStartAt": "2026-12-21T00:00:00",
        "useEndAt": "2027-01-23T00:00:00",
        "serviceUrl": "https://yeyak.seoul.go.kr/web/reservation/selectReservView.do?rsv_svc_id=S261218151924062192",
        "imageUrl": "https://yeyak.seoul.go.kr/web/common/file/FileDown.do?file_id=17975763390630X7LCQHCQ1YJ6JYJKW7CBAQR2",
        "telephone": "02-2152-5837, 02-2152-5832",
        "detailText": "1. 공공시설 예약서비스 이용시 필수 준수사항\n모든 서비스의 이용은 담당 기관의 규정에 따릅니다. 각 시설의 규정 및 허가조건을 반드시 준수하여야 합니다.\n각 관리기관의 시설물과 부대시설을 이용함에 있어 담당자들과 협의 후 사용합니다.\n각 관리기관의 사고 발생시 서울시청에서는 어떠한 책임도 지지않습니다.\n시설이용료 납부는 각 관리기관에서 규정에 준 합니다.\n본 사이트와 각 관리기관의 규정을 위반할시에는 시설이용 취소 및 시설이용 불허의 조치를 취할 수 있습니다.\n접수시간을 기준으로 브라우저에서 새로고침을 하면 변경된 정보를 볼 수 있습니다.\n2. 시설예약\n비회원일 경우에는 실명 확인을 통하여 사용하실 수 있으며 서울시 통합 회원에 가입 하시게 되면 서울시에서 제공하는 다양하고 많은 혜택을 받으실 수 있습니다.\n3. 상세내용\n한성백제박물관 2027년 겨울방학교실1 교육 \n\n<백제왕성, 수상한 우물의 비밀> \n\n한성백제박물관은 겨울방학 기간동안 초등학생 자녀 동반 가족을 대상으로 <백제왕성, 수상한 우물의 비밀> 교육 프로그램을 운영합니다. \n\n본 교육 프로그램에서는 새해를 맞이해 백제의 제사의례에 대해 시청각 수업과 전시실 체험으로 알아본 뒤\n\n2027년 우리 가족의 기원과 바람을 담아보는 행복 주머니 꾸미기, 행복 부적 만들기를 진행합니다. \n\n❚ 교육 개요 \n\n○ 교육이름: <백제왕성, 수상한 우물의 비밀> \n\n○ 교육내용: 백제의 왕성인 '풍납동 토성'에서 발견한 제사시설에 대해 알아보고 , 우리 가족의 소망이 담긴 행복 주머니 만들기 체험 활동 \n\n○ 운영기간 : 2027년 1월 5일(화)~1월 23일(토) *월요일, 일요일 제외 \n\n○ 교육시간: 10:00~12:00 또는 14:00~16:00 1일 2회 수업 \n\n○ 교육장소: 한성백제박물관 지하2층 교육실1&middot;2 \n\n○ 교육대상: 초등학생 동반 가족\n\n※ 본 교육 프로그램은 초등학생 자녀 동반 가족을 대상으로 운영하며, 활동지 및 교구는 초등학생 1명당 1개가 지급됩니다. (미취학 아동에게는 별도 제공하지 않음) \n\n○ 참가비용: 무료 \n\n❚ 교육 내용 및 순서 \n\n시간 \n순서 \n내용 \n장소 \n\n05 분 \n도입 \n․ 강사 소개 및 진행순서 안내 \n교육실(B2) \n\n30 분 \n시청각 수업 \n․ 백제의 왕성인 '풍납동 토성'에서 발견한 제사시설 알아보기 \n\n20 분 \n전시실 체험 \n․ 탐정이 되어 <풍납 井, 소원의 우물>에서 풍납동 토성 출토 유물 살펴보기 \n상설전시실(1F) \n\n60 분 \n만들기 활동 \n․ 소망이 담긴 유물 와펜으로 행복 주머니 꾸미기, 행복 부적 색칠하기 \n교육실 (B2) \n\n05 분 \n마무리 \n․ 소감 나누기 및 만족도 설문 조사 \n\n※ 세부 교육 및 체험 등은 변경될 수 있습니다.\n\n❚ 참가 신청초등 \n\n○ 신청방법: 서울시 공공서비스예약 로그인 후, 선착순 접수 \n\n○ 신청기간: 2026년 12월 22일(화) 10:00 ~ 정원 마감 시 \n\n※ 1회 14가족 선착순 접수이며, 중복 신청은 불가합니다. \n\n○ 문의 : 한성백제박물관 교육홍보과 02-2152-5837, 5832 \n\n4. 주의사항\n주의사항 !! \n\n1. 본 교육은 1일 2회 운영되며, 매회 동일한 내용이므로 날짜와 시간을 확인한 후 1회만 신청 하셔야 합니다. \n\n2. 본 교육은 초등학생과 1명 이상의 보호자 (직계가족만 가능)가 함께 참석해야 합니다. (미취학 자녀는 대표 교육생으로 등록 불가/ 친구나 친척도 함께 참여 불가)\n\n3. 한 가족이 1개의 팀으로 신청해야 합니다. (분할 신청 불가/ 다른 사람에게 교육 양도 불가)\n\n4. 불가피하게 동반한 미취학 아동이 수업에 지장을 줄 경우, 원활한 교육진행을…"
      }
    ]
  },
  {
    "id": "seoul-education-932aed87",
    "name": "서울시 노동자복지관",
    "fullPlaceName": "서울시 노동자복지관",
    "operationScope": "insideSeoul",
    "district": "영등포구",
    "locationLabel": "서울 영등포구",
    "primaryCategory": "natureEnvironment",
    "categoryNames": [
      "natureEnvironment",
      "scienceDigital"
    ],
    "originalCategoryNames": [
      "기타"
    ],
    "longitude": null,
    "latitude": null,
    "imageUrl": "https://yeyak.seoul.go.kr/web/common/file/FileDown.do?file_id=1782438339762XMQU0NX9VU0T3UC02PZKB7DPG",
    "officialUrl": "https://yeyak.seoul.go.kr/web/reservation/selectReservView.do?rsv_svc_id=S260626104437983225",
    "programCount": 2,
    "programs": [
      {
        "serviceId": "S260703101445276324",
        "title": "서울시 노동자복지관 무료 법률상담",
        "originalCategory": "기타",
        "category": "natureEnvironment",
        "statusText": "접수중",
        "paidType": "무료",
        "targetText": "제한없음",
        "audienceTags": [
          "all"
        ],
        "receptionStartAt": "2026-07-03T00:00:00",
        "receptionEndAt": "2027-07-03T00:00:00",
        "useStartAt": "2026-07-03T00:00:00",
        "useEndAt": "2027-07-03T00:00:00",
        "serviceUrl": "https://yeyak.seoul.go.kr/web/reservation/selectReservView.do?rsv_svc_id=S260703101445276324",
        "imageUrl": "https://yeyak.seoul.go.kr/web/common/file/FileDown.do?file_id=17830424879647X5GJH8FW8D1PJVGF5D3D2DET",
        "telephone": "02-2038-3578",
        "detailText": "1. 공공시설 예약서비스 이용시 필수 준수사항\n모든 서비스의 이용은 담당 기관의 규정에 따릅니다. 각 시설의 규정 및 허가조건을 반드시 준수하여야 합니다.\n각 관리기관의 시설물과 부대시설을 이용함에 있어 담당자들과 협의 후 사용합니다.\n각 관리기관의 사고 발생시 서울시청에서는 어떠한 책임도 지지않습니다.\n시설이용료 납부는 각 관리기관에서 규정에 준 합니다.\n본 사이트와 각 관리기관의 규정을 위반할시에는 시설이용 취소 및 시설이용 불허의 조치를 취할 수 있습니다.\n접수시간을 기준으로 브라우저에서 새로고침을 하면 변경된 정보를 볼 수 있습니다.\n2. 시설예약\n비회원일 경우에는 실명 확인을 통하여 사용하실 수 있으며 서울시 통합 회원에 가입 하시게 되면 서울시에서 제공하는 다양하고 많은 혜택을 받으실 수 있습니다.\n3. 상세내용\n\n- \n\n- - \n\n노동자들의 소중한 권익을 보호하고, 법적 어려움을 함께 해결하는 \n\n- \n\n서울시 노동자복지관 노동법률 지원센터 \n\n- \n\n- \n\n일터에서 겪는 고민을 공정하고 전문적인 시각에서 지원해 드립니다.\n\n부당징계, 임금 체불, 권고사직 압박 등 다양한 노동 권익 침해로 힘든 시간을 보내고 계신다면\n\n부담 없이 신청하셔서 전문 변호사의 1:1 맞춤 상담을 통해 해결의 실마리와 든든한 에너지를 가득 충전해 보세요. \n\n- \n\n-\n\n- \n\n- \n\n- \n\n- \n\n01. 공간 및 서비스 정보 \n\n&bull; 위치 : 서울시 노동자복지관 2층 노동법률지원센터 (서울시 영등포구 국회대로44길 10)\n\n- \n\n&bull; 이용 대상 : 법적 도움이 필요한 노동자 및 취약계층 근로자, 서울시민 누구나 무료 이용 \n\n- \n\n&bull; 상담 서비스 \n\n⚖️전문 법률 및 노무 상담 : 부당징계, 임금 체불, 퇴직금 미지급 등 노동법 전반에 걸친 전문 상담 제공 \n🛡️ 권익 침해 법적 대응 : 부당 해고 및 권고사직 압박에 대한 정확한 법적 해석과 판단 지원 \n🏥 산업재해(산재) 법률 지원 : 까다로운 산재 신청 방법 및 법적 권리 구제 절차 안내 \n🤝 직장 내 괴롭힘&middot;인권 침해 상담 : 폭언, 괴롭힘 등으로 고통받는 근로자를 위한 공정한 전문 솔루션 제공 \n🚀 무료 법률구제 연계 : 단순 상담으로 해결하기 어려운 중대 사안은 서울시 노동권익센터와 연계하여 전문적인 법률구제 절차까지 전폭 지원 \n\n- \n\n&bull; 상담 원칙 : 1:1 심층 법률상담 내용은 관련 법령에 의거하여 철저히 비밀이 보장 되므로 안심하고 이용하셔도 됩니다. \n\n-\n\n-\n\n- \n\n02. 이용 안내 \n\n&bull; 상담시간 : 매월 2, 4주차 목요일 10:00 ~ 17:00 (휴게시간 12:00 ~ 13:00) \n\n- \n\n&bull; 상담 방식 : \n\n대면 상담 (심도 있는 1:1 상담을 위해 사전 예약 후 방문 권장 ) \n온라인 상담 게시판 ( 공식 홈페이지 [상담신청 - 법률상담] 메뉴 활용) \n\n※ 가급적이면 게시판 상담보다는 전화상담 (T. 02-2636-5616 ) 또는 방문 상담을 활용해주시기를 권장합니다 . \n\n※ 사전 예약 후 방문하시면 대기 시간 없이 원활한 상담이 가능합니다. \n\n- \n\n&bull; 접수 및 문의번호 : 📞 02-2636-5616 (부재중 일시 ***) \n\n-\n\n- \n\n03. 이용수칙 및 준비사항 \n\n&bull; 권장 사항 : 더욱 구체적인 법률 검토를 원하실 경우 근로계약서, 급여명세서 등 사건과 관련된 구체적인 사실관계 증빙 자료를 지참 해 주시면 좋습니다.\n\n- \n\n&bull; 이용 에티켓 : 원활한 운영을 위해 상담 예약 시간을 꼭 엄수 해 주시기 바랍니다. \n\n- \n\n- \n\n-\n\n- \n\n- - \n\n- - \n\n-…"
      },
      {
        "serviceId": "S260626104437983225",
        "title": "서울시 노동자복지관 무료 직업상담",
        "originalCategory": "기타",
        "category": "scienceDigital",
        "statusText": "접수중",
        "paidType": "무료",
        "targetText": "제한없음",
        "audienceTags": [
          "all",
          "youth"
        ],
        "receptionStartAt": "2026-06-30T00:01:00",
        "receptionEndAt": "2027-06-30T00:02:00",
        "useStartAt": "2026-06-29T00:00:00",
        "useEndAt": "2027-06-30T00:00:00",
        "serviceUrl": "https://yeyak.seoul.go.kr/web/reservation/selectReservView.do?rsv_svc_id=S260626104437983225",
        "imageUrl": "https://yeyak.seoul.go.kr/web/common/file/FileDown.do?file_id=1782438339762XMQU0NX9VU0T3UC02PZKB7DPG",
        "telephone": "02-2038-3578",
        "detailText": "1. 공공시설 예약서비스 이용시 필수 준수사항\n모든 서비스의 이용은 담당 기관의 규정에 따릅니다. 각 시설의 규정 및 허가조건을 반드시 준수하여야 합니다.\n각 관리기관의 시설물과 부대시설을 이용함에 있어 담당자들과 협의 후 사용합니다.\n각 관리기관의 사고 발생시 서울시청에서는 어떠한 책임도 지지않습니다.\n시설이용료 납부는 각 관리기관에서 규정에 준 합니다.\n본 사이트와 각 관리기관의 규정을 위반할시에는 시설이용 취소 및 시설이용 불허의 조치를 취할 수 있습니다.\n접수시간을 기준으로 브라우저에서 새로고침을 하면 변경된 정보를 볼 수 있습니다.\n2. 시설예약\n비회원일 경우에는 실명 확인을 통하여 사용하실 수 있으며 서울시 통합 회원에 가입 하시게 되면 서울시에서 제공하는 다양하고 많은 혜택을 받으실 수 있습니다.\n3. 상세내용\n\n새로운 시작을 위한 든든한 길잡이, 서울시 노동자복지관 직업상담실 안내 \n\n급변하는 노동 시장 속에서 나만의 경쟁력 을 찾고, 안정적인 사회 진출을 준비하는 커리어 메이커 \n\n청년 구직자부터 실직자, 이&middot;전직을 고민하는 모든 분들을 위한 직업상담실이 열려 있습니다.\n\n적성에 맞는 직업 경로를 함께 고민하고, 맞춤형 진로 설계를 세심하게 지원해 드리니\n\n부담 없이 방문하셔서 미래를 향한 든든한 에너지를 가득 충전해 보세요. \n\n- \n\n-\n\n- \n\n- \n\n- \n\n- \n\n01. 공간 및 서비스 정보 \n\n&bull; 위치 : 서울시 노동자복지관 1층 내 직업상담실 (서울시 영등포구 국회대로44길 10)\n\n- \n\n&bull; 이용 대상 : 예비 노동자(청년), 실직자, 이직 및 전직을 고민하는 서울시민&middot;노동자 누구나 무료 이용 \n\n- \n\n&bull; 상담 서비스 \n\n🎯 무료 취업 상담 : 생애 주기와 적성에 맞는 맞춤형 직업 경로 설계 \n✍️ 1:1 맞춤형 첨삭 & 코칭 : 이력서, 자기소개서 완벽 밀착 피드백 \n🗣️ 면접 컨설팅 : 자신감을 높여주는 실전 맞춤형 면접 코칭 \n📊 직업심리검사 시행 : 과학적인 검사를 통한 객관적인 진로 방향 설정 \n🚀 재취업 전략 수립 : 개인별 강점을 살린 지속 가능한 커리어 컨설팅 \n\n- \n\n&bull; 상담 원칙 : 1:1 상담 내용은 철저히 비밀이 보장 되므로 안심하고 이용하셔도 됩니다. \n\n-\n\n-\n\n- \n\n02. 이용 안내 \n\n&bull; 상담 시간 : 매주 월요일, 수요일 \n\n1타임 - 10:00 ~ 12:00 \n\n2타임 - 13:00 ~ 17:00 \n\n- \n\n&bull; 상담 방식 : \n\n대면 상담 (심도 있는 1:1 상담을 위해 사전 예약 후 방문 권장 ) \n온라인 상담 게시판 \n\n※ 가급적이면 게시판 상담보다는 전화상담 (T. 02-2038-9218) 또는 방문 상담을 활용해주시기를 권장합니다 . \n\n※ 사전 예약 후 방문하시면 대기 시간 없이 원활한 상담이 가능합니다. \n\n- \n\n&bull; 접수 및 문의번호 : 📞 02-2038-9218 \n\n-\n\n- \n\n03. 이용수칙 및 준비사항 \n\n&bull; 권장 사항 : 더욱 구체적인 상담을 원하실 경우 이력서, 자기소개서, 자격증 사본 등 관련 서류를 지참 해 주시면 좋습니다.\n\n- \n\n&bull; 이용 에티켓 : 원활한 운영을 위해 상담 예약 시간을 꼭 엄수 해 주시기 바랍니다. \n\n- \n\n- \n\n-\n\n- \n\n- - \n\n- - \n\n- \n\n- \n\n\" 서울시 노동자 복지관은 노동자 여러분의 든든한 버팀목이 되겠습니다! 언제든 편하게 방문해 주세요 :) \" \n\n- \n\n- \n\n-\n\n- \n\n4. 주의사항\n\n⚠️ 예약 전 꼭 확인해 주세요! ⚠️ \n\n1️⃣ 예약변경 및 취소 : 사전 연락 없는 노쇼(No-Show)나 당일 취소는…"
      }
    ]
  },
  {
    "id": "seoul-education-cf16144",
    "name": "양화한강공원",
    "fullPlaceName": "양화한강공원",
    "operationScope": "insideSeoul",
    "district": "영등포구",
    "locationLabel": "서울 영등포구",
    "primaryCategory": "natureEnvironment",
    "categoryNames": [
      "natureEnvironment"
    ],
    "originalCategoryNames": [
      "자연/과학"
    ],
    "longitude": 126.89305887673137,
    "latitude": 37.544469868978595,
    "imageUrl": "https://yeyak.seoul.go.kr/web/common/file/FileDown.do?file_id=1797914404684924139AAS141YWQQ3VT0BXEYJ",
    "officialUrl": "https://yeyak.seoul.go.kr/web/reservation/selectReservView.do?rsv_svc_id=S261222133740892072",
    "programCount": 2,
    "programs": [
      {
        "serviceId": "S261222135542402424",
        "title": "[강서습지] 한강공원의 새(강서습지)",
        "originalCategory": "자연/과학",
        "category": "natureEnvironment",
        "statusText": "접수중",
        "paidType": "무료",
        "targetText": "성인, 청소년, 초등학생(초등4학년 이상 )",
        "audienceTags": [
          "children",
          "teen",
          "adult"
        ],
        "receptionStartAt": "2026-12-22T00:00:00",
        "receptionEndAt": "2027-01-31T00:00:00",
        "useStartAt": "2026-12-22T00:00:00",
        "useEndAt": "2027-01-31T00:00:00",
        "serviceUrl": "https://yeyak.seoul.go.kr/web/reservation/selectReservView.do?rsv_svc_id=S261222135542402424",
        "imageUrl": "https://yeyak.seoul.go.kr/web/common/file/FileDown.do?file_id=17979154554480TRUH33JPA8IED1FUT21PZV03",
        "telephone": "",
        "detailText": "1. 공공시설 예약서비스 이용시 필수 준수사항\n모든 서비스의 이용은 담당 기관의 규정에 따릅니다. 각 시설의 규정 및 허가조건을 반드시 준수하여야 합니다.\n각 관리기관의 시설물과 부대시설을 이용함에 있어 담당자들과 협의 후 사용합니다.\n각 관리기관의 사고 발생시 서울시청에서는 어떠한 책임도 지지않습니다.\n시설이용료 납부는 각 관리기관에서 규정에 준 합니다.\n본 사이트와 각 관리기관의 규정을 위반할시에는 시설이용 취소 및 시설이용 불허의 조치를 취할 수 있습니다.\n접수시간을 기준으로 브라우저에서 새로고침을 하면 변경된 정보를 볼 수 있습니다.\n2. 시설예약\n비회원일 경우에는 실명 확인을 통하여 사용하실 수 있으며 서울시 통합 회원에 가입 하시게 되면 서울시에서 제공하는 다양하고 많은 혜택을 받으실 수 있습니다.\n3. 상세내용\n\n야외활동인 만큼 모자, 긴팔, 긴바지, 운동화 착용하고 마실 물 챙기시기 바랍니다.\n\n활동장소 : 강서습지생태공원\n\n모이는 장소 : 강서한강공원 주차장 맞은편(자전거도로 건너편) 음수대 \n\n4. 주의사항\n\n- 프로그램 시간을 지켜주시기 바랍니다 . \n\n- 예약인원이 5 명 이하일 경우 프로그램이 취소될 수 있습니다 . \n\n- 기상 및 현장상황에 따라 프로그램이 변동 또는 취소 될 수 있습니다.\n\n- 예약취소는 2일 전까지 해주시기 바랍니다."
      },
      {
        "serviceId": "S261222133740892072",
        "title": "[강서습지] 한강공원의 새(양화한강공원)",
        "originalCategory": "자연/과학",
        "category": "natureEnvironment",
        "statusText": "접수중",
        "paidType": "무료",
        "targetText": "성인, 청소년, 초등학생(초등4학년 이상 )",
        "audienceTags": [
          "children",
          "teen",
          "adult"
        ],
        "receptionStartAt": "2026-12-22T00:00:00",
        "receptionEndAt": "2027-01-31T00:00:00",
        "useStartAt": "2026-12-22T00:00:00",
        "useEndAt": "2027-01-31T00:00:00",
        "serviceUrl": "https://yeyak.seoul.go.kr/web/reservation/selectReservView.do?rsv_svc_id=S261222133740892072",
        "imageUrl": "https://yeyak.seoul.go.kr/web/common/file/FileDown.do?file_id=1797914404684924139AAS141YWQQ3VT0BXEYJ",
        "telephone": "",
        "detailText": "1. 공공시설 예약서비스 이용시 필수 준수사항\n모든 서비스의 이용은 담당 기관의 규정에 따릅니다. 각 시설의 규정 및 허가조건을 반드시 준수하여야 합니다.\n각 관리기관의 시설물과 부대시설을 이용함에 있어 담당자들과 협의 후 사용합니다.\n각 관리기관의 사고 발생시 서울시청에서는 어떠한 책임도 지지않습니다.\n시설이용료 납부는 각 관리기관에서 규정에 준 합니다.\n본 사이트와 각 관리기관의 규정을 위반할시에는 시설이용 취소 및 시설이용 불허의 조치를 취할 수 있습니다.\n접수시간을 기준으로 브라우저에서 새로고침을 하면 변경된 정보를 볼 수 있습니다.\n2. 시설예약\n비회원일 경우에는 실명 확인을 통하여 사용하실 수 있으며 서울시 통합 회원에 가입 하시게 되면 서울시에서 제공하는 다양하고 많은 혜택을 받으실 수 있습니다.\n3. 상세내용\n\n야외활동인 만큼 모자, 긴팔, 긴바지, 운동화 착용하고 마실 물 챙기시기 바랍니다.\n\n활동장소 : 양화한강공원\n\n모이는 장소 : 양화한강공원 양화씨앤한강랜드 앞 공영주차장\n\n4. 주의사항\n\n- 프로그램 시간을 지켜주시기 바랍니다 . \n\n- 예약인원이 3 명 이하일 경우 프로그램이 취소될 수 있습니다 . \n\n- 기상 및 현장상황에 따라 프로그램이 변동 또는 취소 될 수 있습니다.\n\n- 예약취소는 2일 전까지 해주시기 바랍니다."
      }
    ]
  },
  {
    "id": "seoul-education-6de55e84",
    "name": "여의샛강생태체험관(여의도샛강생태공원 방문자센터)",
    "fullPlaceName": "여의샛강생태체험관(여의도샛강생태공원 방문자센터)",
    "operationScope": "insideSeoul",
    "district": "영등포구",
    "locationLabel": "서울 영등포구",
    "primaryCategory": "craftMaking",
    "categoryNames": [
      "craftMaking"
    ],
    "originalCategoryNames": [
      "자연/과학"
    ],
    "longitude": 126.921949132247,
    "latitude": 37.518718411178,
    "imageUrl": "https://yeyak.seoul.go.kr/web/common/file/FileDown.do?file_id=1798619646227ZGH7PRY2FR5Q8MDEPX3F7X4BP",
    "officialUrl": "https://yeyak.seoul.go.kr/web/reservation/selectReservView.do?rsv_svc_id=S261215174556455125",
    "programCount": 1,
    "programs": [
      {
        "serviceId": "S261215174556455125",
        "title": "샛강생태세미나(생태공원의 생물들)",
        "originalCategory": "자연/과학",
        "category": "craftMaking",
        "statusText": "예약마감",
        "paidType": "무료",
        "targetText": "제한없음(누구나(만 5세이상 , 유아는 보호자 동반 필수))",
        "audienceTags": [
          "all",
          "children",
          "adult",
          "family"
        ],
        "receptionStartAt": "2026-12-15T00:00:00",
        "receptionEndAt": "2027-01-20T00:00:00",
        "useStartAt": "2026-12-15T00:00:00",
        "useEndAt": "2027-01-20T00:00:00",
        "serviceUrl": "https://yeyak.seoul.go.kr/web/reservation/selectReservView.do?rsv_svc_id=S261215174556455125",
        "imageUrl": "https://yeyak.seoul.go.kr/web/common/file/FileDown.do?file_id=1798619646227ZGH7PRY2FR5Q8MDEPX3F7X4BP",
        "telephone": "02-784-0545",
        "detailText": "1. 공공시설 예약서비스 이용시 필수 준수사항\n모든 서비스의 이용은 담당 기관의 규정에 따릅니다. 각 시설의 규정 및 허가조건을 반드시 준수하여야 합니다.\n각 관리기관의 시설물과 부대시설을 이용함에 있어 담당자들과 협의 후 사용합니다.\n각 관리기관의 사고 발생시 서울시청에서는 어떠한 책임도 지지않습니다.\n시설이용료 납부는 각 관리기관에서 규정에 준 합니다.\n본 사이트와 각 관리기관의 규정을 위반할시에는 시설이용 취소 및 시설이용 불허의 조치를 취할 수 있습니다.\n접수시간을 기준으로 브라우저에서 새로고침을 하면 변경된 정보를 볼 수 있습니다.\n2. 시설예약\n비회원일 경우에는 실명 확인을 통하여 사용하실 수 있으며 서울시 통합 회원에 가입 하시게 되면 서울시에서 제공하는 다양하고 많은 혜택을 받으실 수 있습니다.\n3. 상세내용\n여의도샛강생태공원 심화 생태교육 프로그램 샛강생태세미나 \n\n생태공원의 식물 , 동물 , 습지부터 정원 관리와 생태 치유까지 , 도심 속 자연을 깊이 있게 이해하고 직접 실습하며 배우는 전문 생태 세미나입니다 . \n\n( ※ 세미나 주제는 회차 및 당일 현장 상황에 따라 변경될 수 있습니다 .) \n\n※ 프로그램 주요 내용 ( 분야별 교육 주제 ) \n\n매월 선정된 주제에 따라 아래 과정 중 해당 회차에 맞는 강의 및 활동이 진행됩니다 . \n\n● 생태 , 정원 전문 강의 ( 식물 , 수목 , 조류 , 곤충 , 습지 등 ) \n\n● 현장 탐방 및 실습 , 체험 ( 생물 모니터링 , 수목 관리 , 생태 치유 등 ) \n\n※ 운영 및 신청 안내 \n\n만나는 장소 : 여의샛강생태체험관 1 층 입구 ( 또는 세미나실 ) \n\n참여 대상 : 생태 &middot; 정원 &middot; 환경에 관심 있는 시민 , 전문가 , 성인 ( ※ 회차별 세부 대상 상이 ) \n\n신청 방법 : 서울특별시공공서비스예약 및 현장 접수진행 \n\n일시 : 2027.01.06.( 수 )./ 2027.01.20.( 수 ) 13:00~17:00 ( ※ 회차별 일정 확인 필수 ) \n\n준 비 물 : 필기도구 , 편안하고 활동적인 복장 , 모자 , 개인 물병 \n\n참가 비용 : 무료 \n\n문 의 처 : 여의샛강생태체험관 / 사단법인 이음숲 02-784-0545 (***) \n\n( ※ 일과 중에만 문의가 가능합니다 . 09:00~18:00) \n\n[ 여의샛강생태체험관 이용안내 ] \n\n여의샛강생태체험관은 설 &middot; 추석 명절 , 근로자의 날에는 휴관합니다 . \n\n여의샛강생태체험관은 오전 9 시 ~ 오후 6 시까지 운영합니다 . \n\n4. 주의사항\n예약자 안내사항 \n\n1. 예약 취소는 2 일 전까지 마이페이지를 통해 취소해 주세요 . \n\n2. 무단 미참석 ( 노쇼 ) 은 타인의 체험 기회를 뺏습니다 . \n\n3. 예약한 시간에 도착해 주세요 . \n\n4. 프로그램 참여 시 개인정보 동의서에 꼭 서명해 주세요 . \n\n5. 프로그램 참여 시 전문 해설가의 안내에 반드시 따라 주셔야 합니다 . \n\n6. 프로그램 이용 시 발생하는 안전사고 책임은 본인에게 있습니다 . \n\n7. 참석을 못할 경우 사전에 꼭 연락을 주세요 . (***) \n\n8. 개인 식수가 필요한 경우 따로 준비해 주세요 . \n\n9. 주차장은 주차 요금이 발생합니다 . 대중교통 이용 시 아래 참고 바랍니다 \n\n10. 주차비 지원은 되지 않습니다 . \n\n11. 기상 여건 및 현장 상황에 따라 프로그램이 변경될 수 있습니다 \n\n12. 별도 취소 안내가 없으면 우천 시에도 프로그램이 진행됩니다 \n\n( 기상 및 운영기관 사정으로 프로그램 취소시 사전 안내해 드립니다 .) \n\n13. 프로그램 진행 시 활동 내용 사진을 촬영할 수 있으며 사진은 보고서 작성 또는 홍보용…"
      }
    ]
  },
  {
    "id": "seoul-education-cf1961f8",
    "name": "공평도시유적전시관",
    "fullPlaceName": "공평도시유적전시관",
    "operationScope": "insideSeoul",
    "district": "종로구",
    "locationLabel": "서울 종로구",
    "primaryCategory": "scienceDigital",
    "categoryNames": [
      "scienceDigital"
    ],
    "originalCategoryNames": [
      "역사"
    ],
    "longitude": 126.98366,
    "latitude": 37.5715,
    "imageUrl": "https://yeyak.seoul.go.kr/web/common/file/FileDown.do?file_id=1798088802540QQ7NGQM9876ME0TVXTVMVSCG6",
    "officialUrl": "https://yeyak.seoul.go.kr/web/reservation/selectReservView.do?rsv_svc_id=S261224140642865629",
    "programCount": 1,
    "programs": [
      {
        "serviceId": "S261224140642865629",
        "title": "[공평도시유적전시관] 2027년 해결하라! 의금부, 임금님 00 도난사건(1월)",
        "originalCategory": "역사",
        "category": "scienceDigital",
        "statusText": "예약마감",
        "paidType": "무료",
        "targetText": "가족(초등학교 4~6학년 동반 가족(2026년 기준))",
        "audienceTags": [
          "children",
          "family"
        ],
        "receptionStartAt": "2026-12-29T10:00:00",
        "receptionEndAt": "2027-01-06T17:00:00",
        "useStartAt": "2026-12-29T00:00:00",
        "useEndAt": "2027-01-28T00:00:00",
        "serviceUrl": "https://yeyak.seoul.go.kr/web/reservation/selectReservView.do?rsv_svc_id=S261224140642865629",
        "imageUrl": "https://yeyak.seoul.go.kr/web/common/file/FileDown.do?file_id=1798088802540QQ7NGQM9876ME0TVXTVMVSCG6",
        "telephone": "02-724-0282",
        "detailText": "1. 공공시설 예약서비스 이용시 필수 준수사항\n모든 서비스의 이용은 담당 기관의 규정에 따릅니다. 각 시설의 규정 및 허가조건을 반드시 준수하여야 합니다.\n각 관리기관의 시설물과 부대시설을 이용함에 있어 담당자들과 협의 후 사용합니다.\n각 관리기관의 사고 발생시 서울시청에서는 어떠한 책임도 지지않습니다.\n시설이용료 납부는 각 관리기관에서 규정에 준 합니다.\n본 사이트와 각 관리기관의 규정을 위반할시에는 시설이용 취소 및 시설이용 불허의 조치를 취할 수 있습니다.\n접수시간을 기준으로 브라우저에서 새로고침을 하면 변경된 정보를 볼 수 있습니다.\n2. 시설예약\n비회원일 경우에는 실명 확인을 통하여 사용하실 수 있으며 서울시 통합 회원에 가입 하시게 되면 서울시에서 제공하는 다양하고 많은 혜택을 받으실 수 있습니다.\n3. 상세내용\n\n의금부 도사가 되어 사건을 해결하자 ! \n\n&lsquo; 해결하라 ! 의금부 , 임금님 ○○ 도난 사건 &rsquo; 1 월 교육생 모집 안내 \n\n□ 서울역사박물관 분관 공평도시유적전시관에서는 초등학교 4~6 학년 동반 가족을 대상 으로 초등 사회 교과 연계 온라인 교육프로그램 《 해결하라 ! 의금부 , 임금님 ○○ 도난 사건 》 을 운영합니다 . \n\n□ 교육 개요 \n\n◾ 교육 대상 : 초등학교 4~6 학년 동반 가족 ( 자녀 1 인과 부모 1 인 ) \n\n◾ 교육 인원 : 15 명 내외 ( 회차당 ), 선착순 모집 \n\n◾ 교육 일시 : 2026 년 1 월 13 일 ( 수 ) ~ 1 월 28 일 ( 목 ) 기간 내 매주 수 / 목요일 \n\n- 1 월 13 일 ( 수 ), 1 월 14 일 ( 목 ) / 1 월 20 일 ( 수 ), 1 월 21 일 ( 목 ) / 1 월 27 일 ( 수 ), 1 월 28 일 ( 목 ) \n\n◾ 교육 시간 : 13:30-15:00 (1 시간 30 분 ) \n\n◾ 교육 장소 : 참여 학생 자택 \n\n◾ 교육 방법 : 교구재를 활용한 실시간 온라인 (Zoom) 교육 \n\n* 교구재는 합격자 발표 후 입력하신 주소로 배송됩니다 . \n\n◾ 접수 요건 : 본 교육은 온라인으로 진행되므로 아래의 요건이 갖춰져 있지 않은 경우에는 신청이 어렵습니다 . \n\n① 시청각 학습 장비 \n\n- 스마트폰 , 태블릿 또는 마이크와 웹캠이 포함된 컴퓨터 ( 노트북 , 데스크탑 ) 중 1 대 \n\n- 마이크 기능이 포함된 이어폰 또는 헤드셋 중 1 개 \n\n② 인터넷 접속 환경 : \n\n- 줌 (zoom) 화상회의 프로그램을 활용하여 실시간 원격 수업이 가능한 인터넷 환경 구비 \n\n◾ 수 강 료 : 무료 \n\n□ 모집 및 발표 \n\n◾ 모집 기간 : 2026.12.29.( 화 ) 10:00 ~ 2027.1.6.( 수 ) 17:00 \n\n◾ 신청 방법 : 인터넷 선착순 접수 ( 한 가족 당 1 회차만 신청 가능 ) \n\n① 서울역사박물관 홈페이지 ( www.museum.seoul.kr ) &rarr; 교육 &rarr; 교육예약 &rarr; 가족프로그램 \n\n&rarr; [ 공평도시유적전시관 ] 2027 년 온라인교육 &lsquo; 해결하라 ! 의금부 , 임금님 00 도난사건 &rsquo; 예약신청 \n\n② 서울시 공공서비스예약 ( http://yeyak.seoul.go.kr ) &rarr; 교육강좌 &rarr; 역사 &rarr; [ 공평도시유적전시관 ] 2027 년 온라인교육 &lsquo; 해결하라 ! 의금부 , 임금님 00 도난사건 &rsquo; 예약신청 \n\n4. 주의사항\n※ 교육 신청 시 주의사항 ( 필독 ) \n\n* 본 프로그램은 1 회 수업으로 기간 내 교육 내용은 모두 동일합니다 . \n\n* 해당 교육은 가족 ( 자녀 1 인 , 부모 1 인 ) 프로그램입니다 . 한 가…"
      }
    ]
  },
  {
    "id": "seoul-education-21f7605b",
    "name": "서울역사박물관",
    "fullPlaceName": "서울역사박물관",
    "operationScope": "insideSeoul",
    "district": "종로구",
    "locationLabel": "서울 종로구",
    "primaryCategory": "historyCulture",
    "categoryNames": [
      "historyCulture"
    ],
    "originalCategoryNames": [
      "역사"
    ],
    "longitude": 126.97037430869801,
    "latitude": 37.570500279648634,
    "imageUrl": "https://yeyak.seoul.go.kr/web/common/file/FileDown.do?file_id=1797210162830AEKFFLDSZ4S9K1BN5CJKJ1FC6",
    "officialUrl": "https://yeyak.seoul.go.kr/web/reservation/selectReservView.do?rsv_svc_id=S261214095621975412",
    "programCount": 2,
    "programs": [
      {
        "serviceId": "S261214095621975412",
        "title": "2027년 겨울방학 교육프로그램 내 친구 박물관 모집",
        "originalCategory": "역사",
        "category": "historyCulture",
        "statusText": "접수종료",
        "paidType": "무료",
        "targetText": "어린이(내 친구 박물관)",
        "audienceTags": [
          "children"
        ],
        "receptionStartAt": "2026-12-16T10:00:00",
        "receptionEndAt": "2026-12-29T00:00:00",
        "useStartAt": "2026-12-14T00:00:00",
        "useEndAt": "2027-02-02T00:00:00",
        "serviceUrl": "https://yeyak.seoul.go.kr/web/reservation/selectReservView.do?rsv_svc_id=S261214095621975412",
        "imageUrl": "https://yeyak.seoul.go.kr/web/common/file/FileDown.do?file_id=1797210162830AEKFFLDSZ4S9K1BN5CJKJ1FC6",
        "telephone": "02-724-0236,0191",
        "detailText": "1. 공공시설 예약서비스 이용시 필수 준수사항\n모든 서비스의 이용은 담당 기관의 규정에 따릅니다. 각 시설의 규정 및 허가조건을 반드시 준수하여야 합니다.\n각 관리기관의 시설물과 부대시설을 이용함에 있어 담당자들과 협의 후 사용합니다.\n각 관리기관의 사고 발생시 서울시청에서는 어떠한 책임도 지지않습니다.\n시설이용료 납부는 각 관리기관에서 규정에 준 합니다.\n본 사이트와 각 관리기관의 규정을 위반할시에는 시설이용 취소 및 시설이용 불허의 조치를 취할 수 있습니다.\n접수시간을 기준으로 브라우저에서 새로고침을 하면 변경된 정보를 볼 수 있습니다.\n2. 시설예약\n비회원일 경우에는 실명 확인을 통하여 사용하실 수 있으며 서울시 통합 회원에 가입 하시게 되면 서울시에서 제공하는 다양하고 많은 혜택을 받으실 수 있습니다.\n3. 상세내용\n\n4. 주의사항\n\n* 개인 및 사설 단체는 신청이 불가 합니다.\n\n* 최소 10명 이상, 최대 20명 이하 참여 가능합니다. 최소인원을 반드시 지켜주시기 바랍니다.\n\n* 신청인원이 최소 10명 미만일 경우 교육이 취소 될 수 있습니다.\n\n* 2027년 입학하는 예비 1학년은 참여하실 수 없습니다. \n\n* 기관에서 박물관으로 방문해 진행하는 교육프로그램 으로, 선정된 기관에는 해당 교육일에 차량을 무료로 제공 합니다."
      },
      {
        "serviceId": "S261217141334982364",
        "title": "기증유물특별전《사대부본색 정원용》전시 연계 특강",
        "originalCategory": "역사",
        "category": "historyCulture",
        "statusText": "예약마감",
        "paidType": "무료",
        "targetText": "성인(특강에 관심 있는 성인 누구나)",
        "audienceTags": [
          "all",
          "adult"
        ],
        "receptionStartAt": "2026-12-21T10:00:00",
        "receptionEndAt": "2027-01-04T17:00:00",
        "useStartAt": "2026-12-21T00:00:00",
        "useEndAt": "2027-01-09T00:00:00",
        "serviceUrl": "https://yeyak.seoul.go.kr/web/reservation/selectReservView.do?rsv_svc_id=S261217141334982364",
        "imageUrl": "https://yeyak.seoul.go.kr/web/common/file/FileDown.do?file_id=17975548793248CSNWPY7B9GA0UON0L8NY4DH7",
        "telephone": "02-724-0199 / 0191",
        "detailText": "1. 공공시설 예약서비스 이용시 필수 준수사항\n모든 서비스의 이용은 담당 기관의 규정에 따릅니다. 각 시설의 규정 및 허가조건을 반드시 준수하여야 합니다.\n각 관리기관의 시설물과 부대시설을 이용함에 있어 담당자들과 협의 후 사용합니다.\n각 관리기관의 사고 발생시 서울시청에서는 어떠한 책임도 지지않습니다.\n시설이용료 납부는 각 관리기관에서 규정에 준 합니다.\n본 사이트와 각 관리기관의 규정을 위반할시에는 시설이용 취소 및 시설이용 불허의 조치를 취할 수 있습니다.\n접수시간을 기준으로 브라우저에서 새로고침을 하면 변경된 정보를 볼 수 있습니다.\n2. 시설예약\n비회원일 경우에는 실명 확인을 통하여 사용하실 수 있으며 서울시 통합 회원에 가입 하시게 되면 서울시에서 제공하는 다양하고 많은 혜택을 받으실 수 있습니다.\n3. 상세내용\n\n4. 주의사항\n&bull; 신청 시 등록한 인원에 한해 참여할 수 있으며 , 현장에서 추가 인원의 동반 및 참여는 불가합니다 . \n\n&bull; 강의는 1 층 1 학습실에서 진행됩니다 . \n\n&bull; 지원자 1 명이 여러 아이디로 중복신청 시 교육 대상에서 제외됩니다 . \n\n&bull; 불가피한 사정으로 신청 이후 취소를 원하시는 분은 반드시 유선으로 연락을 주시기 바라며 , 연락 없이 무단으로 불참하시는 경우에는 이후 서울역사박물관 교육 참여가 제한됩니다 . \n\n&bull; 특강 참여를 원하는 분께서는 신청 전 반드시 본 공지문을 충분히 숙지하시길 바라며 , 공지문 미숙지로 인해 발생하는 책임은 본인에게 있음을 반드시 유의하여 주시길 바랍니다 . \n\n&bull; 체험 시 촬영된 사진은 홍보 , 발간물 등의 자료로 활용될 수 있습니다 ."
      }
    ]
  },
  {
    "id": "seoul-education-7df273b4",
    "name": "한양도성박물관",
    "fullPlaceName": "한양도성박물관",
    "operationScope": "insideSeoul",
    "district": "종로구",
    "locationLabel": "서울 종로구",
    "primaryCategory": "historyCulture",
    "categoryNames": [
      "historyCulture"
    ],
    "originalCategoryNames": [
      "역사"
    ],
    "longitude": 127.0085126174,
    "latitude": 37.5728570893,
    "imageUrl": "https://yeyak.seoul.go.kr/web/common/file/FileDown.do?file_id=1795754215401SKSVYXQ1S8GCP8S401WHMCN4Y",
    "officialUrl": "https://yeyak.seoul.go.kr/web/reservation/selectReservView.do?rsv_svc_id=S261127133257580270",
    "programCount": 4,
    "programs": [
      {
        "serviceId": "S261127134111179230",
        "title": "[한양도성박물관] 2027년 겨울방학-각자성석을 찾아라",
        "originalCategory": "역사",
        "category": "historyCulture",
        "statusText": "접수종료",
        "paidType": "무료",
        "targetText": "어린이((예비)초4~6학년)",
        "audienceTags": [
          "children",
          "family"
        ],
        "receptionStartAt": "2026-12-07T10:00:00",
        "receptionEndAt": "2026-12-23T16:00:00",
        "useStartAt": "2026-12-02T00:00:00",
        "useEndAt": "2027-02-03T00:00:00",
        "serviceUrl": "https://yeyak.seoul.go.kr/web/reservation/selectReservView.do?rsv_svc_id=S261127134111179230",
        "imageUrl": "https://yeyak.seoul.go.kr/web/common/file/FileDown.do?file_id=17957545952194AXK6Z46BR7F93DUOGILF75N4",
        "telephone": "02-724-0239",
        "detailText": "1. 공공시설 예약서비스 이용시 필수 준수사항\n모든 서비스의 이용은 담당 기관의 규정에 따릅니다. 각 시설의 규정 및 허가조건을 반드시 준수하여야 합니다.\n각 관리기관의 시설물과 부대시설을 이용함에 있어 담당자들과 협의 후 사용합니다.\n각 관리기관의 사고 발생시 서울시청에서는 어떠한 책임도 지지않습니다.\n시설이용료 납부는 각 관리기관에서 규정에 준 합니다.\n본 사이트와 각 관리기관의 규정을 위반할시에는 시설이용 취소 및 시설이용 불허의 조치를 취할 수 있습니다.\n접수시간을 기준으로 브라우저에서 새로고침을 하면 변경된 정보를 볼 수 있습니다.\n2. 시설예약\n비회원일 경우에는 실명 확인을 통하여 사용하실 수 있으며 서울시 통합 회원에 가입 하시게 되면 서울시에서 제공하는 다양하고 많은 혜택을 받으실 수 있습니다.\n3. 상세내용\n\n4. 주의사항\n- 서울역사박물관 분관인 한양도성박물관에서 운영하는 겨울방학 교육 프로그램입니다.\n\n- 초등학교 (예비)4~6학년 개인을 대상으로 진행되며, 참가대상 이외 학년은 수업에 참가할 수 없습니다.\n\n- 참가 학생만 수업에 참여하며 보호자는 수업에 참여하지 않고 수업이 끝날 때까지 학습실 밖에서 기다려 주셔야 합니다.\n\n- 교육활동 중 사진촬영이 진행되며 촬영된 사진은 교육 홍보 및 발간물 등에 자료로 활용됩니다. 수업을 신청하시면 초상권 활용에 동의하시는 것으로 간주합니다.\n\n- 문의사항이 있으신 경우 조사연구과(한양도성연구소) 02-724-0239, 0292로 연락하여 주시기 바랍니다."
      },
      {
        "serviceId": "S261127134559435481",
        "title": "[한양도성박물관] 2027년 겨울방학-박물관에서 만나는 숭례문",
        "originalCategory": "역사",
        "category": "historyCulture",
        "statusText": "접수종료",
        "paidType": "무료",
        "targetText": "어린이((예비)초4~6학년)",
        "audienceTags": [
          "children",
          "family"
        ],
        "receptionStartAt": "2026-12-07T10:00:00",
        "receptionEndAt": "2026-12-23T16:00:00",
        "useStartAt": "2026-12-02T00:00:00",
        "useEndAt": "2027-01-29T00:00:00",
        "serviceUrl": "https://yeyak.seoul.go.kr/web/reservation/selectReservView.do?rsv_svc_id=S261127134559435481",
        "imageUrl": "https://yeyak.seoul.go.kr/web/common/file/FileDown.do?file_id=1795755132911JKDHP3OPC2JJDBBNOGFQP96V0",
        "telephone": "02-724-0239",
        "detailText": "1. 공공시설 예약서비스 이용시 필수 준수사항\n모든 서비스의 이용은 담당 기관의 규정에 따릅니다. 각 시설의 규정 및 허가조건을 반드시 준수하여야 합니다.\n각 관리기관의 시설물과 부대시설을 이용함에 있어 담당자들과 협의 후 사용합니다.\n각 관리기관의 사고 발생시 서울시청에서는 어떠한 책임도 지지않습니다.\n시설이용료 납부는 각 관리기관에서 규정에 준 합니다.\n본 사이트와 각 관리기관의 규정을 위반할시에는 시설이용 취소 및 시설이용 불허의 조치를 취할 수 있습니다.\n접수시간을 기준으로 브라우저에서 새로고침을 하면 변경된 정보를 볼 수 있습니다.\n2. 시설예약\n비회원일 경우에는 실명 확인을 통하여 사용하실 수 있으며 서울시 통합 회원에 가입 하시게 되면 서울시에서 제공하는 다양하고 많은 혜택을 받으실 수 있습니다.\n3. 상세내용\n\n4. 주의사항\n- 서울역사박물관 분관인 한양도성박물관에서 운영하는 겨울방학 교육 프로그램입니다.\n\n- 초등학교 (예비)4~6학년 개인을 대상으로 진행되며, 참가대상 이외 학년은 수업에 참가할 수 없습니다.\n\n- 참가 학생만 수업에 참여하며 보호자는 수업에 참여하지 않고 수업이 끝날 때까지 학습실 밖에서 기다려 주셔야 합니다.\n\n- 교육활동 중 사진촬영이 진행되며 촬영된 사진은 교육 홍보 및 발간물 등에 자료로 활용됩니다. 수업을 신청하시면 초상권 활용에 동의하시는 것으로 간주합니다.\n\n- 문의사항이 있으신 경우 조사연구과(한양도성연구소) 02-724-0239, 0292로 연락하여 주시기 바랍니다."
      },
      {
        "serviceId": "S261127140751394284",
        "title": "[한양도성박물관] 2027년 겨울방학-블록으로 배우는 한양도성",
        "originalCategory": "역사",
        "category": "historyCulture",
        "statusText": "접수종료",
        "paidType": "무료",
        "targetText": "가족((예비)초2~6학년)",
        "audienceTags": [
          "children",
          "family"
        ],
        "receptionStartAt": "2026-12-07T10:00:00",
        "receptionEndAt": "2026-12-23T16:00:00",
        "useStartAt": "2026-12-02T00:00:00",
        "useEndAt": "2027-02-04T00:00:00",
        "serviceUrl": "https://yeyak.seoul.go.kr/web/reservation/selectReservView.do?rsv_svc_id=S261127140751394284",
        "imageUrl": "https://yeyak.seoul.go.kr/web/common/file/FileDown.do?file_id=1795756227766J4988UZT6I1OEMLCGY83WJI2L",
        "telephone": "02-724-0292",
        "detailText": "1. 공공시설 예약서비스 이용시 필수 준수사항\n모든 서비스의 이용은 담당 기관의 규정에 따릅니다. 각 시설의 규정 및 허가조건을 반드시 준수하여야 합니다.\n각 관리기관의 시설물과 부대시설을 이용함에 있어 담당자들과 협의 후 사용합니다.\n각 관리기관의 사고 발생시 서울시청에서는 어떠한 책임도 지지않습니다.\n시설이용료 납부는 각 관리기관에서 규정에 준 합니다.\n본 사이트와 각 관리기관의 규정을 위반할시에는 시설이용 취소 및 시설이용 불허의 조치를 취할 수 있습니다.\n접수시간을 기준으로 브라우저에서 새로고침을 하면 변경된 정보를 볼 수 있습니다.\n2. 시설예약\n비회원일 경우에는 실명 확인을 통하여 사용하실 수 있으며 서울시 통합 회원에 가입 하시게 되면 서울시에서 제공하는 다양하고 많은 혜택을 받으실 수 있습니다.\n3. 상세내용\n&crarr; \n\n4. 주의사항\n- 서울역사박물관 분관인 한양도성박물관에서 운영하는 겨울방학 교육 프로그램입니다.\n\n- 초등학교 (예비)2~6학년 학생이 포함된 가족(단체)를 대상으로 하는 교육입니다.\n\n- 보호자께서 학생과 함께 수업에 참여해 주셔야 합니다.\n\n- 최대 참가인원은 보호자를 포함하여 4명입니다.\n\n- 교육활동 중 사진촬영이 진행되며 촬영된 사진은 교육 홍보 및 발간물 등에 자료로 활용됩니다. 교육을 신청하시면 초상권 활용에 동의하시는 것으로 간주합니다.\n\n- 문의사항이 있으신 경우 조사연구과(한양도성연구소) 02-724-0292, 0239로 연락하여 주시기 바랍니다."
      },
      {
        "serviceId": "S261127133257580270",
        "title": "[한양도성박물관] 2027년 겨울방학-옛 지도 속 한양도성",
        "originalCategory": "역사",
        "category": "historyCulture",
        "statusText": "접수종료",
        "paidType": "무료",
        "targetText": "어린이((예비)초2~3학년)",
        "audienceTags": [
          "children",
          "family"
        ],
        "receptionStartAt": "2026-12-07T10:00:00",
        "receptionEndAt": "2026-12-23T16:00:00",
        "useStartAt": "2026-12-02T00:00:00",
        "useEndAt": "2027-02-03T00:00:00",
        "serviceUrl": "https://yeyak.seoul.go.kr/web/reservation/selectReservView.do?rsv_svc_id=S261127133257580270",
        "imageUrl": "https://yeyak.seoul.go.kr/web/common/file/FileDown.do?file_id=1795754215401SKSVYXQ1S8GCP8S401WHMCN4Y",
        "telephone": "02-724-0292",
        "detailText": "1. 공공시설 예약서비스 이용시 필수 준수사항\n모든 서비스의 이용은 담당 기관의 규정에 따릅니다. 각 시설의 규정 및 허가조건을 반드시 준수하여야 합니다.\n각 관리기관의 시설물과 부대시설을 이용함에 있어 담당자들과 협의 후 사용합니다.\n각 관리기관의 사고 발생시 서울시청에서는 어떠한 책임도 지지않습니다.\n시설이용료 납부는 각 관리기관에서 규정에 준 합니다.\n본 사이트와 각 관리기관의 규정을 위반할시에는 시설이용 취소 및 시설이용 불허의 조치를 취할 수 있습니다.\n접수시간을 기준으로 브라우저에서 새로고침을 하면 변경된 정보를 볼 수 있습니다.\n2. 시설예약\n비회원일 경우에는 실명 확인을 통하여 사용하실 수 있으며 서울시 통합 회원에 가입 하시게 되면 서울시에서 제공하는 다양하고 많은 혜택을 받으실 수 있습니다.\n3. 상세내용\n\n4. 주의사항\n- 서울역사박물관 분관인 한양도성박물관에서 운영하는 겨울방학 교육 프로그램입니다.\n\n- 초등학교 (예비)2~3학년 개인을 대상으로 진행되며, 참가대상 이외 학년은 수업에 참가할 수 없습니다.\n\n- 참가 학생만 수업에 참여하며 보호자는 수업에 참여하지 않고 수업이 끝날 때까지 학습실 밖에서 기다려 주셔야 합니다.\n\n- 교육활동 중 사진촬영이 진행되며 촬영된 사진은 교육 홍보 및 발간물 등에 자료로 활용됩니다. 수업을 신청하시면 초상권 활용에 동의하시는 것으로 간주합니다.\n\n- 문의사항이 있으신 경우 조사연구과(한양도성연구소) 02-724-0292, 0239로 연락하여 주시기 바랍니다."
      }
    ]
  },
  {
    "id": "seoul-education-31a8d01a",
    "name": "동대문역사관",
    "fullPlaceName": "동대문역사문화공원>동대문역사관",
    "operationScope": "insideSeoul",
    "district": "중구",
    "locationLabel": "서울 중구",
    "primaryCategory": "historyCulture",
    "categoryNames": [
      "historyCulture"
    ],
    "originalCategoryNames": [
      "역사"
    ],
    "longitude": 127.0091320642,
    "latitude": 37.565587811,
    "imageUrl": "https://yeyak.seoul.go.kr/web/common/file/FileDown.do?file_id=1795755738966WELZY9KIAUD1B8BZP6F10TOGG",
    "officialUrl": "https://yeyak.seoul.go.kr/web/reservation/selectReservView.do?rsv_svc_id=S261127135615125015",
    "programCount": 1,
    "programs": [
      {
        "serviceId": "S261127135615125015",
        "title": "[동대문역사관] 2027년 겨울방학-동대문지역의 역사이야기",
        "originalCategory": "역사",
        "category": "historyCulture",
        "statusText": "접수종료",
        "paidType": "무료",
        "targetText": "가족((예비)초3~6학년)",
        "audienceTags": [
          "children",
          "family"
        ],
        "receptionStartAt": "2026-12-07T10:00:00",
        "receptionEndAt": "2026-12-23T16:00:00",
        "useStartAt": "2026-12-02T00:00:00",
        "useEndAt": "2027-02-04T00:00:00",
        "serviceUrl": "https://yeyak.seoul.go.kr/web/reservation/selectReservView.do?rsv_svc_id=S261127135615125015",
        "imageUrl": "https://yeyak.seoul.go.kr/web/common/file/FileDown.do?file_id=1795755738966WELZY9KIAUD1B8BZP6F10TOGG",
        "telephone": "02-724-0239",
        "detailText": "1. 공공시설 예약서비스 이용시 필수 준수사항\n모든 서비스의 이용은 담당 기관의 규정에 따릅니다. 각 시설의 규정 및 허가조건을 반드시 준수하여야 합니다.\n각 관리기관의 시설물과 부대시설을 이용함에 있어 담당자들과 협의 후 사용합니다.\n각 관리기관의 사고 발생시 서울시청에서는 어떠한 책임도 지지않습니다.\n시설이용료 납부는 각 관리기관에서 규정에 준 합니다.\n본 사이트와 각 관리기관의 규정을 위반할시에는 시설이용 취소 및 시설이용 불허의 조치를 취할 수 있습니다.\n접수시간을 기준으로 브라우저에서 새로고침을 하면 변경된 정보를 볼 수 있습니다.\n2. 시설예약\n비회원일 경우에는 실명 확인을 통하여 사용하실 수 있으며 서울시 통합 회원에 가입 하시게 되면 서울시에서 제공하는 다양하고 많은 혜택을 받으실 수 있습니다.\n3. 상세내용\n\n4. 주의사항\n- 서울역사박물관 분관인 동대문역사관에서 운영하는 겨울방학 교육 프로그램입니다.\n\n- 초등학교 (예비)3~6학년 학생이 포함된 가족(단체)를 대상으로 하는 교육입니다.\n\n- 보호자께서 학생과 함께 수업에 참여해 주셔야 합니다.\n\n- 최대 참가인원은 보호자를 포함하여 4명입니다.\n\n- 교육 활동 중 사진촬영이 진행되며 촬영된 사진은 교육 홍보 및 발간물 등에 자료로 활용됩니다. 교육을 신청하시면 초상권 활용에 동의하시는 것으로 간주합니다.\n\n- 문의사항이 있으신 경우 조사연구과(한양도성연구소) 02-724-0239, 0292로 연락하여 주시기 바랍니다."
      }
    ]
  },
  {
    "id": "seoul-education-54bc3b66",
    "name": "서울특별시청 8층 하늘광장갤러리",
    "fullPlaceName": "서울특별시청 8층 하늘광장갤러리",
    "operationScope": "insideSeoul",
    "district": "중구",
    "locationLabel": "서울 중구",
    "primaryCategory": "craftMaking",
    "categoryNames": [
      "craftMaking"
    ],
    "originalCategoryNames": [
      "공예/취미"
    ],
    "longitude": 126.97783,
    "latitude": 37.56632,
    "imageUrl": "https://yeyak.seoul.go.kr/web/common/file/FileDown.do?file_id=1798612146543E3J9OWQ5TY2IMU8DULA6LOCLQ",
    "officialUrl": "https://yeyak.seoul.go.kr/web/reservation/selectReservView.do?rsv_svc_id=S261230151653435417",
    "programCount": 1,
    "programs": [
      {
        "serviceId": "S261230151653435417",
        "title": "종이 카메라를 만들며 사진 배우기 (1/6 오전,오후)",
        "originalCategory": "공예/취미",
        "category": "craftMaking",
        "statusText": "예약마감",
        "paidType": "유료",
        "targetText": "어린이",
        "audienceTags": [
          "children",
          "family"
        ],
        "receptionStartAt": "2026-12-31T10:00:00",
        "receptionEndAt": "2027-01-05T16:00:00",
        "useStartAt": "2026-12-30T00:00:00",
        "useEndAt": "2027-01-06T00:00:00",
        "serviceUrl": "https://yeyak.seoul.go.kr/web/reservation/selectReservView.do?rsv_svc_id=S261230151653435417",
        "imageUrl": "https://yeyak.seoul.go.kr/web/common/file/FileDown.do?file_id=1798612146543E3J9OWQ5TY2IMU8DULA6LOCLQ",
        "telephone": "",
        "detailText": "1. 공공시설 예약서비스 이용시 필수 준수사항\n모든 서비스의 이용은 담당 기관의 규정에 따릅니다. 각 시설의 규정 및 허가조건을 반드시 준수하여야 합니다.\n각 관리기관의 시설물과 부대시설을 이용함에 있어 담당자들과 협의 후 사용합니다.\n각 관리기관의 사고 발생시 서울시청에서는 어떠한 책임도 지지않습니다.\n시설이용료 납부는 각 관리기관에서 규정에 준 합니다.\n본 사이트와 각 관리기관의 규정을 위반할시에는 시설이용 취소 및 시설이용 불허의 조치를 취할 수 있습니다.\n접수시간을 기준으로 브라우저에서 새로고침을 하면 변경된 정보를 볼 수 있습니다.\n2. 시설예약\n비회원일 경우에는 실명 확인을 통하여 사용하실 수 있으며 서울시 통합 회원에 가입 하시게 되면 서울시에서 제공하는 다양하고 많은 혜택을 받으실 수 있습니다.\n3. 상세내용\n12월 31일( 목 ) 오전 10시부터 접수 시작됩니다. (각 회차당 선착순 8명, 마감 빠릅니다!!!)\n\n접수 후 2시간 이내에 결제되지 않은 건은 자동 취소되오니, 반드시 결제까지 마쳐주세요. \n\n⚠️하나카드로는 결제가 불가하오니, 다른 카드로 결제해 주시기 바랍니다. \n\n**참가대상 : 보호자의 도움이 필요하지 않은 어린이 \n\n**스마트폰 지참 필수(보호자 스마트폰 가능) \n\n4. 주의사항"
      }
    ]
  },
  {
    "id": "seoul-education-f02ef804",
    "name": "한양도성유적전시관",
    "fullPlaceName": "한양도성유적전시관",
    "operationScope": "insideSeoul",
    "district": "중구",
    "locationLabel": "서울 중구",
    "primaryCategory": "cookingFood",
    "categoryNames": [
      "cookingFood"
    ],
    "originalCategoryNames": [
      "역사"
    ],
    "longitude": 126.9818,
    "latitude": 37.55418,
    "imageUrl": "https://yeyak.seoul.go.kr/web/common/file/FileDown.do?file_id=1798438507846SJ0HFA51D42J3NIQ1X2B5EXHO",
    "officialUrl": "https://yeyak.seoul.go.kr/web/reservation/selectReservView.do?rsv_svc_id=S261228151508526101",
    "programCount": 1,
    "programs": [
      {
        "serviceId": "S261228151508526101",
        "title": "2027년 한양도성 유적전시관 교육프로그램(시범운영) - 시간을 걷는 남산탐험대",
        "originalCategory": "역사",
        "category": "cookingFood",
        "statusText": "접수중",
        "paidType": "무료",
        "targetText": "어린이(초등학교 4~5학년)",
        "audienceTags": [
          "children",
          "adult",
          "family"
        ],
        "receptionStartAt": "2026-12-31T00:01:00",
        "receptionEndAt": "2027-02-25T23:55:00",
        "useStartAt": "2026-12-30T00:00:00",
        "useEndAt": "2027-02-27T00:00:00",
        "serviceUrl": "https://yeyak.seoul.go.kr/web/reservation/selectReservView.do?rsv_svc_id=S261228151508526101",
        "imageUrl": "https://yeyak.seoul.go.kr/web/common/file/FileDown.do?file_id=1798438507846SJ0HFA51D42J3NIQ1X2B5EXHO",
        "telephone": "02-779-9871",
        "detailText": "1. 공공시설 예약서비스 이용시 필수 준수사항\n모든 서비스의 이용은 담당 기관의 규정에 따릅니다. 각 시설의 규정 및 허가조건을 반드시 준수하여야 합니다.\n각 관리기관의 시설물과 부대시설을 이용함에 있어 담당자들과 협의 후 사용합니다.\n각 관리기관의 사고 발생시 서울시청에서는 어떠한 책임도 지지않습니다.\n시설이용료 납부는 각 관리기관에서 규정에 준 합니다.\n본 사이트와 각 관리기관의 규정을 위반할시에는 시설이용 취소 및 시설이용 불허의 조치를 취할 수 있습니다.\n접수시간을 기준으로 브라우저에서 새로고침을 하면 변경된 정보를 볼 수 있습니다.\n2. 시설예약\n비회원일 경우에는 실명 확인을 통하여 사용하실 수 있으며 서울시 통합 회원에 가입 하시게 되면 서울시에서 제공하는 다양하고 많은 혜택을 받으실 수 있습니다.\n3. 상세내용\n한양도성 유적전시관에서 시행하는 어린이 대상 교육프로그램으로,\n\n조선시대 ~ 현대에 이르는 회현자락을 중심으로 한 남산의 역사에 대한\n\n현장 체험형 학습의 기회를 제공합니다.\n\n○ 대 상 : 초등학교 4~5학년(권장) \n\n○ 장 소 : 한양도성 유적전시관(서울시 중구 소월로 99)\n\n○ 기 간 : 2027년 1월 5일(화)~ 2월 27일(토) \n\n○ 요 일 : 기간 내 화, 목, 토요일 \n\n○ 시 간 : 09:30 ~ 11:00 / 13:30 ~ 15:00 \n\n○ 인 원 : 교육시간 1팀 당 10명 이내(최대 2팀) \n\n○ 진행방식 \n\n- 강사 1인에 의한 현장 인솔(전시안내센터 ~ 야외 유적 일대),\n\n- 체험 활동지 작성 완료 후 인증사진 촬영, 활동 완료 기념품 증정\n\n○ 참 가 비 : 무료\n\n○ 신청방법 : 서울시공공서비스 예약 을 통한 선착순 신청 \n\n4. 주의사항\n1. 본 프로그램은 초등학교 4~5학년 정도의 학습 단계에 있는 어린이를 대상으로 합니다.\n\n2. 어린이를 동반하여 오신 성인(부모, 교사 등)은 교육프로그램 진행 현장에 참여하실 수 있으며,\n\n현장 참여를 원하지 않으실 경우, 교육시간 동안 한양도성 유적전시관 전시안내센터 내 휴게실에서\n\n대기하여 주시기 바랍니다. (휴게실 내 물을 제외한 음식물 및 음료 섭취는 제한됩니다.)\n\n3. 효율적인 교육 진행을 위하여 프로그램 1회당 참여인원은 10명 이내로 제한합니다. 인원을 초과할 경우\n\n팀을 나누어서 신청 부탁드립니다.\n\n4. 자차를 이용해 방문하시는 경우, 주차비는 별도 지원되지 않습니다.(전시관 바로 옆 민간 위탁 공영주차장 운영 중)"
      }
    ]
  },
  {
    "id": "seoul-education-65f28d9",
    "name": "중랑구청 제2청사",
    "fullPlaceName": "중랑구청 제2청사",
    "operationScope": "insideSeoul",
    "district": "중랑구",
    "locationLabel": "서울 중랑구",
    "primaryCategory": "scienceDigital",
    "categoryNames": [
      "scienceDigital"
    ],
    "originalCategoryNames": [
      "기타"
    ],
    "longitude": 127.09423180964149,
    "latitude": 37.606115800266586,
    "imageUrl": "https://yeyak.seoul.go.kr/web/common/file/FileDown.do?file_id=1711429007319DU8XEY27QDP78LVDMX8L6761Z",
    "officialUrl": "https://yeyak.seoul.go.kr/web/reservation/selectReservView.do?rsv_svc_id=S230816103447664444",
    "programCount": 1,
    "programs": [
      {
        "serviceId": "S230816103447664444",
        "title": "중랑구디지털상담소",
        "originalCategory": "기타",
        "category": "scienceDigital",
        "statusText": "예약마감",
        "paidType": "무료",
        "targetText": "어르신",
        "audienceTags": [
          "senior"
        ],
        "receptionStartAt": "2024-01-08T00:00:00",
        "receptionEndAt": "2030-12-31T16:00:00",
        "useStartAt": "2024-01-08T00:00:00",
        "useEndAt": "2030-12-31T00:00:00",
        "serviceUrl": "https://yeyak.seoul.go.kr/web/reservation/selectReservView.do?rsv_svc_id=S230816103447664444",
        "imageUrl": "https://yeyak.seoul.go.kr/web/common/file/FileDown.do?file_id=1711429007319DU8XEY27QDP78LVDMX8L6761Z",
        "telephone": "02-2094-1199",
        "detailText": "1. 공공시설 예약서비스 이용시 필수 준수사항\n모든 서비스의 이용은 담당 기관의 규정에 따릅니다. 각 시설의 규정 및 허가조건을 반드시 준수하여야 합니다.\n각 관리기관의 시설물과 부대시설을 이용함에 있어 담당자들과 협의 후 사용합니다.\n각 관리기관의 사고 발생시 서울시청에서는 어떠한 책임도 지지않습니다.\n시설이용료 납부는 각 관리기관에서 규정에 준 합니다.\n본 사이트와 각 관리기관의 규정을 위반할시에는 시설이용 취소 및 시설이용 불허의 조치를 취할 수 있습니다.\n접수시간을 기준으로 브라우저에서 새로고침을 하면 변경된 정보를 볼 수 있습니다.\n2. 시설예약\n비회원일 경우에는 실명 확인을 통하여 사용하실 수 있으며 서울시 통합 회원에 가입 하시게 되면 서울시에서 제공하는 다양하고 많은 혜택을 받으실 수 있습니다.\n3. 상세내용\n○ 이용 대상 : 중랑구민 \n\n○ 운영방법 : 전화상담 및 방문자 1:1 맞춤상담 \n\n- 전화상담 : 일상생활 디지털사용 불편해소 상담 및 강좌안내 \n\n- 방 문 자 : 1:1 맞춤상담 실시 ( 사전예약필수 , 30 분이내 ) \n\n○ 운영장소 : 신내 2 동 구민정보화교육장 (중랑구청 제2청사 지하 1 층 ) \n\n○ 운영시간 : 09:00 ~ 16:00 ( ☎ 02-2094-1199) \n\n○ 상담 및 교육내용 \n\n- 일상 생활속 비대면 온라인 환경 적응에 필요한 디지털상담 \n\n- 컴퓨터 , 스마트 기기 ( 스마트 폰 , 태블릿 등 ) 를 이용시 불편사항 \n\n○ 운영절차 \n\n콜센터를 \n\n통한 전화상담 \n\n및 방문자 \n\n사전접수 \n&rarr; <v:line from=\"0.00pt, 0.12pt\" id=\"_x293428152\" strokeweight=\"2.83pt\" style=\"v-text-anchor:top\" to=\"16.50pt, 0.00pt\"><v:stroke endarrow=\"classic\" endarrowlength=\"medium\" endarrowwidth=\"medium\"></v:stroke></v:line> \n1:1 맞춤 \n\n디지털관련 고충상담 및 상담진행 \n&rarr; <v:line from=\"0.00pt, 0.12pt\" id=\"_x293430312\" strokeweight=\"2.83pt\" style=\"v-text-anchor:top\" to=\"15.69pt, 0.00pt\"><v:stroke endarrow=\"classic\" endarrowlength=\"medium\" endarrowwidth=\"medium\"></v:stroke></v:line> \n상담 완료후 \n\n구민정보화교육 참여안내 \n\n4. 주의사항\n○ 중랑구디지털상담소는 중랑구민(주민등록 기준) 대상으로 운영 됩니다. \n\n○ 인터넷 예약 후 유선 전화로 시간 확정 한 다음 상담 진행\n\n○ 디지털생활(컴퓨터, 스마트기기, 키오스크) 외의 상담은 진행 하기 어렵습니다.\n\n○ 상담내용은 중랑구 구민정보화교육 범주내에서만 가능하며, 교육과정과 무관한 내용은 상담에서 제외 됩니다.\n\n○ 컴퓨터AS, 하드웨어, 주식, 비트코인, 전문가 수준의 데이터관리, SNS 제작등 전문가 적인 지식이 필요한 문의는 상담이 어렵습니다.\n\n○ 상담 예약 없이 방문 했을 시 상담이 어렵습니다."
      }
    ]
  }
];
