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
  210;

export const SEOUL_EDUCATION_PLACE_COUNT =
  77;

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
    "imageUrl": "https://yeyak.seoul.go.kr/web/common/file/FileDown.do?file_id=1795136629972I6QWJZDWLVB03OMXFTNXZUAQ1",
    "officialUrl": "https://yeyak.seoul.go.kr/web/reservation/selectReservView.do?rsv_svc_id=S261120100310146977",
    "programCount": 2,
    "programs": [
      {
        "serviceId": "S261120100310146977",
        "title": "2026유아생태학교(12월,겨울나기, 실내외진행)",
        "originalCategory": "자연/과학",
        "category": "natureEnvironment",
        "statusText": "접수중",
        "paidType": "무료",
        "targetText": "유아(어린이집 (5~7세))",
        "audienceTags": [
          "children"
        ],
        "receptionStartAt": "2026-11-25T14:00:00",
        "receptionEndAt": "2026-12-23T17:00:00",
        "useStartAt": "2026-11-20T00:00:00",
        "useEndAt": "2026-12-24T00:00:00",
        "serviceUrl": "https://yeyak.seoul.go.kr/web/reservation/selectReservView.do?rsv_svc_id=S261120100310146977",
        "imageUrl": "https://yeyak.seoul.go.kr/web/common/file/FileDown.do?file_id=1795136629972I6QWJZDWLVB03OMXFTNXZUAQ1",
        "telephone": "02-460-2909(주중 9:00~17:00)",
        "detailText": "1. 공공시설 예약서비스 이용시 필수 준수사항\n모든 서비스의 이용은 담당 기관의 규정에 따릅니다. 각 시설의 규정 및 허가조건을 반드시 준수하여야 합니다.\n각 관리기관의 시설물과 부대시설을 이용함에 있어 담당자들과 협의 후 사용합니다.\n각 관리기관의 사고 발생시 서울시청에서는 어떠한 책임도 지지않습니다.\n시설이용료 납부는 각 관리기관에서 규정에 준 합니다.\n본 사이트와 각 관리기관의 규정을 위반할시에는 시설이용 취소 및 시설이용 불허의 조치를 취할 수 있습니다.\n접수시간을 기준으로 브라우저에서 새로고침을 하면 변경된 정보를 볼 수 있습니다.\n2. 시설예약\n비회원일 경우에는 실명 확인을 통하여 사용하실 수 있으며 서울시 통합 회원에 가입 하시게 되면 서울시에서 제공하는 다양하고 많은 혜택을 받으실 수 있습니다.\n3. 상세내용\n&crarr; &crarr; &crarr; &crarr; &crarr; &crarr; \n\n4. 주의사항\n* 무단 결석은 이용을 원하는 다른 분들에게 피해를 주는 일입니다.\n\n* 원활한 진행을 위해 예약 취소는 프로그램 신청 1일 전까지 꼭 취소해 주세요.\n\n* 프로그램은 그 과정이 사진/영상촬영될 수 있으며, 내부 보고용 및 서울시 홍보목적으로 사용될 수 있습니다.\n\n* 식수, 일회용품 등이 제공되지 않으니 개인 물 등을 지참해주세요.\n\n* 가급적 대중교통을 이용해주세요(주차비는 지원되지 않습니다.) \n\n* 폭설, 한파, 미세먼지, 우천 등 기상 상황, 모집인원 미달 등에 따라 프로그램이 취소 될 수 있습니다. \n\n* 취소수수료는 서울특별시 도시공원조례 제19조(요금 등의 환불) 내용에 따릅니다. \n\n1. 천재지변 및 불가항력 등의 사유로 인하여 취소한 경우: 이용료 전액 반환\n\n2. 사용일 7일 전까지 취소한 경우 또는 예약당일 취소: 이용료 전액 반환\n\n3. 사용일 6일 ~ 3일전까지 취소한 경우: 이용료의 100분의 10을 공제한 나머지 금액 반환\n\n4. 사용일 2일 ~ 1일전까지 취소한 경우: 이용료의 100분의 30을 공제한 나머지 금액 반환 5. 사용일 이후 취소한 경우: 환불불가"
      },
      {
        "serviceId": "S261120102030985551",
        "title": "2026소소한 자연공작소(12월, 목화리스)",
        "originalCategory": "자연/과학",
        "category": "natureEnvironment",
        "statusText": "예약마감",
        "paidType": "유료",
        "targetText": "가족(7세이상+보호자)",
        "audienceTags": [
          "family"
        ],
        "receptionStartAt": "2026-11-25T14:00:00",
        "receptionEndAt": "2026-12-12T17:00:00",
        "useStartAt": "2026-11-20T00:00:00",
        "useEndAt": "2026-12-13T00:00:00",
        "serviceUrl": "https://yeyak.seoul.go.kr/web/reservation/selectReservView.do?rsv_svc_id=S261120102030985551",
        "imageUrl": "https://yeyak.seoul.go.kr/web/common/file/FileDown.do?file_id=1795137826774DI95XA8PXT1ER3R784FZGS01P",
        "telephone": "02-460-2909(주중 9:00~16:00)",
        "detailText": "1. 공공시설 예약서비스 이용시 필수 준수사항\n모든 서비스의 이용은 담당 기관의 규정에 따릅니다. 각 시설의 규정 및 허가조건을 반드시 준수하여야 합니다.\n각 관리기관의 시설물과 부대시설을 이용함에 있어 담당자들과 협의 후 사용합니다.\n각 관리기관의 사고 발생시 서울시청에서는 어떠한 책임도 지지않습니다.\n시설이용료 납부는 각 관리기관에서 규정에 준 합니다.\n본 사이트와 각 관리기관의 규정을 위반할시에는 시설이용 취소 및 시설이용 불허의 조치를 취할 수 있습니다.\n접수시간을 기준으로 브라우저에서 새로고침을 하면 변경된 정보를 볼 수 있습니다.\n2. 시설예약\n비회원일 경우에는 실명 확인을 통하여 사용하실 수 있으며 서울시 통합 회원에 가입 하시게 되면 서울시에서 제공하는 다양하고 많은 혜택을 받으실 수 있습니다.\n3. 상세내용\n&crarr; \n\n4. 주의사항\n\n========================================= \n\n* 무단 결석은 이용을 원하는 다른 분들에게 피해를 주는 일입니다 . \n\n* 원활한 진행을 위해 예약 취소는 프로그램 신청 1 일 전까지 꼭 취소해 주세요 . \n\n* 프로그램은 그 과정이 사진 / 영상촬영될 수 있으며 , 내부 보고용 및 서울시 홍보목적으로 사용될 수 있습니다 . \n\n* 식수 , 일회용품 등이 제공되지 않으니 개인 물 등을 지참해주세요 . \n\n* 가급적 대중교통을 이용해주세요 . \n\n* 폭설 , 한파 , 미세먼지 , 우천 등 기상 상황 , 모집인원 미달 등에 따라 프로그램이 취소 될 수 있습니다 . \n\n* 취소수수료는 서울특별시 도시공원조례 제 19 조 ( 요금 등의 환불 ) 내용에 따릅니다 . \n\n[ 도시공원 조례 시행규칙 - 제 19 조 ( 요금 등의 환불 ) ] \n\n1. 천재지변 및 불가항력 등의 사유로 인하여 취소한 경우 : 이용료 전액 반환 \n\n2. 사용일 7 일 전까지 취소한 경우 또는 예약당일 취소 : 이용료 전액 반환 \n\n3. 사용일 6 일 ~ 3 일전까지 취소한 경우 : 이용료의 100 분의 10 을 공제한 나머지 금액 반환 \n\n4. 사용일 2 일 ~ 1 일전까지 취소한 경우 : 이용료의 100 분의 30 을 공제한 나머지 금액 반환 5. 사용일 이후 취소한 경우 : 환불불가 \n\n========================================= \n\n감사합니다 ."
      }
    ]
  },
  {
    "id": "seoul-education-e7f0e9c",
    "name": "파믹스가든",
    "fullPlaceName": "파믹스가든",
    "operationScope": "insideSeoul",
    "district": "강동구",
    "locationLabel": "서울 강동구",
    "primaryCategory": "urbanAgriculture",
    "categoryNames": [
      "urbanAgriculture"
    ],
    "originalCategoryNames": [
      "도시농업"
    ],
    "longitude": 127.16072,
    "latitude": 37.55563,
    "imageUrl": "https://yeyak.seoul.go.kr/web/common/file/FileDown.do?file_id=17950532977619KEGNVDPNBT4PAPC6RNSKLNGJ",
    "officialUrl": "https://yeyak.seoul.go.kr/web/reservation/selectReservView.do?rsv_svc_id=S261119105409235644",
    "programCount": 1,
    "programs": [
      {
        "serviceId": "S261119105409235644",
        "title": "(강동구) 반려식물 클리닉 방문예약(12월)",
        "originalCategory": "도시농업",
        "category": "urbanAgriculture",
        "statusText": "접수중",
        "paidType": "무료",
        "targetText": "제한없음(강동구민 및 서울시민)",
        "audienceTags": [
          "all",
          "family"
        ],
        "receptionStartAt": "2026-11-19T11:00:00",
        "receptionEndAt": "2026-12-16T11:00:00",
        "useStartAt": "2026-11-19T00:00:00",
        "useEndAt": "2026-12-18T00:00:00",
        "serviceUrl": "https://yeyak.seoul.go.kr/web/reservation/selectReservView.do?rsv_svc_id=S261119105409235644",
        "imageUrl": "https://yeyak.seoul.go.kr/web/common/file/FileDown.do?file_id=17950532977619KEGNVDPNBT4PAPC6RNSKLNGJ",
        "telephone": "02-428-6551, 02-428-6552",
        "detailText": "1. 공공시설 예약서비스 이용시 필수 준수사항\n모든 서비스의 이용은 담당 기관의 규정에 따릅니다. 각 시설의 규정 및 허가조건을 반드시 준수하여야 합니다.\n각 관리기관의 시설물과 부대시설을 이용함에 있어 담당자들과 협의 후 사용합니다.\n각 관리기관의 사고 발생시 서울시청에서는 어떠한 책임도 지지않습니다.\n시설이용료 납부는 각 관리기관에서 규정에 준 합니다.\n본 사이트와 각 관리기관의 규정을 위반할시에는 시설이용 취소 및 시설이용 불허의 조치를 취할 수 있습니다.\n접수시간을 기준으로 브라우저에서 새로고침을 하면 변경된 정보를 볼 수 있습니다.\n2. 시설예약\n비회원일 경우에는 실명 확인을 통하여 사용하실 수 있으며 서울시 통합 회원에 가입 하시게 되면 서울시에서 제공하는 다양하고 많은 혜택을 받으실 수 있습니다.\n3. 상세내용\n[ 운영개요 ] \n\n■ 운영시간 : 매주 화요일 ~ 토 요일 10:00~17:00 ※ 점심시간 12:00~13:00 제외 \n\n■ 운영장소 : 강동구 파믹스센터 ( 강동구 고덕로 314) \n\n■ 운영대상 : 강동구민 및 서울시민 누구나 \n\n■ 운영내용 : 반려식물 진단 , 처방 , 상담 , 교육 등 \n\n[ 이용안내 ] \n\n■ 전화상담 : 반려식물에 대한 간단한 문제 해결 \n\n- 방법 : 강동구 반려식물 클리닉센터 유선전화 상담 ( ☎ 02-428-6551, 02-428-6552) \n\n- 내용 : 가정에서 식물을 키울 때 발생하는 궁금증이나 간단한 진료 및 상담 \n\n※ 전화로 해결이 어려울 시 센터로 전화 후 예약하여 방문 상담 \n\n■ 방문진료 : 방문치료가 필요한 병든 식물 \n\n- 방법 : 서울시 공공서비스 예약시스템 사전접수 (https://yeyak.seoul.go.kr/) \n\n- 시간 : 매주 화요일 ~ 토 요일 10:00 ~ 17:00 30 분 단위로 인터넷 예약 후 방문 \n\n- 내용 : 반려식물 생리장해 , 병해충 발생 정도에 따른 진단 및 처방 &middot; 진료 \n\n※ 접수 가능 화분 수 1 인 3 개 이하 , 당일 예약 시 전화로 문의 \n\n※ 치료동의서 ( 식물명 , 증상 , 키우는 장소 , 물주는 횟수 , 특이사항 및 동의서 작성 ) 와 사진 첨부 \n\n※ 입원치료가 필요한 경우 서울반려식물병원 ( 서울시농업기술센터 ) 에 이관될 수 있음 . \n\n■ 방문치료 제외대상 \n\n- 고가식물 ( 시가 50 만원 이상 ) \n\n- 시중에서 일반적으로 구입할 수 없는 희귀식물 \n\n- 분재류 일체 및 화분+식물수고 100cm 이상 수목류 \n\n- 화분지름 30cm 이상, 화분길이 30cm 이상 대형화분 등 \n\n- 실외에서 재배하는 식물류\n\n- 치료가 어렵다고 판단되는 식물류 등 \n\n[ 신청자 사전 안내사항 ] \n\n■ 진료 , 치료 , 교육은 사전 예약제로 운영됩니다 . \n\n■ 예약한 시간 10 분 전에는 도착해주시기 바랍니다 . \n\n■ 방문이 어려우시면 사전 예약 취소해주시기 바랍니다 . \n\n■ 예약 접수 시 반려식물 치료동의서를 등록 ( 첨부 ) 후 치료동의서 지참하여 센터를 방문하여 주시기 바랍니다 . ※ 미지참 시 센터에서 작성 가능 \n\n■ 반려식물 치료 후 직접 챙겨 이동하실 경우 에코백 등을 지참하시고 본인 과실로 파손 시 책임지지 않습니다 . \n\n■ 한회차 예약 시 가족단위 및 지인과 같이 방문 가능합니다 . \n\n■ 주차공간이 협소하오니 가급적 대중교통을 이용하여 주시기 바랍니다 . 4. 주의사항"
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
    "longitude": 127.00797,
    "latitude": 37.66233,
    "imageUrl": "https://yeyak.seoul.go.kr/web/common/file/FileDown.do?file_id=17964477304432RG8020NSNGZNGIZ7UQ544HDW",
    "officialUrl": "https://yeyak.seoul.go.kr/web/reservation/selectReservView.do?rsv_svc_id=S260209115119291423",
    "programCount": 2,
    "programs": [
      {
        "serviceId": "S260209115119291423",
        "title": "북한산천문교육센터 1월 정기체험 프로그램",
        "originalCategory": "자연/과학",
        "category": "craftMaking",
        "statusText": "접수중",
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
        "imageUrl": "https://yeyak.seoul.go.kr/web/common/file/FileDown.do?file_id=17964477304432RG8020NSNGZNGIZ7UQ544HDW",
        "telephone": "02-901-2326~7",
        "detailText": "1. 공공시설 예약서비스 이용시 필수 준수사항\n모든 서비스의 이용은 담당 기관의 규정에 따릅니다. 각 시설의 규정 및 허가조건을 반드시 준수하여야 합니다.\n각 관리기관의 시설물과 부대시설을 이용함에 있어 담당자들과 협의 후 사용합니다.\n각 관리기관의 사고 발생시 서울시청에서는 어떠한 책임도 지지않습니다.\n시설이용료 납부는 각 관리기관에서 규정에 준 합니다.\n본 사이트와 각 관리기관의 규정을 위반할시에는 시설이용 취소 및 시설이용 불허의 조치를 취할 수 있습니다.\n접수시간을 기준으로 브라우저에서 새로고침을 하면 변경된 정보를 볼 수 있습니다.\n2. 시설예약\n비회원일 경우에는 실명 확인을 통하여 사용하실 수 있으며 서울시 통합 회원에 가입 하시게 되면 서울시에서 제공하는 다양하고 많은 혜택을 받으실 수 있습니다.\n3. 상세내용\n\n○ 2027년 1월분 정기체험 일정이 2026년 12월 1일(화) 15:00에 오픈됩니다.\n\n○ 다음 2월분 일정은 1월 5일(화) 15:00에 오픈 될 예정입니다. \n\n○ 회원가입은 반드시 보호자 명의로 진행하여 주시기 바랍니다.\n\n○ 결제 단계에서 아동의 학년과 성명을 정확히 기재하여 주시기 바랍니다. \n\n※ 수 강료 감면 대상자는 해당 증빙서류를 반드시 사전에 준비해 주시기 바랍니다.\n\n※ 감면 혜택은 중복 적용이 불가합니다.\n\n※ 감면대상자 예시 \n\n1. 강북구민 &ndash; 자녀의 최근 6개월 이내 발급된 주민등록등본 또는 주민등록초본 스캔본 제출 (20% 감면)\n\n2. 강북구민+다둥이행복카드 &ndash; 최근 6개월 이내 발급된 주민등록등본 스캔본과 다둥이행복카드 전면부 스캔본 둘 다 제출 (30% 감면)\n\n3. 국민기초생활수급자 &ndash; 최근 6개월 이내 발급된 국민기초생활수급자증명서 스캔본 제출 (30% 감면) \n\n4. 한부모가족 &ndash; 최근 6개월 이내 발급된 한부모가족증명서 스캔본 제출 (30% 감면) \n\n5. 장애인 &ndash; 장애인등록증 또는 장애인복지카드 사본 제출 (50% 감면) \n\n감면대상자 온라인 증빙서류 첨부시, 개인정보보호를 위하여 민감한 개인정보는 반드시 가려서(마스킹) 첨부하여 주시기 바랍니다.\n\n※(예시) 강북구 이하의 상세한 도로명주소, 주민등록번호 뒷자리, 신용(체크)카드번호, 유효기간 등\n\n타 지자체(강북구 제외) 주민으로 다둥이행복카드소지자 가정의 경우에는 감면적용되지 않으니 일반요금(15,000원)으로 신청 요망. \n\n4. 주의사항\n\"예약자 안내사항\" \n\n1. 예약취소는 이용예정일 2일전까지 마이페이지를 통해 취소해 주시기 바랍니다.(취소하지 않는 경우 환불 불가)\n\n2. 프로그램 시작시간 10분전까지 도착해주시기 바랍니다.\n\n3. 기상악화로 인해 천체관측이 불가해도 프로그램은 일정대로 실내에서 진행됩니다.\n\n4. 서울시공공예약서비스 신청 시 거주지 인증을 미리 완료 해야, 결제 진행 시 차질없이 진행됩니다.\n\n5. 수강료 감면 기준(첨부문서 확인)에 해당하는 경우 증빙자료를 제출하여 주시기 바랍니다.\n\n※(증빙자료를 제출하지 않는 경우 추후 신청이 어려울 수 있습니다. 2개 이상의 감면 사유에 해당하는 경우 가장 높은 감면율만 적용됩니다.)\n\n6. (주)아스트로캠프와의 협약이 2026년 4월 1일자로 종료되어, 2026년 4월부터 강북구청에서 새로운 커리큘럼으로 직접 운영합니다.\n\n7. 주차장이 이용 불가하오니, 가급적 대중교통 이용을 권장합니다."
      },
      {
        "serviceId": "S260317141541758937",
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
        "receptionStartAt": "2026-11-24T15:00:00",
        "receptionEndAt": "2026-12-27T23:55:00",
        "useStartAt": "2026-03-31T00:00:00",
        "useEndAt": "2026-12-29T00:00:00",
        "serviceUrl": "https://yeyak.seoul.go.kr/web/reservation/selectReservView.do?rsv_svc_id=S260317141541758937",
        "imageUrl": "https://yeyak.seoul.go.kr/web/common/file/FileDown.do?file_id=1795499614471AC1N77XTYYMM476OZCZAN4KUM",
        "telephone": "02-901-2326~7",
        "detailText": "1. 공공시설 예약서비스 이용시 필수 준수사항\n모든 서비스의 이용은 담당 기관의 규정에 따릅니다. 각 시설의 규정 및 허가조건을 반드시 준수하여야 합니다.\n각 관리기관의 시설물과 부대시설을 이용함에 있어 담당자들과 협의 후 사용합니다.\n각 관리기관의 사고 발생시 서울시청에서는 어떠한 책임도 지지않습니다.\n시설이용료 납부는 각 관리기관에서 규정에 준 합니다.\n본 사이트와 각 관리기관의 규정을 위반할시에는 시설이용 취소 및 시설이용 불허의 조치를 취할 수 있습니다.\n접수시간을 기준으로 브라우저에서 새로고침을 하면 변경된 정보를 볼 수 있습니다.\n2. 시설예약\n비회원일 경우에는 실명 확인을 통하여 사용하실 수 있으며 서울시 통합 회원에 가입 하시게 되면 서울시에서 제공하는 다양하고 많은 혜택을 받으실 수 있습니다.\n3. 상세내용\n\n* 매월 첫번째 토,일요일은 관측보강 일정으로 인해 프로그램이 운영되지 않습니다.\n\n* 12월19일(토)은 내부행사 일정으로 인해 프로그램이 운영되지 않습니다.\n\n* 2026년 12월부터 매월 두번째 토요일은 '강북구민'만 참여할 수 있는 날로 지정하여,\n\n프로그램을 운영합니다. \n\n○ 매월 마지막 화요일 15:00에 오픈됩니다. \n\n○ 이번 12월 '1일체험' 일정은 2026년 11월 24일(화) 15:00에 오픈됩니다.\n\n○ 다음 2027년 1월 '1일체험' 일정은 2026년 12월 29일(화) 15:00에 오픈 될 예정입니다. \n\n○ 아이디 1개당 5명까지 예약 가능합니다. \n\n(신청 인원이 5명을 초과할 경우, 추가 인원에 대해서는 별도의 아이디를 생성하여 신청해주시기\n\n바랍니다.) \n\n4. 주의사항\n\"예약자 안내사항\" \n\n1. 예약취소는 이용예정일 2일전까지 마이페이지를 통해 취소해 주시기 바랍니다. \n\n2. 프로그램 시작시간 10분전까지 도착해주시기 바랍니다.\n\n3. 기상 상황(우천 또는 흐림)에 따라 1일 체험 프로그램이 취소될 수 있으며, 취소 시 사전에 별도 안내를 드릴 예정입니다.\n\n4. 청소년은 보호자 동반 필수입니다.\n\n5. 중복신청 시 자동취소 될 수 있습니다."
      }
    ]
  },
  {
    "id": "seoul-education-dcb40d6f",
    "name": "강북구 스마트팜 센터",
    "fullPlaceName": "강북구 스마트팜 센터",
    "operationScope": "insideSeoul",
    "district": "강북구",
    "locationLabel": "서울 강북구",
    "primaryCategory": "urbanAgriculture",
    "categoryNames": [
      "urbanAgriculture"
    ],
    "originalCategoryNames": [
      "도시농업"
    ],
    "longitude": 127.03219622795116,
    "latitude": 37.63626549258254,
    "imageUrl": "https://yeyak.seoul.go.kr/web/common/file/FileDown.do?file_id=1767859271354VX2QSG8DOQ1VMNUXTGIHR4S85",
    "officialUrl": "https://yeyak.seoul.go.kr/web/reservation/selectReservView.do?rsv_svc_id=S250605185735074262",
    "programCount": 1,
    "programs": [
      {
        "serviceId": "S250605185735074262",
        "title": "강북구 스마트팜 센터 반려식물 클리닉",
        "originalCategory": "도시농업",
        "category": "urbanAgriculture",
        "statusText": "접수중",
        "paidType": "무료",
        "targetText": "제한없음",
        "audienceTags": [
          "unspecified"
        ],
        "receptionStartAt": "2026-01-05T00:00:00",
        "receptionEndAt": "2026-12-31T00:00:00",
        "useStartAt": "2026-01-05T00:00:00",
        "useEndAt": "2026-12-31T00:00:00",
        "serviceUrl": "https://yeyak.seoul.go.kr/web/reservation/selectReservView.do?rsv_svc_id=S250605185735074262",
        "imageUrl": "https://yeyak.seoul.go.kr/web/common/file/FileDown.do?file_id=1767859271354VX2QSG8DOQ1VMNUXTGIHR4S85",
        "telephone": "",
        "detailText": "1. 공공시설 예약서비스 이용시 필수 준수사항\n모든 서비스의 이용은 담당 기관의 규정에 따릅니다. 각 시설의 규정 및 허가조건을 반드시 준수하여야 합니다.\n각 관리기관의 시설물과 부대시설을 이용함에 있어 담당자들과 협의 후 사용합니다.\n각 관리기관의 사고 발생시 서울시청에서는 어떠한 책임도 지지않습니다.\n시설이용료 납부는 각 관리기관에서 규정에 준 합니다.\n본 사이트와 각 관리기관의 규정을 위반할시에는 시설이용 취소 및 시설이용 불허의 조치를 취할 수 있습니다.\n접수시간을 기준으로 브라우저에서 새로고침을 하면 변경된 정보를 볼 수 있습니다.\n2. 시설예약\n비회원일 경우에는 실명 확인을 통하여 사용하실 수 있으며 서울시 통합 회원에 가입 하시게 되면 서울시에서 제공하는 다양하고 많은 혜택을 받으실 수 있습니다.\n3. 상세내용\n\n□ 운영개요 \n\n○ 운영시간: 매주 수~일요일 15:00 ~ 18:00\n\n○ 장 소: 강북구 스마트팜 센터 1층 반려식물 클리닉\n\n○ 이용방법: 온라인 또는 전화 예약\n\n- 접수 가능 화분 수: 1인당 3개 이하 \n\n○ 내 용\n\n- 반려식물 상태 진단 및 식물관리 상담\n\n- 반려식물 상태에 따른 분갈이, 약제 처리 등 처방\n\n- 반려식물 관리요령 안내 및 교육\n\n※ 운영시간 내 전화상담(***) 상시 가능하니, 많은 문의 바랍니다. \n4. 주의사항\n※ 반려식물 클리닉 제외대상 \n\n○ 고가식물(50만원 이상) 및 희귀식물(시중에서 일반적으로 구하기 어려운 식물)\n\n○ 분재류 일체 및 수고 100cm 이상 수목\n\n○ 화분지름 50cm 이상 대형 화분\n\n○ 실외에서 재배하는 식물류"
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
    "primaryCategory": "careerYouth",
    "categoryNames": [
      "careerYouth",
      "craftMaking",
      "natureEnvironment"
    ],
    "originalCategoryNames": [
      "청년정보"
    ],
    "longitude": 127.01735,
    "latitude": 37.64741,
    "imageUrl": "https://yeyak.seoul.go.kr/web/common/file/FileDown.do?file_id=1772524512214MGKY2175JVZ5SMTTYFD76OD37",
    "officialUrl": "https://yeyak.seoul.go.kr/web/reservation/selectReservView.do?rsv_svc_id=S260303165512596423",
    "programCount": 3,
    "programs": [
      {
        "serviceId": "S261202172208369894",
        "title": "[서울청년센터 강북] 12월 티톡: 크리스마스 리스 만들기 참여자 모집",
        "originalCategory": "청년정보",
        "category": "craftMaking",
        "statusText": "접수중",
        "paidType": "무료",
        "targetText": "청년",
        "audienceTags": [
          "youth"
        ],
        "receptionStartAt": "2026-12-01T00:00:00",
        "receptionEndAt": "2026-12-13T00:00:00",
        "useStartAt": "2026-12-01T00:00:00",
        "useEndAt": "2026-12-18T00:00:00",
        "serviceUrl": "https://yeyak.seoul.go.kr/web/reservation/selectReservView.do?rsv_svc_id=S261202172208369894",
        "imageUrl": "https://yeyak.seoul.go.kr/web/common/file/FileDown.do?file_id=1796199987540C0R49WN6HUSH70719C5SWAZB1",
        "telephone": "02-908-8236",
        "detailText": "1. 공공시설 예약서비스 이용시 필수 준수사항\n모든 서비스의 이용은 담당 기관의 규정에 따릅니다. 각 시설의 규정 및 허가조건을 반드시 준수하여야 합니다.\n각 관리기관의 시설물과 부대시설을 이용함에 있어 담당자들과 협의 후 사용합니다.\n각 관리기관의 사고 발생시 서울시청에서는 어떠한 책임도 지지않습니다.\n시설이용료 납부는 각 관리기관에서 규정에 준 합니다.\n본 사이트와 각 관리기관의 규정을 위반할시에는 시설이용 취소 및 시설이용 불허의 조치를 취할 수 있습니다.\n접수시간을 기준으로 브라우저에서 새로고침을 하면 변경된 정보를 볼 수 있습니다.\n2. 시설예약\n비회원일 경우에는 실명 확인을 통하여 사용하실 수 있으며 서울시 통합 회원에 가입 하시게 되면 서울시에서 제공하는 다양하고 많은 혜택을 받으실 수 있습니다.\n3. 상세내용\n\n[ 서울청년센터 강북 ] 12 월 티톡 : 크리스마스 리스 만들기 참여자 모집\n\n안녕하세요 ! 서울청년센터 강북입니다 . \n\n이번 12 월 티톡은 청년지원정보를 알아보고 , 나만의 크리스마스 리스를 만들어 보는 시간이에요 ~ \n\n따뜻한 연말 분위기를 담아 , 나만의 크리스마스 리스를 완성해 보아요 ! ✨ 🎄 \n\n다른 청년들과 함께 만들고 이야기 나누며 자연스럽게 교류할 수 있어요 ! 🤝 \n\n📅 일시\n\n1 회차 : 12/18( 금 ) 14:30~15:30 \n\n2 회차 : 12/18( 금 ) 17:00~18:00 \n\n*신청회차를 확인해주세요\n\n📍 장소 : 서울청년센터 강북 지하 1 층 대교육실\n\n🏠 주소 : 서울 강북구 노해로 23 길 123 강북청년창업마루\n\n👥 대상 : 각 회차별 청년 10 명\n\n✅ 신청 방법\n\n서울공공서비스예약 홈페이지에서 &lsquo; 리스 &rsquo; 검색 후 신청 📲 \n\n⚠️ 유의사항\n\n* 선정자 대상으로 안내 문자 발송 예정입니다 . \n\n* 미선정되실 경우 , 별도의 연락이 없음을 안내드립니다 . \n\n* 문자 회신이 있어야 최종 참여 확정됩니다 . \n\n* 회신이 없거나 미선정 시 참여가 어렵습니다 . \n\n* 선정되지 않은 경우 , 현장 참여는 어렵습니다 . \n\n* 신청자가 많을 시 조기 마감될 수 있습니다 . \n\n💬 이런 분들에게 추천해요\n\n✔ 청년지원정보가 필요한 분 📋 \n\n✔ 나만의 크리스마스 분위기를 연출하고 싶은 분 🎄 \n\n✔ 다른 청년들과 자연스럽게 어울리고 싶은 분 👫 \n\n함께 크리스마스 리스를 만들며 이야기 나누고 , 정보도 얻고 , 청년 간 관계도 이어가요 ! 🎨🤝 \n\n또한 이번 티톡에서는 강북청년창업마루 성과공유회도 함께 진행됩니다 . \n\n강북청년창업마루의 다양한 활동과 성과를 함께 확인하고 , 더 많은 청년 여러분의 많은 참여와 관심 부탁드립니다 ! 🙌 \n\n여러분의 참여를 기다려요 ~ 😊 \n\n4. 주의사항\n⚠️ 유의사항 \n\n참여자 선정은 강북구 거주 청년을 우선으로 진행됩니다. \n\n선정 여부는 프로그램 개별 문자로 안내되며, 반드시 회신해주셔야 최종 참여가 확정됩니다. \n\n회신이 없거나 문자를 받지 못한 경우, 프로그램 참여가 어려울 수 있습니다.\n\n무단 불참 시 향후 서울청년센터 강북 프로그램 참여에 제한이 있을 수 있으며,\n\n참여가 어려운 경우에는 행사 2일 전까지 반드시 사전 연락 부탁드립니다."
      },
      {
        "serviceId": "S260303165512596423",
        "title": "[서울청년센터 강북] 2026 청년사례연구소 연구원 모집(~3/22)",
        "originalCategory": "청년정보",
        "category": "careerYouth",
        "statusText": "접수종료",
        "paidType": "무료",
        "targetText": "청년",
        "audienceTags": [
          "youth"
        ],
        "receptionStartAt": "2026-02-20T14:00:00",
        "receptionEndAt": "2026-03-22T17:00:00",
        "useStartAt": "2026-02-20T00:00:00",
        "useEndAt": "2026-12-31T00:00:00",
        "serviceUrl": "https://yeyak.seoul.go.kr/web/reservation/selectReservView.do?rsv_svc_id=S260303165512596423",
        "imageUrl": "https://yeyak.seoul.go.kr/web/common/file/FileDown.do?file_id=1772524512214MGKY2175JVZ5SMTTYFD76OD37",
        "telephone": "02-908-8237",
        "detailText": "1. 공공시설 예약서비스 이용시 필수 준수사항\n모든 서비스의 이용은 담당 기관의 규정에 따릅니다. 각 시설의 규정 및 허가조건을 반드시 준수하여야 합니다.\n각 관리기관의 시설물과 부대시설을 이용함에 있어 담당자들과 협의 후 사용합니다.\n각 관리기관의 사고 발생시 서울시청에서는 어떠한 책임도 지지않습니다.\n시설이용료 납부는 각 관리기관에서 규정에 준 합니다.\n본 사이트와 각 관리기관의 규정을 위반할시에는 시설이용 취소 및 시설이용 불허의 조치를 취할 수 있습니다.\n접수시간을 기준으로 브라우저에서 새로고침을 하면 변경된 정보를 볼 수 있습니다.\n2. 시설예약\n비회원일 경우에는 실명 확인을 통하여 사용하실 수 있으며 서울시 통합 회원에 가입 하시게 되면 서울시에서 제공하는 다양하고 많은 혜택을 받으실 수 있습니다.\n3. 상세내용\n안녕하세요 서울청년센터 강북입니다. 🌱 \n\n&ldquo;이렇게 하면 좀 더 청년들이 살기 좋아지지 않을까?&rdquo; \n\n한 번쯤 그런 생각, 해보신 적 있나요? \n\n청년사례연구소는 청년이 직접 경험한 정책을 바탕으로 더 나은 방향을 고민하고, 실제로 &lsquo;정책 제안서&rsquo;로 만들어보는 연구형 커뮤니티입니다. \n\n📌 2026 청년사례연구원 절찬 모집! \n\n✔ 3월~12월 약 10개월 운영 \n\n✔ 월 1회 정기스터디 + 소모임 (OT&middot;중간점검 포함) \n\n✔ 정책 제안서 작성 및 발표 \n\n✔ 외부 청년정책 공모전 출품 도전 \n\n🎤 OT에서는 &lsquo;청년정책 제안서 &ndash; 연구비 쟁탈전&rsquo; 진행! \n\n아이디어를 직접 발표하고, 연구 방향을 점검받으며 연구비 지원 기회까지 얻을 수 있습니다. \n\n💸 정기스터디&middot;소모임 참여 시 회의수당(2만원) 지급 \n\n🤝 팀 기반 연구 + 전문가 멘토링 \n\n🏆 외부 공모전 출품 및 수상 기회 제공 \n\n혼자 공모전에 도전하려니 막막했다면, \n\n이제는 함께 고민하고, 함께 완성해보세요. \n\n※ 정기스터디+소모임 합산 10회 이상 참여 필수 \n\n※ 단순 친목 모임이 아닌 &lsquo;결과물을 만드는 연구 활동&rsquo;입니다. \n\n📩 신청방법 \n\n첨부파일을 다운로드하여 작성 후, \n\n파일명을 「서울청년센터강북_청년사례연구소 연구원 모집 신청서(지원자명)」 으로 수정 후 이메일(📧 ***@**.**)로 제출해 주세요. \n\n📞 문의: 02-908-8237 \n\n청년의 경험이, 정책이 되는 자리. 청년사례연구소에서 기다리고 있겠습니다 😊 \n\n4. 주의사항"
      },
      {
        "serviceId": "S261021174234241952",
        "title": "서울청년센터 강북<커뮤니티 리더 양성 교육> 6강 '지속가능한 커뮤니티 운영' 참여자 모집",
        "originalCategory": "청년정보",
        "category": "natureEnvironment",
        "statusText": "접수종료",
        "paidType": "무료",
        "targetText": "청년",
        "audienceTags": [
          "youth"
        ],
        "receptionStartAt": "2026-10-21T00:00:00",
        "receptionEndAt": "2026-11-11T12:00:00",
        "useStartAt": "2026-10-21T00:00:00",
        "useEndAt": "2026-12-24T00:00:00",
        "serviceUrl": "https://yeyak.seoul.go.kr/web/reservation/selectReservView.do?rsv_svc_id=S261021174234241952",
        "imageUrl": "https://yeyak.seoul.go.kr/web/common/file/FileDown.do?file_id=179257225662210JKZ4GD13M6GWO29IKRS537R",
        "telephone": "02-908-8238",
        "detailText": "1. 공공시설 예약서비스 이용시 필수 준수사항\n모든 서비스의 이용은 담당 기관의 규정에 따릅니다. 각 시설의 규정 및 허가조건을 반드시 준수하여야 합니다.\n각 관리기관의 시설물과 부대시설을 이용함에 있어 담당자들과 협의 후 사용합니다.\n각 관리기관의 사고 발생시 서울시청에서는 어떠한 책임도 지지않습니다.\n시설이용료 납부는 각 관리기관에서 규정에 준 합니다.\n본 사이트와 각 관리기관의 규정을 위반할시에는 시설이용 취소 및 시설이용 불허의 조치를 취할 수 있습니다.\n접수시간을 기준으로 브라우저에서 새로고침을 하면 변경된 정보를 볼 수 있습니다.\n2. 시설예약\n비회원일 경우에는 실명 확인을 통하여 사용하실 수 있으며 서울시 통합 회원에 가입 하시게 되면 서울시에서 제공하는 다양하고 많은 혜택을 받으실 수 있습니다.\n3. 상세내용\n\n6회차 | 지속가능한 커뮤니티 운영\n\n🌱 사람들이 다시 찾는 &lsquo;안전한 커뮤니티&rsquo;는 어떻게 만들어질까? \n\n좋은 프로그램을 만드는 것만큼 중요한 건 사람들이 안심하고 참여하고, 다시 찾아올 수 있는 환경을 만드는 일입니다.\n\n실제 커뮤니티를 운영해온 경험을 바탕으로 소외감을 줄이고 참여자를 배려하는 방법부터 재참여를 이끌어온 운영 사례까지 함께 나눕니다.\n\n📌 주요 내용 \n\n- 안전한 커뮤니티를 만드는 방법\n\n- 실제 커뮤니티 운영 사례와 시행착오\n\n- 참여자가 다시 찾아오는 커뮤니티 운영 경험\n\n👤 강사: 임수연 호락호락감자 대표\n\n📅 일시: 11. 12.(목) 19:00~21:00\n\n📍 장소: 서울청년센터 강북 2층 커뮤니티실 ※주차불가\n\n🙋 대상: 커뮤니티 활동에 관심 있는 서울시 거주 청년\n\n✅ 6회차만 신청해도 참여 가능합니다!\n\n📱 신청마감: 11. 11.(수) 낮 12시\n\n📩 참여 확정: 11. 11.(수) 오후 개별 문자 안내 (문의 02-908-8238) 4. 주의사항"
      }
    ]
  },
  {
    "id": "seoul-education-3e37a688",
    "name": "공예전시관 강북 ANC",
    "fullPlaceName": "공예전시관 강북 ANC",
    "operationScope": "insideSeoul",
    "district": "강북구",
    "locationLabel": "서울 강북구",
    "primaryCategory": "cookingFood",
    "categoryNames": [
      "cookingFood"
    ],
    "originalCategoryNames": [
      "공예/취미"
    ],
    "longitude": 127.01302586502344,
    "latitude": 37.64055676883622,
    "imageUrl": "https://yeyak.seoul.go.kr/web/common/file/FileDown.do?file_id=17750942163214XA6VC32DFDUOA37L3R0LKROQ",
    "officialUrl": "https://yeyak.seoul.go.kr/web/reservation/selectReservView.do?rsv_svc_id=S260128174231872995",
    "programCount": 2,
    "programs": [
      {
        "serviceId": "S260128174231872995",
        "title": "공예전시관 강북 ANC 체험 클래스",
        "originalCategory": "공예/취미",
        "category": "cookingFood",
        "statusText": "접수종료",
        "paidType": "유료",
        "targetText": "제한없음",
        "audienceTags": [
          "adult"
        ],
        "receptionStartAt": "2026-01-01T00:00:00",
        "receptionEndAt": "2026-12-31T00:00:00",
        "useStartAt": "2026-01-01T00:00:00",
        "useEndAt": "2026-12-31T00:00:00",
        "serviceUrl": "https://yeyak.seoul.go.kr/web/reservation/selectReservView.do?rsv_svc_id=S260128174231872995",
        "imageUrl": "https://yeyak.seoul.go.kr/web/common/file/FileDown.do?file_id=17750942163214XA6VC32DFDUOA37L3R0LKROQ",
        "telephone": "02-901-6443",
        "detailText": "1. 공공시설 예약서비스 이용시 필수 준수사항\n모든 서비스의 이용은 담당 기관의 규정에 따릅니다. 각 시설의 규정 및 허가조건을 반드시 준수하여야 합니다.\n각 관리기관의 시설물과 부대시설을 이용함에 있어 담당자들과 협의 후 사용합니다.\n각 관리기관의 사고 발생시 서울시청에서는 어떠한 책임도 지지않습니다.\n시설이용료 납부는 각 관리기관에서 규정에 준 합니다.\n본 사이트와 각 관리기관의 규정을 위반할시에는 시설이용 취소 및 시설이용 불허의 조치를 취할 수 있습니다.\n접수시간을 기준으로 브라우저에서 새로고침을 하면 변경된 정보를 볼 수 있습니다.\n2. 시설예약\n비회원일 경우에는 실명 확인을 통하여 사용하실 수 있으며 서울시 통합 회원에 가입 하시게 되면 서울시에서 제공하는 다양하고 많은 혜택을 받으실 수 있습니다.\n3. 상세내용\n공예전시관 강북 A N C 체험 클래스 \n\n공예전시관 강북 A N C (Art aNd Crafts)는 강북구에서 활동하는 공예인들의 공예품을 전시&middot;판매하고, 체험 클래스를 운영하여 시민들에게 다양한 공예 문화 향유의 기회를 제공하고 있습니다.\n\n○ 위 치 : 공예전시관 강북 A N C (서울 강북구 삼각산로 85)\n\n○ 시 간 : 화요일 ~ 일요일 오전 10:00~12:00 / 오후 1:00~3:00 / 저녁 6:30~8:30\n\n※ 직장인들을 위한 저녁반(6:30~8:30)도 운영되고 있습니다. \n\n○ 인 원 : 최대 6명 \n\n○ 비 용 : 유료 (인터넷 결제), 20,000원~50,000원(재료비 포함) ※ 공예 클래스 별로 상이합니다. \n\n[ 체험비 취소 및 환불 규정입니다] \n\n! 수업일 3일전 취소: 체험비 100% 환불\n\n! 수업일 3일 이후 취소: 재료비 환불 불가\n\n※ 공예 클래스별로 재료비가 상이하여 3일 이후 취소시 강북구청 지역경제과로 문의 주시기 바랍니다. \n\n! 수업 당일 취소: 환불 불가 \n\n○ 문 의 : 02-901-6443 (강북구청 지역경제과) \n\n4. 주의사항\n○ 소그룹으로 진행되는 체험 클래스로 강의 시간 지켜주시기 바랍니다.\n\n○ 주차장 사용은 유료입니다. 가능하시면 대중교통을 이용해 주시기 바랍니다. \n\n※ 공예전시관 강북 ANC 운영 시간\n\n○ 화요일~일요일 10:00~19:00\n\n○ 휴관일: 매주 월요일, 공휴일"
      },
      {
        "serviceId": "S260402104726241475",
        "title": "공예전시관 강북 ANC 체험 클래스",
        "originalCategory": "공예/취미",
        "category": "cookingFood",
        "statusText": "예약마감",
        "paidType": "유료",
        "targetText": "제한없음",
        "audienceTags": [
          "adult"
        ],
        "receptionStartAt": "2026-04-01T00:00:00",
        "receptionEndAt": "2026-12-31T00:00:00",
        "useStartAt": "2026-04-01T00:00:00",
        "useEndAt": "2026-12-31T00:00:00",
        "serviceUrl": "https://yeyak.seoul.go.kr/web/reservation/selectReservView.do?rsv_svc_id=S260402104726241475",
        "imageUrl": "https://yeyak.seoul.go.kr/web/common/file/FileDown.do?file_id=1775094519556C63RGGOFTUQ9GXAZMG42ONB1Q",
        "telephone": "02-901-6443",
        "detailText": "1. 공공시설 예약서비스 이용시 필수 준수사항\n모든 서비스의 이용은 담당 기관의 규정에 따릅니다. 각 시설의 규정 및 허가조건을 반드시 준수하여야 합니다.\n각 관리기관의 시설물과 부대시설을 이용함에 있어 담당자들과 협의 후 사용합니다.\n각 관리기관의 사고 발생시 서울시청에서는 어떠한 책임도 지지않습니다.\n시설이용료 납부는 각 관리기관에서 규정에 준 합니다.\n본 사이트와 각 관리기관의 규정을 위반할시에는 시설이용 취소 및 시설이용 불허의 조치를 취할 수 있습니다.\n접수시간을 기준으로 브라우저에서 새로고침을 하면 변경된 정보를 볼 수 있습니다.\n2. 시설예약\n비회원일 경우에는 실명 확인을 통하여 사용하실 수 있으며 서울시 통합 회원에 가입 하시게 되면 서울시에서 제공하는 다양하고 많은 혜택을 받으실 수 있습니다.\n3. 상세내용\n공예전시관 강북 A N C 체험 클래스 \n\n공예전시관 강북 A N C (Art aNd Crafts)는 강북구에서 활동하는 공예인들의 공예품을 전시&middot;판매하고, 체험 클래스를 운영하여 시민들에게 다양한 공예 문화 향유의 기회를 제공하고 있습니다.\n\n○ 위 치 : 공예전시관 강북 A N C (서울 강북구 삼각산로 85)\n\n○ 시 간 : 화요일 ~ 일요일 오전 10:00~12:00 / 오후 1:00~3:00 / 저녁 6:30~8:30\n\n※ 직장인들을 위한 저녁반(6:30~8:30)도 운영되고 있습니다. \n\n○ 인 원 : 최대 6명 \n\n○ 비 용 : 유료 (인터넷 결제), 20,000원~50,000원(재료비 포함) ※ 공예 클래스 별로 상이합니다. \n\n[ 체험비 취소 및 환불 규정입니다] \n\n! 수업일 3일전 취소: 체험비 100% 환불\n\n! 수업일 3일 이후 취소: 재료비 환불 불가\n\n※ 공예 클래스별로 재료비가 상이하여 3일 이후 취소시 강북구청 지역경제과로 문의 주시기 바랍니다. \n\n! 수업 당일 취소: 환불 불가 \n\n○ 문 의 : 02-901-6443 (강북구청 지역경제과)\n\n4. 주의사항\n○ 소그룹으로 진행되는 체험 클래스로 강의 시간 지켜주시기 바랍니다.\n\n○ 주차장 사용은 유료입니다. 가능하시면 대중교통을 이용해 주시기 바랍니다. \n\n※ 공예전시관 강북 ANC 운영 시간\n\n○ 화요일~일요일 10:00~19:00\n\n○ 휴관일: 매주 월요일, 공휴일"
      }
    ]
  },
  {
    "id": "seoul-education-e161f0e7",
    "name": "강서구 가양3동주민센터",
    "fullPlaceName": "강서구 가양3동주민센터",
    "operationScope": "insideSeoul",
    "district": "강서구",
    "locationLabel": "서울 강서구",
    "primaryCategory": "healthSportsSafety",
    "categoryNames": [
      "healthSportsSafety"
    ],
    "originalCategoryNames": [
      "기타"
    ],
    "longitude": 126.86055994789228,
    "latitude": 37.56108733613971,
    "imageUrl": "https://yeyak.seoul.go.kr/web/common/file/FileDown.do?file_id=1771818481992K8T32HW45BGDE7UMKDZMZ9716",
    "officialUrl": "https://yeyak.seoul.go.kr/web/reservation/selectReservView.do?rsv_svc_id=S260223124613897595",
    "programCount": 1,
    "programs": [
      {
        "serviceId": "S260223124613897595",
        "title": "강서구 가양3동주민센터 2층 강의실",
        "originalCategory": "기타",
        "category": "healthSportsSafety",
        "statusText": "접수중",
        "paidType": "유료(요금안내문의)",
        "targetText": "제한없음",
        "audienceTags": [
          "unspecified"
        ],
        "receptionStartAt": "2026-02-23T09:00:00",
        "receptionEndAt": "2026-12-31T18:01:00",
        "useStartAt": "2026-01-01T00:00:00",
        "useEndAt": "2026-12-31T00:00:00",
        "serviceUrl": "https://yeyak.seoul.go.kr/web/reservation/selectReservView.do?rsv_svc_id=S260223124613897595",
        "imageUrl": "https://yeyak.seoul.go.kr/web/common/file/FileDown.do?file_id=1771818481992K8T32HW45BGDE7UMKDZMZ9716",
        "telephone": "02-2600-7848",
        "detailText": "1. 공공시설 예약서비스 이용시 필수 준수사항\n모든 서비스의 이용은 담당 기관의 규정에 따릅니다. 각 시설의 규정 및 허가조건을 반드시 준수하여야 합니다.\n각 관리기관의 시설물과 부대시설을 이용함에 있어 담당자들과 협의 후 사용합니다.\n각 관리기관의 사고 발생시 서울시청에서는 어떠한 책임도 지지않습니다.\n시설이용료 납부는 각 관리기관에서 규정에 준 합니다.\n본 사이트와 각 관리기관의 규정을 위반할시에는 시설이용 취소 및 시설이용 불허의 조치를 취할 수 있습니다.\n접수시간을 기준으로 브라우저에서 새로고침을 하면 변경된 정보를 볼 수 있습니다.\n2. 시설예약\n비회원일 경우에는 실명 확인을 통하여 사용하실 수 있으며 서울시 통합 회원에 가입 하시게 되면 서울시에서 제공하는 다양하고 많은 혜택을 받으실 수 있습니다.\n3. 상세내용\n○ 이용 가능 행사 \n\n- , 교육 , 주민모임 \n\n○ 시설 개요 \n\n- 위 치 : 서울시 허준로 202( 가양동 1488-1) 가양 3 동 자치회관 2 층 \n\n- 면 적 : 50.46 ㎡ \n\n- 수용인원 : 15 명 \n\n- 부대시설 : 강의용테이블 , 의자 \n\n※ 주차공간이 많이 부족하오니 가능한 대중교통을 이용해 주시기 바랍니다 . \n\n○ 이용가능시간 : 주민센터 근무시간 내 이용( 담당자에게 문의 필수) \n\n○ 사용자격 \n\n- 시에 주민등록이 되어 있는 개인 및 주소지가 되어있는 단체 \n\n- 시에 주소지를 두고 있는 직장 , 학교 등에 재직 또는 재학 중인 자 \n\n※ 사용당일 자격서류 확인 ( 주민등록지 , 사업장소재지 , 재학여부 등 ) \n\n○ 이용절차 \n\n- 이용허가 : 신청일로부터 3 일 이내 \n\n- 이용료 납부 : 허가일로부터 3 일 이내 ( 단 , 이용예정일 5 일전부터 2 일전까지 신청하는 경우 이용예정일 전일까지 ) \n\n- 시설 이용 : 이용당일 서약서 제출 후 이용 \n\n○ 심사 및 이용허가 : 신청일로부터 3 일 이내 SMS 통보 \n\n○ 선정방법 : 심사 ( 사용목적 등 제한사항 검토 ) \n\n○ 이용료 :25,000 원 /( 기본 )2 시간 \n\n※ 이용료 감면대상 \n\n- 국가 도는 지방자치단체가 사용하는 경우 : 100% 감면 \n\n- 보훈단체 ( 국가보훈처에 등록된 공법 단체 ) : 50% 감면 \n\n- 장애인단체 ( 장애인복지법에 따른 단체 ) : 50% 감면 \n\n○ 문의 : 자치회관 담당자 김정은 (2600-7848) \n\n4. 주의사항\n○ 이용 제한\n\n- 시설 파손, 소음유발 등 선량한 관리자로서의 주의의무를 다하지 않는 경우\n\n- 종교활동 또는 정치적인 행위를 하는 경우\n\n- 영리목적의 행위를 하는 경우\n\n- 공공질서와 선량한 미풍양속을 해할 우려가 있는 경우\n\n- 이용목적을 위반하거나 사용료를 지정기일까지 납부하지 않는 경우\n\n- 다른 시민의 안전 및 시설물 유지상 사용을 제한할 필요가 있다고 판단되는 경우"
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
      "craftMaking",
      "natureEnvironment"
    ],
    "originalCategoryNames": [
      "자연/과학"
    ],
    "longitude": 126.81714580273987,
    "latitude": 37.586039665497296,
    "imageUrl": "https://yeyak.seoul.go.kr/web/common/file/FileDown.do?file_id=177165590506656AOFHKH2AKZLJJEICMXMFX1J",
    "officialUrl": "https://yeyak.seoul.go.kr/web/reservation/selectReservView.do?rsv_svc_id=S260221153407453243",
    "programCount": 3,
    "programs": [
      {
        "serviceId": "S261127093816812617",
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
        "receptionStartAt": "2026-11-27T00:00:00",
        "receptionEndAt": "2026-12-31T00:00:00",
        "useStartAt": "2026-11-27T00:00:00",
        "useEndAt": "2026-12-31T00:00:00",
        "serviceUrl": "https://yeyak.seoul.go.kr/web/reservation/selectReservView.do?rsv_svc_id=S261127093816812617",
        "imageUrl": "https://yeyak.seoul.go.kr/web/common/file/FileDown.do?file_id=17957399697279STHDYYJ81E0PNMN1KH9HZ4WQ",
        "telephone": "",
        "detailText": "1. 공공시설 예약서비스 이용시 필수 준수사항\n모든 서비스의 이용은 담당 기관의 규정에 따릅니다. 각 시설의 규정 및 허가조건을 반드시 준수하여야 합니다.\n각 관리기관의 시설물과 부대시설을 이용함에 있어 담당자들과 협의 후 사용합니다.\n각 관리기관의 사고 발생시 서울시청에서는 어떠한 책임도 지지않습니다.\n시설이용료 납부는 각 관리기관에서 규정에 준 합니다.\n본 사이트와 각 관리기관의 규정을 위반할시에는 시설이용 취소 및 시설이용 불허의 조치를 취할 수 있습니다.\n접수시간을 기준으로 브라우저에서 새로고침을 하면 변경된 정보를 볼 수 있습니다.\n2. 시설예약\n비회원일 경우에는 실명 확인을 통하여 사용하실 수 있으며 서울시 통합 회원에 가입 하시게 되면 서울시에서 제공하는 다양하고 많은 혜택을 받으실 수 있습니다.\n3. 상세내용\n\n야외활동인 만큼 모자, 긴팔, 긴바지, 운동화 착용하고 마실 물 챙기시기 바랍니다.\n\n활동장소 : 강서습지생태공원\n\n모이는 장소 : 강서습지생태공원 강서안내센터 3층 생태교실\n\n오시는길 : 방화역 1번 출구 하차 ---> 방화동삼익아파트(16-957) 정류장에서 07번 마을 버스 승차 ---> 생태공원 정류장 하차 ---> 7분 정도 걷기​​​​​ \n\n4. 주의사항\n\n- 접수시 참여가족수를 모두 신청해 주시기 바랍니다 .\n\n초등학생 이상 가족단위로 진행되는 프로그램 입니다 . \n\n- 프로그램 시간을 지켜주시기 바랍니다 . \n\n- 예약인원이 5 명 이하일 경우 프로그램이 취소될 수 있습니다 . \n\n- 기상 및 현장상황에 따라 프로그램이 변동 또는 취소 될 수 있습니다.\n\n- 예약취소는 2일 전까지 해주시기 바랍니다. \n\n* 김포공항 방면 올림픽대로 이용시 오시는 길 안내 * \n\n김포공항 방면 올림픽대로 이용시 초록선과 연두선이 나타나 혼선을 일으킵니다. 초록선을 따라 오세요\n\n(연두선은 인천공항, 청라방면임)​​​​​​ \n\n초록선을 따라 오시면 강서습지생태공원으로 진입합니다. \n\n회전교차로를 돌아 우회전하면 오른쪽에 주차장 진입구가 있습니다.\n\n노란색 화장실 건물 뒷편에 주차하시면 강서안내센터와 가장 가깝습니다. \n\n주차장 끝에서 보면 강서안내센터 건물이 보입니다.\n\n자전거도로는 위험하니 차량도로 왼편 끝으로 붙어서 걸어오세요\n\n계단을 이용해 3층으로 올라오셔서 생태교실로 들어오시면 됩니다."
      },
      {
        "serviceId": "S260221153407453243",
        "title": "[강서습지] 강서습지 새를 보다 -새, 사랑을 노래하다-",
        "originalCategory": "자연/과학",
        "category": "natureEnvironment",
        "statusText": "접수종료",
        "paidType": "무료",
        "targetText": "가족(초등이상 포함 가족)",
        "audienceTags": [
          "children",
          "family"
        ],
        "receptionStartAt": "2026-02-21T00:00:00",
        "receptionEndAt": "2026-03-31T00:00:00",
        "useStartAt": "2026-02-21T00:00:00",
        "useEndAt": "2026-12-31T00:00:00",
        "serviceUrl": "https://yeyak.seoul.go.kr/web/reservation/selectReservView.do?rsv_svc_id=S260221153407453243",
        "imageUrl": "https://yeyak.seoul.go.kr/web/common/file/FileDown.do?file_id=177165590506656AOFHKH2AKZLJJEICMXMFX1J",
        "telephone": "",
        "detailText": "1. 공공시설 예약서비스 이용시 필수 준수사항\n모든 서비스의 이용은 담당 기관의 규정에 따릅니다. 각 시설의 규정 및 허가조건을 반드시 준수하여야 합니다.\n각 관리기관의 시설물과 부대시설을 이용함에 있어 담당자들과 협의 후 사용합니다.\n각 관리기관의 사고 발생시 서울시청에서는 어떠한 책임도 지지않습니다.\n시설이용료 납부는 각 관리기관에서 규정에 준 합니다.\n본 사이트와 각 관리기관의 규정을 위반할시에는 시설이용 취소 및 시설이용 불허의 조치를 취할 수 있습니다.\n접수시간을 기준으로 브라우저에서 새로고침을 하면 변경된 정보를 볼 수 있습니다.\n2. 시설예약\n비회원일 경우에는 실명 확인을 통하여 사용하실 수 있으며 서울시 통합 회원에 가입 하시게 되면 서울시에서 제공하는 다양하고 많은 혜택을 받으실 수 있습니다.\n3. 상세내용\n\n야외활동인 만큼 모자, 긴팔, 긴바지, 운동화 착용하고 마실 물 챙기시기 바랍니다.\n\n활동장소 : 강서습지생태공원\n\n모이는 장소 : 강서습지생태공원 강서안내센터 3층 생태교실\n\n오시는길 : 방화역 1번 출구 하차 ---> 방화동삼익아파트(16-957) 정류장에서 07번 마을 버스 승차 ---> 생태공원 정류장 하차 ---> 7분 정도 걷기​​​​​ \n\n4. 주의사항\n\n- 접수시 참여가족수를 모두 신청해 주시기 바랍니다 .\n\n초등학생 이상 가족단위로 진행되는 프로그램 입니다 . \n\n- 프로그램 시간을 지켜주시기 바랍니다 . \n\n- 예약인원이 5 명 이하일 경우 프로그램이 취소될 수 있습니다 . \n\n- 기상 및 현장상황에 따라 프로그램이 변동 또는 취소 될 수 있습니다.\n\n- 예약취소는 2일 전까지 해주시기 바랍니다."
      },
      {
        "serviceId": "S261127093125812387",
        "title": "[강서습지]어른이를 위한 꼼지락 공방 -복조리 만들기 -",
        "originalCategory": "자연/과학",
        "category": "craftMaking",
        "statusText": "예약마감",
        "paidType": "무료",
        "targetText": "성인",
        "audienceTags": [
          "adult"
        ],
        "receptionStartAt": "2026-11-27T00:00:00",
        "receptionEndAt": "2026-12-31T00:00:00",
        "useStartAt": "2026-11-27T00:00:00",
        "useEndAt": "2026-12-31T00:00:00",
        "serviceUrl": "https://yeyak.seoul.go.kr/web/reservation/selectReservView.do?rsv_svc_id=S261127093125812387",
        "imageUrl": "https://yeyak.seoul.go.kr/web/common/file/FileDown.do?file_id=17957397162855BEJEWIBYW9QCPA5X0UE8FX95",
        "telephone": "",
        "detailText": "1. 공공시설 예약서비스 이용시 필수 준수사항\n모든 서비스의 이용은 담당 기관의 규정에 따릅니다. 각 시설의 규정 및 허가조건을 반드시 준수하여야 합니다.\n각 관리기관의 시설물과 부대시설을 이용함에 있어 담당자들과 협의 후 사용합니다.\n각 관리기관의 사고 발생시 서울시청에서는 어떠한 책임도 지지않습니다.\n시설이용료 납부는 각 관리기관에서 규정에 준 합니다.\n본 사이트와 각 관리기관의 규정을 위반할시에는 시설이용 취소 및 시설이용 불허의 조치를 취할 수 있습니다.\n접수시간을 기준으로 브라우저에서 새로고침을 하면 변경된 정보를 볼 수 있습니다.\n2. 시설예약\n비회원일 경우에는 실명 확인을 통하여 사용하실 수 있으며 서울시 통합 회원에 가입 하시게 되면 서울시에서 제공하는 다양하고 많은 혜택을 받으실 수 있습니다.\n3. 상세내용\n&crarr; \n\n활동장소 : 강서습지생태공원\n\n모이는 장소 : 강서습지생태공원 강서안내센터 3층 생태교실\n\n오시는길 : 방화역 1번 출구 하차 ---> 방화동삼익아파트(16-957) 정류장에서 07번 마을 버스 승차 ---> 생태공원 정류장 하차 ---> 7분 정도 걷기​​​​​ \n\n4. 주의사항\n\n- 성인대상 실내 프로그램입니다. \n\n- 프로그램 시간을 지켜주시기 바랍니다 . \n\n- 예약인원이 3 명 이하일 경우 프로그램이 취소될 수 있습니다 . \n\n- 예약취소는 2일 전까지 해주시기 바랍니다. \n\n** 김포공항방면 올림필대로 이용시 오시는 길 안내**\n\n김포공항 방면 올림필대로 이용시 초록선과 연두선이 같이 나와 혼선을 주는 경우가 많습니다.\n\n왼쪽 초록선을 따라 오세요(연두선은 인청공항, 청라 방향임 주의) \n\n초록선을 따라 오시면 강서습지생태공원으로 진입합니다. \n\n회전교차로를 돌아 우회전하면 우측에 강서한강공원 1주차장 입구입니다.\n\n노랑색 화장실 건물 뒷편에 주차하시면 강서안내센터와 가장 가깝습니다. \n\n주차하고 주차장 끝쪽으로 오면 강서안내센터 건물이 보입니다.\n\n자건거 도로는 위험하니 차량도로 왼편으로 붙어서 이동하시면 됩니다.\n\n계단을 이용해 3층 생태교실로 오세요"
      }
    ]
  },
  {
    "id": "seoul-education-25e2bea5",
    "name": "서울청년센터 강서",
    "fullPlaceName": "서울청년센터 강서",
    "operationScope": "insideSeoul",
    "district": "강서구",
    "locationLabel": "서울 강서구",
    "primaryCategory": "natureEnvironment",
    "categoryNames": [
      "careerYouth",
      "natureEnvironment"
    ],
    "originalCategoryNames": [
      "청년정보"
    ],
    "longitude": 126.83614981081189,
    "latitude": 37.546119553627996,
    "imageUrl": "https://yeyak.seoul.go.kr/web/common/file/FileDown.do?file_id=17951434482868FY2Z2FDS8QTY2Q8TMBJX2RF7",
    "officialUrl": "https://yeyak.seoul.go.kr/web/reservation/selectReservView.do?rsv_svc_id=S261120115540731279",
    "programCount": 3,
    "programs": [
      {
        "serviceId": "S261202100543025752",
        "title": "[서울청년센터 강서] 12월 테마상담: 1:1 진로전문가 연계",
        "originalCategory": "청년정보",
        "category": "careerYouth",
        "statusText": "접수중",
        "paidType": "무료",
        "targetText": "청년",
        "audienceTags": [
          "youth"
        ],
        "receptionStartAt": "2026-12-02T00:00:00",
        "receptionEndAt": "2026-12-10T00:01:00",
        "useStartAt": "2026-12-02T00:00:00",
        "useEndAt": "2026-12-17T00:00:00",
        "serviceUrl": "https://yeyak.seoul.go.kr/web/reservation/selectReservView.do?rsv_svc_id=S261202100543025752",
        "imageUrl": "https://yeyak.seoul.go.kr/web/common/file/FileDown.do?file_id=1796173682524064YMKVSZ1D0RQDHTNS74U1IV",
        "telephone": "",
        "detailText": "1. 공공시설 예약서비스 이용시 필수 준수사항\n모든 서비스의 이용은 담당 기관의 규정에 따릅니다. 각 시설의 규정 및 허가조건을 반드시 준수하여야 합니다.\n각 관리기관의 시설물과 부대시설을 이용함에 있어 담당자들과 협의 후 사용합니다.\n각 관리기관의 사고 발생시 서울시청에서는 어떠한 책임도 지지않습니다.\n시설이용료 납부는 각 관리기관에서 규정에 준 합니다.\n본 사이트와 각 관리기관의 규정을 위반할시에는 시설이용 취소 및 시설이용 불허의 조치를 취할 수 있습니다.\n접수시간을 기준으로 브라우저에서 새로고침을 하면 변경된 정보를 볼 수 있습니다.\n2. 시설예약\n비회원일 경우에는 실명 확인을 통하여 사용하실 수 있으며 서울시 통합 회원에 가입 하시게 되면 서울시에서 제공하는 다양하고 많은 혜택을 받으실 수 있습니다.\n3. 상세내용\n\n4. 주의사항\n💛 12월 테마상담 | 진로&middot;취업 💛\n\n올해 안에 끝내는 자소서&middot;포폴 첨삭 \n\n💬 일단 쓰긴 썼는데, 이대로 제출해도 될까?\n\n💬 내 경험과 강점이 잘 드러나고 있는 걸까?\n\n💬 포트폴리오를 어떻게 수정해야 할지 모르겠어요!\n\n혼자 고민하며 작성했던 자기소개서와 포트폴리오!\n\n진로&middot;취업 전문가와 함께 점검하고, 새해 취업 준비를 시작해 보는 건 어떨까요?\n\n서울청년센터 강서에서 청년 6명을 대상으로 무료 1:1 맞춤형 첨삭 상담을 진행합니다.✨\n\n📌 상담 내용 \n\n자기소개서 문항별 구성 및 표현 개선\n\n포트폴리오 구성 및 내용 점검\n\n취업 준비 상황에 따른 맞춤형 피드백\n\n📌 모집 대상 \n\n만 19~39세 서울시 거점 청년 6명\n\n📌 상담 일시 \n\n2026년 12월 17일(목) 13:00~19:00\n\n13시 / 14시 / 15시 / 16시 / 17시 / 18시\n\n시간대별 1명, 1인 50분 대면 상담\n\n📌 상담 장소 \n\n서울청년센터 강서 상담실\n\n(강서구 강서로 231, 2층)\n\n📌 신청 방법 \n\n① 서울시 공공서비스예약을 통해 희망 시간대 신청\n\n② 청년지원매니저와 사전 전화 상담\n\n③ 참여 확정 및 청년정책 종합상담 신청\n\n※ 최종 선정자에게는 청년정책 종합상담 신청 방법을 별도로 안내드립니다.\n\n⚠️ 신청 전 꼭 확인해 주세요! \n\n본인이 작성한 자기소개서 또는 포트폴리오를 사전에 제출해 주셔야 합니다.\n\n작성한 자료를 바탕으로 첨삭을 진행하며, 대필 및 대리 제작은 지원하지 않습니다.\n\n사전 전화 상담 시 연락이 닿지 않을 경우 다음 대기자에게 참여 기회가 제공됩니다.\n\n최근 6개월 이내 무단 불참 이력이 있는 경우 참여가 제한될 수 있습니다.\n\n📞 문의: 서울청년센터 강서 02-2600-4249"
      },
      {
        "serviceId": "S261120131113780980",
        "title": "[서울청년센터 강서] 12월 낮 티톡: 청년 마음 가드닝",
        "originalCategory": "청년정보",
        "category": "natureEnvironment",
        "statusText": "예약마감",
        "paidType": "무료",
        "targetText": "청년",
        "audienceTags": [
          "youth"
        ],
        "receptionStartAt": "2026-11-20T00:00:00",
        "receptionEndAt": "2026-12-07T00:00:00",
        "useStartAt": "2026-11-20T00:00:00",
        "useEndAt": "2026-12-08T00:00:00",
        "serviceUrl": "https://yeyak.seoul.go.kr/web/reservation/selectReservView.do?rsv_svc_id=S261120131113780980",
        "imageUrl": "https://yeyak.seoul.go.kr/web/common/file/FileDown.do?file_id=1795147993107SDMDTSYSU6V6UGKUC7XRN16UE",
        "telephone": "",
        "detailText": "1. 공공시설 예약서비스 이용시 필수 준수사항\n모든 서비스의 이용은 담당 기관의 규정에 따릅니다. 각 시설의 규정 및 허가조건을 반드시 준수하여야 합니다.\n각 관리기관의 시설물과 부대시설을 이용함에 있어 담당자들과 협의 후 사용합니다.\n각 관리기관의 사고 발생시 서울시청에서는 어떠한 책임도 지지않습니다.\n시설이용료 납부는 각 관리기관에서 규정에 준 합니다.\n본 사이트와 각 관리기관의 규정을 위반할시에는 시설이용 취소 및 시설이용 불허의 조치를 취할 수 있습니다.\n접수시간을 기준으로 브라우저에서 새로고침을 하면 변경된 정보를 볼 수 있습니다.\n2. 시설예약\n비회원일 경우에는 실명 확인을 통하여 사용하실 수 있으며 서울시 통합 회원에 가입 하시게 되면 서울시에서 제공하는 다양하고 많은 혜택을 받으실 수 있습니다.\n3. 상세내용\n4. 주의사항\n\n💬 청년 정책? 어디서 찾아야 할지 모르겠어.\n\n💬 같은 고민하는 사람들과 이야기 나누고 싶다!\n\n서울청년센터 강서로 모여라!🙌\n\n청년지원매니저와 함께하는 소규모 대화 모임\n\n<12월 낮 티톡> 참가자 모집!\n\n👥 모집대상\n\n공고일 기준 만 19 ~ 39세 서울시 거점 청년(회차별 10명 내외)\n\n※ 의무복무 제대 군인의 경우 최대 3년 상한 적용(필요 시 증빙 서류 요청 가능)\n\n📅일정 및 내용\n\n- 2026. 12. 8.(화) 14시 ~ 16시 / 2026 나의 한 해 지도 기록하기, 알아두면 든든한 청년정책!\n\n​🌼 모집기간\n\n11/20(금) ~ 프로그램 시작 3일전\n\n※ 신청자가 정원의 3배수를 초과할 경우 조기 마감될 수 있습니다.\n\n​📍 장소: 서울청년센터 강서 회의실 3\n\n📝 신청방법\n\n서울시공공서비스예약을 통한 온라인 신청서 접수\n\n📌 선발기준\n\n모집 인원보다 신청 인원이 많을 경우 아래의 기준대로 선발됩니다!\n\n1. 강서구 청년 중 신규 참여자\n\n2. 강서구 생활권 청년 중 신규 참여자\n\n3. 강서구 청년 중 기 참여자, 강서구 및 주변 지역 외 활동 청년\n\n※ 1순위 내 선착순 선발\n\n※ 선정자에 한 해 개별 문자 안내 예정\n\nℹ️ 안내사항\n\n- 티톡은 단순 체험이 아닌, 청년정책 정보 전달 및 공유를 목적으로 합니다.\n\n- 미선발자에게는 별도의 안내가 제공되지 않습니다.\n\n- 취소 가능 기간 이후 취소 시, 향후 6개월간 센터 프로그램 참여가 제한될 수 있습니다.\n\n- 최근 6개월 이내 무단 불참 이력이 있는 경우 참여가 제한될 수 있습니다.\n\n📞 문의 02-2600-4260\n\n📱인스타그램 @syc_gangseo"
      },
      {
        "serviceId": "S261120115540731279",
        "title": "[서울청년센터 강서] 12월 밤 티톡: 청년 마음 가드닝",
        "originalCategory": "청년정보",
        "category": "natureEnvironment",
        "statusText": "예약마감",
        "paidType": "무료",
        "targetText": "청년",
        "audienceTags": [
          "youth"
        ],
        "receptionStartAt": "2026-11-20T00:00:00",
        "receptionEndAt": "2026-12-08T00:00:00",
        "useStartAt": "2026-11-20T00:00:00",
        "useEndAt": "2026-12-09T00:00:00",
        "serviceUrl": "https://yeyak.seoul.go.kr/web/reservation/selectReservView.do?rsv_svc_id=S261120115540731279",
        "imageUrl": "https://yeyak.seoul.go.kr/web/common/file/FileDown.do?file_id=17951434482868FY2Z2FDS8QTY2Q8TMBJX2RF7",
        "telephone": "",
        "detailText": "1. 공공시설 예약서비스 이용시 필수 준수사항\n모든 서비스의 이용은 담당 기관의 규정에 따릅니다. 각 시설의 규정 및 허가조건을 반드시 준수하여야 합니다.\n각 관리기관의 시설물과 부대시설을 이용함에 있어 담당자들과 협의 후 사용합니다.\n각 관리기관의 사고 발생시 서울시청에서는 어떠한 책임도 지지않습니다.\n시설이용료 납부는 각 관리기관에서 규정에 준 합니다.\n본 사이트와 각 관리기관의 규정을 위반할시에는 시설이용 취소 및 시설이용 불허의 조치를 취할 수 있습니다.\n접수시간을 기준으로 브라우저에서 새로고침을 하면 변경된 정보를 볼 수 있습니다.\n2. 시설예약\n비회원일 경우에는 실명 확인을 통하여 사용하실 수 있으며 서울시 통합 회원에 가입 하시게 되면 서울시에서 제공하는 다양하고 많은 혜택을 받으실 수 있습니다.\n3. 상세내용\n\n4. 주의사항\n\n💬 청년 정책? 어디서 찾아야 할지 모르겠어.\n\n💬 같은 고민하는 사람들과 이야기 나누고 싶다!\n\n서울청년센터 강서로 모여라!🙌\n\n청년지원매니저와 함께하는 소규모 대화 모임\n\n<12월 밤 티톡> 참가자 모집!\n\n👥 모집대상\n\n공고일 기준 만 19 ~ 39세 서울시 거점 청년(회차별 10명 내외)\n\n※ 의무복무 제대 군인의 경우 최대 3년 상한 적용(필요 시 증빙 서류 요청 가능)\n\n📅일정 및 내용\n\n- 2026. 12. 9.(수) 19시 ~ 21시 / 2026 나의 한 해 지도 기록하기, 알아두면 든든한 청년정책!\n\n​🌼 모집기간\n\n11/20(금) ~ 프로그램 시작 3일전\n\n※ 신청자가 정원의 3배수를 초과할 경우 조기 마감될 수 있습니다.\n\n​📍 장소: 서울청년센터 강서 회의실 3\n\n📝 신청방법\n\n서울시공공서비스예약을 통한 온라인 신청서 접수\n\n📌 선발기준\n\n모집 인원보다 신청 인원이 많을 경우 아래의 기준대로 선발됩니다!\n\n1. 강서구 청년 중 신규 참여자\n\n2. 강서구 생활권 청년 중 신규 참여자\n\n3. 강서구 청년 중 기 참여자, 강서구 및 주변 지역 외 활동 청년\n\n※ 1순위 내 선착순 선발\n\n※ 선정자에 한 해 개별 문자 안내 예정\n\nℹ️ 안내사항\n\n- 티톡은 단순 체험이 아닌, 청년정책 정보 전달 및 공유를 목적으로 합니다.\n\n- 미선발자에게는 별도의 안내가 제공되지 않습니다.\n\n- 취소 가능 기간 이후 취소 시, 향후 6개월간 센터 프로그램 참여가 제한될 수 있습니다.\n\n- 최근 6개월 이내 무단 불참 이력이 있는 경우 참여가 제한될 수 있습니다.\n\n📞 문의 02-2600-4260\n\n📱인스타그램 @syc_gangseo"
      }
    ]
  },
  {
    "id": "seoul-education-59e15c8e",
    "name": "서울대학교",
    "fullPlaceName": "서울대학교",
    "operationScope": "insideSeoul",
    "district": "관악구",
    "locationLabel": "서울 관악구",
    "primaryCategory": "natureEnvironment",
    "categoryNames": [
      "natureEnvironment"
    ],
    "originalCategoryNames": [
      "기타"
    ],
    "longitude": 126.9593,
    "latitude": 37.46804,
    "imageUrl": "https://yeyak.seoul.go.kr/web/common/file/FileDown.do?file_id=1786321198175HH88VVPAKGKPL13CB3EP1UXG5",
    "officialUrl": "https://yeyak.seoul.go.kr/web/reservation/selectReservView.do?rsv_svc_id=S260810091319955433",
    "programCount": 1,
    "programs": [
      {
        "serviceId": "S260810091319955433",
        "title": "2026년 하반기 시민정원사 양성교육(기본과정) 교육생 모집(60명)",
        "originalCategory": "기타",
        "category": "natureEnvironment",
        "statusText": "접수종료",
        "paidType": "유료(요금안내문의)",
        "targetText": "성인",
        "audienceTags": [
          "adult"
        ],
        "receptionStartAt": "2026-08-24T10:00:00",
        "receptionEndAt": "2026-08-26T18:00:00",
        "useStartAt": "2026-08-10T00:00:00",
        "useEndAt": "2026-12-18T00:00:00",
        "serviceUrl": "https://yeyak.seoul.go.kr/web/reservation/selectReservView.do?rsv_svc_id=S260810091319955433",
        "imageUrl": "https://yeyak.seoul.go.kr/web/common/file/FileDown.do?file_id=1786321198175HH88VVPAKGKPL13CB3EP1UXG5",
        "telephone": "02-2133-2110",
        "detailText": "1. 공공시설 예약서비스 이용시 필수 준수사항\n모든 서비스의 이용은 담당 기관의 규정에 따릅니다. 각 시설의 규정 및 허가조건을 반드시 준수하여야 합니다.\n각 관리기관의 시설물과 부대시설을 이용함에 있어 담당자들과 협의 후 사용합니다.\n각 관리기관의 사고 발생시 서울시청에서는 어떠한 책임도 지지않습니다.\n시설이용료 납부는 각 관리기관에서 규정에 준 합니다.\n본 사이트와 각 관리기관의 규정을 위반할시에는 시설이용 취소 및 시설이용 불허의 조치를 취할 수 있습니다.\n접수시간을 기준으로 브라우저에서 새로고침을 하면 변경된 정보를 볼 수 있습니다.\n2. 시설예약\n비회원일 경우에는 실명 확인을 통하여 사용하실 수 있으며 서울시 통합 회원에 가입 하시게 되면 서울시에서 제공하는 다양하고 많은 혜택을 받으실 수 있습니다.\n3. 상세내용\n2026년 하반기 시민정원사 양성교육 (기본과정) 교육생 모집(60명) \n\n[모집개요]\n\n○ 모집방법 : 서울시 공공서비스예약시스템( http://yeyak.seoul.go.kr)을 통한 공개 모집 \n\n※ 회원가입 &rarr; 검색창에 '시민정원사' 검색 &rarr; \" 예약하기 \"클릭 &rarr; 캘린더 ' 2026. 9. 4.(금) ' 선택 &rarr; 이용인원 &rarr; 이용자정보작성 및 개인정보 동의 &rarr; 예약하기 \n\n○ 모집기간 : 2026. 8. 24.(월) 10:00 ~ 8. 26.(수) 18:00 \n\n○ 모집대상 : 서울시민 ( 주민등록상 주소지가 서울인 자 ) \n\n○ 교육생 확정통보 : 2026. 8. 28.(금) 10:00 \n\n※ 서울시 공공서비스예약시스템 상에서 개별적으로 예약현황 확인 가능(마이페이지 > 나의예약내역 > 예약현황에 \"예약완료\") \n\n[교육개요] \n\n○ 교육인원 : 60 명 (30 명씩 2 개 반 운영 ) ※ 접수순서에 따라 2 개 반 편성하여 교육 시행하며 , 반 임의 변경 불가 \n\n○ 교육기간 : 2026. 9. 4.( 금 ) ~ 12. 18.( 금 ) 매주 금요일 \n\n○ 교육시간 : 09:00 &ndash; 13:00(4시간) / 주 1 회 / 총 56 시간 (14 회 ) \n\n○ 교육내용 : 정 원학개론 , 식물 이해 및 번식 , 정원관리 , 정원설계 등 이론 및 실습교육 병행 실시 \n\n○ 자 부 담 : 25 만원 ※ 아래 주의사항 필독 \n\n○ 교육장소 : 서울대학교 환경대학원 ( 관악구 소재 ) \n\n○ 수료기준 : 14 회차 중 80% 이상 수강 시 수료 처리 \n\n4. 주의사항\n자부담 25만원 \n\n※ 납부계좌 : 교육생 확정 이후 안내 예정(취소 시 환불은 약 2주 소요됨) \n\n※ 2026. 8 . 31.( 월 ) 까지 입금해야 최종 확정 되며 , 기한 내 미 입금 시 교육 선정이 통보없이 자동취소될 수 있으며 , 취소 시 대기자 명부에 의해 차순위 교육생 선정 \n\n※ 반드시 수강생 본인 명의 로 입금할 것 \n\n※ 환불기준 : 평생교육법 시행령 제 23 조 학습비 반환기준을 준용하여 수강료 반환 예정"
      }
    ]
  },
  {
    "id": "seoul-education-677070ba",
    "name": "서울청년센터 관악 청년문화공간 신림동쓰리룸",
    "fullPlaceName": "서울청년센터 관악 청년문화공간 신림동쓰리룸",
    "operationScope": "insideSeoul",
    "district": "관악구",
    "locationLabel": "서울 관악구",
    "primaryCategory": "craftMaking",
    "categoryNames": [
      "cookingFood",
      "craftMaking",
      "natureEnvironment"
    ],
    "originalCategoryNames": [
      "청년정보"
    ],
    "longitude": 126.93842,
    "latitude": 37.47025,
    "imageUrl": "https://yeyak.seoul.go.kr/web/common/file/FileDown.do?file_id=17955034506591MF87BLMIV60W9B96CUUTUCDD",
    "officialUrl": "https://yeyak.seoul.go.kr/web/reservation/selectReservView.do?rsv_svc_id=S261124154312936820",
    "programCount": 9,
    "programs": [
      {
        "serviceId": "S261124162329934640",
        "title": "[서울청년센터 관악 신림동쓰리룸] 공기업 완벽분석 취업전략 특강",
        "originalCategory": "청년정보",
        "category": "natureEnvironment",
        "statusText": "접수중",
        "paidType": "무료",
        "targetText": "청년(만 19 ~ 39세)",
        "audienceTags": [
          "youth"
        ],
        "receptionStartAt": "2026-11-24T00:01:00",
        "receptionEndAt": "2026-12-14T00:00:00",
        "useStartAt": "2026-11-24T00:00:00",
        "useEndAt": "2026-12-18T00:00:00",
        "serviceUrl": "https://yeyak.seoul.go.kr/web/reservation/selectReservView.do?rsv_svc_id=S261124162329934640",
        "imageUrl": "https://yeyak.seoul.go.kr/web/common/file/FileDown.do?file_id=1795505949145Z9AJA9PU6M08G71MRAVHDD5JH",
        "telephone": "02-878-0823",
        "detailText": "1. 공공시설 예약서비스 이용시 필수 준수사항\n모든 서비스의 이용은 담당 기관의 규정에 따릅니다. 각 시설의 규정 및 허가조건을 반드시 준수하여야 합니다.\n각 관리기관의 시설물과 부대시설을 이용함에 있어 담당자들과 협의 후 사용합니다.\n각 관리기관의 사고 발생시 서울시청에서는 어떠한 책임도 지지않습니다.\n시설이용료 납부는 각 관리기관에서 규정에 준 합니다.\n본 사이트와 각 관리기관의 규정을 위반할시에는 시설이용 취소 및 시설이용 불허의 조치를 취할 수 있습니다.\n접수시간을 기준으로 브라우저에서 새로고침을 하면 변경된 정보를 볼 수 있습니다.\n2. 시설예약\n비회원일 경우에는 실명 확인을 통하여 사용하실 수 있으며 서울시 통합 회원에 가입 하시게 되면 서울시에서 제공하는 다양하고 많은 혜택을 받으실 수 있습니다.\n3. 상세내용\n안녕하세요, 서울청년센터 관악 신림동쓰리룸입니다.\n\nAI의 대두와 고용시장 불안정으로 공직 및 공공 부문 일자리에 대한 관심이 더욱 높아졌습니다.\n\n특히 공기업에 대한 관심은 더욱 높아졌지만, 높아진 관심에 비해 준비에 필요한 정보의 종류도 매우 많고 양도 방대합니다.\n\n여기저기 흩어져있는 복잡한 정보를 한번에 정리할 수 있는 기회를 찾고 계신가요?\n\n공기업 취업을 희망하시는 청년분들이 체계적으로 공기업 준비를 계획하실 수 있게끔, 총 2회에 걸친 공기업 완벽분석 특강을 준비했습니다!\n\n관심있는 청년분들의 많은 관심 부탁드립니다 :)\n\n- 내용 : 공기업 완벽분석 및 취업전략 특강 ** 이어지는 내용의 강의로, 2회차 모두 참석 필수입니다. \n\n[1회차] 26.12.16.수 19:30~21:30\n\n공기업 채용공고 완벽분석 및 취업 준비 전략\n\nㆍ공기업 채용의 이해 및 채용공고 분석의 중요성\n\nㆍ공기업 채용공고 분석방법 안내 및 분석 실습\n\nㆍ공기업 자격증 및 서류전형 준비 전략\n\nㆍ개인별 공기업 취업 준비 방향 설정\n\n[2회차] 26.12.18.금 19:30~21:30\n\n공기업 기업 ㆍ직무분석 및 서류 ㆍ면접전형 대비 전략 \n\nㆍ공기업 기업분석 및 정보 활용 전략\n\nㆍNCS 기반 직무분석 및 요구역량 이해\n\nㆍ공기업 자기소개서 작성 핵심 전략\n\nㆍ공기업 면접전형 유형 및 평가요소 이해 \n\n- 대상 : 공기업 취업을 희망하는 청년(19세~39세)\n\n※단, 의무복무 제대군인인 경우 복무기간 고려하여 최대 3년 이내 연령 상한 연장 적용 \n\n‣ 2년 이상의 복무기간을 마치고 전역한 제대군인 : 3세 가산 (~만 42세)\n\n‣ 1년 이상 2년 미만의 복무기간을 마치고 전역한 제대군인 : 2세 가산 (~만 41세)\n\n‣ 1년 미만의 복무기간을 마치고 전역한 제대군인 : 1세 가산 (~만 40세)\n\n- 장소 : 서울청년센터 관악 신림동쓰리룸 2층 교육실\n\n(서울시 관악구 신림로 99, 센터스퀘어 서울대점 내 청년활력공간 2층)\n\n- 비용 : 무료 \n\n- 신청 : https://vvd.bz/byqC / ~ 26.12.14(월) 00:00 까지\n\n** 신청기간 완료 후 선정기준에 따라 참여자 선정 진행 (선정과정 중 참석확인 문자 회신 필수)\n\n﻿** 신청인원이 모집정원의 2배수 이상을 초과할 경우, 신청을 조기종료할 수 있습니다. \n\n- 문의 : 02-878-0823 / ***@**.** \n\n서울청년센터 관악 신림동쓰리룸 멤버십 가입 방법 바로가기 : https://blog.naver.com/sillim3room/223073639730 \n\n4. 주의사항\nㆍ본 프로그램은 오프라인 으로 진행하는 프로그램입니다. 프로그램 진행일자와 방식을 꼭 확인해주세요.\n\nㆍ촬영한 영상 및 사진은 사업 결과 보고 및 센터 SNS 업로드 목적으로 활용합니다.\n\nㆍ신청 인원이 초…"
      },
      {
        "serviceId": "S261204141827888125",
        "title": "[서울청년센터 관악 신림동쓰리룸] 최신 취업트렌드 취업전략 특강",
        "originalCategory": "청년정보",
        "category": "natureEnvironment",
        "statusText": "접수중",
        "paidType": "무료",
        "targetText": "청년(만 19 ~ 39세)",
        "audienceTags": [
          "youth"
        ],
        "receptionStartAt": "2026-12-04T00:00:00",
        "receptionEndAt": "2026-12-21T00:01:00",
        "useStartAt": "2026-12-04T00:00:00",
        "useEndAt": "2026-12-23T00:00:00",
        "serviceUrl": "https://yeyak.seoul.go.kr/web/reservation/selectReservView.do?rsv_svc_id=S261204141827888125",
        "imageUrl": "https://yeyak.seoul.go.kr/web/common/file/FileDown.do?file_id=1796364098696A3CDYHWZCSQRNEV2GFJYQFHHP",
        "telephone": "02-878-0823",
        "detailText": "1. 공공시설 예약서비스 이용시 필수 준수사항\n모든 서비스의 이용은 담당 기관의 규정에 따릅니다. 각 시설의 규정 및 허가조건을 반드시 준수하여야 합니다.\n각 관리기관의 시설물과 부대시설을 이용함에 있어 담당자들과 협의 후 사용합니다.\n각 관리기관의 사고 발생시 서울시청에서는 어떠한 책임도 지지않습니다.\n시설이용료 납부는 각 관리기관에서 규정에 준 합니다.\n본 사이트와 각 관리기관의 규정을 위반할시에는 시설이용 취소 및 시설이용 불허의 조치를 취할 수 있습니다.\n접수시간을 기준으로 브라우저에서 새로고침을 하면 변경된 정보를 볼 수 있습니다.\n2. 시설예약\n비회원일 경우에는 실명 확인을 통하여 사용하실 수 있으며 서울시 통합 회원에 가입 하시게 되면 서울시에서 제공하는 다양하고 많은 혜택을 받으실 수 있습니다.\n3. 상세내용\n안녕하세요, 서울청년센터 관악 신림동쓰리룸입니다.\n\nAI의 등장으로 취업 시장의 전망은 더더욱 읽기 힘들어졌습니다.\n\n끊임없이 변화하는 기업들의 인재상, 이에 따른 구직시장 청년들의 취업 방향 설정은 나날이 어려워지는 요즘입니다.\n\n혼란스러운 취업 시장의 전망을 이해하고 기초부터 차근차근 준비하려는 청년분들이라면, 이 프로그램을 주목해주세요!\n\nAI의 등장, 이에 따른 내년 채용시장의 트렌드를 읽어낼 수 있는 맞춤형 특강을 준비했습니다.\n\n관심있는 청년분들의 많은 관심 부탁드립니다 :)\n\n- 내용 : 최신 취업 트렌드 특강\n\nㆍAI 시대, 기업이 원하는 인재는 어떻게 달라졌나?\n\nㆍAI 역량 중심 인재 채용, 그에 따른 선발기준은 어떻게 변했을까?\n\nㆍ2027년, 변화한 채용트렌드에 맞춰 우리는 어떻게 취업을 준비할까?\n\nㆍ변화한 취업 트렌드에 맞춘 면접 준비방법 (면접 스킬 향상법, 꼬리 질문 대응방법 등) \n\n- 대상 : 취업 또는 이직을 희망하는 청년(19세~39세)\n\n※단, 의무복무 제대군인인 경우 복무기간 고려하여 최대 3년 이내 연령 상한 연장 적용 \n\n‣ 2년 이상의 복무기간을 마치고 전역한 제대군인 : 3세 가산 (~만 42세)\n\n‣ 1년 이상 2년 미만의 복무기간을 마치고 전역한 제대군인 : 2세 가산 (~만 41세)\n\n‣ 1년 미만의 복무기간을 마치고 전역한 제대군인 : 1세 가산 (~만 40세)\n\n- 일시 : 2026.12.23.(수) 19:30 ~ 21:30 \n\n- 장소 : 서울청년센터 관악 신림동쓰리룸 2층 교육실\n\n(서울시 관악구 신림로 99, 센터스퀘어 서울대점 내 청년활력공간 2층)\n\n- 비용 : 무료 \n\n- 신청 : https://vvd.bz/bzju / ~ 26.12.21(월) 00:00 까지\n\n** 신청기간 완료 후 선정기준에 따라 참여자 선정 진행 (선정과정 중 참석확인 문자 회신 필수)\n\n﻿** 신청인원이 모집정원의 2배수 이상을 초과할 경우, 신청을 조기종료할 수 있습니다. \n\n- 문의 : 02-878-0823 / ***@**.** \n\n서울청년센터 관악 신림동쓰리룸 멤버십 가입 방법 바로가기 : https://blog.naver.com/sillim3room/223073639730 \n\n4. 주의사항\nㆍ본 프로그램은 오프라인 으로 진행하는 프로그램입니다. 프로그램 진행일자와 방식을 꼭 확인해주세요.\n\nㆍ촬영한 영상 및 사진은 사업 결과 보고 및 센터 SNS 업로드 목적으로 활용합니다.\n\nㆍ신청 인원이 초과할 경우, 아래와 같은 기준에 따라 참여자를 선정하며, 사실과 다를 경우 미선정 처리될 수 있습니다.\n\n1. 만 19~39세 이하 청년 여부\n\n※단, 의무복무 제대군인인 경우 복무기간 고려하여 최대 3년 이내 연령 상한 연장 적용 \n\n‣ 2년 이상의 복무기간을 마치고 전역한 제대군인 : 3세 가산 (~만 42…"
      },
      {
        "serviceId": "S261202162825205313",
        "title": "서울청년센터 관악 신림동쓰리룸 <가죽 키링 공예 클래스>",
        "originalCategory": "청년정보",
        "category": "craftMaking",
        "statusText": "접수중",
        "paidType": "무료",
        "targetText": "청년(만 19 ~ 39세)",
        "audienceTags": [
          "youth"
        ],
        "receptionStartAt": "2026-12-02T00:00:00",
        "receptionEndAt": "2026-12-09T23:59:00",
        "useStartAt": "2026-12-02T00:00:00",
        "useEndAt": "2026-12-12T00:00:00",
        "serviceUrl": "https://yeyak.seoul.go.kr/web/reservation/selectReservView.do?rsv_svc_id=S261202162825205313",
        "imageUrl": "https://yeyak.seoul.go.kr/web/common/file/FileDown.do?file_id=17961981152938D9OTM5YAYX5ZQNDBRHRXUOB4",
        "telephone": "02-878-0823",
        "detailText": "1. 공공시설 예약서비스 이용시 필수 준수사항\n모든 서비스의 이용은 담당 기관의 규정에 따릅니다. 각 시설의 규정 및 허가조건을 반드시 준수하여야 합니다.\n각 관리기관의 시설물과 부대시설을 이용함에 있어 담당자들과 협의 후 사용합니다.\n각 관리기관의 사고 발생시 서울시청에서는 어떠한 책임도 지지않습니다.\n시설이용료 납부는 각 관리기관에서 규정에 준 합니다.\n본 사이트와 각 관리기관의 규정을 위반할시에는 시설이용 취소 및 시설이용 불허의 조치를 취할 수 있습니다.\n접수시간을 기준으로 브라우저에서 새로고침을 하면 변경된 정보를 볼 수 있습니다.\n2. 시설예약\n비회원일 경우에는 실명 확인을 통하여 사용하실 수 있으며 서울시 통합 회원에 가입 하시게 되면 서울시에서 제공하는 다양하고 많은 혜택을 받으실 수 있습니다.\n3. 상세내용\n\n안녕하세요, 서울청년센터 관악 신림동쓰리룸입니다 :)\n\n가죽 공예 기초를 배우고, 나만의 행운을 담은 붕어빵 천연 가죽 키링을 만들어 보는 공예 클래스를 준비했습니다.\n\n<가죽 키링 공예 클래스> 많은 신청 부탁드립니다!\n\n☑️ 내용 : 천연 가죽 키링 만들기 공예 원데이 클래스\n\n☑️ 일시 : 2026년 12월 12일(토) 15:00~17:00 \n\n☑️ 대상 : 청년(19세~39세) 30명\n\n※단, 의무복무 제대군인인 경우 복무기간 고려하여 최대 3년 이내 연령 상한 연장 적용 (병적증명서 증빙 요청)\n\n‣ 2년 이상의 복무기간을 마치고 전역한 제대군인 : 3세 가산 (~만 42세)\n\n‣ 1년 이상 2년 미만의 복무기간을 마치고 전역한 제대군인 : 2세 가산 (~만 41세)\n\n‣ 1년 미만의 복무기간을 마치고 전역한 제대군인 : 1세 가산 (~만 40세)\n\n☑️ 장소 : 서울청년센터 관악 신림동쓰리룸 2층 교육실\n\n(신림로 99, 센터스퀘어 서울대점 내 청년활력공간 2층)\n\n☑️ 신청기간 : ~12/9(수) 23:59 까지 \n\n** 신청기간 종료 후 선정기준에 따라 참여자 선정 진행 (선정과정 중 참석확인 문자 회신 필수, 미회신 시 참여 기회 양도될 수 있음)\n\n** 신청인원이 모집정원의 2배수 이상을 초과할 경우, 신청을 조기종료할 수 있음\n\n** 선정자에게 순차적으로 개별 연락 예정\n\n** 신청 취소 및 불참 시 최소 1일 전 유선 연락 필수\n\n** 당일 취소 및 불참 시 추후 프로그램 선정에 불이익이 있을 수 있음 (참여 선발 기준 '프로그램 참석률')\n\n** 결원 발생 시 미선정자에게 선발 기준에 따라 순차 연락\n\n☑️ 비용 : 무료\n\n☑️ 링크 : https://vvd.bz/by5G\n\n☑️ 문의 : 02-878-0823 / ***@**.**\n\n#서울청년센터 #관악 #청년문화공간 #신림동쓰리룸 #청년 #가죽키링 #가죽공예 #가죽키링공예 #원데이클래스 \n\n서울청년센터 관악 신림동쓰리룸 멤버십 가입 방법 바로가기 : https://blog.naver.com/sillim3room/223073639730 \n\n4. 주의사항\nㆍ본 프로그램은 오프라인 으로 진행하는 프로그램입니다. 프로그램 진행일자와 방식을 꼭 확인해주세요.\n\nㆍ촬영한 영상 및 사진은 사업 결과 보고 및 센터 SNS 업로드 목적으로 활용합니다.\n\nㆍ신청 인원이 초과할 경우, 아래와 같은 기준에 따라 참여자를 선정하며, 사실과 다를 경우 미선정 처리될 수 있습니다.\n\n1. 만 19~39세 이하 청년 여부\n\n※단, 의무복무 제대군인인 경우 복무기간 고려하여 최대 3년 이내 연령 상한 연장 적용 (병적증명서 증빙 요청)\n\n‣ 2년 이상의 복무기간을 마치고 전역한 제대군인 : 3세 가산 (~만 42세)\n\n‣ 1년 이상 2년 미만의 복무기간을 마치고 전역한 제대군인 : 2세 가산 (~만…"
      },
      {
        "serviceId": "S261202105621398056",
        "title": "서울청년센터 관악 신림동쓰리룸 <미리 크리스마스 소품 만들기> 참여자 모집",
        "originalCategory": "청년정보",
        "category": "craftMaking",
        "statusText": "접수중",
        "paidType": "무료",
        "targetText": "청년(만 19 ~ 39세)",
        "audienceTags": [
          "youth"
        ],
        "receptionStartAt": "2026-12-02T14:00:00",
        "receptionEndAt": "2026-12-10T23:59:00",
        "useStartAt": "2026-12-02T00:00:00",
        "useEndAt": "2026-12-15T00:00:00",
        "serviceUrl": "https://yeyak.seoul.go.kr/web/reservation/selectReservView.do?rsv_svc_id=S261202105621398056",
        "imageUrl": "https://yeyak.seoul.go.kr/web/common/file/FileDown.do?file_id=17961952013756PKK7GPFQYUTT6H19927B73SY",
        "telephone": "02-878-0823",
        "detailText": "1. 공공시설 예약서비스 이용시 필수 준수사항\n모든 서비스의 이용은 담당 기관의 규정에 따릅니다. 각 시설의 규정 및 허가조건을 반드시 준수하여야 합니다.\n각 관리기관의 시설물과 부대시설을 이용함에 있어 담당자들과 협의 후 사용합니다.\n각 관리기관의 사고 발생시 서울시청에서는 어떠한 책임도 지지않습니다.\n시설이용료 납부는 각 관리기관에서 규정에 준 합니다.\n본 사이트와 각 관리기관의 규정을 위반할시에는 시설이용 취소 및 시설이용 불허의 조치를 취할 수 있습니다.\n접수시간을 기준으로 브라우저에서 새로고침을 하면 변경된 정보를 볼 수 있습니다.\n2. 시설예약\n비회원일 경우에는 실명 확인을 통하여 사용하실 수 있으며 서울시 통합 회원에 가입 하시게 되면 서울시에서 제공하는 다양하고 많은 혜택을 받으실 수 있습니다.\n3. 상세내용\n&crarr; \n\n안녕하세요 :)\n\n서울청년센터 관악 청년문화공간 신림동쓰리룸입니다.\n\n🎄 [서울청년센터 관악 신림동쓰리룸] <미리 크리스마스 소품 만들기> 참여자 모집 🎄 \n\n매니저와 함께하는 나만의 크리스마스 소품 만들기!\n\n크리스마스 분위기를 가득 담은 시나몬 석고 방향제 화분과 스칸디아모스 트리를 직접 만들어\n\n다가오는 크리스마스를 기다리며 소중한 나만의 작품을 완성해 보세요. :) \n\n<활동> \n\n🔸 일시 : 2026년 12월 15일(화) / 17일(목) 19:30~21:00 (2회 모두 참석 필수)\n\n🔸 대상 : 크리스마스 만들기에 관심 있는 19~39세 청년 20명\n\n※단, 의무복무 제대군인인 경우 복무기간 고려하여 최대 3년 이내 연령 상한 연장 적용 (증빙 요청 예정)\n\n🔸 장소 : 신림동쓰리룸 2층 교육실 (신림로 99)\n\n🔸 내용 : 크리스마스 소품 만들기\n\n- 1회차(12/15) : 시나몬 석고 방향제 화분 만들기\n\n- 2회차(12/17) : 스칸디아모스 트리 만들기\n\n<신청> \n\n🔸 기간 : ~ 12월 10일(목) 23:59까지\n\n🔸 선정 : 12월 11일(금) 오후 중 개별 안내 예정\n\n<기타> \n\n- 신청인원이 모집정원의 2배수 이상을 초과할 경우, 신청을 조기 종료할 수 있습니다.\n\n- 본 활동은 총 2회차로 진행되며 전 일정 필수 참석입니다.\n\n- 선정 기준은 신청 페이지 내 주의사항을 참고해 주세요.\n\n- 취소 시 최소 활동일 1일 전 문의처로 유선 연락 필수입니다.\n\n🔸 서울청년센터 관악 신림동쓰리룸 멤버십 가입 방법 바로가기 : https://blog.naver.com/sillim3room/223073639730 \n\n#서울청년센터 #관악 #청년문화공간 #신림동쓰리룸 #청년 #크리스마스 #미리크리스마스 #크리스마스소품\n\n#시나몬석고방향제 #스칸디아모스트리 #크리스마스만들기 #공예클래스 #청년프로그램 \n\n4. 주의사항\nㆍ본 프로그램은 오프라인 으로 진행하는 프로그램입니다. 프로그램 진행일자와 방식을 꼭 확인해주세요.\n\n** 참여자 수에 맞춰서 물품을 구매하므로, 본인 착오로 인한 물품 수령 불가 및 참석 제한 등의 문제가 생길 경우 조치가 어렵습니다.\n\nㆍ촬영한 영상 및 사진은 사업 결과 보고 및 센터 SNS 업로드 목적으로 활용합니다.\n\nㆍ신청 인원이 초과할 경우, 아래와 같은 기준에 따라 참여자를 선정하며, 사실과 다를 경우 미선정 처리될 수 있습니다.\n\n1. 19~39세 이하 청년 여부\n\n※ 단, 의무복무 제대군인인 경우 복무기간 고려하여 최대 3년 이내 연령 상한 적용\n\n- 2년 이상의 복무기간을 마치고 전역한 제대군인 : 3세 가산(~42세)\n\n- 1년 이상 2년 미만의 복무기간을 마치고 전역한 제대군인 : 2세 가산(~41세)\n\n- 1년 미만의 복무기간을 마치고 전역한 제대군인 : 1세…"
      },
      {
        "serviceId": "S261202164028665770",
        "title": "서울청년센터 관악 신림동쓰리룸 <비누 공예 클래스>",
        "originalCategory": "청년정보",
        "category": "craftMaking",
        "statusText": "접수중",
        "paidType": "무료",
        "targetText": "청년(만 19 ~ 39세)",
        "audienceTags": [
          "youth"
        ],
        "receptionStartAt": "2026-12-02T00:00:00",
        "receptionEndAt": "2026-12-16T23:59:00",
        "useStartAt": "2026-12-02T00:00:00",
        "useEndAt": "2026-12-19T00:00:00",
        "serviceUrl": "https://yeyak.seoul.go.kr/web/reservation/selectReservView.do?rsv_svc_id=S261202164028665770",
        "imageUrl": "https://yeyak.seoul.go.kr/web/common/file/FileDown.do?file_id=1796198390864N4JWHEX3FJNBTZ14SJ2OY6L5R",
        "telephone": "02-878-0823",
        "detailText": "1. 공공시설 예약서비스 이용시 필수 준수사항\n모든 서비스의 이용은 담당 기관의 규정에 따릅니다. 각 시설의 규정 및 허가조건을 반드시 준수하여야 합니다.\n각 관리기관의 시설물과 부대시설을 이용함에 있어 담당자들과 협의 후 사용합니다.\n각 관리기관의 사고 발생시 서울시청에서는 어떠한 책임도 지지않습니다.\n시설이용료 납부는 각 관리기관에서 규정에 준 합니다.\n본 사이트와 각 관리기관의 규정을 위반할시에는 시설이용 취소 및 시설이용 불허의 조치를 취할 수 있습니다.\n접수시간을 기준으로 브라우저에서 새로고침을 하면 변경된 정보를 볼 수 있습니다.\n2. 시설예약\n비회원일 경우에는 실명 확인을 통하여 사용하실 수 있으며 서울시 통합 회원에 가입 하시게 되면 서울시에서 제공하는 다양하고 많은 혜택을 받으실 수 있습니다.\n3. 상세내용\n\n안녕하세요, 서울청년센터 관악 신림동쓰리룸입니다 :)\n\n12월 겨울과 어울리는 눈사람 비누 만들기 공예 클래스를 준비했습니다.\n\n<비누 공예 클래스> 많은 신청 부탁드립니다!\n\n☑️ 내용 : 비누 공예 원데이 클래스\n\n☑️ 일시 : 2026년 12월 19일(토) 15:00~17:00 \n\n☑️ 대상 : 청년(19세~39세) 30명\n\n※단, 의무복무 제대군인인 경우 복무기간 고려하여 최대 3년 이내 연령 상한 연장 적용 (병적증명서 증빙 요청)\n\n‣ 2년 이상의 복무기간을 마치고 전역한 제대군인 : 3세 가산 (~만 42세)\n\n‣ 1년 이상 2년 미만의 복무기간을 마치고 전역한 제대군인 : 2세 가산 (~만 41세)\n\n‣ 1년 미만의 복무기간을 마치고 전역한 제대군인 : 1세 가산 (~만 40세)\n\n☑️ 장소 : 서울청년센터 관악 신림동쓰리룸 2층 교육실\n\n(신림로 99, 센터스퀘어 서울대점 내 청년활력공간 2층)\n\n☑️ 신청기간 : ~12/16(수) 23:59 까지 \n\n** 신청기간 종료 후 선정기준에 따라 참여자 선정 진행 (선정과정 중 참석확인 문자 회신 필수, 미회신 시 참여 기회 양도될 수 있음)\n\n** 신청인원이 모집정원의 2배수 이상을 초과할 경우, 신청을 조기종료할 수 있음\n\n** 선정자에게 순차적으로 개별 연락 예정\n\n** 신청 취소 및 불참 시 최소 1일 전 유선 연락 필수\n\n** 당일 취소 및 불참 시 추후 프로그램 선정에 불이익이 있을 수 있음 (참여 선발 기준 '프로그램 참석률')\n\n** 결원 발생 시 미선정자에게 선발 기준에 따라 순차 연락\n\n☑️ 비용 : 무료\n\n☑️ 링크 : https://vvd.bz/by5I\n\n☑️ 문의 : 02-878-0823 / ***@**.**\n\n#서울청년센터 #관악 #청년문화공간 #신림동쓰리룸 #청년 #비누공예 #원데이클래스 \n\n서울청년센터 관악 신림동쓰리룸 멤버십 가입 방법 바로가기 : https://blog.naver.com/sillim3room/223073639730 \n\n4. 주의사항\nㆍ본 프로그램은 오프라인 으로 진행하는 프로그램입니다. 프로그램 진행일자와 방식을 꼭 확인해주세요.\n\nㆍ촬영한 영상 및 사진은 사업 결과 보고 및 센터 SNS 업로드 목적으로 활용합니다.\n\nㆍ신청 인원이 초과할 경우, 아래와 같은 기준에 따라 참여자를 선정하며, 사실과 다를 경우 미선정 처리될 수 있습니다.\n\n1. 만 19~39세 이하 청년 여부\n\n※단, 의무복무 제대군인인 경우 복무기간 고려하여 최대 3년 이내 연령 상한 연장 적용 (병적증명서 증빙 요청)\n\n‣ 2년 이상의 복무기간을 마치고 전역한 제대군인 : 3세 가산 (~만 42세)\n\n‣ 1년 이상 2년 미만의 복무기간을 마치고 전역한 제대군인 : 2세 가산 (~만 41세)\n\n‣ 1년 미만의 복무기간을 마치고 전역한 제대군인 : 1세 가산 (~만 40…"
      },
      {
        "serviceId": "S261124154312936820",
        "title": "[서울청년센터 관악 신림동쓰리룸] 자기이해 집단상담 [솔(soul)깃: 내 마음에 경청해보기]",
        "originalCategory": "청년정보",
        "category": "natureEnvironment",
        "statusText": "접수종료",
        "paidType": "무료",
        "targetText": "청년(만 19 ~ 39세)",
        "audienceTags": [
          "youth"
        ],
        "receptionStartAt": "2026-11-24T00:01:00",
        "receptionEndAt": "2026-12-07T00:00:00",
        "useStartAt": "2026-11-24T00:00:00",
        "useEndAt": "2026-12-23T00:00:00",
        "serviceUrl": "https://yeyak.seoul.go.kr/web/reservation/selectReservView.do?rsv_svc_id=S261124154312936820",
        "imageUrl": "https://yeyak.seoul.go.kr/web/common/file/FileDown.do?file_id=17955034506591MF87BLMIV60W9B96CUUTUCDD",
        "telephone": "02-878-0823",
        "detailText": "1. 공공시설 예약서비스 이용시 필수 준수사항\n모든 서비스의 이용은 담당 기관의 규정에 따릅니다. 각 시설의 규정 및 허가조건을 반드시 준수하여야 합니다.\n각 관리기관의 시설물과 부대시설을 이용함에 있어 담당자들과 협의 후 사용합니다.\n각 관리기관의 사고 발생시 서울시청에서는 어떠한 책임도 지지않습니다.\n시설이용료 납부는 각 관리기관에서 규정에 준 합니다.\n본 사이트와 각 관리기관의 규정을 위반할시에는 시설이용 취소 및 시설이용 불허의 조치를 취할 수 있습니다.\n접수시간을 기준으로 브라우저에서 새로고침을 하면 변경된 정보를 볼 수 있습니다.\n2. 시설예약\n비회원일 경우에는 실명 확인을 통하여 사용하실 수 있으며 서울시 통합 회원에 가입 하시게 되면 서울시에서 제공하는 다양하고 많은 혜택을 받으실 수 있습니다.\n3. 상세내용\n** 달력에 '예약불가' 표기와 관계없이 선택 후 예약 신청 가능합니다 \n\n안녕하세요, 서울청년센터 관악 신림동쓰리룸입니다 :)\n\n2026년의 마무리를 앞둔 지금, 다들 한 해의 마무리를 잘 하고 계신가요?\n\n올해를 더욱 잘 마무리할 수 있는 자기이해 집단상담 프로그램을 준비했습니다.\n\n나에게 필요한 선택을 하는 힘을 길러보는 경험을 가져보시면 좋겠습니다 :)\n\n- 내용 : 자기이해 주제의 집단상담 프로그램\n\n- 일시 : 26.12.09(수) ~ 26.12.23(수) 19:30 ~21:30, 매주 수요일ㆍ금요일 진행 (총 5회차) \n\nㆍ 1회차(26.12.09.수 19:30~21:30)\n\nㆍ 2회차 (26.12.11.금 19:30~21:30 ) \n\nㆍ 3회차 (26.12.16.수 19:30~21:30 ) \n\nㆍ 4회차 (26.12.18.금 19:30~21:30 ) \n\nㆍ 5회차 (26.12.23.수 19:30~21:30 ) \n\n※ 1~5회 같은 인원으로 이어서 진행하는 집단상담 프로그램으로, 전 회차 참석 필수입니다 \n\n- 대상 : 자기이해와 관계 경험에 관심 있는 청년(19세~39세) 10명\n\n※단, 의무복무 제대군인인 경우 복무기간 고려하여 최대 3년 이내 연령 상한 연장 적용 \n\n‣ 2년 이상의 복무기간을 마치고 전역한 제대군인 : 3세 가산 (~만 42세)\n\n‣ 1년 이상 2년 미만의 복무기간을 마치고 전역한 제대군인 : 2세 가산 (~만 41세)\n\n‣ 1년 미만의 복무기간을 마치고 전역한 제대군인 : 1세 가산 (~만 40세)\n\n- 장소 : 서울청년센터 관악 신림동쓰리룸 2층 공방\n\n(신림로 99, 센터스퀘어 서울대점 내 청년활력공간 2층)\n\n- 비용 : 무료 \n\n- 신청 : https://vvd.bz/byqw / ~ 12월 07일(월) 00:00 까지\n\n** 신청기간 완료 후 선정기준에 따라 참여자 선정 진행 (선정과정 중 참석확인 문자 회신 필수)\n\n﻿** 신청인원이 모집정원의 2배수 이상을 초과할 경우, 신청을 조기종료할 수 있습니다. \n\n- 문의 : 02-878-0823 / ***@**.** \n\n서울청년센터 관악 신림동쓰리룸 멤버십 가입 방법 바로가기 : https://blog.naver.com/sillim3room/223073639730 \n\n4. 주의사항\nㆍ본 프로그램은 오프라인 으로 진행하는 프로그램입니다. 프로그램 진행일자와 방식을 꼭 확인해주세요.\n\nㆍ촬영한 영상 및 사진은 사업 결과 보고 및 센터 SNS 업로드 목적으로 활용합니다.\n\nㆍ신청 인원이 초과할 경우, 아래와 같은 기준에 따라 참여자를 선정하며, 사실과 다를 경우 미선정 처리될 수 있습니다.\n\n1. 만 19~39세 이하 청년 여부\n\n※단, 의무복무 제대군인인 경우 복무기간 고려하여 최대 3년 이내 연령 상한 연장 적용 \n\n‣ 2년 이상의 복무기간을 마치고 전역…"
      },
      {
        "serviceId": "S261130100814510814",
        "title": "서울청년센터 관악 신림동쓰리룸 <미리크리스마스 미니 케이크 꾸미기 원데이 클래스> 참여자 모집",
        "originalCategory": "청년정보",
        "category": "cookingFood",
        "statusText": "접수종료",
        "paidType": "무료",
        "targetText": "청년(만 19 ~ 39세)",
        "audienceTags": [
          "youth"
        ],
        "receptionStartAt": "2026-11-30T10:00:00",
        "receptionEndAt": "2026-12-07T23:59:00",
        "useStartAt": "2026-11-30T00:00:00",
        "useEndAt": "2026-12-12T00:00:00",
        "serviceUrl": "https://yeyak.seoul.go.kr/web/reservation/selectReservView.do?rsv_svc_id=S261130100814510814",
        "imageUrl": "https://yeyak.seoul.go.kr/web/common/file/FileDown.do?file_id=1796002032722FJ5EYYMDEWXBRMYBNG7W9WVHZ",
        "telephone": "02-878-0823",
        "detailText": "1. 공공시설 예약서비스 이용시 필수 준수사항\n모든 서비스의 이용은 담당 기관의 규정에 따릅니다. 각 시설의 규정 및 허가조건을 반드시 준수하여야 합니다.\n각 관리기관의 시설물과 부대시설을 이용함에 있어 담당자들과 협의 후 사용합니다.\n각 관리기관의 사고 발생시 서울시청에서는 어떠한 책임도 지지않습니다.\n시설이용료 납부는 각 관리기관에서 규정에 준 합니다.\n본 사이트와 각 관리기관의 규정을 위반할시에는 시설이용 취소 및 시설이용 불허의 조치를 취할 수 있습니다.\n접수시간을 기준으로 브라우저에서 새로고침을 하면 변경된 정보를 볼 수 있습니다.\n2. 시설예약\n비회원일 경우에는 실명 확인을 통하여 사용하실 수 있으며 서울시 통합 회원에 가입 하시게 되면 서울시에서 제공하는 다양하고 많은 혜택을 받으실 수 있습니다.\n3. 상세내용\n&crarr; \n\n모집인원 대비 신청인원이 2배수가 넘어 신청을 조기마감합니다. 감사합니다. \n\n안녕하세요 :)\n\n서울청년센터 관악 청년문화공간 신림동쓰리룸입니다.\n\n🎄 [서울청년센터 관악 신림동쓰리룸] <미리 크리스마스 미니 케이크 꾸미기 원데이 클래스> 참여자 모집 🎂 \n\n크리스마스가 오기 전 달콤한 케이크로 미리 크리스마스를 즐겨보아요!\n\n전문가와 함께 나만의 미니 케이크를 아이싱하고 예쁘게 꾸며보는 시간!\n\n다가오는 크리스마스를 더욱 특별하게 만들어 줄 케이크를 직접 완성해 보세요. :) \n\n<활동> \n\n🔸 대상 : 크리스마스를 미리 즐길 19~39세 청년 30명\n\n※단, 의무복무 제대군인인 경우 복무기간 고려하여 최대 3년 이내 연령 상한 연장 적용 (증빙 요청 예정)\n\n🔸 일시 : 2026년 12월 12일(토) 19:30~21:30\n\n🔸 장소 : 신림동쓰리룸 2층 교육실\n\n🔸 비용 : 무료\n\n🔸 내용 : 전문가와 함께하는 케이크 아이싱 및 꾸미기\n\n🔸 문의 : 02-878-0823\n\n<신청> \n\n🔸 기간 : ~ 12월 7일(월) 23:59까지\n\n🔸 선정 : 12월 8일(화) 오후 중 개별 안내 예정\n\n<기타> \n\n- 신청 인원이 모집 인원 대비 2배수 이상일 경우 조기 마감할 수 있습니다.\n\n- 선정 기준은 신청 페이지 내 주의사항을 참고해 주세요.\n\n🔸 서울청년센터 관악 신림동쓰리룸 멤버십 가입 방법 바로가기 : https://blog.naver.com/sillim3room/223073639730 \n\n#서울청년센터 #관악 #청년문화공간 #신림동쓰리룸 #청년 #크리스마스 #미리크리스마스\n\n#케이크만들기 #미니케이크 #케이크아이싱 #원데이클래스 #베이킹클래스 #청년프로그램 \n\n4. 주의사항\nㆍ본 프로그램은 오프라인 으로 진행하는 프로그램입니다. 프로그램 진행일자와 방식을 꼭 확인해주세요.\n\n** 참여자 수에 맞춰서 물품을 구매하므로, 본인 착오로 인한 물품 수령 불가 및 참석 제한 등의 문제가 생길 경우 조치가 어렵습니다.\n\nㆍ촬영한 영상 및 사진은 사업 결과 보고 및 센터 SNS 업로드 목적으로 활용합니다.\n\nㆍ신청 인원이 초과할 경우, 아래와 같은 기준에 따라 참여자를 선정하며, 사실과 다를 경우 미선정 처리될 수 있습니다.\n\n1. 19~39세 이하 청년 여부\n\n※ 단, 의무복무 제대군인인 경우 복무기간 고려하여 최대 3년 이내 연령 상한 적용\n\n- 2년 이상의 복무기간을 마치고 전역한 제대군인 : 3세 가산(~42세)\n\n- 1년 이상 2년 미만의 복무기간을 마치고 전역한 제대군인 : 2세 가산(~41세)\n\n- 1년 미만의 복무기간을 마치고 전역한 제대군인 : 1세 가산(~40세)\n\n2. 청년몽땅정보통 관악센터 멤버십(선호 지역청년센터 '관악' 선택) 회원가입 여부\n\n** (청년몽땅정보통 가입 -> 마이페이지 -…"
      },
      {
        "serviceId": "S261125161856418695",
        "title": "서울청년센터 관악 신림동쓰리룸 <핸드메이드 뜨개 클래스> 참여자 모집",
        "originalCategory": "청년정보",
        "category": "craftMaking",
        "statusText": "접수종료",
        "paidType": "무료",
        "targetText": "청년(만 19 ~ 39세)",
        "audienceTags": [
          "youth"
        ],
        "receptionStartAt": "2026-11-26T10:00:00",
        "receptionEndAt": "2026-12-03T23:59:00",
        "useStartAt": "2026-11-26T00:00:00",
        "useEndAt": "2026-12-08T00:00:00",
        "serviceUrl": "https://yeyak.seoul.go.kr/web/reservation/selectReservView.do?rsv_svc_id=S261125161856418695",
        "imageUrl": "https://yeyak.seoul.go.kr/web/common/file/FileDown.do?file_id=1795655167428IRAG13D48XDPG7I1IBT7CYNTY",
        "telephone": "02-878-0823",
        "detailText": "1. 공공시설 예약서비스 이용시 필수 준수사항\n모든 서비스의 이용은 담당 기관의 규정에 따릅니다. 각 시설의 규정 및 허가조건을 반드시 준수하여야 합니다.\n각 관리기관의 시설물과 부대시설을 이용함에 있어 담당자들과 협의 후 사용합니다.\n각 관리기관의 사고 발생시 서울시청에서는 어떠한 책임도 지지않습니다.\n시설이용료 납부는 각 관리기관에서 규정에 준 합니다.\n본 사이트와 각 관리기관의 규정을 위반할시에는 시설이용 취소 및 시설이용 불허의 조치를 취할 수 있습니다.\n접수시간을 기준으로 브라우저에서 새로고침을 하면 변경된 정보를 볼 수 있습니다.\n2. 시설예약\n비회원일 경우에는 실명 확인을 통하여 사용하실 수 있으며 서울시 통합 회원에 가입 하시게 되면 서울시에서 제공하는 다양하고 많은 혜택을 받으실 수 있습니다.\n3. 상세내용\n&crarr; \n\n모집인원 대비 신청인원이 2배수가 넘어 신청을 조기마감합니다. 감사합니다. \n\n안녕하세요 :)\n\n서울청년센터 관악 청년문화공간 신림동쓰리룸입니다.\n\n🧶<핸드메이드 뜨개 클래스> 참여자 모집 🧶 \n\n뜨개질이 처음이어도 괜찮아요!\n\n대바늘의 기초부터 차근차근 배워보고, 나만의 비니와 미니 머플러를 직접 만들어 보는 시간!\n\n추운 겨울 따뜻한 실과 함께 나만의 손뜨개 작품을 완성해 보아요. :)\n\n<활동> \n\n🔸 대상 : 뜨개질을 배워보고 싶은 19~39세 청년 10명\n\n※단, 의무복무 제대군인인 경우 복무기간 고려하여 최대 3년 이내 연령 상한 연장 적용 (증빙 요청 예정)\n\n🔸 일시 : 2026년 12월 8일~22일 매주 화&middot;목요일 19:30~21:30 / 총 5회 (전 일정 필수 참석)\n\n🔸 장소 : 신림동쓰리룸 2층 공방\n\n🔸 비용 : 무료\n\n🔸 내용 : 대바늘 기초배우고 비니 및 미니 머플러 만들기\n\n- 12월 8일(화) : 대바늘 겉뜨기 안뜨기 배우기\n\n- 12월 10일(목) : 미니 머플러 기초코 만들기 / 뜨기 시작\n\n- 12월 15일(화) : 걸러뜨기 배우기 / 미니 머플러 완성\n\n- 12월 17일(목) : 비니 기초코 만들기 / 뜨기 시작\n\n- 12월 22일(화) : 모아뜨기 배우기 / 비니 완성\n\n🔸 문의 : 02-878-0823\n\n<신청> \n\n🔸 기간 : ~ 12월 3일(목) 23:59까지\n\n🔸 선정 : 12월 4일(금) 오후 중 개별 안내 예정\n\n<기타> \n\n- 본 활동은 총 5회차로 진행되며, 전 일정 필수 참석입니다.\n\n- 선정 기준은 신청 페이지 내 주의사항을 참고해 주세요.\n\n- 신청 인원이 모집 인원 대비 2배수 이상일 경우 조기 마감할 수 있습니다.\n\n🔸 서울청년센터 관악 신림동쓰리룸 멤버십 가입 방법 바로가기 : https://blog.naver.com/sillim3room/223073639730 \n\n#서울청년센터 #관악 #청년문화공간 #신림동쓰리룸 #청년 #뜨개질 #핸드메이드 #뜨개클래스 #대바늘뜨기 #비니만들기 #머플러만들기 #취미생활 \n\n4. 주의사항\nㆍ본 프로그램은 오프라인 으로 진행하는 프로그램입니다. 프로그램 진행일자와 방식을 꼭 확인해주세요.\n\n** 참여자 수에 맞춰서 물품을 구매하므로, 본인 착오로 인한 물품 수령 불가 및 참석 제한 등의 문제가 생길 경우 조치가 어렵습니다.\n\nㆍ촬영한 영상 및 사진은 사업 결과 보고 및 센터 SNS 업로드 목적으로 활용합니다.\n\nㆍ신청 인원이 초과할 경우, 아래와 같은 기준에 따라 참여자를 선정하며, 사실과 다를 경우 미선정 처리될 수 있습니다.\n\n1. 19~39세 이하 청년 여부\n\n※ 단, 의무복무 제대군인인 경우 복무기간 고려하여 최대 3년 이내 연령 상한 적용\n\n- 2년 이상의 복무기간을 마치고 전역한 제대군인…"
      },
      {
        "serviceId": "S261127194910464703",
        "title": "서울청년센터 관악 신림동쓰리룸 겨울맞이 청년티톡 <촉촉한 보습크림 만들고 청년정책 알아보기>",
        "originalCategory": "청년정보",
        "category": "craftMaking",
        "statusText": "접수종료",
        "paidType": "무료",
        "targetText": "청년(만 19 ~ 39세)",
        "audienceTags": [
          "youth"
        ],
        "receptionStartAt": "2026-11-27T00:00:00",
        "receptionEndAt": "2026-12-07T00:00:00",
        "useStartAt": "2026-11-27T00:00:00",
        "useEndAt": "2026-12-11T00:00:00",
        "serviceUrl": "https://yeyak.seoul.go.kr/web/reservation/selectReservView.do?rsv_svc_id=S261127194910464703",
        "imageUrl": "https://yeyak.seoul.go.kr/web/common/file/FileDown.do?file_id=179577711903139YET8FF4PGTC0H6QX8OOC6XL",
        "telephone": "02-878-0823",
        "detailText": "1. 공공시설 예약서비스 이용시 필수 준수사항\n모든 서비스의 이용은 담당 기관의 규정에 따릅니다. 각 시설의 규정 및 허가조건을 반드시 준수하여야 합니다.\n각 관리기관의 시설물과 부대시설을 이용함에 있어 담당자들과 협의 후 사용합니다.\n각 관리기관의 사고 발생시 서울시청에서는 어떠한 책임도 지지않습니다.\n시설이용료 납부는 각 관리기관에서 규정에 준 합니다.\n본 사이트와 각 관리기관의 규정을 위반할시에는 시설이용 취소 및 시설이용 불허의 조치를 취할 수 있습니다.\n접수시간을 기준으로 브라우저에서 새로고침을 하면 변경된 정보를 볼 수 있습니다.\n2. 시설예약\n비회원일 경우에는 실명 확인을 통하여 사용하실 수 있으며 서울시 통합 회원에 가입 하시게 되면 서울시에서 제공하는 다양하고 많은 혜택을 받으실 수 있습니다.\n3. 상세내용\n** 본 프로그램은 신청 인원이 모집 인원의 2배를 초과하여 모집을 조기 마감했습니다 ** \n\n안녕하세요, 서울청년센터 관악 신림동쓰리룸입니다 :)\n\n짧았던 가을이 지나고 일교차가 큰 초겨울 날씨가 찾아오고 있습니다.\n\n이따금 내리는 비에도 겨울은 역시 겨울, 피부가 속부터 당기는 느낌을 지울 수 없습니다.\n\n그래서 준비했습니다!\n\n건조해진 피부를 촉촉하게 만들어줄 보습크림 만들기 프로그램! \n\n피부에 수분을 충전해줄 보습크림도 만들고, 청년정책도 알아보는 시간!\n\n청년지원매니저와 함께 달맞이꽃 오일 성분을 담은 수제 보습크림도 직접 만들어보고, 청년정책 정보도 알아보는 시간이 되셨으면 합니다 :)\n\n- 일시\n\nㆍ1회차 : 2026년 12월 10일(목) 20:00~21:30\n\nㆍ 2회차 : 2026년 12월 11일(금) 20:00~21:30\n\n** 1, 2회차 모두 같은 내용으로 진행합니다\n\n** 양 회차 중 1회만 참여 가능하며, 2회 이상 신청 시 마지막 신청 건으로 접수 처리합니다 \n\n- 대상 : 청년(19세~39세) 회차별 각 20명 (총 40명)\n\n※ 단, 의무복무 제대군인인 경우 복무기간 고려하여 최대 3년 이내 연령 상한 연장 적용\n\nㆍ2년 이상의 복무기간을 마치고 전역한 제대군인 : 3세 가산(~42세)\n\nㆍ1년 이상 2년 미만의 복무기간을 마치고 전역한 제대군인 : 2세 가산(~41세)\n\nㆍ1년 미만의 복무기간을 마치고 전역한 제대군인 : 1세 가산(~40세)\n\n** 연령 상한 연장 적용 대상(의무복무 제대군인)일 경우, 병적증명서 또는 초본을 첨부하여 증빙합니다. \n\n- 장소 : 온라인 진행 (zoom)\n\n** 프로그램 진행용 물품을 택배로 배송해드립니다.\n\n** 보습크림 만들기 제품은 물품 재고 상황에 맞춰 다른 제품으로 발송할 수 있습니다.\n\n※ 참석 확인을 위해 반드시 캠을 켜고 얼굴을 확인할 수 있어야 합니다! 얼굴 확인이 불가할 경우 결석(노쇼)으로 처리 되며, 센터 프로그램 선정 매뉴얼에 근거해 향후 프로그램 선정에 제한 이 생길 수 있습니다. \n\n** 피부에 직접 닿는 제품을 만드는 프로그램입니다. 민감성 또는 특이성 피부 체질인 분들은 프로그램 신청에 유의해주세요. \n\n- 신청 : 2026년 12월 7일 00:00까지\n\n** 신청기간 완료 후 선정기준에 따라 참여자 선정 진행 (선정과정 중 참석확인 문자 회신 필수!!) \n\n﻿** 신청인원이 모집정원의 2배수 이상을 초과할 경우, 신청 접수 종료 후 참여자 선정을 조기에 진행합니다. \n\n﻿** 안내는 모두 문자로 진행 하며, 모르는 번호 차단이나 스팸 문자 미수신 서비스 가입 및 기타 개별 기기 상황 문제로 문자를 수신하지 못한 경우를 유의해주세요. \n\n- 비용 : 무료\n\n- 링크 : https://vvd.bz/byIf \n\n- 문의 : 02-878-0823 / *…"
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
    "imageUrl": "https://yeyak.seoul.go.kr/web/common/file/FileDown.do?file_id=179617554795307F591JFM2LGU9EFFBZ1P69MH",
    "officialUrl": "https://yeyak.seoul.go.kr/web/reservation/selectReservView.do?rsv_svc_id=S261202103650534650",
    "programCount": 1,
    "programs": [
      {
        "serviceId": "S261202103650534650",
        "title": "12/12(토) 서울어린이대공원 자연생태 체험교실_솟대에 대하여 알아보기- 보호자 동반, 오전 오후 각1회 운영",
        "originalCategory": "공예/취미",
        "category": "craftMaking",
        "statusText": "접수중",
        "paidType": "유료",
        "targetText": "어린이(5~9세)",
        "audienceTags": [
          "children",
          "family"
        ],
        "receptionStartAt": "2026-12-04T10:00:00",
        "receptionEndAt": "2026-12-11T17:00:00",
        "useStartAt": "2026-12-04T00:00:00",
        "useEndAt": "2026-12-12T00:00:00",
        "serviceUrl": "https://yeyak.seoul.go.kr/web/reservation/selectReservView.do?rsv_svc_id=S261202103650534650",
        "imageUrl": "https://yeyak.seoul.go.kr/web/common/file/FileDown.do?file_id=179617554795307F591JFM2LGU9EFFBZ1P69MH",
        "telephone": "02-450-9338",
        "detailText": "1. 공공시설 예약서비스 이용시 필수 준수사항\n모든 서비스의 이용은 담당 기관의 규정에 따릅니다. 각 시설의 규정 및 허가조건을 반드시 준수하여야 합니다.\n각 관리기관의 시설물과 부대시설을 이용함에 있어 담당자들과 협의 후 사용합니다.\n각 관리기관의 사고 발생시 서울시청에서는 어떠한 책임도 지지않습니다.\n시설이용료 납부는 각 관리기관에서 규정에 준 합니다.\n본 사이트와 각 관리기관의 규정을 위반할시에는 시설이용 취소 및 시설이용 불허의 조치를 취할 수 있습니다.\n접수시간을 기준으로 브라우저에서 새로고침을 하면 변경된 정보를 볼 수 있습니다.\n2. 시설예약\n비회원일 경우에는 실명 확인을 통하여 사용하실 수 있으며 서울시 통합 회원에 가입 하시게 되면 서울시에서 제공하는 다양하고 많은 혜택을 받으실 수 있습니다.\n3. 상세내용\n\n야생탐사대와 함께하는 \"자연생태\" 체험 교실 !! \n\n아이들을 위하여 다양한 프로그램을 준비했습니다.\n\n공원의 자연을 활용한 다양한 체험 수업에 참여해보세요~~!! \n\n<모바일 화면으로는 정보가 일부 표시되지 않을 수 있습니다. PC버전 혹은 Web을 통한 접속을 권장드립니다>\n\n<모집개요> \n\n○ 대 상 : 5세 ~ 9세 어린이 12명 \n\n○ 교 육 일 : 2026년 12월 12일 (토) \n\n○ 교육시간 : <1회차> 11 :00 ~ 12:30 (90분)\n\n<2회차> 14:00 ~ 15:30 (90분) \n\n○ 접수기간 : 2026년 12월 4일(금) 10:00 ~ 12월 11일(금) 17:00 까지 \n\n○ 금액(참가비) : 3천원/인 (보호자 동반 필수, 어린이의 요금만 내시면 됩니다) \n\nex) 어린이 1인 + 보호자 1인 = 3,000원\n\n어린이 1인 + 보호자 2인 = 3,000원\n\n어린이 2인 + 보호자 2인 = 6,000원 \n\n○ 체험장소 : 어린이대공원 정문 고객센터 뒤 녹색교실 \n\n○ 운영내용 : 우리나라 솟대의 의미를 알아보고, 자연물을 이용하여 만들어보자 \n\n<주의사항> \n\n※ 서울특별시 도시공원조례 제 19조에 따라 취소 수수료가 공제됨을 알려드립니다.\n\n프로그램 7일 전까지 혹은 예약당일 취소 : 이용료 전액 반환,\n\n사용일 6~3일 전까지 취소 : 이용료의 100분의 10을 공제한 나머지 금액 반환,\n\n사용일 2~1일 전까지 취소 : 이용료의 100분의 30을 공제한 나머지 금액 반환\n\n※ 프로그램 1일 전까지만 취소가 가능하며, 당일 취소 환불 불가합니다. (노쇼 지양) \n\n※ 우천 혹은 기상악화 등으로 취소 및 환불처리될 수 있습니다 \n\n※ 결제 시스템 오류 문의는 이용 중인 카드사로 개별문의 바랍니다.\n\n(결제 오류로 인한 접수를 못하신 건에 대하여 추가 접수 불가합니다) \n\n4. 주의사항\n※ 주의사항 \n\n주차장은 정문,후문,구의문 주차장을 이용하시기 바랍니다. (주차료는 별도) \n\n1. 공원입장료는 무료입니다. \n\n2. 녹색교실은 어린이대공원 정문 고객센터 뒤에 위치하고 있습니다. \n\n3. 상담가능시간 : 오전 10:00 ~ 17 :00 (평일) \n\n** 참여자 주의 사항 ** \n1. 프로그램 예약 시간 10 분 전 도착해주세요 . \n2. 무단결석은 이용을 원하는 다른 분들에게 피해를 주는 일입니다 . \n3. 원활한 진행을 위해 예약 취소는 프로그램 진행 1 일전까지 꼭 취소해 주세요 . \n4. 사전 취소 없이 불참한 경우 , 이후 신청 프로그램에서 제외 될 수 있습니다 . \n5. 취소수수료는 서울특별시 도시공원조례 제 19 조 ( 요금 등의 환불 ) 내용에 따릅니다 . \n6. 프로그램 관련 ( 내용변경 , 취소 등 ) 안내시 문자로 연락드리오니 예약시 휴대폰 SMS 수신거부를 체크하지 마세요 . \n\n**환불규정…"
      }
    ]
  },
  {
    "id": "seoul-education-f5968fe0",
    "name": "서울어린이대공원 후문",
    "fullPlaceName": "서울어린이대공원 후문",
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
    "longitude": 127.0860420992627,
    "latitude": 37.550901516916376,
    "imageUrl": "https://yeyak.seoul.go.kr/web/common/file/FileDown.do?file_id=1796020097638C6QEWPGN6QDECPECLBXT6QZU5",
    "officialUrl": "https://yeyak.seoul.go.kr/web/reservation/selectReservView.do?rsv_svc_id=S261130150406421882",
    "programCount": 1,
    "programs": [
      {
        "serviceId": "S261130150406421882",
        "title": "12/19(토)~20(일) 서울어린이대공원 크리스마스 소품 클래스(트리 화분 / 글라스 아트 도어벨)",
        "originalCategory": "공예/취미",
        "category": "craftMaking",
        "statusText": "안내중",
        "paidType": "유료",
        "targetText": "어린이",
        "audienceTags": [
          "children",
          "family"
        ],
        "receptionStartAt": "2026-12-11T10:00:00",
        "receptionEndAt": "2026-12-18T17:00:00",
        "useStartAt": "2026-11-30T00:00:00",
        "useEndAt": "2026-12-21T00:00:00",
        "serviceUrl": "https://yeyak.seoul.go.kr/web/reservation/selectReservView.do?rsv_svc_id=S261130150406421882",
        "imageUrl": "https://yeyak.seoul.go.kr/web/common/file/FileDown.do?file_id=1796020097638C6QEWPGN6QDECPECLBXT6QZU5",
        "telephone": "02-323-2053(상담가능 10:00~17:00)",
        "detailText": "1. 공공시설 예약서비스 이용시 필수 준수사항\n모든 서비스의 이용은 담당 기관의 규정에 따릅니다. 각 시설의 규정 및 허가조건을 반드시 준수하여야 합니다.\n각 관리기관의 시설물과 부대시설을 이용함에 있어 담당자들과 협의 후 사용합니다.\n각 관리기관의 사고 발생시 서울시청에서는 어떠한 책임도 지지않습니다.\n시설이용료 납부는 각 관리기관에서 규정에 준 합니다.\n본 사이트와 각 관리기관의 규정을 위반할시에는 시설이용 취소 및 시설이용 불허의 조치를 취할 수 있습니다.\n접수시간을 기준으로 브라우저에서 새로고침을 하면 변경된 정보를 볼 수 있습니다.\n2. 시설예약\n비회원일 경우에는 실명 확인을 통하여 사용하실 수 있으며 서울시 통합 회원에 가입 하시게 되면 서울시에서 제공하는 다양하고 많은 혜택을 받으실 수 있습니다.\n3. 상세내용\n\n<모집개요> \n\n○ 대 상 : 어린이 및 초등학생 \n\n○ 운 영 일 : 2026년 12월 19일 (토) ~ 12월 20일(일) \n\n○ 운영시간 :\n\n<1회차> 13 :00 ~ 13:50 (약 50분 내외) \n\n<2회차> 14:30 ~ 15:20 (약 50분 내외) \n\n○ 접수기간 : 2026년 12월 11일(금) 10:00 ~ 12월 18일(금) 17:00 까지 \n\n○ 금액(참가비) : 3천원/인 (보호자 동반 필수, 어린이의 요금만 내시면 됩니다) \n\nex) 어린이 1인 + 보호자 1인 = 3,000원\n\n어린이 1인 + 보호자 2인 = 3,000원\n\n어린이 2인 + 보호자 2인 = 6,000원 \n\n○ 체험장소 : 서울 어린이대공원 후문 (5호선 아차산역 방향) \n\n○ 운영내용 : 크리스마스 트리 화분 만들기와 글라스 아트 도어벨 만들기 \n\n<주의사항> \n\n※ 프로그램 접수종료일(12월 18일 금요일)까지만 취소가 가능합니다. \n\n※ 우천 혹은 기상악화 등으로 취소 및 환불처리될 수 있습니다 \n\n※ 결제 시스템 오류 문의는 이용 중인 카드사로 개별문의 바랍니다.\n\n(결제 오류로 인한 접수를 못하신 건에 대하여 추가 접수 불가합니다) \n\n4. 주의사항\n※ 주의사항 \n\n주차장은 정문,후문,구의문 주차장을 이용하시기 바랍니다. (주차료는 별도) \n\n1. 공원입장료는 무료입니다. \n\n2. 상담가능시간 : 오전 10:00 ~ 17 :00 (평일) \n\n** 참여자 주의 사항 ** \n1. 프로그램 예약 시간 10 분 전 도착해주세요 . \n2. 무단결석은 이용을 원하는 다른 분들에게 피해를 주는 일입니다 . \n3. 원활한 진행을 위해 예약 취소는 프로그램 접수종료일 까지 꼭 취소해 주세요 . \n4. 사전 취소 없이 불참한 경우 , 이후 신청 프로그램에서 제외 될 수 있습니다 . \n5. 프로그램 관련 ( 내용변경 , 취소 등 ) 안내시 문자로 연락드리오니 예약시 휴대폰 SMS 수신거부를 체크하지 마세요 ."
      }
    ]
  },
  {
    "id": "seoul-education-970f4031",
    "name": "서울청년센터 광진",
    "fullPlaceName": "서울청년센터 광진",
    "operationScope": "insideSeoul",
    "district": "광진구",
    "locationLabel": "서울 광진구",
    "primaryCategory": "craftMaking",
    "categoryNames": [
      "careerYouth",
      "cookingFood",
      "craftMaking",
      "scienceDigital"
    ],
    "originalCategoryNames": [
      "청년정보"
    ],
    "longitude": 127.07654,
    "latitude": 37.55223,
    "imageUrl": "https://yeyak.seoul.go.kr/web/common/file/FileDown.do?file_id=1773983496834NWADLPKKE0GLQVSJZINIW9B30",
    "officialUrl": "https://yeyak.seoul.go.kr/web/reservation/selectReservView.do?rsv_svc_id=S260320134544206891",
    "programCount": 9,
    "programs": [
      {
        "serviceId": "S260602193909475017",
        "title": "[조기마감] 서울청년센터 광진 [6월 저녁티톡: 별빛산책] 참여자 모집",
        "originalCategory": "청년정보",
        "category": "scienceDigital",
        "statusText": "접수종료",
        "paidType": "무료",
        "targetText": "청년(만 19~39세)",
        "audienceTags": [
          "all",
          "teen",
          "youth"
        ],
        "receptionStartAt": "2026-06-02T00:00:00",
        "receptionEndAt": "2026-06-23T00:00:00",
        "useStartAt": "2026-06-01T00:00:00",
        "useEndAt": "2026-12-31T00:00:00",
        "serviceUrl": "https://yeyak.seoul.go.kr/web/reservation/selectReservView.do?rsv_svc_id=S260602193909475017",
        "imageUrl": "https://yeyak.seoul.go.kr/web/common/file/FileDown.do?file_id=1780397431114WNGJWRS2WSJ0EOAIMP3KFWDN3",
        "telephone": "",
        "detailText": "1. 공공시설 예약서비스 이용시 필수 준수사항\n모든 서비스의 이용은 담당 기관의 규정에 따릅니다. 각 시설의 규정 및 허가조건을 반드시 준수하여야 합니다.\n각 관리기관의 시설물과 부대시설을 이용함에 있어 담당자들과 협의 후 사용합니다.\n각 관리기관의 사고 발생시 서울시청에서는 어떠한 책임도 지지않습니다.\n시설이용료 납부는 각 관리기관에서 규정에 준 합니다.\n본 사이트와 각 관리기관의 규정을 위반할시에는 시설이용 취소 및 시설이용 불허의 조치를 취할 수 있습니다.\n접수시간을 기준으로 브라우저에서 새로고침을 하면 변경된 정보를 볼 수 있습니다.\n2. 시설예약\n비회원일 경우에는 실명 확인을 통하여 사용하실 수 있으며 서울시 통합 회원에 가입 하시게 되면 서울시에서 제공하는 다양하고 많은 혜택을 받으실 수 있습니다.\n3. 상세내용\n\n서울청년센터 광진 <6월 저녁티톡: 별빛산책> 참여자 모집 \n\n티톡은요, \n\n매월 정해진 시간에 모여 청년지원매니저와 청년들이\n\n일상을 편하게 나누며, 청년정책 정보를 전달하는 대화형 프로그램입니다 :)\n\n\"6월 저녁티톡: 별빛산책\" 에 함께할 청년을 모집합니다!\n\n[모집개요] \n\n🌙 모집기간: ~2026.06.22.(월)까지\n\n🌙 진행일정 \n\n1차) 2026.06.19.(금) 19:30~21:30\n\n2차) 2026.06.26.(금) 19:30~21:30\n\n※ 1, 2회차 모두 동일한 프로그램으로, 한 회차만 참여 가능 \n\n🌙 진행장소: 서울시립천문대(광진청소년센터 內) \n\n※ 선정자에 한해 세부장소 개별 안내 \n\n🌙 참 여대상: 서울시 청년(19~39세) 누구나 \n\n※ 티톡 처음 참여하는 광진구 거주 또는 생활권 청년을 1순위로 선정\n\n※ 의무복무를 마친 제대군인의 경우 연령 기준 연장(1~2년)하여 참여 가능\n\n※ 2배수 이상 모집 시 조기마감될 수 있음 \n\n🌙 진행내용 \n\n1️⃣ 서울청년센터 광진 알아보기 \n\n2️⃣ 서울시립천문대 탐방(천체투영관 내 미니강연, 천체관측 등) \n\n3️⃣ 탐방 후기 나누기 \n\n4️⃣ 생활지원, 문화예술 관련 청년정책 정보 알아보기 \n\n🌙 선정발표: 1회차) 6/16(화), 2회차) 6/23(화) 중 발표 \n\n🌙 기타문의: ***(청년지원매니저 가비)\n\n4. 주의사항\n✅ 선정이 된 후, 무단불참 등 노 쇼(no-show) 시 향후 프로그램 선정에 불이익이 있을 수 있음을 알려드립니다. \n\n* 무단 결석을 포함한 프로그램 1일 전 취소, 당일 취소도 노쇼(no-show)로 간주됩니다.\n\n* 나의 노쇼로 다른 청년들은 참여할 수 있는 소중한 기회를 잃게 될 수 있다는 것을 기억해주세요!"
      },
      {
        "serviceId": "S260504095123363740",
        "title": "서울청년센터 광진 [5월 오후티톡: 빛나는 내일톡] 참여자 모집",
        "originalCategory": "청년정보",
        "category": "craftMaking",
        "statusText": "접수종료",
        "paidType": "무료",
        "targetText": "청년(만 19~39세)",
        "audienceTags": [
          "all",
          "youth",
          "family"
        ],
        "receptionStartAt": "2026-05-01T00:00:00",
        "receptionEndAt": "2026-05-25T00:00:00",
        "useStartAt": "2026-05-01T00:00:00",
        "useEndAt": "2026-12-31T00:00:00",
        "serviceUrl": "https://yeyak.seoul.go.kr/web/reservation/selectReservView.do?rsv_svc_id=S260504095123363740",
        "imageUrl": "https://yeyak.seoul.go.kr/web/common/file/FileDown.do?file_id=1779327538077LKEV12FPEQA0GEE9OD9S5RX7I",
        "telephone": "",
        "detailText": "1. 공공시설 예약서비스 이용시 필수 준수사항\n모든 서비스의 이용은 담당 기관의 규정에 따릅니다. 각 시설의 규정 및 허가조건을 반드시 준수하여야 합니다.\n각 관리기관의 시설물과 부대시설을 이용함에 있어 담당자들과 협의 후 사용합니다.\n각 관리기관의 사고 발생시 서울시청에서는 어떠한 책임도 지지않습니다.\n시설이용료 납부는 각 관리기관에서 규정에 준 합니다.\n본 사이트와 각 관리기관의 규정을 위반할시에는 시설이용 취소 및 시설이용 불허의 조치를 취할 수 있습니다.\n접수시간을 기준으로 브라우저에서 새로고침을 하면 변경된 정보를 볼 수 있습니다.\n2. 시설예약\n비회원일 경우에는 실명 확인을 통하여 사용하실 수 있으며 서울시 통합 회원에 가입 하시게 되면 서울시에서 제공하는 다양하고 많은 혜택을 받으실 수 있습니다.\n3. 상세내용\n\n서울청년센터 광진 <5월 오후티톡: 빛나는 내일톡> 참여자 모집 \n\n티톡은요, \n\n매월 정해진 시간에 모여 청년지원매니저와 청년들이\n\n일상을 편하게 나누며, 청년정책 정보를 전달하는 대화형 프로그램입니다 :)\n\n\"5월 오후티톡: 빛나는 내일톡\"에 함께할 청년을 모집합니다!\n\n[모집개요] \n\n✨ 모집기간: ~2026.05.24.(일)까지\n\n✨ 진행일정 \n\n1차) 2026.05.12.(화) 14:00~16:00 \n\n2차) 2026.05.26.(화) 14:00~16:00 \n\n✨ 진행장소: 서울청년센터 광진 2층 모여보소 \n\n✨ 참여대상: 서울시 청년(19~39세) 누구나 \n\n※ 4대 취약청년(가족돌봄청년, 의가사제대청년, 고립은둔청년, 자립준비청년) 1순위로 선정 \n\n※ 의무복무를 마친 제대군인의 경우 연령 기준 연장(1~2년)하여 참여가능 \n\n※ 2배수 이상 모집 시 조기마감될 수 있음 \n\n✨ <오후 티톡: 빛나는 내일톡> 진행내용 \n\n- 5/12(화), 5/26(화) 14:00~16:00 ※ 2회차 모두 동일한 내용으로 1인 1회만 신청 가능 \n\n1️⃣ 서울청년센터 광진 알아보기 \n\n2️⃣ 진로고민 나누며 응원이 되어주는 나만의만의 무드등 만들기 \n\n3️⃣ 나만의 멘탈케어법 이야기하기 \n\n4️⃣ 진로, 취업, 마음건강 관련 청년정책 정보 알아보기 \n\n✨ 선정발표: 개별 문자 안내 \n\n✨ 신청링크 \n\n- 오후티톡: 빛나는 내일톡 👉 https://bit.ly/5월오후티톡 \n\n✨ 기타문의: ***(청년지원매니저 가비) \n\n4. 주의사항\n✅ 선정이 된 후, 무단불참 등 노 쇼(no-show) 시 향후 프로그램 선정에 불이익이 있을 수 있음을 알려드립니다. \n\n* 무단 결석을 포함한 프로그램 1일 전 취소, 당일 취소도 노쇼(no-show)로 간주됩니다.\n\n* 나의 노쇼로 다른 청년들은 참여할 수 있는 소중한 기회를 잃게 될 수 있다는 것을 기억해주세요!"
      },
      {
        "serviceId": "S260504092955182374",
        "title": "서울청년센터 광진 [5월 저녁티톡: 마음 쌔싹톡] 참여자 모집",
        "originalCategory": "청년정보",
        "category": "craftMaking",
        "statusText": "접수종료",
        "paidType": "무료",
        "targetText": "청년(만 19~39세)",
        "audienceTags": [
          "all",
          "youth",
          "family"
        ],
        "receptionStartAt": "2026-05-01T00:00:00",
        "receptionEndAt": "2026-05-20T22:00:00",
        "useStartAt": "2026-05-01T00:00:00",
        "useEndAt": "2026-12-31T00:00:00",
        "serviceUrl": "https://yeyak.seoul.go.kr/web/reservation/selectReservView.do?rsv_svc_id=S260504092955182374",
        "imageUrl": "https://yeyak.seoul.go.kr/web/common/file/FileDown.do?file_id=17780510348433NE3VIKBEFU3UABO6O7Q1HT1V",
        "telephone": "",
        "detailText": "1. 공공시설 예약서비스 이용시 필수 준수사항\n모든 서비스의 이용은 담당 기관의 규정에 따릅니다. 각 시설의 규정 및 허가조건을 반드시 준수하여야 합니다.\n각 관리기관의 시설물과 부대시설을 이용함에 있어 담당자들과 협의 후 사용합니다.\n각 관리기관의 사고 발생시 서울시청에서는 어떠한 책임도 지지않습니다.\n시설이용료 납부는 각 관리기관에서 규정에 준 합니다.\n본 사이트와 각 관리기관의 규정을 위반할시에는 시설이용 취소 및 시설이용 불허의 조치를 취할 수 있습니다.\n접수시간을 기준으로 브라우저에서 새로고침을 하면 변경된 정보를 볼 수 있습니다.\n2. 시설예약\n비회원일 경우에는 실명 확인을 통하여 사용하실 수 있으며 서울시 통합 회원에 가입 하시게 되면 서울시에서 제공하는 다양하고 많은 혜택을 받으실 수 있습니다.\n3. 상세내용\n\n﻿\n\n서울청년센터 광진 <5월 티톡: 마음 쌔싹톡> 참여자 모집 \n\n티톡은요, \n\n매월 정해진 시간에 모여 청년지원매니저와 청년들이\n\n일상을 편하게 나누며, 청년정책 정보를 전달하는 대화형 프로그램입니다 :)\n\n\"5월 티톡: 마음 쌔싹톡\"에 함께할 청년을 모집합니다!\n\n[모집개요] \n\n✨ 모집기간: ~2026.05.21.(목)까지\n\n✨ 진행일정 \n\n1차) 2026.05.12.(화) 14:00~16:00\n\n2차) 2026.05.14.(목) 19:00~21:00\n\n3차) 2026.05. 21.(목) 19:00~21:00\n\n4차) 2026.05.26.(화) 14:00~16:00\n\n✨ 진행장소: 서울청년센터 광진 2층 모여보소\n\n✨ 참 여대상: 서울시 청년(19~39세) 누구나 \n\n※ 4대 취약청년(가족돌봄청년, 의가사제대청년, 고립은둔청년, 자립준비청년) 1순위로 선정\n\n※ 의무복무를 마친 제대군인의 경우 연령 기준 연장(1~2년)하여 참여 가능\n\n※ 2배수 이상 모집 시 조기마감될 수 있음 \n\n✨ <저녁 티톡: 마음 쌔싹톡> 진행내용 \n\n- 5/14(목), 5/21(목) 19:00~21:00 ※ 2회차 모두 동일한 내용으로 1인 1회만 신청 가능 \n\n1️⃣ 서울청년센터 광진 알아보기 \n\n2️⃣ 테라리움 만들며 진로고민 나누기 \n\n3️⃣ 나만의 멘탈케어법 이야기하기 \n\n4️⃣ 진로, 취업, 마음건강 관련 청년정책 정보 알아보기 \n\n✨ <오후 티톡: 빛나는 내일톡> 진행내용 \n\n- 5/12(화), 5/26(화) 14:00~16:00 ※ 2회차 모두 동일한 내용으로 1인 1회만 신청 가능 \n\n1️⃣ 서울청년센터 광진 알아보기 \n\n2️⃣ 진로고민 나누며 응원이 되어주는 나만의만의 무드등 만들기 \n\n3️⃣ 나만의 멘탈케어법 이야기하기 \n\n4️⃣ 진로, 취업, 마음건강 관련 청년정책 정보 알아보기 \n\n✨ 선정발표: 매주 초 개별 문자 안내 \n\n✨ 신청링크 \n\n- 저녁티톡: 마음 쌔싹톡 👉 https://bit.ly/5월저녁티톡\n\n- 오후티톡: 빛나는 내일톡 👉 https://bit.ly/5월오후티톡 \n\n✨ 기타문의: ***(청년지원매니저 가비) \n\n﻿ 4. 주의사항\n✅ 선정이 된 후, 무단불참 등 노 쇼(no-show) 시 향후 프로그램 선정에 불이익이 있을 수 있음을 알려드립니다. \n\n* 무단 결석을 포함한 프로그램 1일 전 취소, 당일 취소도 노쇼(no-show)로 간주됩니다.\n\n* 나의 노쇼로 다른 청년들은 참여할 수 있는 소중한 기회를 잃게 될 수 있다는 것을 기억해주세요!"
      },
      {
        "serviceId": "S260602102749215641",
        "title": "서울청년센터 광진 [6월 오후티톡: 미래산책] 참여자 모집",
        "originalCategory": "청년정보",
        "category": "careerYouth",
        "statusText": "접수종료",
        "paidType": "무료",
        "targetText": "청년(만 19~39세)",
        "audienceTags": [
          "all",
          "youth"
        ],
        "receptionStartAt": "2026-06-02T00:00:00",
        "receptionEndAt": "2026-06-19T00:00:00",
        "useStartAt": "2026-06-01T00:00:00",
        "useEndAt": "2026-12-31T00:00:00",
        "serviceUrl": "https://yeyak.seoul.go.kr/web/reservation/selectReservView.do?rsv_svc_id=S260602102749215641",
        "imageUrl": "https://yeyak.seoul.go.kr/web/common/file/FileDown.do?file_id=1780365884900CCVWDNX8R5MNLGF8QL0RVVYIF",
        "telephone": "",
        "detailText": "1. 공공시설 예약서비스 이용시 필수 준수사항\n모든 서비스의 이용은 담당 기관의 규정에 따릅니다. 각 시설의 규정 및 허가조건을 반드시 준수하여야 합니다.\n각 관리기관의 시설물과 부대시설을 이용함에 있어 담당자들과 협의 후 사용합니다.\n각 관리기관의 사고 발생시 서울시청에서는 어떠한 책임도 지지않습니다.\n시설이용료 납부는 각 관리기관에서 규정에 준 합니다.\n본 사이트와 각 관리기관의 규정을 위반할시에는 시설이용 취소 및 시설이용 불허의 조치를 취할 수 있습니다.\n접수시간을 기준으로 브라우저에서 새로고침을 하면 변경된 정보를 볼 수 있습니다.\n2. 시설예약\n비회원일 경우에는 실명 확인을 통하여 사용하실 수 있으며 서울시 통합 회원에 가입 하시게 되면 서울시에서 제공하는 다양하고 많은 혜택을 받으실 수 있습니다.\n3. 상세내용\n﻿\n\n서울청년센터 광진 <6월 오후티톡: 미래산책> 참여자 모집 \n\n티톡은요, \n\n매월 정해진 시간에 모여 청년지원매니저와 청년들이\n\n일상을 편하게 나누며, 청년정책 정보를 전달하는 대화형 프로그램입니다 :)\n\n\"6월 오후티톡: 미래산책\" 에 함께할 청년을 모집합니다!\n\n[모집개요] \n\n🤖 모집기간: ~2026.06.17.(수)까지\n\n🤖 진행일정 \n\n1차) 2026.06.16.(화) 15:00~17:30\n\n2차) 2026.06.23.(화) 15:00~17:30\n\n※ 1, 2회차 모두 동일한 프로그램으로, 한 회차만 참여 가능 \n\n🤖 진행장소: 광진미래기술체험관(광진구청 內) \n\n※ 선정자에 한해 세부장소 개별 안내 \n\n🤖 참 여대상: 서울시 청년(19~39세) 누구나 \n\n※ 티톡 처음 참여하는 광진구 거주 또는 생활권 청년을 1순위로 선정\n\n※ 의무복무를 마친 제대군인의 경우 연령 기준 연장(1~2년)하여 참여 가능\n\n※ 2배수 이상 모집 시 조기마감될 수 있음 \n\n🤖 진행내용 \n\n1️⃣ 서울청년센터 광진 알아보기 \n\n2️⃣ 광진미래기술체험관 탐방(전시체험, 교육체험) \n\n3️⃣ 탐방 후기 나누기 \n\n4️⃣ 생활지원, 문화예술 관련 청년정책 정보 알아보기 \n\n🤖 선정발표: 1회차) 6/11(금), 2회차) 6/19(금) 중 발표 \n\n🤖 기타문의: ***(청년지원매니저 가비)\n\n4. 주의사항\n✅ 선정이 된 후, 무단불참 등 노 쇼(no-show) 시 향후 프로그램 선정에 불이익이 있을 수 있음을 알려드립니다. \n\n* 무단 결석을 포함한 프로그램 1일 전 취소, 당일 취소도 노쇼(no-show)로 간주됩니다.\n\n* 나의 노쇼로 다른 청년들은 참여할 수 있는 소중한 기회를 잃게 될 수 있다는 것을 기억해주세요!"
      },
      {
        "serviceId": "S260410104435180680",
        "title": "서울청년센터 광진 [티톡: 봄을 담은 한상] 참여자 모집",
        "originalCategory": "청년정보",
        "category": "cookingFood",
        "statusText": "접수종료",
        "paidType": "무료",
        "targetText": "청년(만 19~39세)",
        "audienceTags": [
          "all",
          "youth"
        ],
        "receptionStartAt": "2026-04-10T00:00:00",
        "receptionEndAt": "2026-04-21T00:00:00",
        "useStartAt": "2026-04-10T00:00:00",
        "useEndAt": "2026-12-31T00:00:00",
        "serviceUrl": "https://yeyak.seoul.go.kr/web/reservation/selectReservView.do?rsv_svc_id=S260410104435180680",
        "imageUrl": "https://yeyak.seoul.go.kr/web/common/file/FileDown.do?file_id=1775785474865L7FNSYOFTAXKYDYAMRK8QG2DT",
        "telephone": "",
        "detailText": "1. 공공시설 예약서비스 이용시 필수 준수사항\n모든 서비스의 이용은 담당 기관의 규정에 따릅니다. 각 시설의 규정 및 허가조건을 반드시 준수하여야 합니다.\n각 관리기관의 시설물과 부대시설을 이용함에 있어 담당자들과 협의 후 사용합니다.\n각 관리기관의 사고 발생시 서울시청에서는 어떠한 책임도 지지않습니다.\n시설이용료 납부는 각 관리기관에서 규정에 준 합니다.\n본 사이트와 각 관리기관의 규정을 위반할시에는 시설이용 취소 및 시설이용 불허의 조치를 취할 수 있습니다.\n접수시간을 기준으로 브라우저에서 새로고침을 하면 변경된 정보를 볼 수 있습니다.\n2. 시설예약\n비회원일 경우에는 실명 확인을 통하여 사용하실 수 있으며 서울시 통합 회원에 가입 하시게 되면 서울시에서 제공하는 다양하고 많은 혜택을 받으실 수 있습니다.\n3. 상세내용\n\n서울청년센터 광진 <4월 티톡: 봄을 담은 한상> 참여자 모집 \n\n티톡은요, \n\n매월 정해진 시간에 모여 청년지원매니저와 청년들이\n\n일상을 편하게 나누며, 청년정책 정보를 전달하는 대화형 프로그램입니다 :)\n\n4월 티톡에 함께할 청년을 모집합니다!\n\n[모집 개요] \n\n🌸 모집기간: ~04.20.(월)까지\n\n🌸진행일정\n\n1차) 2026.04.23.(목) 14:00~16:00\n\n2차) 2026.04.28.(화) 19:00~21:00\n\n🌸 진행장소: 서울청년센터 광진 2층 모여보소\n\n🌸 참여대상: 서울시 청년(19~39세) 누구나\n\n※ 광진구 거주자 1순위 선정\n\n※ 의무복무를 마친 제대군인의 경우 연령 기준 연장(1~2년)하여 참여 가능\n\n※ 2배수 이상 모집 시 조기마감될 수 있음\n\n🌸 진행내용 \n\n1️⃣ 서울청년센터 광진 알아보기\n\n2️⃣ 봄을 담은 한상 함께 만들어보기 \n\n3️⃣ 나만의 힐링 음식과 장소 나누기\n\n4️⃣ 마음건강, 신체건강 관련 청년정책 정보 알아보기\n\n🌸 선정발표: 2026.04.21.(화) 개별 문자 안내\n\n🌸 신청링크: https://bit.ly/티톡4월\n\n🌸 기타문의: ***(청년지원매니저 가비) 4. 주의사항\n✅ 선정이 된 후, 무단불참 등 노 쇼(no-show) 시 향후 프로그램 선정에 불이익이 있을 수 있음을 알려드립니다. \n\n* 무단 결석을 포함한 프로그램 1일 전 취소, 당일 취소도 노쇼(no-show)로 간주됩니다.\n\n* 나의 노쇼로 다른 청년들은 참여할 수 있는 소중한 기회를 잃게 될 수 있다는 것을 기억해주세요!"
      },
      {
        "serviceId": "S260320134544206891",
        "title": "서울청년센터 광진 <2026년 3월 광진살이 플랜B> 참여자 모집",
        "originalCategory": "청년정보",
        "category": "craftMaking",
        "statusText": "접수종료",
        "paidType": "무료",
        "targetText": "청년(만 19~39세)",
        "audienceTags": [
          "youth"
        ],
        "receptionStartAt": "2026-03-20T00:00:00",
        "receptionEndAt": "2026-03-27T00:00:00",
        "useStartAt": "2026-03-20T00:00:00",
        "useEndAt": "2026-12-31T00:00:00",
        "serviceUrl": "https://yeyak.seoul.go.kr/web/reservation/selectReservView.do?rsv_svc_id=S260320134544206891",
        "imageUrl": "https://yeyak.seoul.go.kr/web/common/file/FileDown.do?file_id=1773983496834NWADLPKKE0GLQVSJZINIW9B30",
        "telephone": "",
        "detailText": "1. 공공시설 예약서비스 이용시 필수 준수사항\n모든 서비스의 이용은 담당 기관의 규정에 따릅니다. 각 시설의 규정 및 허가조건을 반드시 준수하여야 합니다.\n각 관리기관의 시설물과 부대시설을 이용함에 있어 담당자들과 협의 후 사용합니다.\n각 관리기관의 사고 발생시 서울시청에서는 어떠한 책임도 지지않습니다.\n시설이용료 납부는 각 관리기관에서 규정에 준 합니다.\n본 사이트와 각 관리기관의 규정을 위반할시에는 시설이용 취소 및 시설이용 불허의 조치를 취할 수 있습니다.\n접수시간을 기준으로 브라우저에서 새로고침을 하면 변경된 정보를 볼 수 있습니다.\n2. 시설예약\n비회원일 경우에는 실명 확인을 통하여 사용하실 수 있으며 서울시 통합 회원에 가입 하시게 되면 서울시에서 제공하는 다양하고 많은 혜택을 받으실 수 있습니다.\n3. 상세내용\n\n서울청년센터 광진 <2026년 3월 광진살이 플랜B> 신규멤버 모집 \n\n광진살이 플랜B는요, \n\n2025년 1월 1일 이후 광진구로 전입한 청년들에게\n\n안전한 정착을 응원하는 🎁 웰컴키트 🎁 증정과\n\n광진구를 함께 알아가며 즐기는 🎈 문화/여가 커뮤니티 ✨ 를 운영합니다!\n\n😶 이사로 인해 동네가 낯선 청년,\n\n😉 1인 가구이거나 다인가구 인 청년,\n\n🤩 안전하게 동네친구를 만들고 싶은 청년,\n\n🤗 주체적으로 활동에 참여하고 싶은 청년,\n\n🤓 서울청년센터 광진이 궁금한 청년,\n\n모두모두 환영합니다 :) \n\n※ 신규 멤버 모집은 홀수달에만 진행합니다. \n\n[모집 개요] \n\n💐 모집기간: ~03.26.(목)까지\n\n💐 진행일정: 2026.03.31.(화) 19:00~21:00\n\n💐 진행장소: 서울청년센터 광진 인근 장소 ※ 선정자에 한해 개별 안내 \n\n💐 참여대상: 2025.01.01. 이후 광진구 전입한 만 19~39세 청년 10명\n\n※ 1인가구, 다인가구 모두 참여 가능\n\n※ 의무복무를 마친 제대군인의 경우 연령 기준 연장(1~2년)하여 참여 가능\n\n※ 2배수 이상 모집 시 조기마감될 수 있음 \n\n💐 진행내용 \n\n1️⃣ 웰컴키트(우리집 안전지킴이 세트) 증정\n\n2️⃣ 우리집 무드잡는 LED 무드등 만들기 \n\n3️⃣ 내가 사는 동네 자랑타임\n\n4️⃣ 청년정책 정보 소개(주거, 1인가구 등)\n\n💐 선정발표: 2026.03.27.(금) 개별 문자 안내\n\n💐 신청링크: https://bit.ly/플랜비3월\n\n💐 기타문의: ***(청년지원매니저 가비) 4. 주의사항\n✅ 선정이 된 후, 무단불참 등 노 쇼(no-show) 시 향후 프로그램 선정에 불이익이 있을 수 있음을 알려드립니다. \n\n* 무단 결석을 포함한 프로그램 1일 전 취소, 당일 취소도 노쇼(no-show)로 간주됩니다.\n\n* 나의 노쇼로 다른 청년들은 참여할 수 있는 소중한 기회를 잃게 될 수 있다는 것을 기억해주세요!"
      },
      {
        "serviceId": "S260511134533933355",
        "title": "서울청년센터 광진 <2026년 5월 광진살이 플랜B> 참여자 모집",
        "originalCategory": "청년정보",
        "category": "craftMaking",
        "statusText": "접수종료",
        "paidType": "무료",
        "targetText": "청년(만 19~39세)",
        "audienceTags": [
          "youth"
        ],
        "receptionStartAt": "2026-05-11T00:00:00",
        "receptionEndAt": "2026-05-15T22:00:00",
        "useStartAt": "2026-05-01T00:00:00",
        "useEndAt": "2026-12-31T00:00:00",
        "serviceUrl": "https://yeyak.seoul.go.kr/web/reservation/selectReservView.do?rsv_svc_id=S260511134533933355",
        "imageUrl": "https://yeyak.seoul.go.kr/web/common/file/FileDown.do?file_id=1778475199255S0S37JJKC0F6P2V2RGGUD6D7U",
        "telephone": "",
        "detailText": "1. 공공시설 예약서비스 이용시 필수 준수사항\n모든 서비스의 이용은 담당 기관의 규정에 따릅니다. 각 시설의 규정 및 허가조건을 반드시 준수하여야 합니다.\n각 관리기관의 시설물과 부대시설을 이용함에 있어 담당자들과 협의 후 사용합니다.\n각 관리기관의 사고 발생시 서울시청에서는 어떠한 책임도 지지않습니다.\n시설이용료 납부는 각 관리기관에서 규정에 준 합니다.\n본 사이트와 각 관리기관의 규정을 위반할시에는 시설이용 취소 및 시설이용 불허의 조치를 취할 수 있습니다.\n접수시간을 기준으로 브라우저에서 새로고침을 하면 변경된 정보를 볼 수 있습니다.\n2. 시설예약\n비회원일 경우에는 실명 확인을 통하여 사용하실 수 있으며 서울시 통합 회원에 가입 하시게 되면 서울시에서 제공하는 다양하고 많은 혜택을 받으실 수 있습니다.\n3. 상세내용\n\n서울청년센터 광진 <2026년 5월 광진살이 플랜B> 신규멤버 모집 \n\n광진살이 플랜B는요, \n\n2025년 1월 1일 이후 광진구로 전입한 청년들에게\n\n안전한 정착을 응원하는 🎁 웰컴키트 🎁 증정과\n\n광진구를 함께 알아가며 즐기는 🎈 문화/여가 커뮤니티 ✨ 를 운영합니다!\n\n😶 이사로 인해 동네가 낯선 청년,\n\n😉 1인 가구이거나 다인가구인 청년,\n\n🤩 안전하게 동네친구를 만들고 싶은 청년,\n\n🤗 주체적으로 활동에 참여하고 싶은 청년,\n\n🤓 서울청년센터 광진이 궁금한 청년,\n\n모두모두 환영합니다 :) \n\n※ 신규 멤버 모집은 홀수달에만 진행합니다. \n\n[모집 개요] \n\n모집기간: ~05.15.(금)까지\n\n🎈 진행일정: 2026.05.18.(월) 19:00~21:00\n\n🎈 진행장소: 서울청년센터 광진 2층 어서오소\n\n🎈 참여대상: 2025.01.01. 이후 광진구 전입한 만 19~39세 청년 10명\n\n※ 1인가구, 다인가구 모두 참여 가능 \n\n※ 의무복무를 마친 제대군인의 경우 연령 기준 연장(1~2년)하여 참여 가능\n\n※ 2배수 이상 모집 시 조기마감될 수 있음 \n\n🎈 진행내용 \n\n1️⃣ 웰컴키트(우리집 위생지킴이 세트) 증정\n\n2️⃣ 나만의 티코스터 만들기 \n\n3️⃣ 우리집 잇템 자랑타임\n\n4️⃣ 청년정책 정보 소개(생활지원, 주거 등)\n\n🎈 선정발표: 2026.05.18.(금) 개별 문자 안내\n\n🎈 신청링크: https://bit.ly/플랜비5월\n\n🎈 기타문의: ***(청년지원매니저 가비) 4. 주의사항\n✅ 선정이 된 후, 무단불참 등 노 쇼(no-show) 시 향후 프로그램 선정에 불이익이 있을 수 있음을 알려드립니다. \n\n* 무단 결석을 포함한 프로그램 1일 전 취소, 당일 취소도 노쇼(no-show)로 간주됩니다.\n\n* 나의 노쇼로 다른 청년들은 참여할 수 있는 소중한 기회를 잃게 될 수 있다는 것을 기억해주세요!"
      },
      {
        "serviceId": "S260702153749244828",
        "title": "서울청년센터 광진<7월 저녁티톡: 금쪽같은 내 돈>참여자 모집",
        "originalCategory": "청년정보",
        "category": "careerYouth",
        "statusText": "접수종료",
        "paidType": "무료",
        "targetText": "청년(만 19~39세)",
        "audienceTags": [
          "all",
          "youth",
          "family"
        ],
        "receptionStartAt": "2026-07-02T00:00:00",
        "receptionEndAt": "2026-07-13T00:00:00",
        "useStartAt": "2026-07-02T00:00:00",
        "useEndAt": "2026-12-31T00:00:00",
        "serviceUrl": "https://yeyak.seoul.go.kr/web/reservation/selectReservView.do?rsv_svc_id=S260702153749244828",
        "imageUrl": "https://yeyak.seoul.go.kr/web/common/file/FileDown.do?file_id=1782974268931G5GKPCNMV0DV4NBOQ5JJOFJ4A",
        "telephone": "",
        "detailText": "1. 공공시설 예약서비스 이용시 필수 준수사항\n모든 서비스의 이용은 담당 기관의 규정에 따릅니다. 각 시설의 규정 및 허가조건을 반드시 준수하여야 합니다.\n각 관리기관의 시설물과 부대시설을 이용함에 있어 담당자들과 협의 후 사용합니다.\n각 관리기관의 사고 발생시 서울시청에서는 어떠한 책임도 지지않습니다.\n시설이용료 납부는 각 관리기관에서 규정에 준 합니다.\n본 사이트와 각 관리기관의 규정을 위반할시에는 시설이용 취소 및 시설이용 불허의 조치를 취할 수 있습니다.\n접수시간을 기준으로 브라우저에서 새로고침을 하면 변경된 정보를 볼 수 있습니다.\n2. 시설예약\n비회원일 경우에는 실명 확인을 통하여 사용하실 수 있으며 서울시 통합 회원에 가입 하시게 되면 서울시에서 제공하는 다양하고 많은 혜택을 받으실 수 있습니다.\n3. 상세내용\n\n서울청년센터 광진 <7월 저녁티톡: 금쪽같은 내 돈> 참여자 모집 \n\n안녕하세요, 서울청년센터 광진 청년지원매니저 바니🐰입니다!\n\n티톡이란? \n\n매월 정해진 시간에 청년지원매니저와 청년들이 모여\n\n자유롭게 이야기하며 청년정책과 정보를 나누는 프로그램입니다 :)\n\n<7월 저녁티톡: 금쪽같은 내 돈🪙> 프로그램에 관심있는 청년을 모집합니다!\n\n[모집개요] \n\n🪙 모집기간: ~2026. 07. 13.(월)까지\n\n🪙 진행일정 \n\n- 1회차: 2026.07.09.(목) 19:00~21:00\n\n- 2회차: 2026.07.16.(목) 19:00~21:00\n\n※ 2회차 모두 동일한 내용으로 1인 1회만 신청 가능 \n\n🪙 진행장소: 서울청년센터 광진 2층 모여보소\n\n🪙 진행대상: 서울시 청년(19~39세) 누구나 \n\n※ 4대 취약청년(가족돌봄청년, 의가사제대청년, 고립은둔청년, 자립준비청년) 1순위로 선정\n\n※ 의무복무를 마친 제대군인의 경우 연령 기준 연장(1~2년)하여 참여 가능\n\n※ 2배수 이상 모집 시 조기마감될 수 있음 \n\n🪙 진행내용 \n\n1️⃣서울청년센터 광진 소개\n\n2️⃣만원으로 나의 소비 알아보기\n\n3️⃣DIY 자석 제작\n\n4️⃣생활경제, 금융지원 관련 청년정책&middot;정보 알아보기\n\n🪙 준비물: DIY 자석 제작에 활용할 좋아하는 사진 1장 \n\n※ 고화질 이미지 파일로 준비\n\n🪙 선정발표: 개별 문자안내 \n\n- 1회차: 07. 08.(수)\n\n- 2회차: 07. 14.(화)\n\n☎️ 문의: ***(청년지원매니저 바니) 4. 주의사항\n✅ 선정이 된 후, 무단불참 등 노 쇼(no-show) 시 향후 프로그램 선정에 불이익이 있을 수 있음을 알려드립니다. \n\n* 무단 결석을 포함한 프로그램 1일 전 취소, 당일 취소도 노쇼(no-show)로 간주됩니다.\n\n* 나의 노쇼로 다른 청년들은 참여할 수 있는 소중한 기회를 잃게 될 수 있다는 것을 기억해주세요!"
      },
      {
        "serviceId": "S260807150818244479",
        "title": "서울청년센터 광진<8월 저녁티톡: 한 끼, 잘 말았습니다>참여자 모집",
        "originalCategory": "청년정보",
        "category": "craftMaking",
        "statusText": "접수종료",
        "paidType": "무료",
        "targetText": "청년(만 19~39세)",
        "audienceTags": [
          "all",
          "youth",
          "family"
        ],
        "receptionStartAt": "2026-08-10T00:00:00",
        "receptionEndAt": "2026-08-17T23:59:00",
        "useStartAt": "2026-08-10T00:00:00",
        "useEndAt": "2026-12-31T00:00:00",
        "serviceUrl": "https://yeyak.seoul.go.kr/web/reservation/selectReservView.do?rsv_svc_id=S260807150818244479",
        "imageUrl": "https://yeyak.seoul.go.kr/web/common/file/FileDown.do?file_id=1786083602325M52MX6ZH2MNH42RM7YCPMCR2P",
        "telephone": "",
        "detailText": "1. 공공시설 예약서비스 이용시 필수 준수사항\n모든 서비스의 이용은 담당 기관의 규정에 따릅니다. 각 시설의 규정 및 허가조건을 반드시 준수하여야 합니다.\n각 관리기관의 시설물과 부대시설을 이용함에 있어 담당자들과 협의 후 사용합니다.\n각 관리기관의 사고 발생시 서울시청에서는 어떠한 책임도 지지않습니다.\n시설이용료 납부는 각 관리기관에서 규정에 준 합니다.\n본 사이트와 각 관리기관의 규정을 위반할시에는 시설이용 취소 및 시설이용 불허의 조치를 취할 수 있습니다.\n접수시간을 기준으로 브라우저에서 새로고침을 하면 변경된 정보를 볼 수 있습니다.\n2. 시설예약\n비회원일 경우에는 실명 확인을 통하여 사용하실 수 있으며 서울시 통합 회원에 가입 하시게 되면 서울시에서 제공하는 다양하고 많은 혜택을 받으실 수 있습니다.\n3. 상세내용\n\n﻿신청자가 많아 조기 마감되었습니다. 감사합니다! \n\n서울청년센터 광진 <8월 저녁티톡: 한 끼, 잘 말았습니다> 참여자 모집 \n\n안녕하세요, 서울청년센터 광진 청년지원매니저 바니🐰입니다!\n\n티톡이란? \n\n매월 정해진 시간에 청년지원매니저와 청년들이 모여\n\n자유롭게 이야기하며 청년정책과 정보를 나누는 프로그램입니다 :)\n\n<8월 저녁티톡: 한 끼, 잘 말았습니다> 프로그램에 관심있는 청년을 모집합니다!\n\n✅모집개요 \n\n🥄 모집기간: ~2026. 08. 17.(월)까지\n\n🥄 진행일정: 2026. 8. 20.(목) 19:00~21:00 \n\n🥄 진행장소: 서울청년센터 광진 2층 모여보소\n\n🥄 진행대상: 서울시 청년(19~39세) 누구나 \n\n※ 4대 취약청년(가족돌봄청년, 의가사제대청년, 고립은둔청년, 자립준비청년) 1순위로 선정\n\n※ 의무복무를 마친 제대군인의 경우 연령 기준 연장(1~2년)하여 참여 가능\n\n※ 2배수 이상 모집 시 조기마감될 수 있음 \n\n🥄진행내용 \n\n1️⃣서울청년센터 광진 소개\n\n2️⃣맛있는 요거트볼 만들기\n\n3️⃣요거트볼 먹으며 일상 이야기 나누기\n\n4️⃣신체&middot;마음건강 및 문화예술 관련 청년정책&middot;정보 알아보기\n\n🥄 선정발표: 08. 20.(화) 개별 문자안내 \n\n☎️ 문의: ***(청년지원매니저 바니) 4. 주의사항\n✅ 선정이 된 후, 무단불참 등 노 쇼(no-show) 시 향후 프로그램 선정에 불이익이 있을 수 있음을 알려드립니다. \n\n* 무단 결석을 포함한 프로그램 1일 전 취소, 당일 취소도 노쇼(no-show)로 간주됩니다.\n\n* 나의 노쇼로 다른 청년들은 참여할 수 있는 소중한 기회를 잃게 될 수 있다는 것을 기억해주세요!"
      }
    ]
  },
  {
    "id": "seoul-education-a925fc33",
    "name": "어린이대공원 후문 텃밭",
    "fullPlaceName": "서울어린이대공원>어린이대공원 후문 텃밭",
    "operationScope": "insideSeoul",
    "district": "광진구",
    "locationLabel": "서울 광진구",
    "primaryCategory": "urbanAgriculture",
    "categoryNames": [
      "urbanAgriculture"
    ],
    "originalCategoryNames": [
      "도시농업"
    ],
    "longitude": 127.085052,
    "latitude": 37.551307,
    "imageUrl": "https://yeyak.seoul.go.kr/web/common/file/FileDown.do?file_id=1795673766503IOUM7JV89F74P6YCQ0Y30VKU7",
    "officialUrl": "https://yeyak.seoul.go.kr/web/reservation/selectReservView.do?rsv_svc_id=S261126151343627168",
    "programCount": 2,
    "programs": [
      {
        "serviceId": "S261126151343627168",
        "title": "12/6(일) 서울어린이대공원 꼬마 텃논 학교_9탄 &quot;볏짚 논놀이_논에서 축구하며 놀아요&quot; - 어린이 동반 가족 , 오전 1회 운영",
        "originalCategory": "도시농업",
        "category": "urbanAgriculture",
        "statusText": "접수종료",
        "paidType": "유료",
        "targetText": "가족(4세~12세 어린이 동반 가족)",
        "audienceTags": [
          "children",
          "family"
        ],
        "receptionStartAt": "2026-11-27T10:00:00",
        "receptionEndAt": "2026-12-04T17:00:00",
        "useStartAt": "2026-11-27T00:00:00",
        "useEndAt": "2026-12-06T00:00:00",
        "serviceUrl": "https://yeyak.seoul.go.kr/web/reservation/selectReservView.do?rsv_svc_id=S261126151343627168",
        "imageUrl": "https://yeyak.seoul.go.kr/web/common/file/FileDown.do?file_id=1795673766503IOUM7JV89F74P6YCQ0Y30VKU7",
        "telephone": "02-450-9338",
        "detailText": "1. 공공시설 예약서비스 이용시 필수 준수사항\n모든 서비스의 이용은 담당 기관의 규정에 따릅니다. 각 시설의 규정 및 허가조건을 반드시 준수하여야 합니다.\n각 관리기관의 시설물과 부대시설을 이용함에 있어 담당자들과 협의 후 사용합니다.\n각 관리기관의 사고 발생시 서울시청에서는 어떠한 책임도 지지않습니다.\n시설이용료 납부는 각 관리기관에서 규정에 준 합니다.\n본 사이트와 각 관리기관의 규정을 위반할시에는 시설이용 취소 및 시설이용 불허의 조치를 취할 수 있습니다.\n접수시간을 기준으로 브라우저에서 새로고침을 하면 변경된 정보를 볼 수 있습니다.\n2. 시설예약\n비회원일 경우에는 실명 확인을 통하여 사용하실 수 있으며 서울시 통합 회원에 가입 하시게 되면 서울시에서 제공하는 다양하고 많은 혜택을 받으실 수 있습니다.\n3. 상세내용\n\n2026년 꼬마농부 \"텃논학교\" 체험 교실 !! \n\n도심 내 어린이 텃논에서 가족끼리 생태 및 농사 등\n\n다양한 체험수업에 참여하면서 행복한 추억을 만들어보세요~~!! \n\n<모바일 화면으로는 정보가 일부 표시되지 않을 수 있습니다. PC버전 혹은 Web을 통한 접속을 권장드립니다>\n\n<모집개요> \n\n○ 대 상 : 4~12세 어린이 동반 8가족(약 25명 내외) \n\n○ 교 육 일 : 2026년 12월 6일 (일) \n\n○ 교육시간 : 10:00 ~ 11:00 (60분) \n\n○ 접수기간 : 2026년 11월 27일(금) 10:00 ~ 12월 5일(금) 17시 까지 \n\n○ 금액(참가비) : 5천원/가족 (어린이 동반 필수, 가족별 요금 내시면 됩니다) \n\n○ 체험장소 : 어린이대공원 후문 어린이 텃밭체험 공간 \n\n○ 운영내용 : 볏짚을 이용해 만든 놀이도구를 활용하여 자연(논)에서 놀기 \n\n<주의사항> \n\n※ 서울특별시 도시공원조례 제 19조에 따라 취소 수수료가 공제됨을 알려드립니다.\n\n프로그램 7일 전까지 혹은 예약당일 취소 : 이용료 전액 반환,\n\n사용일 6~3일 전까지 취소 : 이용료의 100분의 10을 공제한 나머지 금액 반환,\n\n사용일 2~1일 전까지 취소 : 이용료의 100분의 30을 공제한 나머지 금액 반환\n\n※ 프로그램 1일 전까지만 취소가 가능하며, 당일 취소 환불 불가합니다. (노쇼 지양) \n\n※ 우천 혹은 기상악화 등으로 취소 및 환불처리될 수 있습니다 \n\n※ 결제 시스템 오류 문의는 이용 중인 카드사로 개별문의 바랍니다.\n\n(결제 오류로 인한 접수를 못하신 건에 대하여 추가 접수 불가합니다) \n\n4. 주의사항\n※ 주의사항 \n\n주차장은 정문,후문,구의문 주차장을 이용하시기 바랍니다. (주차료는 별도) \n\n1. 공원입장료는 무료입니다. \n\n2. 꼬마농부 텃논체험공간은 어린이대공원 후문 어린이 텃밭 인근에 위치하고 있습니다. \n\n3. 상담가능시간 : 오전 10:00 ~ 17 :00 (평일) \n\n** 참여자 주의 사항 ** \n1. 프로그램 예약 시간 10 분 전 도착해주세요 . \n2. 무단결석은 이용을 원하는 다른 분들에게 피해를 주는 일입니다 . \n3. 원활한 진행을 위해 예약 취소는 프로그램 진행 1 일전까지 꼭 취소해 주세요 . \n4. 사전 취소 없이 불참한 경우 , 이후 신청 프로그램에서 제외 될 수 있습니다 . \n5. 취소수수료는 서울특별시 도시공원조례 제 19 조 ( 요금 등의 환불 ) 내용에 따릅니다 . \n6. 프로그램 관련 ( 내용변경 , 취소 등 ) 안내시 문자로 연락드리오니 예약시 휴대폰 SMS 수신거부를 체크하지 마세요 . \n\n**환불규정안내**\n\n「서울특별시 도시공원 조례」 일부 개정에 따라 이용료 환불규정이 변경되었으니 아래 내용을 확인 후 이용 신청 바랍니다.\n\n환불규정안내 \n\n<서울특별시 도시공원 조례>…"
      },
      {
        "serviceId": "S261126152022417745",
        "title": "12/6(일) 서울어린이대공원 꼬마 텃밭 학교_29탄 \"컵에 키우는 수경재배알기(양파,마늘)\" - 어린이 동반 가족 , 오후 1회 운영",
        "originalCategory": "도시농업",
        "category": "urbanAgriculture",
        "statusText": "접수종료",
        "paidType": "유료",
        "targetText": "가족(4세~12세 어린이 동반 가족)",
        "audienceTags": [
          "children",
          "family"
        ],
        "receptionStartAt": "2026-11-27T10:00:00",
        "receptionEndAt": "2026-12-04T17:00:00",
        "useStartAt": "2026-11-27T00:00:00",
        "useEndAt": "2026-12-07T00:00:00",
        "serviceUrl": "https://yeyak.seoul.go.kr/web/reservation/selectReservView.do?rsv_svc_id=S261126152022417745",
        "imageUrl": "https://yeyak.seoul.go.kr/web/common/file/FileDown.do?file_id=1795674210575TW5XGVHC7RQQU58YGL577MXAP",
        "telephone": "02-450-9338",
        "detailText": "1. 공공시설 예약서비스 이용시 필수 준수사항\n모든 서비스의 이용은 담당 기관의 규정에 따릅니다. 각 시설의 규정 및 허가조건을 반드시 준수하여야 합니다.\n각 관리기관의 시설물과 부대시설을 이용함에 있어 담당자들과 협의 후 사용합니다.\n각 관리기관의 사고 발생시 서울시청에서는 어떠한 책임도 지지않습니다.\n시설이용료 납부는 각 관리기관에서 규정에 준 합니다.\n본 사이트와 각 관리기관의 규정을 위반할시에는 시설이용 취소 및 시설이용 불허의 조치를 취할 수 있습니다.\n접수시간을 기준으로 브라우저에서 새로고침을 하면 변경된 정보를 볼 수 있습니다.\n2. 시설예약\n비회원일 경우에는 실명 확인을 통하여 사용하실 수 있으며 서울시 통합 회원에 가입 하시게 되면 서울시에서 제공하는 다양하고 많은 혜택을 받으실 수 있습니다.\n3. 상세내용\n\n2026년 꼬마농부 \"텃밭학교\" 체험 교실 !! \n\n도심 내 어린이 텃밭에서 가족끼리 생태 및 농사 등\n\n다양한 체험수업에 참여하면서 행복한 추억을 만들어보세요~~!! \n\n<모바일 화면으로는 정보가 일부 표시되지 않을 수 있습니다. PC버전 혹은 Web을 통한 접속을 권장드립니다>\n\n<모집개요> \n\n○ 대 상 : 4~12세 어린이 동반 8가족(약 25명 내외) \n\n○ 교 육 일 : 2026년 12월 6일 (일) \n\n○ 교육시간 : 14:00 ~ 15:00 (60분) \n\n○ 접수기간 : 2026년 11월 27일(금) 10:00 ~ 12월 4일(금) 17시 까지 \n\n○ 금액(참가비) : 5천원/가족 (어린이 동반 필수, 가족별 요금 내시면 됩니다) \n\n○ 체험장소 : 어린이대공원 후문 어린이 텃밭체험 공간 \n\n○ 운영내용 : 마늘과 양파를 컵에서 수경재배하는 키트 만들어 가져가기 \n\n<주의사항> \n\n※ 서울특별시 도시공원조례 제 19조에 따라 취소 수수료가 공제됨을 알려드립니다.\n\n프로그램 7일 전까지 혹은 예약당일 취소 : 이용료 전액 반환,\n\n사용일 6~3일 전까지 취소 : 이용료의 100분의 10을 공제한 나머지 금액 반환,\n\n사용일 2~1일 전까지 취소 : 이용료의 100분의 30을 공제한 나머지 금액 반환\n\n※ 프로그램 1일 전까지만 취소가 가능하며, 당일 취소 환불 불가합니다. (노쇼 지양) \n\n※ 우천 혹은 기상악화 등으로 취소 및 환불처리될 수 있습니다 \n\n※ 결제 시스템 오류 문의는 이용 중인 카드사로 개별문의 바랍니다.\n\n(결제 오류로 인한 접수를 못하신 건에 대하여 추가 접수 불가합니다) \n\n4. 주의사항\n※ 주의사항 \n\n주차장은 정문,후문,구의문 주차장을 이용하시기 바랍니다. (주차료는 별도) \n\n1. 공원입장료는 무료입니다. \n\n2. 꼬마농부 텃밭체험공간은 어린이대공원 후문 어린이 텃밭 인근에 위치하고 있습니다. \n\n3. 상담가능시간 : 오전 10:00 ~ 17 :00 (평일) \n\n** 참여자 주의 사항 ** \n1. 프로그램 예약 시간 10 분 전 도착해주세요 . \n2. 무단결석은 이용을 원하는 다른 분들에게 피해를 주는 일입니다 . \n3. 원활한 진행을 위해 예약 취소는 프로그램 진행 1 일전까지 꼭 취소해 주세요 . \n4. 사전 취소 없이 불참한 경우 , 이후 신청 프로그램에서 제외 될 수 있습니다 . \n5. 취소수수료는 서울특별시 도시공원조례 제 19 조 ( 요금 등의 환불 ) 내용에 따릅니다 . \n6. 프로그램 관련 ( 내용변경 , 취소 등 ) 안내시 문자로 연락드리오니 예약시 휴대폰 SMS 수신거부를 체크하지 마세요 . \n\n**환불규정안내**\n\n「서울특별시 도시공원 조례」 일부 개정에 따라 이용료 환불규정이 변경되었으니 아래 내용을 확인 후 이용 신청 바랍니다.\n\n환불규정안내 \n\n<서울특별시 도시공원 조례>\n\n제1…"
      }
    ]
  },
  {
    "id": "seoul-education-5eac5813",
    "name": "온라인",
    "fullPlaceName": "온라인",
    "operationScope": "insideSeoul",
    "district": "광진구",
    "locationLabel": "서울 광진구",
    "primaryCategory": "other",
    "categoryNames": [
      "historyCulture",
      "other"
    ],
    "originalCategoryNames": [
      "기타"
    ],
    "longitude": 127.07655,
    "latitude": 37.53309,
    "imageUrl": "https://yeyak.seoul.go.kr/web/common/file/FileDown.do?file_id=17912574358122BZYAS34QUKCQSZUKJ7I6YMHO",
    "officialUrl": "https://yeyak.seoul.go.kr/web/reservation/selectReservView.do?rsv_svc_id=S261006122838747024",
    "programCount": 7,
    "programs": [
      {
        "serviceId": "S261006132933468792",
        "title": "[12월 온라인] 2026 대시민 정비사업 아카데미(12/10)",
        "originalCategory": "기타",
        "category": "historyCulture",
        "statusText": "접수중",
        "paidType": "무료",
        "targetText": "제한없음(서울시민 누구나)",
        "audienceTags": [
          "all"
        ],
        "receptionStartAt": "2026-10-06T00:00:00",
        "receptionEndAt": "2026-12-09T00:00:00",
        "useStartAt": "2026-10-06T00:00:00",
        "useEndAt": "2026-12-10T00:00:00",
        "serviceUrl": "https://yeyak.seoul.go.kr/web/reservation/selectReservView.do?rsv_svc_id=S261006132933468792",
        "imageUrl": "https://yeyak.seoul.go.kr/web/common/file/FileDown.do?file_id=1791261778787O3GITGCPJFJVGDJEBUV72U7HQ",
        "telephone": "02-464-4114",
        "detailText": "1. 공공시설 예약서비스 이용시 필수 준수사항\n모든 서비스의 이용은 담당 기관의 규정에 따릅니다. 각 시설의 규정 및 허가조건을 반드시 준수하여야 합니다.\n각 관리기관의 시설물과 부대시설을 이용함에 있어 담당자들과 협의 후 사용합니다.\n각 관리기관의 사고 발생시 서울시청에서는 어떠한 책임도 지지않습니다.\n시설이용료 납부는 각 관리기관에서 규정에 준 합니다.\n본 사이트와 각 관리기관의 규정을 위반할시에는 시설이용 취소 및 시설이용 불허의 조치를 취할 수 있습니다.\n접수시간을 기준으로 브라우저에서 새로고침을 하면 변경된 정보를 볼 수 있습니다.\n2. 시설예약\n비회원일 경우에는 실명 확인을 통하여 사용하실 수 있으며 서울시 통합 회원에 가입 하시게 되면 서울시에서 제공하는 다양하고 많은 혜택을 받으실 수 있습니다.\n3. 상세내용\n\n강의 구성 \n\n재개발&middot;재건축 비용마련은 어떻게? \n\n- 정비사업 대출 규제 및 자금 조달 방법, 서울시 이주비 지원 등 \n\n신청방법 및 신청기간 \n\n교육대상 : 서울시민 누구나\n\n교육일시 : 2026년 12월 10일 목요일 19:00-21:00 (120 분 ) \n\n신청기간 : 2026 년 12 월 9 일까지 \n\n참가비 : 무료 \n\n※온라인 강의 접속 주소는 신청하신 분들께 강의 당일 문자로 안내드립니다. \n\n사전질의 \n\n정비사업과 관련해 궁금하신 사항 ( 강의 구성 참고 ) 을 아래 링크된 양식에 질문해주시면 \n\n강의 당일 강사님께서 답변해 주실 예정입니다 . \n\n☞ https://naver.me/xcgBn0qM ☜ \n\n문의 \n\n02-464-4114( 대시민 정비사업 아카데미 사무국 ) \n\n***@**.** \n\n4. 주의사항\n※ 온라인 강의 접속 주소는 신청하신 분들께 강일 당일 문자로 안내드립니다."
      },
      {
        "serviceId": "S261006142933644972",
        "title": "[12월 온라인] 2026 대시민 정비사업 아카데미(12/14)",
        "originalCategory": "기타",
        "category": "other",
        "statusText": "접수중",
        "paidType": "무료",
        "targetText": "제한없음(서울시민 누구나)",
        "audienceTags": [
          "all"
        ],
        "receptionStartAt": "2026-10-06T00:00:00",
        "receptionEndAt": "2026-12-13T10:00:00",
        "useStartAt": "2026-10-06T00:00:00",
        "useEndAt": "2026-12-14T00:00:00",
        "serviceUrl": "https://yeyak.seoul.go.kr/web/reservation/selectReservView.do?rsv_svc_id=S261006142933644972",
        "imageUrl": "https://yeyak.seoul.go.kr/web/common/file/FileDown.do?file_id=1791265595523MTXXGTU9ZWQZ1HBLJ9W8YVJEA",
        "telephone": "02-464-4114",
        "detailText": "1. 공공시설 예약서비스 이용시 필수 준수사항\n모든 서비스의 이용은 담당 기관의 규정에 따릅니다. 각 시설의 규정 및 허가조건을 반드시 준수하여야 합니다.\n각 관리기관의 시설물과 부대시설을 이용함에 있어 담당자들과 협의 후 사용합니다.\n각 관리기관의 사고 발생시 서울시청에서는 어떠한 책임도 지지않습니다.\n시설이용료 납부는 각 관리기관에서 규정에 준 합니다.\n본 사이트와 각 관리기관의 규정을 위반할시에는 시설이용 취소 및 시설이용 불허의 조치를 취할 수 있습니다.\n접수시간을 기준으로 브라우저에서 새로고침을 하면 변경된 정보를 볼 수 있습니다.\n2. 시설예약\n비회원일 경우에는 실명 확인을 통하여 사용하실 수 있으며 서울시 통합 회원에 가입 하시게 되면 서울시에서 제공하는 다양하고 많은 혜택을 받으실 수 있습니다.\n3. 상세내용\n\n강의 구성 \n\n시공사 선정과 공사비 분쟁 \n\n- 시공사 선정 유의사항, 공사비 분쟁과 대응방안 \n\n신청방법 및 신청기간 \n\n교육대상 : 서울시민 누구나\n\n교육일시 : 2026년 12월 14일 월요일 19:00-21:00 (120 분 ) \n\n신청기간 : 2026 년 12 월 13 일까지 \n\n참가비 : 무료 \n\n※온라인 강의 접속 주소는 신청하신 분들께 강의 당일 문자로 안내드립니다. \n\n사전질의 \n\n정비사업과 관련해 궁금하신 사항 ( 강의 구성 참고 ) 을 아래 링크된 양식에 질문해주시면 \n\n강의 당일 강사님께서 답변해 주실 예정입니다 . \n\n☞ https://naver.me/x0OEXLUh ☜ \n\n문의 \n\n02-464-4114( 대시민 정비사업 아카데미 사무국 ) \n\n***@**.** \n\n4. 주의사항\n※ 온라인 강의 접속 주소는 신청하신 분들께 강일 당일 문자로 안내드립니다."
      },
      {
        "serviceId": "S261006145836706561",
        "title": "[12월 온라인] 2026 대시민 정비사업 아카데미(12/15)",
        "originalCategory": "기타",
        "category": "other",
        "statusText": "접수중",
        "paidType": "무료",
        "targetText": "제한없음(서울시민 누구나)",
        "audienceTags": [
          "all"
        ],
        "receptionStartAt": "2026-10-06T00:00:00",
        "receptionEndAt": "2026-12-14T10:00:00",
        "useStartAt": "2026-10-06T00:00:00",
        "useEndAt": "2026-12-15T00:00:00",
        "serviceUrl": "https://yeyak.seoul.go.kr/web/reservation/selectReservView.do?rsv_svc_id=S261006145836706561",
        "imageUrl": "https://yeyak.seoul.go.kr/web/common/file/FileDown.do?file_id=179126637748178P5IQ3RKUOEOPQGZBTFGEAHX",
        "telephone": "02-464-4114",
        "detailText": "1. 공공시설 예약서비스 이용시 필수 준수사항\n모든 서비스의 이용은 담당 기관의 규정에 따릅니다. 각 시설의 규정 및 허가조건을 반드시 준수하여야 합니다.\n각 관리기관의 시설물과 부대시설을 이용함에 있어 담당자들과 협의 후 사용합니다.\n각 관리기관의 사고 발생시 서울시청에서는 어떠한 책임도 지지않습니다.\n시설이용료 납부는 각 관리기관에서 규정에 준 합니다.\n본 사이트와 각 관리기관의 규정을 위반할시에는 시설이용 취소 및 시설이용 불허의 조치를 취할 수 있습니다.\n접수시간을 기준으로 브라우저에서 새로고침을 하면 변경된 정보를 볼 수 있습니다.\n2. 시설예약\n비회원일 경우에는 실명 확인을 통하여 사용하실 수 있으며 서울시 통합 회원에 가입 하시게 되면 서울시에서 제공하는 다양하고 많은 혜택을 받으실 수 있습니다.\n3. 상세내용\n\n강의 구성 \n\n정비사업 법률 쟁점 \n\n- 정비사업 주요 분쟁 사례 및 갈등 요인 \n\n신청방법 및 신청기간 \n\n교육대상 : 서울시민 누구나\n\n교육일시 : 2026년 12월 15일 화요일 19:00-21:00 (120 분 ) \n\n신청기간 : 2026 년 12 월 14 일까지 \n\n참가비 : 무료 \n\n※온라인 강의 접속 주소는 신청하신 분들께 강의 당일 문자로 안내드립니다. \n\n사전질의 \n\n정비사업과 관련해 궁금하신 사항 ( 강의 구성 참고 ) 을 아래 링크된 양식에 질문해주시면 \n\n강의 당일 강사님께서 답변해 주실 예정입니다 . \n\n☞ https://naver.me/5vJt3Sde ☜ \n\n문의 \n\n02-464-4114( 대시민 정비사업 아카데미 사무국 ) \n\n***@**.** \n\n4. 주의사항\n※ 온라인 강의 접속 주소는 신청하신 분들께 강일 당일 문자로 안내드립니다."
      },
      {
        "serviceId": "S261006150514811238",
        "title": "[12월 온라인] 2026 대시민 정비사업 아카데미(12/16)",
        "originalCategory": "기타",
        "category": "other",
        "statusText": "접수중",
        "paidType": "무료",
        "targetText": "제한없음(서울시민 누구나)",
        "audienceTags": [
          "all"
        ],
        "receptionStartAt": "2026-10-06T00:00:00",
        "receptionEndAt": "2026-12-15T10:00:00",
        "useStartAt": "2026-10-06T00:00:00",
        "useEndAt": "2026-12-16T00:00:00",
        "serviceUrl": "https://yeyak.seoul.go.kr/web/reservation/selectReservView.do?rsv_svc_id=S261006150514811238",
        "imageUrl": "https://yeyak.seoul.go.kr/web/common/file/FileDown.do?file_id=1791266789712ENYPAHO3IWAQF72PXM31DWK7W",
        "telephone": "02-464-4114",
        "detailText": "1. 공공시설 예약서비스 이용시 필수 준수사항\n모든 서비스의 이용은 담당 기관의 규정에 따릅니다. 각 시설의 규정 및 허가조건을 반드시 준수하여야 합니다.\n각 관리기관의 시설물과 부대시설을 이용함에 있어 담당자들과 협의 후 사용합니다.\n각 관리기관의 사고 발생시 서울시청에서는 어떠한 책임도 지지않습니다.\n시설이용료 납부는 각 관리기관에서 규정에 준 합니다.\n본 사이트와 각 관리기관의 규정을 위반할시에는 시설이용 취소 및 시설이용 불허의 조치를 취할 수 있습니다.\n접수시간을 기준으로 브라우저에서 새로고침을 하면 변경된 정보를 볼 수 있습니다.\n2. 시설예약\n비회원일 경우에는 실명 확인을 통하여 사용하실 수 있으며 서울시 통합 회원에 가입 하시게 되면 서울시에서 제공하는 다양하고 많은 혜택을 받으실 수 있습니다.\n3. 상세내용\n\n강의 구성 \n\n정비사업 세무 \n\n- 정비사업 관련 각종 세금 및 절세 방안 \n\n신청방법 및 신청기간 \n\n교육대상 : 서울시민 누구나\n\n교육일시 : 2026년 12월 16일 수요일 19:00-21:00 (120 분 ) \n\n신청기간 : 2026 년 12 월 15 일까지 \n\n참가비 : 무료 \n\n※온라인 강의 접속 주소는 신청하신 분들께 강의 당일 문자로 안내드립니다. \n\n사전질의 \n\n정비사업과 관련해 궁금하신 사항 ( 강의 구성 참고 ) 을 아래 링크된 양식에 질문해주시면 \n\n강의 당일 강사님께서 답변해 주실 예정입니다 . \n\n☞ https://naver.me/xbKXjzom ☜ \n\n문의 \n\n02-464-4114( 대시민 정비사업 아카데미 사무국 ) \n\n***@**.** \n\n4. 주의사항\n※ 온라인 강의 접속 주소는 신청하신 분들께 강일 당일 문자로 안내드립니다."
      },
      {
        "serviceId": "S261006122838747024",
        "title": "[12월 온라인] 2026 대시민 정비사업 아카데미(12/7)",
        "originalCategory": "기타",
        "category": "historyCulture",
        "statusText": "접수중",
        "paidType": "무료",
        "targetText": "제한없음(서울시민 누구나)",
        "audienceTags": [
          "all"
        ],
        "receptionStartAt": "2026-10-06T00:00:00",
        "receptionEndAt": "2026-12-07T10:00:00",
        "useStartAt": "2026-10-06T00:00:00",
        "useEndAt": "2026-12-07T00:00:00",
        "serviceUrl": "https://yeyak.seoul.go.kr/web/reservation/selectReservView.do?rsv_svc_id=S261006122838747024",
        "imageUrl": "https://yeyak.seoul.go.kr/web/common/file/FileDown.do?file_id=17912574358122BZYAS34QUKCQSZUKJ7I6YMHO",
        "telephone": "02-464-4114",
        "detailText": "1. 공공시설 예약서비스 이용시 필수 준수사항\n모든 서비스의 이용은 담당 기관의 규정에 따릅니다. 각 시설의 규정 및 허가조건을 반드시 준수하여야 합니다.\n각 관리기관의 시설물과 부대시설을 이용함에 있어 담당자들과 협의 후 사용합니다.\n각 관리기관의 사고 발생시 서울시청에서는 어떠한 책임도 지지않습니다.\n시설이용료 납부는 각 관리기관에서 규정에 준 합니다.\n본 사이트와 각 관리기관의 규정을 위반할시에는 시설이용 취소 및 시설이용 불허의 조치를 취할 수 있습니다.\n접수시간을 기준으로 브라우저에서 새로고침을 하면 변경된 정보를 볼 수 있습니다.\n2. 시설예약\n비회원일 경우에는 실명 확인을 통하여 사용하실 수 있으며 서울시 통합 회원에 가입 하시게 되면 서울시에서 제공하는 다양하고 많은 혜택을 받으실 수 있습니다.\n3. 상세내용\n\n강의 구성 \n\n재개발&middot;재건축 나의 분담금은? \n\n- 정비사업 사업성 분석과 추정 분담금, 비례율 감정평가 등 \n\n신청방법 및 신청기간 \n\n교육대상 : 서울시민 누구나\n\n교육일시 : 2026년 12월 7일 월요일 19:00-21:00 (120 분 ) \n\n신청기간 : 2026 년 12 월 6 일까지 \n\n참가비 : 무료 \n\n※온라인 강의 접속 주소는 신청하신 분들께 강의 당일 문자로 안내드립니다. \n\n사전질의 \n\n정비사업과 관련해 궁금하신 사항 ( 강의 구성 참고 ) 을 아래 링크된 양식에 질문해주시면 \n\n강의 당일 강사님께서 답변해 주실 예정입니다 . \n\n☞ https://naver.me/5Jqyp4AJ ☜ \n\n문의 \n\n02-464-4114( 대시민 정비사업 아카데미 사무국 ) \n\n***@**.** \n\n4. 주의사항\n※ 온라인 강의 접속 주소는 신청하신 분들께 강일 당일 문자로 안내드립니다."
      },
      {
        "serviceId": "S261006124056718083",
        "title": "[12월 온라인] 2026 대시민 정비사업 아카데미(12/8)",
        "originalCategory": "기타",
        "category": "other",
        "statusText": "접수중",
        "paidType": "무료",
        "targetText": "제한없음(서울시민 누구나)",
        "audienceTags": [
          "all"
        ],
        "receptionStartAt": "2026-10-06T00:00:00",
        "receptionEndAt": "2026-12-07T10:00:00",
        "useStartAt": "2026-10-06T00:00:00",
        "useEndAt": "2026-12-08T00:00:00",
        "serviceUrl": "https://yeyak.seoul.go.kr/web/reservation/selectReservView.do?rsv_svc_id=S261006124056718083",
        "imageUrl": "https://yeyak.seoul.go.kr/web/common/file/FileDown.do?file_id=179125821197762W5M96EJGJVTPY5ZKDEAF7M6",
        "telephone": "02-464-4114",
        "detailText": "1. 공공시설 예약서비스 이용시 필수 준수사항\n모든 서비스의 이용은 담당 기관의 규정에 따릅니다. 각 시설의 규정 및 허가조건을 반드시 준수하여야 합니다.\n각 관리기관의 시설물과 부대시설을 이용함에 있어 담당자들과 협의 후 사용합니다.\n각 관리기관의 사고 발생시 서울시청에서는 어떠한 책임도 지지않습니다.\n시설이용료 납부는 각 관리기관에서 규정에 준 합니다.\n본 사이트와 각 관리기관의 규정을 위반할시에는 시설이용 취소 및 시설이용 불허의 조치를 취할 수 있습니다.\n접수시간을 기준으로 브라우저에서 새로고침을 하면 변경된 정보를 볼 수 있습니다.\n2. 시설예약\n비회원일 경우에는 실명 확인을 통하여 사용하실 수 있으며 서울시 통합 회원에 가입 하시게 되면 서울시에서 제공하는 다양하고 많은 혜택을 받으실 수 있습니다.\n3. 상세내용\n\n강의 구성 \n\n조합설립 어떻게 진행되나? \n\n- 공공지원 조합 직접설립제도, 기금 지원 및 단계별 동의 절차 \n\n신청방법 및 신청기간 \n\n교육대상 : 서울시민 누구나\n\n교육일시 : 2026년 12월 8일 화요일 19:00-21:00 (120 분 ) \n\n신청기간 : 2026 년 12 월 7 일까지 \n\n참가비 : 무료 \n\n※온라인 강의 접속 주소는 신청하신 분들께 강의 당일 문자로 안내드립니다. \n\n사전질의 \n\n정비사업과 관련해 궁금하신 사항 ( 강의 구성 참고 ) 을 아래 링크된 양식에 질문해주시면 \n\n강의 당일 강사님께서 답변해 주실 예정입니다 . \n\n☞ https://naver.me/5imRTgh9 ☜ \n\n문의 \n\n02-464-4114( 대시민 정비사업 아카데미 사무국 ) \n\n***@**.** \n\n4. 주의사항\n※ 온라인 강의 접속 주소는 신청하신 분들께 강일 당일 문자로 안내드립니다."
      },
      {
        "serviceId": "S261013104809822247",
        "title": "[12월 온라인] 2026 대시민 정비사업 아카데미(12/9)",
        "originalCategory": "기타",
        "category": "historyCulture",
        "statusText": "접수중",
        "paidType": "무료",
        "targetText": "제한없음(서울시민 누구나)",
        "audienceTags": [
          "all"
        ],
        "receptionStartAt": "2026-10-13T00:00:00",
        "receptionEndAt": "2026-12-08T10:00:00",
        "useStartAt": "2026-10-13T00:00:00",
        "useEndAt": "2026-12-09T00:00:00",
        "serviceUrl": "https://yeyak.seoul.go.kr/web/reservation/selectReservView.do?rsv_svc_id=S261013104809822247",
        "imageUrl": "https://yeyak.seoul.go.kr/web/common/file/FileDown.do?file_id=1791856229790KAY6W6I3T8IURBWMSYF5HTFM5",
        "telephone": "02-464-4114",
        "detailText": "1. 공공시설 예약서비스 이용시 필수 준수사항\n모든 서비스의 이용은 담당 기관의 규정에 따릅니다. 각 시설의 규정 및 허가조건을 반드시 준수하여야 합니다.\n각 관리기관의 시설물과 부대시설을 이용함에 있어 담당자들과 협의 후 사용합니다.\n각 관리기관의 사고 발생시 서울시청에서는 어떠한 책임도 지지않습니다.\n시설이용료 납부는 각 관리기관에서 규정에 준 합니다.\n본 사이트와 각 관리기관의 규정을 위반할시에는 시설이용 취소 및 시설이용 불허의 조치를 취할 수 있습니다.\n접수시간을 기준으로 브라우저에서 새로고침을 하면 변경된 정보를 볼 수 있습니다.\n2. 시설예약\n비회원일 경우에는 실명 확인을 통하여 사용하실 수 있으며 서울시 통합 회원에 가입 하시게 되면 서울시에서 제공하는 다양하고 많은 혜택을 받으실 수 있습니다.\n3. 상세내용\n\n강의 구성 \n\n재개발, 재건축 비용마련은 어떻게? \n\n- 정비사업 대출규제 및 기준, 매도청구, 현금정산, 토지수용 등 \n\n신청방법 및 신청기간 \n\n교육대상 : 서울시민 누구나\n\n교육일시 : 2026년 12월 9일 수요일 19:00-21:00 (120 분 ) \n\n신청기간 : 2026 년 12 월 8 일까지 \n\n참가비 : 무료 \n\n※온라인 강의 접속 주소는 신청하신 분들께 강의 당일 문자로 안내드립니다. \n\n사전질의 \n\n정비사업과 관련해 궁금하신 사항 ( 강의 구성 참고 ) 을 아래 링크된 양식에 질문해주시면 \n\n강의 당일 강사님께서 답변해 주실 예정입니다 . \n\n☞ https://naver.me/xoGiHDw4 ☜ \n\n문의 \n\n02-464-4114( 대시민 정비사업 아카데미 사무국 ) \n\n***@**.** \n\n4. 주의사항\n※ 온라인 강의 접속 주소는 신청하신 분들께 강일 당일 문자로 안내드립니다."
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
        "receptionStartAt": "2026-01-07T00:00:00",
        "receptionEndAt": "2026-12-31T00:00:00",
        "useStartAt": "2026-01-07T00:00:00",
        "useEndAt": "2026-12-31T00:00:00",
        "serviceUrl": "https://yeyak.seoul.go.kr/web/reservation/selectReservView.do?rsv_svc_id=S240216102716521993",
        "imageUrl": "https://yeyak.seoul.go.kr/web/common/file/FileDown.do?file_id=1708046836155PQAG8TEAIMNRNVTN69QVKM73N",
        "telephone": "02-860-3263",
        "detailText": "1. 공공시설 예약서비스 이용시 필수 준수사항\n모든 서비스의 이용은 담당 기관의 규정에 따릅니다. 각 시설의 규정 및 허가조건을 반드시 준수하여야 합니다.\n각 관리기관의 시설물과 부대시설을 이용함에 있어 담당자들과 협의 후 사용합니다.\n각 관리기관의 사고 발생시 서울시청에서는 어떠한 책임도 지지않습니다.\n시설이용료 납부는 각 관리기관에서 규정에 준 합니다.\n본 사이트와 각 관리기관의 규정을 위반할시에는 시설이용 취소 및 시설이용 불허의 조치를 취할 수 있습니다.\n접수시간을 기준으로 브라우저에서 새로고침을 하면 변경된 정보를 볼 수 있습니다.\n2. 시설예약\n비회원일 경우에는 실명 확인을 통하여 사용하실 수 있으며 서울시 통합 회원에 가입 하시게 되면 서울시에서 제공하는 다양하고 많은 혜택을 받으실 수 있습니다.\n3. 상세내용\n*구로구 보건소 상설교육장 심폐소생술 교육 안내* \n\n교육내용 : 응급처치 및 심폐소생술 이론 및 실습\n\n교육시간 : 14:00~16:00 (2시간) \n\n교육장소 : 구로구보건소 9층 강당 (주소 : 구로중앙로28길 66)\n\n신청방법 : 상단 캘린더에 신청 가능 한 날짜를 확인 후 신청\n\n4. 주의사항\n○ 주차공간이 매우 협소하오니, 대중교통을 이용하여 방문해 주시기 바랍니다. (주차비 지원 X)\n\n○ 교육시작 10분전까지 입장해 주시기 바랍니다.\n\n○ 심폐소생술 교육 확인증은 1회만 발급 가능 합니다.\n\n○ 5인 미만 신청시 일정이 변경될 수 있습니다. (개별 연락드립니다.) \n\n○ 일반인 대상 교육으로 법정교육의무대상자는 이수 인정되지 않습니다. \n\n(보육교사, 보건교사 등 X, 자동심장충격기 관리책임자 O) \n\n문의사항 구로구보건소 의약과 02-860-3263"
      }
    ]
  },
  {
    "id": "seoul-education-302e8254",
    "name": "푸른수목원",
    "fullPlaceName": "푸른수목원",
    "operationScope": "insideSeoul",
    "district": "구로구",
    "locationLabel": "서울 구로구",
    "primaryCategory": "craftMaking",
    "categoryNames": [
      "craftMaking"
    ],
    "originalCategoryNames": [
      "공예/취미"
    ],
    "longitude": 126.8253547241947,
    "latitude": 37.48416171584002,
    "imageUrl": "https://yeyak.seoul.go.kr/web/common/file/FileDown.do?file_id=1794892692677NXGC80KH7YMT8BD4FHPTK7PPF",
    "officialUrl": "https://yeyak.seoul.go.kr/web/reservation/selectReservView.do?rsv_svc_id=S261117140151905092",
    "programCount": 1,
    "programs": [
      {
        "serviceId": "S261117140151905092",
        "title": "재료로 읽는 계절도감 만들기(겨울편)",
        "originalCategory": "공예/취미",
        "category": "craftMaking",
        "statusText": "접수종료",
        "paidType": "유료",
        "targetText": "성인(그림 초보자도 환영!)",
        "audienceTags": [
          "adult"
        ],
        "receptionStartAt": "2026-11-18T09:00:00",
        "receptionEndAt": "2026-11-27T17:00:00",
        "useStartAt": "2026-11-18T00:00:00",
        "useEndAt": "2026-12-15T00:00:00",
        "serviceUrl": "https://yeyak.seoul.go.kr/web/reservation/selectReservView.do?rsv_svc_id=S261117140151905092",
        "imageUrl": "https://yeyak.seoul.go.kr/web/common/file/FileDown.do?file_id=1794892692677NXGC80KH7YMT8BD4FHPTK7PPF",
        "telephone": "02-2686-6255",
        "detailText": "1. 공공시설 예약서비스 이용시 필수 준수사항\n모든 서비스의 이용은 담당 기관의 규정에 따릅니다. 각 시설의 규정 및 허가조건을 반드시 준수하여야 합니다.\n각 관리기관의 시설물과 부대시설을 이용함에 있어 담당자들과 협의 후 사용합니다.\n각 관리기관의 사고 발생시 서울시청에서는 어떠한 책임도 지지않습니다.\n시설이용료 납부는 각 관리기관에서 규정에 준 합니다.\n본 사이트와 각 관리기관의 규정을 위반할시에는 시설이용 취소 및 시설이용 불허의 조치를 취할 수 있습니다.\n접수시간을 기준으로 브라우저에서 새로고침을 하면 변경된 정보를 볼 수 있습니다.\n2. 시설예약\n비회원일 경우에는 실명 확인을 통하여 사용하실 수 있으며 서울시 통합 회원에 가입 하시게 되면 서울시에서 제공하는 다양하고 많은 혜택을 받으실 수 있습니다.\n3. 상세내용\n\n계절에 따라 달라지는 재료로 완성하는 푸른수목원 산책 드로잉 수업 \n\n재료로 읽는 계절도감 만들기 Winter (겨울편) \n\n- 목탄으로 겨울 표현하기 - \n\n○ 프로그램명 : 재료로 읽는 계절도감 만들기 (겨울편) \n\n○ 운영일자 : 2026. 11. 30.(월) ~ 12. 14.(월) \n\n* 11. 30.(월), 12. 7.(월), 12. 14.(월) \n\n* 11. 30.(월) 1회차를 예약하면 3회차 모두 참석하는 것으로 접수됨. (1회차만 접수) \n\n○ 운영시간 : 오전 10:00~12:00 (약 2시간) \n\n○ 참가대상 : 성인 15명 ( 3회차 모두 참석 가능한 분만 참여 가능)\n\n* 기관에서 참여 희망할 경우 아래 문의 번호로 연락주세요. \n\n○ 장 소 : 푸른수목원 KB숲교육센터( 푸른수목원 일대 ) \n\n○ 참가비용 : 3천원 \n\n○ 활동내용 : 손솜씨 작가와 함께 수목원을 산책하며 식물을 그려보고, 계절에 따라 다른 재료를 사용하여 계절도감 만들기 \n\n* 푸른수목원을 산책하며 자연과 식물을 관찰한 후, 목탄으로 계절을 담아봅니다. \n\n* 마지막 회차에 자신이 그린 그림으로 미니 계절도감을 만들어 봅니다.\n\n* 개별 준비물 (선택) : 앞치마 또는 미술용 작업복, 팔토시, 찰필, 면봉, 개인용 휴지 및 물티슈, 일회용 (라텍스) 장갑,\n\n마스크, 야외 활동에 적합한 따뜻한 복장과 편한 신발 \n\n○ 상세내용 \n\n- 1회차 11/30 : 겨울 잎 그림(목탄의 특성과 종류 알아보기)\n\n- 2회차 12/7 : 겨울 나무 그림(목탄 활용법 심화)\n\n- 3회차 12/14 : 겨울 풍경 그림(목탄과 혼합재료 활용 익히기) \n\n○ 활동작가 : 손솜씨 (손현정, 시각예술가) @son_somssi \n\n○ 문 의 : 푸른수목원운영과 02-2686-6255 \n\n4. 주의사항\n참가자 5인 미만일 경우 프로그램이 취소됩니다."
      }
    ]
  },
  {
    "id": "seoul-education-b07d8bd6",
    "name": "G밸리산업박물관",
    "fullPlaceName": "G밸리산업박물관",
    "operationScope": "insideSeoul",
    "district": "구로구",
    "locationLabel": "서울 구로구",
    "primaryCategory": "craftMaking",
    "categoryNames": [
      "craftMaking"
    ],
    "originalCategoryNames": [
      "역사"
    ],
    "longitude": 126.89520804433536,
    "latitude": 37.48016945409598,
    "imageUrl": "https://yeyak.seoul.go.kr/web/common/file/FileDown.do?file_id=1787118794511RUJGYC24VPE94YXMPAQ3Y3NJ1",
    "officialUrl": "https://yeyak.seoul.go.kr/web/reservation/selectReservView.do?rsv_svc_id=S260814180730025442",
    "programCount": 3,
    "programs": [
      {
        "serviceId": "S260814180730025442",
        "title": "[G밸리산업박물관] 2026 하반기 청소년(학급 단체)대상 교육<라떼 할아버지의 자서전>",
        "originalCategory": "역사",
        "category": "craftMaking",
        "statusText": "접수종료",
        "paidType": "무료",
        "targetText": "청소년(중고등학생 단체)",
        "audienceTags": [
          "teen"
        ],
        "receptionStartAt": "2026-09-01T10:00:00",
        "receptionEndAt": "2026-11-11T17:00:00",
        "useStartAt": "2026-08-19T00:00:00",
        "useEndAt": "2026-12-31T00:00:00",
        "serviceUrl": "https://yeyak.seoul.go.kr/web/reservation/selectReservView.do?rsv_svc_id=S260814180730025442",
        "imageUrl": "https://yeyak.seoul.go.kr/web/common/file/FileDown.do?file_id=1787118794511RUJGYC24VPE94YXMPAQ3Y3NJ1",
        "telephone": "02-6734-6910,6909",
        "detailText": "1. 공공시설 예약서비스 이용시 필수 준수사항\n모든 서비스의 이용은 담당 기관의 규정에 따릅니다. 각 시설의 규정 및 허가조건을 반드시 준수하여야 합니다.\n각 관리기관의 시설물과 부대시설을 이용함에 있어 담당자들과 협의 후 사용합니다.\n각 관리기관의 사고 발생시 서울시청에서는 어떠한 책임도 지지않습니다.\n시설이용료 납부는 각 관리기관에서 규정에 준 합니다.\n본 사이트와 각 관리기관의 규정을 위반할시에는 시설이용 취소 및 시설이용 불허의 조치를 취할 수 있습니다.\n접수시간을 기준으로 브라우저에서 새로고침을 하면 변경된 정보를 볼 수 있습니다.\n2. 시설예약\n비회원일 경우에는 실명 확인을 통하여 사용하실 수 있으며 서울시 통합 회원에 가입 하시게 되면 서울시에서 제공하는 다양하고 많은 혜택을 받으실 수 있습니다.\n3. 상세내용\n※ 9 월 1일(화) 10:00부터 선착순으로 신청할 수 있습니다. \n\n※ 본 프로그램은 청소년 학급 단체 대상 자율 학습형 교육 프로그램입니다. \n\n※ 교과 및 창의적 체험활동 등 학급 운영에 따라 신청 교사 및 교육기관 내 교육 담당자가 각 학교 현장에서 자유롭게 활용할 수 있습니다. \n\n※ 활동지는 접수 일자 및 신청 일자와 무관하게 1차 발송일인 9월 3일(목) 을 기준으로 격주 목요일마다 신청시 입력한 학교 주소로 택배 발송 접수 처리됩니다. \n\n※ 만족도 조사에 미참여할 경우 향후 1년동안 G밸리산업박물관 교육 참여에 제한이 있을 수 있습니다. (만족도 참여 대상자: 신청자, 활동 참여 학생 모두) \n\n※키트는 접수 및 신청 일자와 무관하게 신청 접수 일자를 기준으로 발송처리하며 1차 발송일인 9월 3일(목)부터 격주 단위 택배발송으로 신청시 입력한 학급 주소로 전달됩니다.(아래 예시표 참고) \n\n9월 1일에 \"9월 9일\"을 선택하여 신청 접수 \n9월 3일 1차 발송 시 일괄 발송 처리 \n\n9월 3일에 12:00 전에 \"9월 9일\"을 선택하여 신청 접수 후 당일 참여 확정 소통 완료 \n9월 3일 1차 발송 시 일괄 발송 \n\n9월 3일에 12:00 전에 \"9월 9일\"을 선택하여 신청 접수 후 당일 참여 확정 소통 불발 \n9월 17일 2차 발송 시 일괄 발송 처리 \n\n9월 1일에 \"10월 7일\"을 선택하여 신청 접수 \n9월 3일 1차 발송 시 일괄 발송 처리 \n\n■ 프로그램 개요 \n\n2026년 하반기 G밸리산업박물관에서는 청소년 학급 및 단체를 대상으로 G밸리의 역사와 산업 유산의 의미를 학습할 수 있는 <라떼 할아버지의 자서전>을 운영합니다.\n\n활동지를 통해 산업과 사회, 경제적 변화를 이해하고, 다양한 교과와 연계하여 자율적으로 학습할 수 있도록 구성된 프로그램입니다. 많은 참여 부탁드립니다. \n\n○ 신청자: 교사(담임, 비담임, 모든 교과목 교사 가능) \n\n○ 교육 대상 : 청소년 학급 단체(중학교 및 고등학교) \n\n○ 교육주제 : 산업사와 유물에 대한 이해를 바탕으로 한 자서전 쓰기 \n\n○ 제공 학습자료: 학생용 실물 책자 활동지, 교사용 활용 가이드, 학습 보조용 음성 파일 및 미디어 영상 주소 목록 \n\n○ 학습 자료 수령 방법 : 신청 시 입력한 주소로 실물 교구재 일괄 배송, 이메일 자료(교사용 활동지) 제공 \n\n○ 참여 비용 : 무료 \n\n○ 권장 교육 운영 방법 : 활동지와 미디어 자료를 활용한 학급 자율 운영\n\n○ 권장 활용 기한: 수령시 ~ 2026. 11. 30. 전까지 \n\n○ 교육장소 : 비대면/ 자율 학습형(각 학교 및 단체 개별 운영) \n\n■ 모집안내 \n\n○ 모집 인원: 선착순 30학급 모집 (학급당 최소 20개~최대30개 신청 가능/ 신청 시 입력한 총 인원 수에 맞춰 학생용 활동지 발송) \n\n○ 기간 : 20…"
      },
      {
        "serviceId": "S260819151338696171",
        "title": "[G밸리산업박물관] 2026 하반기청소년(학급 단체)대상 교육<G밸리연대기 산업사 탐구>",
        "originalCategory": "역사",
        "category": "craftMaking",
        "statusText": "접수종료",
        "paidType": "무료",
        "targetText": "청소년(중고등학생 단체)",
        "audienceTags": [
          "teen"
        ],
        "receptionStartAt": "2026-09-01T10:00:00",
        "receptionEndAt": "2026-11-11T17:00:00",
        "useStartAt": "2026-08-19T00:00:00",
        "useEndAt": "2026-12-31T00:00:00",
        "serviceUrl": "https://yeyak.seoul.go.kr/web/reservation/selectReservView.do?rsv_svc_id=S260819151338696171",
        "imageUrl": "https://yeyak.seoul.go.kr/web/common/file/FileDown.do?file_id=1787122677646OHWGP8AYTP7H7SFP2P1U2WXO3",
        "telephone": "02-6734-6910,6909",
        "detailText": "1. 공공시설 예약서비스 이용시 필수 준수사항\n모든 서비스의 이용은 담당 기관의 규정에 따릅니다. 각 시설의 규정 및 허가조건을 반드시 준수하여야 합니다.\n각 관리기관의 시설물과 부대시설을 이용함에 있어 담당자들과 협의 후 사용합니다.\n각 관리기관의 사고 발생시 서울시청에서는 어떠한 책임도 지지않습니다.\n시설이용료 납부는 각 관리기관에서 규정에 준 합니다.\n본 사이트와 각 관리기관의 규정을 위반할시에는 시설이용 취소 및 시설이용 불허의 조치를 취할 수 있습니다.\n접수시간을 기준으로 브라우저에서 새로고침을 하면 변경된 정보를 볼 수 있습니다.\n2. 시설예약\n비회원일 경우에는 실명 확인을 통하여 사용하실 수 있으며 서울시 통합 회원에 가입 하시게 되면 서울시에서 제공하는 다양하고 많은 혜택을 받으실 수 있습니다.\n3. 상세내용\n※ 9 월 1일(화) 10:00부터 선착순으로 신청할 수 있습니다. \n\n※ 본 프로그램은 청소년 학급 단체 대상 자율 학습형 교육 프로그램입니다. \n\n※ 교과 및 창의적 체험활동 등 학급 운영에 따라 신청 교사 및 교육기관 내 교육 담당자가 각 학교 현장에서 자유롭게 활용할 수 있습니다. \n\n※ 활동지는 접수 일자 및 신청 일자와 무관하게 1차 발송일인 9월 3일(목) 을 기준으로 격주 목요일마다 신청시 입력한 학교 주소로 택배 발송 접수 처리됩니다. \n\n※ 만족도 조사에 미참여할 경우 향후 1년동안 G밸리산업박물관 교육 참여에 제한이 있을 수 있습니다. (만족도 참여 대상자: 신청자, 활동 참여 학생 모두) \n\n※키트는 접수 및 신청 일자와 무관하게 신청 접수 일자를 기준으로 발송처리하며 1차 발송일인 9월 3일(목)부터 격주 단위 택배발송으로 신청시 입력한 학급 주소로 전달됩니다.(아래 예시표 참고) \n\n9월 1일에 \"9월 9일\"을 선택하여 신청 접수 \n9월 3일 1차 발송 시 일괄 발송 처리 \n\n9월 3일에 12:00 전에 \"9월 9일\"을 선택하여 신청 접수 후 당일 참여 확정 소통 완료 \n9월 3일 1차 발송 시 일괄 발송 \n\n9월 3일에 12:00 전에 \"9월 9일\"을 선택하여 신청 접수 후 당일 참여 확정 소통 불발 \n9월 17일 2차 발송 시 일괄 발송 처리 \n\n9월 1일에 \"10월 7일\"을 선택하여 신청 접수 \n9월 3일 1차 발송 시 일괄 발송 처리 \n\n■ 프로그램 개요 \n\n2026년 하반기 G밸리산업박물관에서는 청소년 학급을 대상으로 G밸리의 산업구조의 변화와 경제적 의미를 탐구할 수 있는 < G밸리연대기 산업사 탐구> <g> 교육을 운영합니다.\n\n활동지를 통해 산업과 사회, 경제적 변화를 이해하고, 다양한 교과와 연계하여 자율적으로 학습할 수 있도록 구성된 프로그램입니다. 많은 참여 부탁드립니다.</g> \n\n○ 신청자: 교사(담임, 비담임, 모든 교과목 교사 가능) \n\n○ 교육대상 : 청소년 학급 단체(중학교 및 고등학교) \n\n○ 교육주제 : G밸리산업박물관의 소장품을 살펴보고, 산업 구조의 변화 탐구하기 \n\n○ 제공 학습자료: 학생용 실물 책자 활동지, 교사용 활용 가이드 PDF, 학습 보조용 미디어 영상 주소 목록\n\n○ 학습자료 수령 방법 : 신청 시 입력한 주소로 실물 교구재 일괄 배송, 이메일 자료(교사용 활동지) 제공 \n\n○ 참여 비용 : 무료\n\n○ 권장 운영 방법 : 학습자료를 활용한 학급 자율 운영 \n\n○ 권장 활용 기한: 수령시 ~ 2026. 11. 30. 까지의 시일 중 \n\n※기간 내 박물관 방문 시 도슨트 제공 가능 (일정 별도 협의 필요) \n\n○ 교육장소 : 비대면/ 자유 학습형(각 학교 개별 운영) \n\n■ 모집안내 \n\n○ 모집 인원: 선착순 10학급 모집 (학급당 최소 20개~최대30개 신청 가능/ 신청…"
      },
      {
        "serviceId": "S260825142021794756",
        "title": "[G밸리산업박물관] 하반기 어린이 (초등 4~6학년) 학급 대상 교육<우리나라 최초의 라디오 이야기>",
        "originalCategory": "역사",
        "category": "craftMaking",
        "statusText": "접수종료",
        "paidType": "무료",
        "targetText": "초등학생(초등학생 4~6학년)",
        "audienceTags": [
          "children"
        ],
        "receptionStartAt": "2026-09-01T10:00:00",
        "receptionEndAt": "2026-11-11T17:00:00",
        "useStartAt": "2026-08-25T00:00:00",
        "useEndAt": "2026-12-31T00:00:00",
        "serviceUrl": "https://yeyak.seoul.go.kr/web/reservation/selectReservView.do?rsv_svc_id=S260825142021794756",
        "imageUrl": "https://yeyak.seoul.go.kr/web/common/file/FileDown.do?file_id=178764819990076K6DJ1RDZ4H0VWVSZWZCKO18",
        "telephone": "02-6734-6910,6909",
        "detailText": "1. 공공시설 예약서비스 이용시 필수 준수사항\n모든 서비스의 이용은 담당 기관의 규정에 따릅니다. 각 시설의 규정 및 허가조건을 반드시 준수하여야 합니다.\n각 관리기관의 시설물과 부대시설을 이용함에 있어 담당자들과 협의 후 사용합니다.\n각 관리기관의 사고 발생시 서울시청에서는 어떠한 책임도 지지않습니다.\n시설이용료 납부는 각 관리기관에서 규정에 준 합니다.\n본 사이트와 각 관리기관의 규정을 위반할시에는 시설이용 취소 및 시설이용 불허의 조치를 취할 수 있습니다.\n접수시간을 기준으로 브라우저에서 새로고침을 하면 변경된 정보를 볼 수 있습니다.\n2. 시설예약\n비회원일 경우에는 실명 확인을 통하여 사용하실 수 있으며 서울시 통합 회원에 가입 하시게 되면 서울시에서 제공하는 다양하고 많은 혜택을 받으실 수 있습니다.\n3. 상세내용\n※ 9월 1일(화) 10:00부터 선착순으로 신청할 수 있습니다. \n\n※ 본 프로그램은 어린이(초등 4~6학년) 학급 단체 대상 비대면/자율 학습형 교육 프로그램입니다. \n\n※ 만족도 조사에 미참여할 경우 향후 1년동안 G밸리산업박물관 교육 참여에 제한이 있을 수 있습니다.(만족도 참여 대상자: 신청자, 활동 참여 학생 모두) \n\n※키트는 접수 및 신청 일자와 무관하게 신청 접수 일자를 기준으로 발송처리하며 1차 발송일인 9월 3일(목)부터 격주 단위 택배발송으로 신청시 입력한 학급 주소로 전달됩니다.(아래 예시표 참고) \n\n9월 1일에 \"9월 9일\"을 선택하여 신청 접수 \n9월 3일 1차 발송 시 일괄 발송 처리 \n\n9월 3일에 \"10월 15일\"을 선택하여 신청 접수 \n9월 17일 2차 발송 시 일괄 발송 처리 \n\n■ 프로그램 개요 \n\n2026년 하반기 G밸리산업박물관에서는 어린이 학급을 대상으로 G밸리의 역사와 산업유산을 학습할 수 있는 교육프로그램 <우리나라 최초의 라디오>를 운영합니다. G밸리산업박물관 소장품, 활동지와 나만의 라디오 만들기 키트를 활용하여 사회 변화와 산업 유산의 가치를 이해하고 다양한 교과와 연계하여 자율적 학습을 할 수 있도록 구성되어있습니다. 많은 참여부탁드립니다. \n\n○ 신청자: 교사(담임, 비담임, 모든 교과목 교사 가능)\n\n○ 교육대상 : 초등 4~6학년 어린이 학급 단체\n\n○ 교육주제 : G밸리산업박물관 소장품과 나만의 라디오 만들기 활동을 중심으로 우리나라 산업 발전과정 및 생활 모습의 변화 알기\n\n○ 제공 학습자료: 어린이용 활동지, 나만의 라디오 만들기 키트, 학습 보조용 조립 가이드 영상 및 소장품 정보 페이지 접속 URL\n\n○ 학습 자료 수령 방법 : 신청 시 입력한 주소로 실물 교구재 일괄 배송, 신청자 메일로 미디어 자료 발송\n\n○ 참여 비용 : 무료(만족도 조사 필참)\n\n○ 권장 교육 운영 방법 : 활동지와 미디어 자료를 활용한 학급 자율 운영\n\n○ 권장 활용 기한: 수령시 ~ 2026. 12. 11.(금)까지\n\n○ 교육장소 : 비대면/ 자율 학습형(각 학교 및 단체 개별 운영) \n\n○ 세부교육내용(45분 기준) \n\n학습단계 \n교수 &middot; 학습활동 \n소요시간 \n\n도입 \n&bull; 주의사항 및 활동 내용 소개 \n5 분 \n\n전개 \n&bull; G밸리산업박물관 소장품을 통해 라디오의 원리부터 최초의 라디오에 대해 알아보기 \n\n&bull; 나만의 라디오 만들기 체험 \n35 분 \n\n정리 \n&bull; 만족도 조사 및 자리 마무리 \n5 분 \n\n○ 학습 자료 이미지 \n\n활동지 \n만들기 활동 결과물 예시 \n\n&copy; 본 모집 공고에 사용된 개별 이미지의 전부 또는 일부를 이용하려면 반드시 G밸리산업박물관의 서면동의를 받아야합니다. \n\n■ 모집안내\n\n○ 모집 인원: 선착순 6학급 모집 (학급당…"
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
    "primaryCategory": "craftMaking",
    "categoryNames": [
      "craftMaking"
    ],
    "originalCategoryNames": [
      "자연/과학"
    ],
    "longitude": 127.072350210885,
    "latitude": 37.6578302271754,
    "imageUrl": "https://yeyak.seoul.go.kr/web/common/file/FileDown.do?file_id=1770870223882IXJIQFR1P4HAH6PXYGF70HNEP",
    "officialUrl": "https://yeyak.seoul.go.kr/web/reservation/selectReservView.do?rsv_svc_id=S260212132121367460",
    "programCount": 3,
    "programs": [
      {
        "serviceId": "S260304142450129100",
        "title": "(토)전시로 이어지는 수학공방",
        "originalCategory": "자연/과학",
        "category": "craftMaking",
        "statusText": "접수중",
        "paidType": "무료",
        "targetText": "청소년",
        "audienceTags": [
          "children",
          "teen"
        ],
        "receptionStartAt": "2026-03-04T00:00:00",
        "receptionEndAt": "2026-12-17T00:00:00",
        "useStartAt": "2026-03-04T00:00:00",
        "useEndAt": "2026-12-31T00:00:00",
        "serviceUrl": "https://yeyak.seoul.go.kr/web/reservation/selectReservView.do?rsv_svc_id=S260304142450129100",
        "imageUrl": "https://yeyak.seoul.go.kr/web/common/file/FileDown.do?file_id=1774334990509ZQP0UWL4B0047M4CE1VTY4XYB",
        "telephone": "02-2116-2182",
        "detailText": "1. 공공시설 예약서비스 이용시 필수 준수사항\n모든 서비스의 이용은 담당 기관의 규정에 따릅니다. 각 시설의 규정 및 허가조건을 반드시 준수하여야 합니다.\n각 관리기관의 시설물과 부대시설을 이용함에 있어 담당자들과 협의 후 사용합니다.\n각 관리기관의 사고 발생시 서울시청에서는 어떠한 책임도 지지않습니다.\n시설이용료 납부는 각 관리기관에서 규정에 준 합니다.\n본 사이트와 각 관리기관의 규정을 위반할시에는 시설이용 취소 및 시설이용 불허의 조치를 취할 수 있습니다.\n접수시간을 기준으로 브라우저에서 새로고침을 하면 변경된 정보를 볼 수 있습니다.\n2. 시설예약\n비회원일 경우에는 실명 확인을 통하여 사용하실 수 있으며 서울시 통합 회원에 가입 하시게 되면 서울시에서 제공하는 다양하고 많은 혜택을 받으실 수 있습니다.\n3. 상세내용\n\n예약은 \" 노원수학문화관 홈페이지 \" 에서만 진행 하고 있습니다.( ※서울시공공예약 사이트에서 예약 불가 ※) \n\n---- 접수하러 가기 ----- \n\n==================================================================================================================================\n\n[모집] 전시로 이어지는 수학공방: 왜곡된 그림의 비밀_아나모르포시스 \n\n\"착시를 넘어 예술로, 숨겨진 그림을 찾아라!\" 직접 만든 아나모르포시스 작품으로 왜곡과 투영의 원리를 배우고, \n\n전시물 해설까지 함께하는 오감 만족 체험 프로그램에 여러분을 초대합니다. \n\n■ 교육 일정 \n\n▶ 일시 : 2026년 4/4(토), 4/11(토), 5/23(토), 5/30(토) ㅣ 1일 총 2회 운영(1부. 14:30~15:10(40분), 2부. 15:30 ~ 16:10 (40분) \n\n▶ 장소 : 노원수학문화관 3층 연구공작실 \n\n■ 모집 안내 \n\n▶ 대상 : 초등학교 2학년 이상 (선착순 6명) \n\n▶ 비용 : 재료비 무료(단, 노원수학문화관 입장료 별도 발생: 노원구 주민 무료 / 타구 주민 유료) \n\n■ 프로그램 내용 \n\n[체험] 아나모르포시스 그림 그리기(왜상화법의 원리 이해) \n\n[전시] 아나모르포시스 관련 전시물 전문 해설 \n\n■ 신청 안내 \n\n▶ 신청기간 : 2026. 3. 19.(목) 오전 10:00 ~ 선착순 마감 (프로그램 운영 일자별 2주전 목요일에 예약창이 열립니다.) \n\n▶ 신청방법 : 노원수학문화관 홈페이지 접속 >> [신청&middot;예약] 메뉴 >> 개인 프로그램 \n\n▶ 대기접수 : 정원 마감 시 대기자로 등록 가능하며, 결원 발생 시 순차 연락드립니다. \n\n4. 주의사항\n\n■ 유의 사항 \n\n▶ 사전 예약 후 무단 불참 시 향후 프로그램 참여에 제한이 있을 수 있습니다. \n\n▶ 프로그램 운영 중 사진 촬영이 진행될 수 있으며, 촬영된 사진은 노원수학문화관 홍보 및 프로그램 안내 자료 등에 활용될 수 있습니다. \n\n▶ 프로그램 내용 및 일정은 운영 상황에 따라 변경될 수 있습니다.\n\n▶ 교육비는 무료이지만 입장료를 별도 발생합니다. (노원구민 입장료 면제)"
      },
      {
        "serviceId": "S261204162936277102",
        "title": "[12/10(목) 11:00] 어른들을 위한 수학공방",
        "originalCategory": "자연/과학",
        "category": "craftMaking",
        "statusText": "접수중",
        "paidType": "무료",
        "targetText": "성인",
        "audienceTags": [
          "adult",
          "senior"
        ],
        "receptionStartAt": "2026-12-04T00:00:00",
        "receptionEndAt": "2026-12-08T17:00:00",
        "useStartAt": "2026-12-04T00:00:00",
        "useEndAt": "2026-12-10T00:00:00",
        "serviceUrl": "https://yeyak.seoul.go.kr/web/reservation/selectReservView.do?rsv_svc_id=S261204162936277102",
        "imageUrl": "https://yeyak.seoul.go.kr/web/common/file/FileDown.do?file_id=17963698729985DI54CP50ASGPPIKSER7OGD44",
        "telephone": "02-2116-2182",
        "detailText": "1. 공공시설 예약서비스 이용시 필수 준수사항\n모든 서비스의 이용은 담당 기관의 규정에 따릅니다. 각 시설의 규정 및 허가조건을 반드시 준수하여야 합니다.\n각 관리기관의 시설물과 부대시설을 이용함에 있어 담당자들과 협의 후 사용합니다.\n각 관리기관의 사고 발생시 서울시청에서는 어떠한 책임도 지지않습니다.\n시설이용료 납부는 각 관리기관에서 규정에 준 합니다.\n본 사이트와 각 관리기관의 규정을 위반할시에는 시설이용 취소 및 시설이용 불허의 조치를 취할 수 있습니다.\n접수시간을 기준으로 브라우저에서 새로고침을 하면 변경된 정보를 볼 수 있습니다.\n2. 시설예약\n비회원일 경우에는 실명 확인을 통하여 사용하실 수 있으며 서울시 통합 회원에 가입 하시게 되면 서울시에서 제공하는 다양하고 많은 혜택을 받으실 수 있습니다.\n3. 상세내용\n\n예약은 \" 노원수학문화관 홈페이지 \" 에서만 진행 하고 있습니다.( ※서울시공공예약 사이트에서 예약 불가 ※) \n\n---- 접수하러 가기 ----- \n\n================================================================================================================================== \n\n교육 안내 \n\n\"보드게임으로 즐기는 수학적 사고와 소통 \" \n\n덤블링 몽키와 블로커스를 함께 즐기며 관찰, 공간지각, 전략적 사고를 자연스럽게 경험해 보는 성인&middot;시니어 대상 수학공방입다. \n\n게임의 규칙을 이해하고, 다음 상황을 예상하며 자신만의 전략을 세워보는 과정 속에서 수학적 사고의 즐거움을 발견해보세요. \n\n함께 보고, 생각하고, 선택하며 다른 참여자와 소통하는 즐거움도 경험할 수 있습니다. \n\n■ 교육 일정 \n\n▶ 일시 : 2026. 12. 10.(목) ㅣ 11:00 ~ 12:30 (90분) \n\n▶ 장소 : 노원수학문화관 4층 다목적실 \n\n■ 모집 안내 \n\n▶ 대상 : 성인 (시니어) \n\n▶ 비용 : 재료비 무료(단, 노원수학문화관 입장료 별도: 노원구 주민 무료/타구 주민 유료) \n\n■ 프로그램 내용 \n\n[텀블링 몽키] 색을 구분하고 원숭이의 위치를 관찰하며, 어떤 나뭇가지를 빼야 원숭이가 적게 떨어질지 예상해보는 활동 \n\n[블로커스] 다양한 폴리오미노 조각의 모양을 살펴보고, 도형을 회전하거나 뒤집어 보며 공간을 파악하고 다음 수를 생각해보는 전략 활동 \n\n[수학] 도형, 공간지각, 수 세기, 관찰, 예측, 전략 등 보드게임 속에 숨어 있는 수학적 사고 경험하기 \n\n■ 신청 안내 \n\n▶ 신청기간 : 2026.11.26.(목) 오전 10:00 ~ 선착순 마감 \n\n▶ 신청방법 : 노원수학문화관 홈페이지 접속>>[신청 &middot;예약] 메뉴>>개인프로그램 \n\n▶ 대기접수 : 정원 마감 시 대기자로 등록 가능하며, 결원 발생 시 순차 연락드립니다. \n\n4. 주의사항\n\n■ 유의 사항 \n\n▶ 사전 예약 후 무단 불참 시 향후 프로그램 참여에 제한이 있을 수 있습니다. \n\n▶ 프로그램 운영 중 사진 촬영이 진행될 수 있으며, 촬영된 사진은 노원수학문화관 홍보 및 프로그램 안내 자료 등에 활용될 수 있습니다. \n\n▶ 프로그램 내용 및 일정은 운영 상황에 따라 변경될 수 있습니다.\n\n▶ 교육비는 무료이지만 입장료를 별도 발생합니다. (노원구민 입장료 면제)"
      },
      {
        "serviceId": "S260212132121367460",
        "title": "[2026 노원수학문화관] 유아창의체험 단체 예약",
        "originalCategory": "자연/과학",
        "category": "craftMaking",
        "statusText": "예약마감",
        "paidType": "무료",
        "targetText": "유아",
        "audienceTags": [
          "children"
        ],
        "receptionStartAt": "2026-02-24T10:00:00",
        "receptionEndAt": "2026-12-23T10:00:00",
        "useStartAt": "2026-02-12T00:00:00",
        "useEndAt": "2026-12-31T00:00:00",
        "serviceUrl": "https://yeyak.seoul.go.kr/web/reservation/selectReservView.do?rsv_svc_id=S260212132121367460",
        "imageUrl": "https://yeyak.seoul.go.kr/web/common/file/FileDown.do?file_id=1770870223882IXJIQFR1P4HAH6PXYGF70HNEP",
        "telephone": "02-2116-2180",
        "detailText": "1. 공공시설 예약서비스 이용시 필수 준수사항\n모든 서비스의 이용은 담당 기관의 규정에 따릅니다. 각 시설의 규정 및 허가조건을 반드시 준수하여야 합니다.\n각 관리기관의 시설물과 부대시설을 이용함에 있어 담당자들과 협의 후 사용합니다.\n각 관리기관의 사고 발생시 서울시청에서는 어떠한 책임도 지지않습니다.\n시설이용료 납부는 각 관리기관에서 규정에 준 합니다.\n본 사이트와 각 관리기관의 규정을 위반할시에는 시설이용 취소 및 시설이용 불허의 조치를 취할 수 있습니다.\n접수시간을 기준으로 브라우저에서 새로고침을 하면 변경된 정보를 볼 수 있습니다.\n2. 시설예약\n비회원일 경우에는 실명 확인을 통하여 사용하실 수 있으며 서울시 통합 회원에 가입 하시게 되면 서울시에서 제공하는 다양하고 많은 혜택을 받으실 수 있습니다.\n3. 상세내용\n현재 예약은 < 노원수학문화관 홈페이지>에서만 진행 하고 있습니다. \n\n---- 접수하러 가기----- \n\n서울시 공공예약 사이트에서 예약 불가 .\n\n<2026.12월 2일 예약창은 절대 예약하지 마세요!) \n\n​​​​​​ \n\n< 2026년 상반기 >\n\n유아창의체험 프로그램 예약 \n\n■ 유아창의체험 프로그램은 동일 날짜에 수학놀이터와 함께 이용하실 수 없습니다. \n\n◈ 유아창의체험 프로그램 안내 ◈ \n\n○ 대 상 : 유치원 어린이집 7세 (교육기관단체) \n\n○ 이용기간 : 2026년 04월 01일 ~ 2026년 12월 31일 \n\n○ 이용 시간 : 매주 수요일 오전 10시 ~ 12시 (주1회) \n\n*유아창의체험수업(40분)후 2,3층 전시관 관람 및 수학도서관 자유이용 프로그램 \n\n○ 수업내용 \n\n- 4D프레임 도형만들기 \n\n- 비누막 관찰 체험 \n\n- 활동지 \n\n(가정 연계 활동이 가능하도록 도형과 활동지를 가정으로 배부해드립니다.) \n\n유아창의체험 수업 - 3층 연구공작실 \nMTB자석블럭 및 다양한 교구 - 3층 \n\n수학 도서 자료실 - 2층 \n수학 플레이존 - 2층 \n\n﻿﻿﻿ ※ 현장 도착 시, 담당자의 안내에 따라 입장해 주시기 바랍니다. \n※ 유아창의체험수업 후 수학관 내 다른 전시관은 자유 관람 입니다. \n※ 매주 월요일은 휴관일 입니다 \n\n○ 정원 : 최소 12 ~ 25명 \n\n※ 25명 초과 시 담당자와 사전 통화 바랍니다. \n\n○ 비용 : 무료 \n\n○ 주차안내 \n12인승 이상 대형버스는 주차가 불가하오니, 인근 대기 후 픽업 부탁드립니다. \n주차장이 협소하므로, 12인승 승합차 및 미니버스는 공간 있을 시 주차 가능합니다. \n\n○ 문의번호 \n02-2116-2180 \n\n-------------- -------------- ------------------- --------------------------------------- \n\n&darr;&darr;유의사항 확인 필수&darr;&darr; \n\n■ 예약관련 유의사항 \n\n- 유아창의체험 프로그램 은 동일 날짜 에 수학놀이터와 함께 예약하실 수 없습니다.\n\n- 7세 연령만 가능한 수업입니다. \n\n- 희망하시는 날짜에 예약하시고 취소는 일주일 전까지 담당자와 유선 으로만 가능 \n\n- 1인(ID)로 다른 날짜 예약 가능 합니다. ( 꼭 이용 가능 일에 예약 ) \n※ 취소가 전화로만 가능하므로 신중한 예약 부탁드립니다. \n\n- 이용 예정일 기준 일주일 전까지 예약 필수 \n\n- 신청 완료한 기관은 안내 문자로 통보 \n- 예약 후 무단 불참 2회/ 당일 취소 2회 경우 다음 예약 취소 \n※ 더 많은 기관이 시설을 이용할 수 있도록 너른 양해 부탁드립니다. \n\n■ 유아창의체험 프로그램 이용시 유의사항 \n\n- 유아창의체험과 전시관 관람 이용을 위해 반드시 교사(최소2명 이상) 동반 필수 입니다.…"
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
      "craftMaking"
    ],
    "originalCategoryNames": [
      "자연/과학"
    ],
    "longitude": 127.08065,
    "latitude": 37.65547,
    "imageUrl": "https://yeyak.seoul.go.kr/web/common/file/FileDown.do?file_id=17928057587731MUV2SV7M2R55HZMKXGT7KFSE",
    "officialUrl": "https://yeyak.seoul.go.kr/web/reservation/selectReservView.do?rsv_svc_id=S261024103358770720",
    "programCount": 1,
    "programs": [
      {
        "serviceId": "S261024103358770720",
        "title": "(토,일) 12월 불암산나비정원 곤충아카데미 -장수풍뎅이 표본교실-",
        "originalCategory": "자연/과학",
        "category": "craftMaking",
        "statusText": "접수중",
        "paidType": "유료",
        "targetText": "초등학생",
        "audienceTags": [
          "children",
          "family"
        ],
        "receptionStartAt": "2026-11-02T09:00:00",
        "receptionEndAt": "2026-12-26T23:55:00",
        "useStartAt": "2026-11-02T00:00:00",
        "useEndAt": "2026-12-27T00:00:00",
        "serviceUrl": "https://yeyak.seoul.go.kr/web/reservation/selectReservView.do?rsv_svc_id=S261024103358770720",
        "imageUrl": "https://yeyak.seoul.go.kr/web/common/file/FileDown.do?file_id=17928057587731MUV2SV7M2R55HZMKXGT7KFSE",
        "telephone": "02-2116-0558",
        "detailText": "1. 공공시설 예약서비스 이용시 필수 준수사항\n모든 서비스의 이용은 담당 기관의 규정에 따릅니다. 각 시설의 규정 및 허가조건을 반드시 준수하여야 합니다.\n각 관리기관의 시설물과 부대시설을 이용함에 있어 담당자들과 협의 후 사용합니다.\n각 관리기관의 사고 발생시 서울시청에서는 어떠한 책임도 지지않습니다.\n시설이용료 납부는 각 관리기관에서 규정에 준 합니다.\n본 사이트와 각 관리기관의 규정을 위반할시에는 시설이용 취소 및 시설이용 불허의 조치를 취할 수 있습니다.\n접수시간을 기준으로 브라우저에서 새로고침을 하면 변경된 정보를 볼 수 있습니다.\n2. 시설예약\n비회원일 경우에는 실명 확인을 통하여 사용하실 수 있으며 서울시 통합 회원에 가입 하시게 되면 서울시에서 제공하는 다양하고 많은 혜택을 받으실 수 있습니다.\n3. 상세내용\n\n1 \n\n곤충아카데미 \n\n❑ 기 간 : 2026년 12월 5일 ~ 2026년 12월 27일 매주 토,일요일 \n\n❑ 운영시간 : 14:00 ~ 15:00 (1회차) \n\n❑ 장 소 : 불암산나비정원 2층 프로그램실 \n\n❑ 대 상 : 초등학생 \n\n※ 초등학교 재학생만 신청 가능하며, 미취학 형제&middot;자매의 동반 및 수강은 어렵습니다. \n\n❑ 교 육 비 : 5,000원/인 \n\n※ 참가자만 예약, 동행자, 인솔자 참여불가 (인솔자 또는 부모님 결제하지 마세요.) \n\n❑ 참가신청 : 서울시공공서비스예약 개시 후 선착순 \n\n인터넷 예약시 신용카드 선결제 후 예약완료 ( 현장접수 불가) \n\n예약취소 및 환불 : 교육 1일전까지 가능 (교육당일 취소 및 환불불가) \n\n❑ 세부내용 \n\n- 장수풍뎅이 표본 만들기 ( 오각뿔장수풍뎅이 ) \n\n❑ 문의전화 02-2116-0558~9 (곤충아카데미 문의) \n\n4. 주의사항\n❑ 교육 시작 10분 전까지 나비정원 2층 프로그램실로 모여주세요.\n\n❑ 주차장이 협소하오니 가급적 대중교통 이용을 권장합니다."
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
    "primaryCategory": "natureEnvironment",
    "categoryNames": [
      "craftMaking",
      "natureEnvironment",
      "scienceDigital"
    ],
    "originalCategoryNames": [
      "자연/과학"
    ],
    "longitude": 127.0774368397,
    "latitude": 37.6419955555,
    "imageUrl": "https://yeyak.seoul.go.kr/web/common/file/FileDown.do?file_id=17888555685320BHA8SO2R93XAWGYG0WC0RLU4",
    "officialUrl": "https://yeyak.seoul.go.kr/web/reservation/selectReservView.do?rsv_svc_id=S260908110510933550",
    "programCount": 5,
    "programs": [
      {
        "serviceId": "S260423100150413637",
        "title": "2026년 성인을 위한 은근히 밀도있는 과학교실 '은밀한 사이언스'",
        "originalCategory": "자연/과학",
        "category": "natureEnvironment",
        "statusText": "접수중",
        "paidType": "유료",
        "targetText": "성인(만 19세 이상 성인)",
        "audienceTags": [
          "adult"
        ],
        "receptionStartAt": "2026-04-28T10:00:00",
        "receptionEndAt": "2026-12-13T09:00:00",
        "useStartAt": "2026-04-23T00:00:00",
        "useEndAt": "2026-12-13T00:00:00",
        "serviceUrl": "https://yeyak.seoul.go.kr/web/reservation/selectReservView.do?rsv_svc_id=S260423100150413637",
        "imageUrl": "https://yeyak.seoul.go.kr/web/common/file/FileDown.do?file_id=1776906369545I15ZQ71C6BEOPNI1NXQBV9RXH",
        "telephone": "02-970-4581",
        "detailText": "1. 공공시설 예약서비스 이용시 필수 준수사항\n모든 서비스의 이용은 담당 기관의 규정에 따릅니다. 각 시설의 규정 및 허가조건을 반드시 준수하여야 합니다.\n각 관리기관의 시설물과 부대시설을 이용함에 있어 담당자들과 협의 후 사용합니다.\n각 관리기관의 사고 발생시 서울시청에서는 어떠한 책임도 지지않습니다.\n시설이용료 납부는 각 관리기관에서 규정에 준 합니다.\n본 사이트와 각 관리기관의 규정을 위반할시에는 시설이용 취소 및 시설이용 불허의 조치를 취할 수 있습니다.\n접수시간을 기준으로 브라우저에서 새로고침을 하면 변경된 정보를 볼 수 있습니다.\n2. 시설예약\n비회원일 경우에는 실명 확인을 통하여 사용하실 수 있으며 서울시 통합 회원에 가입 하시게 되면 서울시에서 제공하는 다양하고 많은 혜택을 받으실 수 있습니다.\n3. 상세내용\n\n2026년 성인 을 위한 은 근히 밀 도있는 과학교실 '은밀한 사이언스' \n\n책, 유튜브가 아닌 실험실에서 만나는 과학!\n\n이론에 더해 실험까지!\n\n더 많은 과학을 배울 수 있는 밀도 있는 과학 교실 \n\n서울시립과학관의 성인대상 과학 실험 프로그램\n\n은밀한 사이언스! \n\n*날짜/시간별 운영하는 교육이 다르니 \n\n교육명 확인 필수! \n\n<은밀한 사이언스 시간표>\n\n📅 접수기간 : 4월 28일 10:00~ \n\n👥 대상 : 성인 20명\n\n('8.23/수질 환경 분석', '9.6/함께 해 볼래?' 프로그램은 16명 정원) \n\n* 본 수업은 성인대상 수업으로 신청자의 연령이 맞지 않을 시 참여 불가 합니다. \n\n💸 수강료 : 1인당 10,000원 \n\n🏡 운영장소 : 서울시립과학관 교육실, 3층 스타홀 \n\n📞 문의 : 02-970-4581 \n\n4. 주의사항\n※ 날짜/시간별 운영하는 교육이 다르니 교육명 확인을 꼭 해주시기 바랍니다. \n\n※ 성인대상 프로그램 입니다. 신청자의 연령이 맞지 않을 시 수업 참여 불가합니다."
      },
      {
        "serviceId": "S261203103220195107",
        "title": "[2027 겨울방학 교육 프로그램] 겨울방학 특강",
        "originalCategory": "자연/과학",
        "category": "craftMaking",
        "statusText": "안내중",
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
        "detailText": "1. 공공시설 예약서비스 이용시 필수 준수사항\n모든 서비스의 이용은 담당 기관의 규정에 따릅니다. 각 시설의 규정 및 허가조건을 반드시 준수하여야 합니다.\n각 관리기관의 시설물과 부대시설을 이용함에 있어 담당자들과 협의 후 사용합니다.\n각 관리기관의 사고 발생시 서울시청에서는 어떠한 책임도 지지않습니다.\n시설이용료 납부는 각 관리기관에서 규정에 준 합니다.\n본 사이트와 각 관리기관의 규정을 위반할시에는 시설이용 취소 및 시설이용 불허의 조치를 취할 수 있습니다.\n접수시간을 기준으로 브라우저에서 새로고침을 하면 변경된 정보를 볼 수 있습니다.\n2. 시설예약\n비회원일 경우에는 실명 확인을 통하여 사용하실 수 있으며 서울시 통합 회원에 가입 하시게 되면 서울시에서 제공하는 다양하고 많은 혜택을 받으실 수 있습니다.\n3. 상세내용\n\n모집대상을 꼭 확인하시고, 모집 요강에 맞게 신청 당부드립니다.\n\n- 청소년대상 : 중1 이상 \n\n* 모집대상에 맞지 않을 시 자동 신청 취소 될 수 있습니다. \n\n🌊 2027 겨울방학 🌊\n\n과학관에서 즐기는 알찬 과학특강! 🏖️ \n\n서울시립과학관에서는 겨울방학을 맞이하여 중학생들을 위해 다채로운 실험교육을 준비했습니다. \n\n🔬 직접 실험하고\n\n💡 원리를 탐구하며\n\n🚀 과학과 한 걸음 더 가까워지는 시간!\n\n심도 있는 물리/화학/생명과학/지구과학 실험교육을 통해 과학과 한발 더 가까워져 보세요 ✨\n\n-일정-\n\n1/12(화) ~ 1/22(금), 10:00 / 14:00\n\n*월요일은 휴관일로 수업이 진행되지 않습니다.\n\n-대상-\n\n예비중1 ~ 중3학년\n\n-인원-\n\n수업별 선착순 20명\n\n-신청방법-\n\n서울시 공공예약\n\n예약일정 \n\n1차 : 12/10(목) 오전 10시 부터 시작\n\n2차 : 12/22(화) 오전 10시 부터 시작\n\n(⏰ 선착순 접수이므로 조기 마감될 수 있습니다.⏰)\n\n-비용-\n\n수업별 10,000원/1인\n\n-장소-\n\n서울시립과학관 2~4교육실\n\n(2,3교육실 3층 / 4교육실 1층)\n\n-문의-\n\n02-970-4581\n\n유의사항 및 안내 📢\n\n1) 본 프로그램은 청소년 대상 강좌로, 중학생(예비중1~중3학년) 학년에 맞는 학생만 참여 가능합니다.\n\n2) 각 강좌별 교육실의 위치가 다르니 강의 시작 전 반드시 확인 후 입실 바랍니다.\n\n3) 수업명이 같으면 내용도 동일합니다. 원하는 일정에 맞춰서 신청하세요!\n\n4) 수업 시작 5분 전까지 꼭 입장 바랍니다. 4. 주의사항\n※ 수업 시작 5분 전까지 꼭 입장 바랍니다.\n\n※ 대상의 연령(학년)이 맞지 않을 시 참여가 불가합니다.\n\n※ 수업명이 같으면 내용도 동일합니다. 원하는 일정에 맞춰서 신청하세요!"
      },
      {
        "serviceId": "S260109173146791496",
        "title": "2026 서울시립과학관 고교탐구교실 (단체교육)",
        "originalCategory": "자연/과학",
        "category": "natureEnvironment",
        "statusText": "접수종료",
        "paidType": "유료",
        "targetText": "제한없음",
        "audienceTags": [
          "unspecified"
        ],
        "receptionStartAt": "2026-02-23T10:00:00",
        "receptionEndAt": "2026-11-01T23:55:00",
        "useStartAt": "2026-01-10T00:00:00",
        "useEndAt": "2026-12-31T00:00:00",
        "serviceUrl": "https://yeyak.seoul.go.kr/web/reservation/selectReservView.do?rsv_svc_id=S260109173146791496",
        "imageUrl": "https://yeyak.seoul.go.kr/web/common/file/FileDown.do?file_id=1768271359489WA5S095FG6Z87ALNUYUVOIIMP",
        "telephone": "02-970-4558",
        "detailText": "1. 공공시설 예약서비스 이용시 필수 준수사항\n모든 서비스의 이용은 담당 기관의 규정에 따릅니다. 각 시설의 규정 및 허가조건을 반드시 준수하여야 합니다.\n각 관리기관의 시설물과 부대시설을 이용함에 있어 담당자들과 협의 후 사용합니다.\n각 관리기관의 사고 발생시 서울시청에서는 어떠한 책임도 지지않습니다.\n시설이용료 납부는 각 관리기관에서 규정에 준 합니다.\n본 사이트와 각 관리기관의 규정을 위반할시에는 시설이용 취소 및 시설이용 불허의 조치를 취할 수 있습니다.\n접수시간을 기준으로 브라우저에서 새로고침을 하면 변경된 정보를 볼 수 있습니다.\n2. 시설예약\n비회원일 경우에는 실명 확인을 통하여 사용하실 수 있으며 서울시 통합 회원에 가입 하시게 되면 서울시에서 제공하는 다양하고 많은 혜택을 받으실 수 있습니다.\n3. 상세내용\n2026 고교탐구교실(고등학교 단체) \n과학탐구역량을 겸비한 미래과학 인재양성을 위해\n\n기초과학의 깊이 있는 내용과 첨단기자재를 활용한 실험 실습으로 구성된 교육 프로그램\n\n강좌별 소개 바로가기 \n\n일정표 바로가기 *일정은 과학관 내부 사정에 따라 변동될 수 있습니다.\n\n1. 교육안내 \n\n1)대 상: 고등학교 단체(10~20명)\n\n2)비 용: 1강좌 당 40만원\n\n3)기 간: 목요일 18~20시, 토요일 10~12시\n\n4)장 소: 서울시립과학관 1~4교육실\n\n※주의사항 \n\n- 학교 당 학기 별 최대 4과목까지 신청 가능 \n\n-일정에 따른 강좌명 확인 필수 (일정표 바로가기) \n\n-교육 인원은 최소 10명, 최대 20명으로 정원 준수\n\n-인솔교사 동행 필수 및 교육시간 엄수(교육 시작 10분 전 입실 완료)\n\n2. 접수 및 결제 방법 \n\n1)접수기간: \n\n- 서울시 소재 학교 접수: 2026. 2. 23.(월)~\n\n- 전국 학교 접수: 2026. 3. 9.(월)~\n\n2)접수방법\n\n①서울시 공공서비스예약 선착순 접수\n\n②담당자 통화 후 확정(☎02-970-4558)\n\n③공문발송(학교->과학관): 학교 내부 결재 후 전자공문 발송 또는 메일 발송(***@**.**)\n\n*공문 발송 시 '서울특별시립과학관' 수신자 설정\n\n*수업일 기준 4주 전까지만 예약이 가능합니다. \n\n④예약완료\n\n3)결제방법 (택1) : 수업 전 결제 완료\n\n①공공서비스예약 온라인 카드 결제\n\n②공공서비스예약 온라인 계좌이체\n\n*부득이할 경우 당일 현장 카드결제\n\n*결제 관련 서류가 필요하시면 상담 시 '결제요청공문' 발송을 말씀해주세요.\n\n4. 주의사항\n※주의사항 \n\n- 학교 당 학기 별 최대 4과목까지 신청 가능 \n\n-일정에 따른 강좌명 확인 필수 (일정표 바로가기) \n\n-교육 인원은 최소 10명, 최대 20명으로 정원 준수\n\n-인솔교사 동행 필수 및 교육시간 엄수(교육 시작 10분 전 입실 완료)"
      },
      {
        "serviceId": "S260908110510933550",
        "title": "2026년 하반기 가족 과학 실험교실 '과학에 물들다' (11/29 ~ 12/20)",
        "originalCategory": "자연/과학",
        "category": "scienceDigital",
        "statusText": "예약마감",
        "paidType": "유료",
        "targetText": "성인(보호자), 초등학생(초등학교 4학년 이상)",
        "audienceTags": [
          "children",
          "adult",
          "family"
        ],
        "receptionStartAt": "2026-11-03T10:00:00",
        "receptionEndAt": "2026-12-17T23:59:00",
        "useStartAt": "2026-10-27T00:00:00",
        "useEndAt": "2026-12-20T00:00:00",
        "serviceUrl": "https://yeyak.seoul.go.kr/web/reservation/selectReservView.do?rsv_svc_id=S260908110510933550",
        "imageUrl": "https://yeyak.seoul.go.kr/web/common/file/FileDown.do?file_id=17888555685320BHA8SO2R93XAWGYG0WC0RLU4",
        "telephone": "02-970-4581",
        "detailText": "1. 공공시설 예약서비스 이용시 필수 준수사항\n모든 서비스의 이용은 담당 기관의 규정에 따릅니다. 각 시설의 규정 및 허가조건을 반드시 준수하여야 합니다.\n각 관리기관의 시설물과 부대시설을 이용함에 있어 담당자들과 협의 후 사용합니다.\n각 관리기관의 사고 발생시 서울시청에서는 어떠한 책임도 지지않습니다.\n시설이용료 납부는 각 관리기관에서 규정에 준 합니다.\n본 사이트와 각 관리기관의 규정을 위반할시에는 시설이용 취소 및 시설이용 불허의 조치를 취할 수 있습니다.\n접수시간을 기준으로 브라우저에서 새로고침을 하면 변경된 정보를 볼 수 있습니다.\n2. 시설예약\n비회원일 경우에는 실명 확인을 통하여 사용하실 수 있으며 서울시 통합 회원에 가입 하시게 되면 서울시에서 제공하는 다양하고 많은 혜택을 받으실 수 있습니다.\n3. 상세내용\n\n2026년 하반기 가족과 함께 하는 '과학에 물들다' \n\n부모님과 자녀가 함께\n\n재미있는 과학실험을 배워보는\n\n서울시립과학관의 가족 과학 프로그램 \n\n과학에 물들다! \n\n*날짜/시간별 운영하는 교육이 다르니 \n\n교육명 확인 필수! \n\n<하반기 과학에 물들다 시간표> \n\n📅 접수기간 : 11월 3일 10:00~ \n\n👥 대상 : 성인(보호자) 및 초등학교 4학년 이상 \n\n* 본 수업은 성인 및 초등학교 4학년 이상 수업으로 신청자의 연령이 맞지 않을 시 참여 불가 합니다. \n\n💸 수강료 : 1인당 10,000원 \n\n🏡 운영장소 : 서울시립과학관 3층 교육실 \n\n📞 문의 : 02-970-4581 \n\n4. 주의사항\n※ 날짜/시간별 운영하는 교육이 다르니 교육명 확인을 꼭 해주시기 바랍니다. \n\n※ 성인 및 초등학교 4학년 이상 대상 프로그램 입니다. 신청자의 연령이 맞지 않을 시 수업 참여 불가합니다. \n\n* 예약 시 보호자와 학생을 포함한 최소 2명 이상 신청해야 하기 때문에 신청수가 한 명만 남았을 경우 예약이 불가능합니다.\n\n* 총 모집수가 40으로 표기된 날은 수업이 두 번 진행 되는 날 입니다. 각 회차의 수업에서 19명씩 예약 했을 때 신청수가 38으로 표기 되므로 신청수가 두 명이 비어 있더라도 예약이 불가능합니다."
      },
      {
        "serviceId": "S261105153845444326",
        "title": "과학교양 진로북토크: 과학 공학과 애니메이션을 연결하다",
        "originalCategory": "자연/과학",
        "category": "natureEnvironment",
        "statusText": "예약마감",
        "paidType": "무료",
        "targetText": "제한없음(이공계 진학을 꿈꾸는 청소년 및 과학을 좋아하는 누구나)",
        "audienceTags": [
          "all",
          "teen"
        ],
        "receptionStartAt": "2026-11-08T10:00:00",
        "receptionEndAt": "2026-12-19T17:00:00",
        "useStartAt": "2026-11-08T00:00:00",
        "useEndAt": "2026-12-20T00:00:00",
        "serviceUrl": "https://yeyak.seoul.go.kr/web/reservation/selectReservView.do?rsv_svc_id=S261105153845444326",
        "imageUrl": "https://yeyak.seoul.go.kr/web/common/file/FileDown.do?file_id=1794026002773MT8E8IPBL5CRKPPAU443WGTVF",
        "telephone": "02-970-4581",
        "detailText": "1. 공공시설 예약서비스 이용시 필수 준수사항\n모든 서비스의 이용은 담당 기관의 규정에 따릅니다. 각 시설의 규정 및 허가조건을 반드시 준수하여야 합니다.\n각 관리기관의 시설물과 부대시설을 이용함에 있어 담당자들과 협의 후 사용합니다.\n각 관리기관의 사고 발생시 서울시청에서는 어떠한 책임도 지지않습니다.\n시설이용료 납부는 각 관리기관에서 규정에 준 합니다.\n본 사이트와 각 관리기관의 규정을 위반할시에는 시설이용 취소 및 시설이용 불허의 조치를 취할 수 있습니다.\n접수시간을 기준으로 브라우저에서 새로고침을 하면 변경된 정보를 볼 수 있습니다.\n2. 시설예약\n비회원일 경우에는 실명 확인을 통하여 사용하실 수 있으며 서울시 통합 회원에 가입 하시게 되면 서울시에서 제공하는 다양하고 많은 혜택을 받으실 수 있습니다.\n3. 상세내용\n\nㅇ 프로그램 소개 ㅇ \n\n과학관에서 만나는\n\n과학교양 진로북토크📚 \n\n\"과학이나 공학은 어렵다? 덕후의 호기심으로 그 편견을 깬다!\"\n\n서울시립과학관에 《어쩐지 애니에서 과학이 보인다》 프로페서 오타쿠, 류상진 교수님이 이야기 보따리를 들고 북토크로 찾아왔습니다.\n\n이공계 진학을 꿈꾸는 청소년 및 과학을 좋아하는 누구나 이 책과 함께 공학과 과학의 개념을 기발한 방식으로 알아보고 얘기할 수 있는 기회!\n\n이번 강연에서는 예측불허한 덕후의 호기심이 과학 공학적 탐구로 이어지는 흥미진진한 순간과\n\n어린시절 꿈꾸던 공학자가 되기까지의 진로 고민까지\n\n서울시립과학관에서 그 이야기가 펼쳐집니다.\n\nㅇ 세부일정 ㅇ \n\n- 일시 - \n\n2026년 12월 20일 (일) 15:00 ~\n\n- 장소 - \n\n서울시립과학관 3층 스타홀\n\n- 대상 - \n\n이공계 진학을 꿈꾸는 청소년 및 과학을 좋아하는 누구나\n\n- 비용 - \n\n무료\n\nㅇ 문의 ㅇ \n\n서울시립과학관 02-970-4581 \n\n4. 주의사항"
      }
    ]
  },
  {
    "id": "seoul-education-25fc2f5a",
    "name": "서울청년센터 노원",
    "fullPlaceName": "서울청년센터 노원",
    "operationScope": "insideSeoul",
    "district": "노원구",
    "locationLabel": "서울 노원구",
    "primaryCategory": "craftMaking",
    "categoryNames": [
      "cookingFood",
      "craftMaking"
    ],
    "originalCategoryNames": [
      "청년정보"
    ],
    "longitude": 127.0603153174388,
    "latitude": 37.65381413048446,
    "imageUrl": "https://yeyak.seoul.go.kr/web/common/file/FileDown.do?file_id=1794905045593JE28ZLX4L1S24L2SAUK0AOTXK",
    "officialUrl": "https://yeyak.seoul.go.kr/web/reservation/selectReservView.do?rsv_svc_id=S261117172414215626",
    "programCount": 3,
    "programs": [
      {
        "serviceId": "S261130103557661809",
        "title": "[서울청년센터노원] 12월 어서와 청동이 <우리 지금 만나 일(1)단 만나 -크리스마스 베이킹 편> 참여자 모집",
        "originalCategory": "청년정보",
        "category": "cookingFood",
        "statusText": "접수중",
        "paidType": "무료",
        "targetText": "청년",
        "audienceTags": [
          "all",
          "youth"
        ],
        "receptionStartAt": "2026-11-30T00:00:00",
        "receptionEndAt": "2026-12-08T23:59:00",
        "useStartAt": "2026-11-30T00:00:00",
        "useEndAt": "2026-12-22T00:00:00",
        "serviceUrl": "https://yeyak.seoul.go.kr/web/reservation/selectReservView.do?rsv_svc_id=S261130103557661809",
        "imageUrl": "https://yeyak.seoul.go.kr/web/common/file/FileDown.do?file_id=17960032317547DGEAYEOBFUVCDCWELVPZHMDC",
        "telephone": "",
        "detailText": "1. 공공시설 예약서비스 이용시 필수 준수사항\n모든 서비스의 이용은 담당 기관의 규정에 따릅니다. 각 시설의 규정 및 허가조건을 반드시 준수하여야 합니다.\n각 관리기관의 시설물과 부대시설을 이용함에 있어 담당자들과 협의 후 사용합니다.\n각 관리기관의 사고 발생시 서울시청에서는 어떠한 책임도 지지않습니다.\n시설이용료 납부는 각 관리기관에서 규정에 준 합니다.\n본 사이트와 각 관리기관의 규정을 위반할시에는 시설이용 취소 및 시설이용 불허의 조치를 취할 수 있습니다.\n접수시간을 기준으로 브라우저에서 새로고침을 하면 변경된 정보를 볼 수 있습니다.\n2. 시설예약\n비회원일 경우에는 실명 확인을 통하여 사용하실 수 있으며 서울시 통합 회원에 가입 하시게 되면 서울시에서 제공하는 다양하고 많은 혜택을 받으실 수 있습니다.\n3. 상세내용\n\n12월 어서와 청동이 <우리 지금 만나 일(1)단 만나 -크리스마스 베이킹 편> 참여자 모집 \n\n소복소복 설렘이 쌓이는 12월❄️ 다가오는 크리스마스를 함께 준비해볼까요?🤶\n\n지난번 뜨거운 반응을 얻었던 베이킹 편이 청동이들의 앵콜로 돌아왔습니다~!\n\n12월에는 크리스마스 미니 케이크를 만들며 올 한 해를 달콤하게 마무리해봐요!🎂\n\n🤶진행 일시 \n\n✔ 1회차 : 12월 14일(월) 19:00~21:00\n\n✔ 2회차 : 12월 17일(목) 19:00~21:00\n\n✔ 3회차 : 12월 21일(월) 19:00~21:00\n\n✔ 4회차 : 12월 22일(화) 19:00~21:00\n\n* 회차별 진행 내용 동일, 4회차 중 하루 선택\n\n🤶진행 장소 \n\n- 서울청년센터 노원\n\n🤶모집 기간 \n\n- 11월 30일(월) ~ 12월 8일(화) 23시 59분까지\n\n🤶모집 인원 \n\n- 80명 (회차별 20명 모집)\n\n※추첨으로 참여자를 선정하며, 12월 9일(수)에 개별 문자 안내 예정\n\n🤶모집 대상 \n\n- 서울시 청년(만 19~39세) 누구나 \n\n🤶신청 방법 \n\n- 서울시 공공서비스 예약 사이트 인증 후 신청\n\n🤶문의 \n\n- 소리 매니저 ***\n\n📍안내사항📍 \n\n- 선정 후 참여가 어려우실 경우 다른 청년에게 기회를 드릴 수 있도록 프로그램 3일 전까지 담당 매니저에게 전화주세요. (문자 불가)\n\n※ 주말&middot;공휴일 제외, 센터 운영일(평일) 기준\n\n- 프로그램 시작 2일 전~당일까지 취소하거나, 사전 연락 없이 불참하는 경우 &lsquo;노쇼&rsquo;로 간주됩니다.\n\n- 노쇼 발생 시 3개월간 프로그램 참여가 제한됩니다.\n\n- 프로그램 시작 후 20분 이상 지각 시 참여가 제한됩니다.\n\n4. 주의사항"
      },
      {
        "serviceId": "S261130132830877566",
        "title": "[서울청년센터노원] 12월 청동이 같이서기 튜토리얼 주거편 - 청동이의 취향 가득 살림 공방! 타일 트레이&amp;냄비받침 만들기 참여자 모집",
        "originalCategory": "청년정보",
        "category": "craftMaking",
        "statusText": "접수중",
        "paidType": "무료",
        "targetText": "청년",
        "audienceTags": [
          "all",
          "youth"
        ],
        "receptionStartAt": "2026-11-30T00:00:00",
        "receptionEndAt": "2026-12-10T23:59:00",
        "useStartAt": "2026-11-30T00:00:00",
        "useEndAt": "2026-12-16T00:00:00",
        "serviceUrl": "https://yeyak.seoul.go.kr/web/reservation/selectReservView.do?rsv_svc_id=S261130132830877566",
        "imageUrl": "https://yeyak.seoul.go.kr/web/common/file/FileDown.do?file_id=1796013357798VUN63Y4B7PUDX1NH73JYKWMAV",
        "telephone": "",
        "detailText": "1. 공공시설 예약서비스 이용시 필수 준수사항\n모든 서비스의 이용은 담당 기관의 규정에 따릅니다. 각 시설의 규정 및 허가조건을 반드시 준수하여야 합니다.\n각 관리기관의 시설물과 부대시설을 이용함에 있어 담당자들과 협의 후 사용합니다.\n각 관리기관의 사고 발생시 서울시청에서는 어떠한 책임도 지지않습니다.\n시설이용료 납부는 각 관리기관에서 규정에 준 합니다.\n본 사이트와 각 관리기관의 규정을 위반할시에는 시설이용 취소 및 시설이용 불허의 조치를 취할 수 있습니다.\n접수시간을 기준으로 브라우저에서 새로고침을 하면 변경된 정보를 볼 수 있습니다.\n2. 시설예약\n비회원일 경우에는 실명 확인을 통하여 사용하실 수 있으며 서울시 통합 회원에 가입 하시게 되면 서울시에서 제공하는 다양하고 많은 혜택을 받으실 수 있습니다.\n3. 상세내용\n\n[서울청년센터노원] 12월 청동이 같이서기 튜토리얼 주거편 - 청동이의 취향 가득 살림 공방! 타일 트레이&냄비받침 만들기 참여자 모집 \n\n🧩 12월 청동이 같이서기 튜토리얼\n\n<주거편 - 청동이의 취향 가득 살림 공방! 타일 트레이&냄비받침 만들기> \n\n매일 사용하는 살림살이에도 나만의 취향을 담아보면 어떨까요? ✨\n\n알록달록 타일을 하나씩 골라 나만의 디자인을 완성하고,\n\n세상에 하나뿐인 타일 트레이와 냄비받침을 만들어봐요! 🎨\n\n평범한 일상에 작은 취향을 더하는 시간, 서울청년센터 노원에서 함께해요! 🧡\n\n🏡진행 일시\n\n✔ 1회차: 12월 15일(화) 19:00~21:00\n\n✔ 2회차: 12월 16일(수) 19:00~21:00\n\n* 회차별 진행 내용 동일, 2회차 중 하루 선택!\n\n🏡진행 장소\n\n- 서울청년센터 노원\n\n(노원역 6번 출구 앞 kb금융노원plaza 9층 복도 끝)\n\n🏡모집 기간\n\n- 11월 30일(월) ~ 12월 10일(목) 23:59까지\n\n- 선정자는 12월 11일(금) 개별 문자 안내 예정\n\n🏡모집 인원\n\n- 40명 (회차별 20명, 추첨하여 선정)\n\n🏡 모집 대상\n\n- 서울시 청년(만 19~39세) 누구나\n\n🏡 문의\n\n- 아주 매니저 ***\n\n📢주의사항\n\n완성된 트레이를 가져갈 수 있는 가방을 지참해주세요! \n\n센터에서 보관을 도와드리지 않습니다.\n\n📍안내사항📍\n\n참여가 어려우실 경우 다른 청년에게 기회를 드릴 수 있도록 프로그램 3일 전까지 서울청년센터 노원에 전화로 연락해 주세요. (문자 불가)\n\n※ 주말&middot;공휴일 제외, 센터 운영일(평일) 기준\n\n- 프로그램 시작 2일 전~당일까지 취소하거나, 사전 연락 없이 불참하는 경우 &lsquo;노쇼&rsquo;로 간주됩니다.\n\n- 노쇼 발생 시 3개월간 프로그램 참여가 제한됩니다.\n\n- 프로그램 시작 후 20분 이상 지각 시 참여가 제한됩니다.\n\n4. 주의사항"
      },
      {
        "serviceId": "S261117172414215626",
        "title": "[서울청년센터노원] 12월 청동이 같이서기 튜토리얼 생활지원편 <AI와 디지털 드로잉으로 만드는 캐릭터 티셔츠> 참여자 모집",
        "originalCategory": "청년정보",
        "category": "craftMaking",
        "statusText": "접수종료",
        "paidType": "무료",
        "targetText": "청년",
        "audienceTags": [
          "all",
          "youth"
        ],
        "receptionStartAt": "2026-11-17T00:00:00",
        "receptionEndAt": "2026-12-02T23:59:00",
        "useStartAt": "2026-11-17T00:00:00",
        "useEndAt": "2026-12-08T00:00:00",
        "serviceUrl": "https://yeyak.seoul.go.kr/web/reservation/selectReservView.do?rsv_svc_id=S261117172414215626",
        "imageUrl": "https://yeyak.seoul.go.kr/web/common/file/FileDown.do?file_id=1794905045593JE28ZLX4L1S24L2SAUK0AOTXK",
        "telephone": "",
        "detailText": "1. 공공시설 예약서비스 이용시 필수 준수사항\n모든 서비스의 이용은 담당 기관의 규정에 따릅니다. 각 시설의 규정 및 허가조건을 반드시 준수하여야 합니다.\n각 관리기관의 시설물과 부대시설을 이용함에 있어 담당자들과 협의 후 사용합니다.\n각 관리기관의 사고 발생시 서울시청에서는 어떠한 책임도 지지않습니다.\n시설이용료 납부는 각 관리기관에서 규정에 준 합니다.\n본 사이트와 각 관리기관의 규정을 위반할시에는 시설이용 취소 및 시설이용 불허의 조치를 취할 수 있습니다.\n접수시간을 기준으로 브라우저에서 새로고침을 하면 변경된 정보를 볼 수 있습니다.\n2. 시설예약\n비회원일 경우에는 실명 확인을 통하여 사용하실 수 있으며 서울시 통합 회원에 가입 하시게 되면 서울시에서 제공하는 다양하고 많은 혜택을 받으실 수 있습니다.\n3. 상세내용\n\n12월 청동이 같이서기 튜토리얼 생활지원편 <AI와 디지털 드로잉으로 만드는 캐릭터 티셔츠> 참여자 모집 \n\n디자인부터 시작하는🎨 나만의 캐릭터 티셔츠!👕\n\n디지털 드로잉과 생성형 AI를 활용해 나만의 캐릭터를 만들고😺 귀여운 티셔츠로 만들어봐요💗\n\n👕 진행 일시 \n\n- 12월 8일(화) 19:00~21:30\n\n※ 실습형 프로그램으로 당일 진행상황에 따라 종료 시간에 차이가 있을 수 있습니다.\n\n👕 진행 내용 \n\n1️⃣프로크리에이트 어플 사용법 익히기\n\n2️⃣아이패드로 나만의 캐릭터 스케치\n\n3️⃣생성형 AI로 캐릭터 완성도 높이기\n\n4️⃣열전사 기법으로 캐릭터 티셔츠 만들기\n\n🚨 프로그램 안내사항 🚨\n\n- 아이패드, 프로크리에이트 계정, 전사지, 티셔츠 등 기본 재료는 센터에서 대여 해드립니다.\n\n- 개인 아이패드를 사용하실 경우 애플펜슬 지참 및 프로크리에이트 앱 사전 설치 가 필요합니다.\n\n- 아이패드만 사용 가능하며, 갤럭시 패드 등은 이용이 어렵습니다. \n\n- 티셔츠 색상은 화이트, 사이즈는 L(100), XL(105) 두 가지로 준비할 예정입니다.( 당일 도착 순서에 따라 사이즈를 선택 하며, 티셔츠 수요에 따라 원하는 사이즈 선택이 어려울 수 있습니다.)\n\n👕 진행 장소 \n\n- 서울청년센터 노원\n\n👕 모집 기간 \n\n- 11월 17일(목) ~ 12월 2일(수) 23시 59분까지\n\n👕 모집 인원 \n\n- 15명\n\n※ 추첨으로 참여자를 선정하며, 12월 3일(목)에 개별 문자 안내 예정\n\n👕 모집 대상 \n\n- 서울시 청년(만 19~39세) 누구나\n\n👕 문의 \n\n- 도도 매니저 ***\n\n📍 안내사항 📍\n\n- 참여가 어려우실 경우 다른 청년에게 기회를 드릴 수 있도록 프로그램 3일 전까지 담당 매니저에게 전화주세요. (문자 불가)\n\n※ 주말&middot;공휴일 제외, 센터 운영일(평일) 기준\n\n- 프로그램 시작 2일 전~당일까지 취소하거나, 사전 연락 없이 불참하는 경우 &lsquo;노쇼&rsquo;로 간주됩니다.\n\n- 노쇼 발생 시 3개월간 프로그램 참여가 제한됩니다.\n\n- 프로그램 시작 후 20분 이상 지각 시 참여가 제한됩니다.\n\n4. 주의사항"
      }
    ]
  },
  {
    "id": "seoul-education-28e7b05a",
    "name": "메이커스쿨 도봉",
    "fullPlaceName": "메이커스쿨 도봉",
    "operationScope": "insideSeoul",
    "district": "도봉구",
    "locationLabel": "서울 도봉구",
    "primaryCategory": "scienceDigital",
    "categoryNames": [
      "scienceDigital"
    ],
    "originalCategoryNames": [
      "정보통신"
    ],
    "longitude": 127.04714,
    "latitude": 37.66871,
    "imageUrl": "https://yeyak.seoul.go.kr/web/common/file/FileDown.do?file_id=17944707159056MJ8R9IZ33IVZBC87WAG283HN",
    "officialUrl": "https://yeyak.seoul.go.kr/web/reservation/selectReservView.do?rsv_svc_id=S261112170357812142",
    "programCount": 1,
    "programs": [
      {
        "serviceId": "S261112170357812142",
        "title": "(월,수,금) 메이커스쿨 도봉 '4차산업교구' 프로그램",
        "originalCategory": "정보통신",
        "category": "scienceDigital",
        "statusText": "접수중",
        "paidType": "무료",
        "targetText": "제한없음",
        "audienceTags": [
          "all"
        ],
        "receptionStartAt": "2026-12-02T00:01:00",
        "receptionEndAt": "2026-12-30T00:02:00",
        "useStartAt": "2026-12-02T00:00:00",
        "useEndAt": "2026-12-30T00:00:00",
        "serviceUrl": "https://yeyak.seoul.go.kr/web/reservation/selectReservView.do?rsv_svc_id=S261112170357812142",
        "imageUrl": "https://yeyak.seoul.go.kr/web/common/file/FileDown.do?file_id=17944707159056MJ8R9IZ33IVZBC87WAG283HN",
        "telephone": "02-2091-2399",
        "detailText": "1. 공공시설 예약서비스 이용시 필수 준수사항\n모든 서비스의 이용은 담당 기관의 규정에 따릅니다. 각 시설의 규정 및 허가조건을 반드시 준수하여야 합니다.\n각 관리기관의 시설물과 부대시설을 이용함에 있어 담당자들과 협의 후 사용합니다.\n각 관리기관의 사고 발생시 서울시청에서는 어떠한 책임도 지지않습니다.\n시설이용료 납부는 각 관리기관에서 규정에 준 합니다.\n본 사이트와 각 관리기관의 규정을 위반할시에는 시설이용 취소 및 시설이용 불허의 조치를 취할 수 있습니다.\n접수시간을 기준으로 브라우저에서 새로고침을 하면 변경된 정보를 볼 수 있습니다.\n2. 시설예약\n비회원일 경우에는 실명 확인을 통하여 사용하실 수 있으며 서울시 통합 회원에 가입 하시게 되면 서울시에서 제공하는 다양하고 많은 혜택을 받으실 수 있습니다.\n3. 상세내용\n\n프로그램명: 4차산업 장비(오목로봇, 슈링클스, 3D펜 체험) 활용 체험\n\n운영기간:\n\n오목로봇 - 12월 7일, 14일, 21일, 28일(월) 14:00~16:00 \n\n슈링클스 - 12월 2일, 9일, 16일, 23일, 30일(수) 14:00~16:00 \n\n3D펜 - 12월 11일, 18일(금) 14:00~16:00 *시간 내 자유롭게 이용 가능 \n\n운영장소: 도봉구청 1층 메이커스쿨 도봉 (서울시 도봉구 마들로656) \n\n참여방법: 대면 진행\n\n✽ 참가자 모집\n\n모집방법: 프로그램 당일 현장 접수\n\n모집대상: 누구나\n\n참가비: 무료\n\n주차 공간이 협소하오니 가급적 대중교통을 이용해 주시기 바랍니다.\n\n구청 주차장 이용 시 1시간까지 무료이며, 이후에는 주차요금이 부과됩니다.\n\n4. 주의사항\n당일 현장접수 신청만 받습니다."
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
      "craftMaking",
      "scienceDigital"
    ],
    "originalCategoryNames": [
      "자연/과학"
    ],
    "longitude": 127.04949380045059,
    "latitude": 37.65551817312314,
    "imageUrl": "https://yeyak.seoul.go.kr/web/common/file/FileDown.do?file_id=1791868623969M5XHK01FKEBBN7BLJ6J93ICQF",
    "officialUrl": "https://yeyak.seoul.go.kr/web/reservation/selectReservView.do?rsv_svc_id=S261013140257093466",
    "programCount": 10,
    "programs": [
      {
        "serviceId": "S261128155611574187",
        "title": "[방학특강/ 중학생] 라임 윈터스쿨 : 로봇손반, 메디컬반, 데이터반, 파이썬반",
        "originalCategory": "자연/과학",
        "category": "scienceDigital",
        "statusText": "접수중",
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
        "serviceId": "S261107164740322241",
        "title": "[평일/성인] 겨울밤, 뱅쇼 한 잔과 나누는 장면들: 영화로 보는 AI와 로봇",
        "originalCategory": "자연/과학",
        "category": "scienceDigital",
        "statusText": "접수중",
        "paidType": "유료",
        "targetText": "성인(성인 누구나)",
        "audienceTags": [
          "all",
          "adult"
        ],
        "receptionStartAt": "2026-11-10T10:00:00",
        "receptionEndAt": "2026-12-08T17:00:00",
        "useStartAt": "2026-11-10T00:00:00",
        "useEndAt": "2026-12-09T00:00:00",
        "serviceUrl": "https://yeyak.seoul.go.kr/web/reservation/selectReservView.do?rsv_svc_id=S261107164740322241",
        "imageUrl": "https://yeyak.seoul.go.kr/web/common/file/FileDown.do?file_id=1794038101405HVADW5WQEXGSUPR1RVH4IASK4",
        "telephone": "02-920-4320",
        "detailText": "1. 공공시설 예약서비스 이용시 필수 준수사항\n모든 서비스의 이용은 담당 기관의 규정에 따릅니다. 각 시설의 규정 및 허가조건을 반드시 준수하여야 합니다.\n각 관리기관의 시설물과 부대시설을 이용함에 있어 담당자들과 협의 후 사용합니다.\n각 관리기관의 사고 발생시 서울시청에서는 어떠한 책임도 지지않습니다.\n시설이용료 납부는 각 관리기관에서 규정에 준 합니다.\n본 사이트와 각 관리기관의 규정을 위반할시에는 시설이용 취소 및 시설이용 불허의 조치를 취할 수 있습니다.\n접수시간을 기준으로 브라우저에서 새로고침을 하면 변경된 정보를 볼 수 있습니다.\n2. 시설예약\n비회원일 경우에는 실명 확인을 통하여 사용하실 수 있으며 서울시 통합 회원에 가입 하시게 되면 서울시에서 제공하는 다양하고 많은 혜택을 받으실 수 있습니다.\n3. 상세내용\n\n성인 만을 위한 서울로봇인공지능과학관 교육프로그램 \n\n겨울밤, 뱅쇼 한 잔과 나누는 장면들 \n\n: 영화로 보는 AI와 로봇 \n\n12월의 겨울밤,☃️ \n\n따뜻한 과학관으로 여러분을 초대합니다. \n\n\" AI시대를 살아가기 위해 우리는 어떤 질문을 해야 할까요 ? \" \n\n영화를 매개로 로봇, 인공지능을 둘러싼 \n\n윤리적 쟁점들을 탐구하고 , 공존을 함께 상상해보려 합니다 . \n\n❄️뱅쇼 향 가득한 겨울밤, 영화가 던지는 질문에 귀 기울여주세요.🎥 \n\n성인이라면 누구나 참여할 수 있습니다.\n\n많은 관심과 참여를 기다립니다! \n\n____________________________ ____________________________ ____________________________ ____________________________ __________ \n\n< 영화 안내> \n\n｢캡틴 아메리카 2: 윈터 솔져｣ \n\n◆ 기계 신체와 감시 사회에 대한 논의\n\n◆ 책임감 있는 기술 사용에 대한 담론 탐구\n\n< 음료 안내> \n\n뱅쇼는 무알코올 로 제공될 예정입니다. \n\n____________________________ ____________________________ ____________________________ ____________________________ __________ \n\n수업일정 ㅣ 12/9 18:30 ~ 20:00 \n\n모집대상 ㅣ 성인 누구나\n\n모집인원 ㅣ 1５명\n\n수업장소 ㅣ 서울로봇인공지능과학관 3층\n\n접수기간 ㅣ 11/10(화) ~ 선착순 \n\n신청방법 ㅣ 서울시 공공서비스예약 사이트 >> \"겨울밤, 뱅쇼 한 잔과 나누는 장면들\" 검색 및 신청 \n\n*절차상의 어려움이 있는 경우, 문의전화(02-920-4320)로 연락주세요* \n\n수강료 ㅣ 5,000원 \n\n문의전화 ㅣ 02-920-4320 \n\n4. 주의사항"
      },
      {
        "serviceId": "S261112090650885430",
        "title": "[평일/성인] AI와 함께 나만의 웹앱 만들기",
        "originalCategory": "자연/과학",
        "category": "craftMaking",
        "statusText": "안내중",
        "paidType": "유료",
        "targetText": "성인",
        "audienceTags": [
          "adult"
        ],
        "receptionStartAt": "2026-12-30T00:00:00",
        "receptionEndAt": "2026-12-31T00:00:00",
        "useStartAt": "2026-11-13T00:00:00",
        "useEndAt": "2026-12-31T00:00:00",
        "serviceUrl": "https://yeyak.seoul.go.kr/web/reservation/selectReservView.do?rsv_svc_id=S261112090650885430",
        "imageUrl": "https://yeyak.seoul.go.kr/web/common/file/FileDown.do?file_id=179452825338916G8LXZJEUMT20XMQPJIRY78F",
        "telephone": "02-920-4320",
        "detailText": "1. 공공시설 예약서비스 이용시 필수 준수사항\n모든 서비스의 이용은 담당 기관의 규정에 따릅니다. 각 시설의 규정 및 허가조건을 반드시 준수하여야 합니다.\n각 관리기관의 시설물과 부대시설을 이용함에 있어 담당자들과 협의 후 사용합니다.\n각 관리기관의 사고 발생시 서울시청에서는 어떠한 책임도 지지않습니다.\n시설이용료 납부는 각 관리기관에서 규정에 준 합니다.\n본 사이트와 각 관리기관의 규정을 위반할시에는 시설이용 취소 및 시설이용 불허의 조치를 취할 수 있습니다.\n접수시간을 기준으로 브라우저에서 새로고침을 하면 변경된 정보를 볼 수 있습니다.\n2. 시설예약\n비회원일 경우에는 실명 확인을 통하여 사용하실 수 있으며 서울시 통합 회원에 가입 하시게 되면 서울시에서 제공하는 다양하고 많은 혜택을 받으실 수 있습니다.\n3. 상세내용\n\n서울로봇인공지능과학관 성인 대상 교육프로그램 \n\nAI와 함께 나만의 웹앱 만들기 \n\n단순한 기록을 넘어, 나의 아이디어를 직접 현실로 옮겨보려 합니다. \n\n나만의 다이어리, 일상 속 작은 편리함, 혹은 누군가와 나누고 싶었던 서비스. \n\n💡 \" 상상 속에만 존재하던 당신만의 웹 서비스는 무엇인가요 ? \"✨ \n\n이번 교육 프로그램에서는 기존 웹 서비스의 구조와 기능을 해체 &middot; 분석하고 \n\n리버스 프롬프팅을 활용해 웹앱을 완성해봅니다 . \n\n머릿속으로 그려왔던 서비스가 내 손에서 직접 작동하는 즐거움을 느껴보세요. \n\n많은 관심과 참여를 기다립니다! \n\n____________________________ ____________________________ ____________________________ ____________________________ __________ \n\n< 프로그램 참고사항 > \n\n◆ 본 프로그램은 생성형 AI를 활용하여 자신만의 웹서비스를 기획하고 제작하는\n\n프로젝트 중심의 바이브 코딩 심화 워크숍 입니다.\n\n◆ 강사의 설명을 그대로 따라하는 방식이 아니라,\n\n참여자 스스로 프로젝트를 기획하고 AI와 함께 문제를 해결하는 방식 으로 진행됩니다.\n\n◆ 기초 강의나 매뉴얼이 제공되는 수업을 희망하시는 분께는 적합하지 않을 수 있습니다. \n\n____________________________ ____________________________ ____________________________ ____________________________ __________ \n\n수업일정 ㅣ 12/8(화) : 9:30 ~ 12:30 (3시간) \n\n12/9(수) : 9:30 ~ 12:30 (3시간) \n\n12/11(금) : 9:30 ~ 13:30 (4시간) \n\n모집대상 ㅣ 성인\n\n모집인원 ㅣ 10명\n\n수업장소 ㅣ 서울로봇인공지능과학관 2층 세미나실\n\n접수기간 ㅣ 11/11(수) ~ 12/3(목) \n\n신청방법 ㅣ 신청링크(클릭) >> 구글폼 작성 후 제출 \n\n모집과정 ㅣ 12/3(목) 접수 마감 >> 12/4(금) 참여자 개별 문자 안내 \n\n수강료 ㅣ 3회 20,000원 \n\n문의전화 ㅣ 02-920-4320 \n4. 주의사항"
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
        "serviceId": "S261203153112452771",
        "title": "[일일/어린이] AI는 마법사일까? - 꼬마 AI탐정단의 세 가지 미션",
        "originalCategory": "자연/과학",
        "category": "scienceDigital",
        "statusText": "예약마감",
        "paidType": "무료",
        "targetText": "어린이(2017~2020년생)",
        "audienceTags": [
          "children",
          "family"
        ],
        "receptionStartAt": "2026-12-04T10:00:00",
        "receptionEndAt": "2026-12-26T17:30:00",
        "useStartAt": "2026-12-04T00:00:00",
        "useEndAt": "2026-12-27T00:00:00",
        "serviceUrl": "https://yeyak.seoul.go.kr/web/reservation/selectReservView.do?rsv_svc_id=S261203153112452771",
        "imageUrl": "https://yeyak.seoul.go.kr/web/common/file/FileDown.do?file_id=1796282806827C1R7S7UKQ5U1EBPNMR3KGYYLG",
        "telephone": "02-920-4320",
        "detailText": "1. 공공시설 예약서비스 이용시 필수 준수사항\n모든 서비스의 이용은 담당 기관의 규정에 따릅니다. 각 시설의 규정 및 허가조건을 반드시 준수하여야 합니다.\n각 관리기관의 시설물과 부대시설을 이용함에 있어 담당자들과 협의 후 사용합니다.\n각 관리기관의 사고 발생시 서울시청에서는 어떠한 책임도 지지않습니다.\n시설이용료 납부는 각 관리기관에서 규정에 준 합니다.\n본 사이트와 각 관리기관의 규정을 위반할시에는 시설이용 취소 및 시설이용 불허의 조치를 취할 수 있습니다.\n접수시간을 기준으로 브라우저에서 새로고침을 하면 변경된 정보를 볼 수 있습니다.\n2. 시설예약\n비회원일 경우에는 실명 확인을 통하여 사용하실 수 있으며 서울시 통합 회원에 가입 하시게 되면 서울시에서 제공하는 다양하고 많은 혜택을 받으실 수 있습니다.\n3. 상세내용\n\n서울로봇인공지능과학관 협업 프로그램 \n\nAI는 마법사일까? \n\n-꼬마 AI탐정단의 세 가지 미션- \n\n\"AI가 상상 속 친구를 불러낼 수 있을까요?\"🤖✨\n\n선생님과 함께 AI의 신기하고 특별한 능력을 직접 만나보고\n\n🎲부모님과 함께하는 즐거운 게임 속에서\n\nAI를 똑똑하고 안전하게 사용하는 방법도 자연스럽게 배워요.\n\n☃️겨울방학, 가족과 함께 AI와 친구가 되는 특별한 시간을 만들어보세요.🪄\n\n⭐아이와 보호자가 함께 참여하는 가족 프로그램입니다.⭐\n\n많은 관심과 참여를 기다립니다. \n\n____________________________ ____________________________ ____________________________ ____________________________ __________ \n\n< 프로그램 안내> \n\n◆ 참여자 외 입장불가합니다. \n\n◆ 2017년생~2020년생이 참여하는 프로그램입니다. 연령이 다를 시 참여가 불가합니다. \n\n◆ 해당 프로그램은 [DoranDoran]의 제안으로 서울로봇인공지능과학관에서 함께 진행하는 특별 협업 프로그램입니다. \n\n◆ AI 상상 이야기 (강연 20분) + 게임'맘봇을 구하라!' (약 30분) + 수료식으로 구성된 1시간 강연 체험형 수업 입니다. \n\n◆ 언플러그드 게임을 활용하여 AI를 알아봅니다.\n\n◆ 아이들은 태블릿이나 PC같은 기기를 사용하지 않습니다. \n\n____________________________ ____________________________ ____________________________ ____________________________ __________ \n\n수업일정 ㅣ 12/27 일요일 13:00 ~ 14:00 \n\n모집대상 ㅣ 가족 동반 7-10세 어린이(2020년생~2017년생) 6팀\n\n(어린이 1명+보호자 1명, 2인 1팀)\n\n강사 ㅣ 이진경 (뮌헨공대 AI in Society 및 DoranDoran 대표) \n\n수업장소 ㅣ 서울로봇인공지능과학관 2층 세미나실\n\n접수기간 ㅣ 12/03(목) ~ 선착순 \n\n수강료 ㅣ 무료 \n\n문의전화 ㅣ 02-920-4320 \n\n4. 주의사항"
      },
      {
        "serviceId": "S261013140257093466",
        "title": "[주말/4주 교육프로그램/초 3-6학년] 라임 아지트(RAIM AZIT) : 심화과정",
        "originalCategory": "자연/과학",
        "category": "scienceDigital",
        "statusText": "접수종료",
        "paidType": "유료",
        "targetText": "청소년(라임 아지트 수업 수료자)",
        "audienceTags": [
          "teen"
        ],
        "receptionStartAt": "2026-10-15T10:30:00",
        "receptionEndAt": "2026-11-20T17:00:00",
        "useStartAt": "2026-10-15T00:00:00",
        "useEndAt": "2026-12-12T00:00:00",
        "serviceUrl": "https://yeyak.seoul.go.kr/web/reservation/selectReservView.do?rsv_svc_id=S261013140257093466",
        "imageUrl": "https://yeyak.seoul.go.kr/web/common/file/FileDown.do?file_id=1791868623969M5XHK01FKEBBN7BLJ6J93ICQF",
        "telephone": "02-920-4320",
        "detailText": "1. 공공시설 예약서비스 이용시 필수 준수사항\n모든 서비스의 이용은 담당 기관의 규정에 따릅니다. 각 시설의 규정 및 허가조건을 반드시 준수하여야 합니다.\n각 관리기관의 시설물과 부대시설을 이용함에 있어 담당자들과 협의 후 사용합니다.\n각 관리기관의 사고 발생시 서울시청에서는 어떠한 책임도 지지않습니다.\n시설이용료 납부는 각 관리기관에서 규정에 준 합니다.\n본 사이트와 각 관리기관의 규정을 위반할시에는 시설이용 취소 및 시설이용 불허의 조치를 취할 수 있습니다.\n접수시간을 기준으로 브라우저에서 새로고침을 하면 변경된 정보를 볼 수 있습니다.\n2. 시설예약\n비회원일 경우에는 실명 확인을 통하여 사용하실 수 있으며 서울시 통합 회원에 가입 하시게 되면 서울시에서 제공하는 다양하고 많은 혜택을 받으실 수 있습니다.\n3. 상세내용\n\n🎉 4주 장기 교육프로그램 🎉 \n\n라임 아지트(RAIM AZIT) : 심화과정 \n\n😎다시 모일 준비됐나요?🔥🔥🔥 \n\n✨ 매주 토요일 오전, 아지트 친구들과 신나게 보내봅시다!🪂\n\n라임 아지트 수업 수료자들을 위한 특별한 시간! \n\n4주동안 진행되는 '라임 아지트 : 심화과정' 💡 이 시작됩니다!\n\n🎤 \"아지트 친구들, 다시 모여!\" 🫧 \n\n🪄 접수 : 26. 10. 15. 10:30~ 서울시공공서비스예약 접수시작 \n\n*참여자의 이름 과 나이 , 수료증 왼쪽 상단의 수료증 발급 번호 를 꼭 적어주세요. * \n\n* 현재 라임아지트 수업에 참여 중인 학생 은 \"9-11월 라임 아지트 참여\"라고 적어주세요!* \n\n*잠깐!* \n\n* 라임 아지트 : 심화과정은 라임 아지트 수업 수료자 를 대상으로 하는 수업입니다. * \n\n* 현재 진행 중인 라임 아지트 수업 참여자들은 수료여부와 상관없이 참여 가능합니다. * \n\n* 라임 아지트 : 심화과정은 매주 토요일 오전 / 총 4주간 진행 되는 수업입니다. * \n\n* 라임 아지트 : 심화과정은 4회차 연속 수업으로, 예약은 1회만 진행됩니다. * \n\n* LET's 모빌리티, 로봇!팔로미, 미션 레고파서블은 각각 별도의 수업입니다. * \n\n* 라임 아지트는 프로그램 운영 시간대가 동일하여 중복신청이 불가능합니다. *\n\n* 신청 인원이 50%미만일 시 폐강 될 수 있습니다. * \n\n**** 수료증 은 수업별 4회차 모두 수강 하셨을 경우 수여됩니다**** \n\nㅡㅡㅡㅡㅡㅡㅡㅡㅡㅡㅡㅡㅡㅡㅡㅡㅡㅡㅡㅡㅡㅡㅡㅡㅡㅡㅡㅡ \n\n🧑&zwj;🚀대상 : 라임아지트(LET's 모빌리티, 로봇!팔로미, 미션 레고파서블) 수업 수료자 \n\n👥인원 : 강좌 당 10~12명\n\n📆일정 : 2026. 11. 21. ~ 12. 12. \n\n11월 21, 28일\n\n12월 5, 12일\n\n매주 토요일 (총 4회차) \n\n⏰시간 : 오전 10:00 ~ 12:00\n\n📌장소 : 서울로봇인공지능과학관 2층 교육실\n\n🔖교육비 : 강좌 당 4만원(4회차 총합)\n\nㅡㅡㅡㅡㅡㅡㅡㅡㅡㅡㅡㅡㅡㅡㅡㅡㅡㅡㅡㅡㅡㅡ\n\n\"프로그램 안내\" \n\nLET's 모빌리티 \n\n대상 : LET's 모빌리티 수업 수료자(10명) \n\n내용 : 자율주행차 제작과 인공지능 인식 모델 실습을 통해\n\n자율주행 기술의 원리를 체험하고, 스마트시티를 설계해보는 프로그램 \n\n로봇! 팔로미 \n\n대상 : 로봇! 팔로미 수업 수료자(12명) \n\n내용 : 레고로 직접 움직이는 컨베이어 벨트를 만들고\n\n여러 대의 로봇팔이 서로 협동해 물체를 인식하고 분류하도록 코딩해보는 프로그램 \n\n미션 레고파서블:AI Mission Lab \n\n대상 : 미션 레고파서블 수업 수료자(12명) \n\n내용 : 로봇의 구동 원리와 센서 활용 방법을 이해하고\n\nAI 인식 기술을 활용해 주어진 미션을 해결해 보는 프로그램…"
      },
      {
        "serviceId": "S261027140829265399",
        "title": "[주말가족/라임워크숍] 윈터기프트",
        "originalCategory": "자연/과학",
        "category": "craftMaking",
        "statusText": "예약마감",
        "paidType": "유료",
        "targetText": "가족(초등학생 이상 가족 동반)",
        "audienceTags": [
          "children",
          "adult",
          "family"
        ],
        "receptionStartAt": "2026-10-27T17:00:00",
        "receptionEndAt": "2026-12-19T17:00:00",
        "useStartAt": "2026-10-27T00:00:00",
        "useEndAt": "2026-12-20T00:00:00",
        "serviceUrl": "https://yeyak.seoul.go.kr/web/reservation/selectReservView.do?rsv_svc_id=S261027140829265399",
        "imageUrl": "https://yeyak.seoul.go.kr/web/common/file/FileDown.do?file_id=17930781999785J7WJET12KYRUUA07S4SJ1UIC",
        "telephone": "02-920-4342",
        "detailText": "1. 공공시설 예약서비스 이용시 필수 준수사항\n모든 서비스의 이용은 담당 기관의 규정에 따릅니다. 각 시설의 규정 및 허가조건을 반드시 준수하여야 합니다.\n각 관리기관의 시설물과 부대시설을 이용함에 있어 담당자들과 협의 후 사용합니다.\n각 관리기관의 사고 발생시 서울시청에서는 어떠한 책임도 지지않습니다.\n시설이용료 납부는 각 관리기관에서 규정에 준 합니다.\n본 사이트와 각 관리기관의 규정을 위반할시에는 시설이용 취소 및 시설이용 불허의 조치를 취할 수 있습니다.\n접수시간을 기준으로 브라우저에서 새로고침을 하면 변경된 정보를 볼 수 있습니다.\n2. 시설예약\n비회원일 경우에는 실명 확인을 통하여 사용하실 수 있으며 서울시 통합 회원에 가입 하시게 되면 서울시에서 제공하는 다양하고 많은 혜택을 받으실 수 있습니다.\n3. 상세내용\n\n과학관에서 만나는 겨울 창작프로그램 \n\n라임 워크숍 \n\n❄️ WINTER GIFT 🎁 \n\n(RAIM WORKSHOP) \n\n🤖 서울로봇인공지능과학관(a.k.a. RAIM) 에서 \n\n🪄 겨울 을 맞아 특별한 워크숍 🪄 이 열립니다! \n\n이번 겨울에는 \n\n목소리를 알아듣는 음성인식 로봇펫 을 \n\n직접 만들고 인공지능 기술을 체험해 보고, \n\n생성형 AI로 나만의 겨울 풍경을 디자인해 \n\n프리즘을 활용한 홀로그램 큐브 도 만들어 봅니다. \n\n가족과 함께 상상력을 펼치고 \n\n나만의 작품을 완성해 보세요! \n\n특별한 겨울 선물이 될 거예요. 🎁 \n\n💡 잠깐! 신청 전 확인해 주세요 💡 \n\n* 라임 워크숍은 하루에 완성하는 '일일 강좌' 입니다! * \n\n* 11월과 12월은 프로그램 주제가 다르므로 \n\n신청 시 확인해 주세요. * \n\n* 신청 인원이 5팀 미만일 경우 폐강 될 수 있습니다. * \n\n2026년 11월 15일, 22일, 29일 (일) \n\n🐾 로봇펫 만들기 🤖 \n\n🔎 내용 : 목소리를 알아듣는\n\n음성인식 로봇펫을 직접 만들고 체험 하며,\n\n인공지능과 음성인식 기술의 원리를\n\n배워보는 메이커 워크숍 \n\n🙂 대상 : 초등학생 이상 2인 가족 \n\n(성인 보호자 1명 + 초등학생 이상 자녀 1명) \n\n* 가족 프로그램이므로 성인 보호자 동반 필수입니다. * \n\n⏰ 시간 : 14:00~17:00 (3시간) \n\n📌 장소 : 서울로봇인공지능과학관 2층 세미나실 \n\n👥 인원 : 회차별 8팀 / 16명 \n\n💰 수강료 : 40,000원 \n\n(재료비 30,000원 포함) \n\n2026년 12월 6일, 13일, 20일 (일) \n\n🎄 홀로그램 큐브 만들기 ✨ \n\n🔎 내용 : 생성형 AI로 내가 상상한\n\n겨울 풍경을 디자인 하고,\n\n프리즘을 활용한 홀로그램 효과 를 구현하며,\n\n센서와 코딩으로 움직임에 반응하는 작품 을\n\n만들어 보는 예술&middot;기술 융합 메이커 워크숍 \n\n🙂 대상 : 초등학생 이상 2인 가족 \n\n(성인 보호자 1명 + 초등학생 이상 자녀 1명) \n\n* 가족 프로그램이므로 성인 보호자 동반 필수입니다. * \n\n⏰ 시간 : 14:00~17:00 (3시간) \n\n📌 장소 : 서울로봇인공지능과학관 2층 세미나실 \n\n👥 인원 : 회차별 8팀 / 16명 \n\n💰 수강료 : 40,000원 \n\n(재료비 30,000원 포함) \n\n📢 접수 안내 \n\n📅 접수 시작 : 2026년 10월 27일(화) 17:00부터 \n\n💻 접수 방법 : 서울시 공공서비스예약 홈페이지 \n\n📞 문의 : 02-920-4342 \n\n* 세부 운영 내용은 과학관 사정에 따라 변경될 수 있습니다. * \n\n4. 주의사항\n* 라임 워크숍은 &lsquo;일일 강좌&rsquo; 로 진행됩니다! *\n\n* 라임 워크숍은 11월과 12월이 주제가 다르므로 신청 시 참고 부…"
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
    "primaryCategory": "craftMaking",
    "categoryNames": [
      "craftMaking",
      "urbanAgriculture"
    ],
    "originalCategoryNames": [
      "도시농업"
    ],
    "longitude": 127.04905,
    "latitude": 37.57098,
    "imageUrl": "https://yeyak.seoul.go.kr/web/common/file/FileDown.do?file_id=1795590027948K3O3UMLFGOL54JLN8DSD9HPBE",
    "officialUrl": "https://yeyak.seoul.go.kr/web/reservation/selectReservView.do?rsv_svc_id=S261125154852328085",
    "programCount": 2,
    "programs": [
      {
        "serviceId": "S261125161046843794",
        "title": "동대문구 반려식물클리닉(12월)",
        "originalCategory": "도시농업",
        "category": "urbanAgriculture",
        "statusText": "접수중",
        "paidType": "무료",
        "targetText": "제한없음(동대문구민 및 서울시민 누구나)",
        "audienceTags": [
          "all",
          "teen"
        ],
        "receptionStartAt": "2026-11-26T10:00:00",
        "receptionEndAt": "2026-12-30T12:00:00",
        "useStartAt": "2026-11-26T00:00:00",
        "useEndAt": "2026-12-31T00:00:00",
        "serviceUrl": "https://yeyak.seoul.go.kr/web/reservation/selectReservView.do?rsv_svc_id=S261125161046843794",
        "imageUrl": "https://yeyak.seoul.go.kr/web/common/file/FileDown.do?file_id=17955907807900I9NKF87WMHJQZQ7FPQCZKM5Q",
        "telephone": "070-8287-2935, 070-8287-2945",
        "detailText": "1. 공공시설 예약서비스 이용시 필수 준수사항\n모든 서비스의 이용은 담당 기관의 규정에 따릅니다. 각 시설의 규정 및 허가조건을 반드시 준수하여야 합니다.\n각 관리기관의 시설물과 부대시설을 이용함에 있어 담당자들과 협의 후 사용합니다.\n각 관리기관의 사고 발생시 서울시청에서는 어떠한 책임도 지지않습니다.\n시설이용료 납부는 각 관리기관에서 규정에 준 합니다.\n본 사이트와 각 관리기관의 규정을 위반할시에는 시설이용 취소 및 시설이용 불허의 조치를 취할 수 있습니다.\n접수시간을 기준으로 브라우저에서 새로고침을 하면 변경된 정보를 볼 수 있습니다.\n2. 시설예약\n비회원일 경우에는 실명 확인을 통하여 사용하실 수 있으며 서울시 통합 회원에 가입 하시게 되면 서울시에서 제공하는 다양하고 많은 혜택을 받으실 수 있습니다.\n3. 상세내용\n【 운영개요 】 \n\n￭ 운영시간 : 매주 월요일~목요일, 토요일 10:00~17:00 ( 점심시간 12:00~13:00 제외) **매주 금요일은 휴무입니다.** \n\n￭ 운영장소 : 동대문구 반려식물 클리닉 센터 (답십리 청소년 독서실 건물, 동대문구 천호대로65길 17) \n\n￭ 대 상 : 동대문구민 및 서울시민 누구나 \n\n￭ 신청방법 : 서울시공공서비스 예약시스템에서 신청 \n\n￭ 운영내용 : 반려식물 진단, 상담, 처방, 치료, 교육 \n\n【 이용안내 】 \n\n￭ 전화상담 : 반려식물에 대한 간단한 문제 해결 \n\n- 방 법 : 동대문구 반려식물 클리닉 센터 유선전화 상담( ☎ ***, ***) \n\n- 내 용 : 가정에서 식물을 키울 때 발생되는 궁금증이나, 간단한 진료 상담 \n\n※ 전화로 해결이 어려울 시 센터로 방문하여 진행 \n\n￭ 방문진료 : 방문치료가 필요한 병든 식물 \n\n- 방 법 : 서울시 공공서비스 예약시스템 사전 접수 ☞ https://yeyak.seoul.go.kr/ \n\n- 시 간 : 매주 월요일~토요일 10:00~16:30 중 30 분 단위로 인터넷 예약 후 방문 \n\n- 내 용 : 반려식물 생리장해, 병해충 등 진단, 처방, 치료\n\n※ 접수 가능 화분 수는 1 인 3 개 이하 , 신청 시 반려식물 치료동의서 작성 제출 후 예약시간 방문 \n\n※ 치료동의 서( 식물명, 증상, 키우는 장소, 물주는 횟수, 특이사항 및 동의서 작성)와 식물사진 파일 첨부\n\n※ 화분이 식물보다 많이 작거나, 치료 후 분갈이가 필요할 경우에는 화분을 준비해 오셔야 하오니 센터로 문의 바랍니다. \n\n※ 식물 지지대가 필요한 경우 지지대를 준비해 오시기 바랍니다. \n\n￭ 밴드가입 : 반려식물에 대한 궁금증을 알아 볼 수 있는(동대문구청에서 운영하는) 밴드 .\n\n여기를 클릭해 보세요 https://band.us/band/91591249 \n\n￭ 방문치료 제외대상 \n\n&bull; 고가식물( 시가 50 만원 이상 ) \n\n&bull; 시중에서 일반적으로 구입할 수 없는 희귀식물 \n\n&bull; 분재류 일체 및 수고 100cm 이상 수목류 \n\n&bull; 화분지름 50cm 이상 대형화분 등 \n\n&bull; 실외에서 재배하는 식물류 \n\n【 신청자 사전 안내사항 】 \n\n￭ 진료, 치료, 교육은 사전 예약제로 운영됩니다 . \n\n￭ 예약한 시간 10분 전에는 도착해주시기 바랍니다.\n\n￭ 방문이 어려우시면 사전 예약취소해주시기 바랍니다.\n\n￭ 예약접수 후 전화로 통화하여 상담결과 해결이 어려운 경우 방문하여 진행합니다.\n\n￭ 예약접수 시 반려식물 치료동의서가 등록되지 않았을 경우 센터에 오셔서 작성할 수 있습니다.\n\n￭ 반려식물 치료 후 직접 챙겨 이동하실 경우 에코백 등을 지참하시고 본인 과실로 파손 시 책임지지 않습니다. \n\n￭ 방문 시 발열, 호흡기 증상 등 증상여부를 확인…"
      },
      {
        "serviceId": "S261125154852328085",
        "title": "반려식물교실 12월(실습)",
        "originalCategory": "도시농업",
        "category": "craftMaking",
        "statusText": "예약마감",
        "paidType": "무료",
        "targetText": "제한없음(동대문구민 및 서울시민 누구나)",
        "audienceTags": [
          "all",
          "family"
        ],
        "receptionStartAt": "2026-11-26T10:00:00",
        "receptionEndAt": "2026-12-07T12:00:00",
        "useStartAt": "2026-11-26T00:00:00",
        "useEndAt": "2026-12-08T00:00:00",
        "serviceUrl": "https://yeyak.seoul.go.kr/web/reservation/selectReservView.do?rsv_svc_id=S261125154852328085",
        "imageUrl": "https://yeyak.seoul.go.kr/web/common/file/FileDown.do?file_id=1795590027948K3O3UMLFGOL54JLN8DSD9HPBE",
        "telephone": "",
        "detailText": "1. 공공시설 예약서비스 이용시 필수 준수사항\n모든 서비스의 이용은 담당 기관의 규정에 따릅니다. 각 시설의 규정 및 허가조건을 반드시 준수하여야 합니다.\n각 관리기관의 시설물과 부대시설을 이용함에 있어 담당자들과 협의 후 사용합니다.\n각 관리기관의 사고 발생시 서울시청에서는 어떠한 책임도 지지않습니다.\n시설이용료 납부는 각 관리기관에서 규정에 준 합니다.\n본 사이트와 각 관리기관의 규정을 위반할시에는 시설이용 취소 및 시설이용 불허의 조치를 취할 수 있습니다.\n접수시간을 기준으로 브라우저에서 새로고침을 하면 변경된 정보를 볼 수 있습니다.\n2. 시설예약\n비회원일 경우에는 실명 확인을 통하여 사용하실 수 있으며 서울시 통합 회원에 가입 하시게 되면 서울시에서 제공하는 다양하고 많은 혜택을 받으실 수 있습니다.\n3. 상세내용\n동대문구 반려식물교실 12월 \n\n내 손끝에서 시작된 크리스마스! \n\n크리스마스 리스 의미 알아보고, 식물소재를 활용해 리스 만들기 활동에 참여해 보세요. \n\n1. 일시 : 2026년 12월 1일(화), 3일(목), 8일(화) 오전 10시 - 12시\n\n2. 내용 : 크리스마스 리스 의미 알아보고, 리스만들어 장식해보기\n\n- - - - - - - - - - # 3회 모두 동일한 내용으로 1회만 신청 가능합니다. \n\n- - - - - - - - - - # 실습 후 완성품을 담아 갈 가방은 꼭 준비해오시기 바랍니다. \n\n3. 장소 : 동대문구 반려식물클리닉센터 내 강의실(천호대로 65길 17)\n\n4. 인원 : 3회 45명(1회당 15명)\n\n5. 대상 : 서울시민 누구나, 반려식물에 관심있는 시민(선착순)\n\n- - - - - - - - - - - (1 0세 이하는 부모 동반 시 가능) \n\n6. 신청 : 서울시 공공서비스 예약 시스템에서 신청\n\n7. 접수 : 2026년 11월 26일(목) 오전 10시~12월 7일(월) 낮 12시까지\n\n8. 문의 : 동대문구청 정원도시과 02-2127-4988, 반려식물클리닉센터 *** \n\n4. 주의사항\n[ 예약자 안내사항 ] \n\n1. 대중교통을 이용하여 주시기바랍니다.\n\n2. 본 교육은 1일 체험 교육으로 1회 신청가능합니다.\n\n3. 식물은 시장 상황 및 프로그램 운영 환경에 따라 변경될 수 있습니다.\n\n4. 실습 후 완성품을 직접 챙기셔야 하므로 담아갈 가방을 꼭 지참 하시고, 본인 과실로 파손 시 교체 불가능합니다.\n\n5. 예약한 시간 10분 전에는 강의실에 도착해주시기 바랍니다( 교육 시작 후 15분 경과 시 참석 불가 ).\n\n6. 사전 취소 없이 불참한 경우 이후 신청 프로그램에서 제외(3개월)될 수 있사오니, 불참할 경우 원활한 진행을 위해, 필히 예약취소해주시기 바랍니다(이용일 2일 전까지 취소, 교육당일 취소 불가).\n\n7. 예약취소는 2일 전까지 '마이페이지'를 통해 취소 해 주시기 바랍니다.\n\n8. 프로그램 중 인물, 활동 사진은 동대문구반려식물클리닉 홍보를 위한 블로그, 보도자료 등에 사용될 수 있습니다.\n\n9. 전화 및 현장 접수는 받지 않습니다."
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
    "programCount": 2,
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
        "receptionEndAt": "2026-12-31T17:00:00",
        "useStartAt": "2025-01-01T00:00:00",
        "useEndAt": "2026-12-31T00:00:00",
        "serviceUrl": "https://yeyak.seoul.go.kr/web/reservation/selectReservView.do?rsv_svc_id=S231020172159310591",
        "imageUrl": "https://yeyak.seoul.go.kr/web/common/file/FileDown.do?file_id=1749451160807JS5I3OOZP83E8UCOX5TKL739G",
        "telephone": "02-2127-5389",
        "detailText": "1. 공공시설 예약서비스 이용시 필수 준수사항\n모든 서비스의 이용은 담당 기관의 규정에 따릅니다. 각 시설의 규정 및 허가조건을 반드시 준수하여야 합니다.\n각 관리기관의 시설물과 부대시설을 이용함에 있어 담당자들과 협의 후 사용합니다.\n각 관리기관의 사고 발생시 서울시청에서는 어떠한 책임도 지지않습니다.\n시설이용료 납부는 각 관리기관에서 규정에 준 합니다.\n본 사이트와 각 관리기관의 규정을 위반할시에는 시설이용 취소 및 시설이용 불허의 조치를 취할 수 있습니다.\n접수시간을 기준으로 브라우저에서 새로고침을 하면 변경된 정보를 볼 수 있습니다.\n2. 시설예약\n비회원일 경우에는 실명 확인을 통하여 사용하실 수 있으며 서울시 통합 회원에 가입 하시게 되면 서울시에서 제공하는 다양하고 많은 혜택을 받으실 수 있습니다.\n3. 상세내용\n○ 접수방법 \n\n- 인터넷 접수 : 서울시 공공서비스예약 홈페이지 ( 동대문구 심폐소생술 교육장 검색 ) \n\n○ 대상자 \n\n- 동대문구 구민 누구나 신청 가능합니다 . \n\n※ 총 신청인원 5 명 미만일 경우 진행되지 않으므로 참고 바랍니다 . (2 일전 연락드립니다 .) \n\n- 교육수료증 요청시 발급해드리겠습니다 . ( 성함 / 생년월일 / 핸드폰 번호 / 이메일 주소 필요 ) \n\n○ 교육일정 \n\n- 매주 화요일 15시~17시 ( 공휴일 제외 ) \n\n- 교육 캘린더 참고 바랍니다. \n\n○ 교육내용 \n\n- 심폐소생술 이론 및 자동심장 충격기 작동법 실습\n\n- 하임리히법\n\n- 여름철 온열질환 예방 및 응급처치 교육(7월~8월 말 진행) \n\n○ 담당자 연락처 \n\n- ☎ 02-2127-5389 \n\n4. 주의사항\n○ 주의사항 \n\n-교육 10분전까지 입실해주세요.\n\n-실습교육이 있으니 편한 옷, 머리끈 지참해주세요.\n\n-법정이수교육 대체 수강시 수료증 제출처에 미리 확인 후 신청해주세요 .\n\n※자동심장충격기 관리자 대상 교육은 추후 공지 예정입니다.\n\n○ 15인 이상 단체교육은 반드시 사전연락 바랍니다. (☎02-2127-5389)"
      },
      {
        "serviceId": "S250731140445129467",
        "title": "동대문구보건소 자동심장충격기 관리자 교육",
        "originalCategory": "스포츠",
        "category": "healthSportsSafety",
        "statusText": "접수중",
        "paidType": "무료",
        "targetText": "제한없음",
        "audienceTags": [
          "unspecified"
        ],
        "receptionStartAt": "2026-07-31T00:01:00",
        "receptionEndAt": "2026-12-31T00:02:00",
        "useStartAt": "2026-07-31T00:00:00",
        "useEndAt": "2026-12-31T00:00:00",
        "serviceUrl": "https://yeyak.seoul.go.kr/web/reservation/selectReservView.do?rsv_svc_id=S250731140445129467",
        "imageUrl": "https://yeyak.seoul.go.kr/web/common/file/FileDown.do?file_id=17539382837331OBNLKXT4UQNJKY99GNBARXE8",
        "telephone": "02-2127-5389",
        "detailText": "1. 공공시설 예약서비스 이용시 필수 준수사항\n모든 서비스의 이용은 담당 기관의 규정에 따릅니다. 각 시설의 규정 및 허가조건을 반드시 준수하여야 합니다.\n각 관리기관의 시설물과 부대시설을 이용함에 있어 담당자들과 협의 후 사용합니다.\n각 관리기관의 사고 발생시 서울시청에서는 어떠한 책임도 지지않습니다.\n시설이용료 납부는 각 관리기관에서 규정에 준 합니다.\n본 사이트와 각 관리기관의 규정을 위반할시에는 시설이용 취소 및 시설이용 불허의 조치를 취할 수 있습니다.\n접수시간을 기준으로 브라우저에서 새로고침을 하면 변경된 정보를 볼 수 있습니다.\n2. 시설예약\n비회원일 경우에는 실명 확인을 통하여 사용하실 수 있으며 서울시 통합 회원에 가입 하시게 되면 서울시에서 제공하는 다양하고 많은 혜택을 받으실 수 있습니다.\n3. 상세내용\n○ 접수방법\n\n- 인터넷 접수 : 서울시 공공서비스예약 홈페이지(동대문구 자동심장충격기 관리자 검색)\n\n○ 대상자\n\n- 동대문구 내 자동심장충격기 설치시설 관리자\n\n※ 총 신청인원 5명 미만일 경우 교육이 진행되지 않으므로 참고 바랍니다. (2일전 연락드립니다.)\n\n- 교육수료증 요청시 발급해드리겠습니다. (성함/생년월일/핸드폰 번호/이메일 주소 필요)\n\n○ 교육일정\n\n- 매월 첫째주 셋째주 금요일 15시~17시 ( 공휴일 제외, 변동가능성 있음 )\n\n- 교육 캘린더 참고 바랍니다.\n\n○ 담당자 연락처\n\n- ☎ 02-2127-5389 4. 주의사항\n*신청 인원이 5인 미만인 경우 폐강되오니 참고바랍니다. (사전에 연락)"
      }
    ]
  },
  {
    "id": "seoul-education-9705b61b",
    "name": "동대문구청 서울한방진흥센터",
    "fullPlaceName": "동대문구청 서울한방진흥센터",
    "operationScope": "insideSeoul",
    "district": "동대문구",
    "locationLabel": "서울 동대문구",
    "primaryCategory": "scienceDigital",
    "categoryNames": [
      "scienceDigital"
    ],
    "originalCategoryNames": [
      "자연/과학"
    ],
    "longitude": 127.037586191,
    "latitude": 37.5805999642,
    "imageUrl": "https://yeyak.seoul.go.kr/web/common/file/FileDown.do?file_id=1794204017924XL1VTGBJDCZQ2SCDW148F8FSI",
    "officialUrl": "https://yeyak.seoul.go.kr/web/reservation/selectReservView.do?rsv_svc_id=S261109150022261315",
    "programCount": 1,
    "programs": [
      {
        "serviceId": "S261109150022261315",
        "title": "[학술세미나] 한의학 전통문화의 AI디지털 대전환",
        "originalCategory": "자연/과학",
        "category": "scienceDigital",
        "statusText": "접수중",
        "paidType": "무료",
        "targetText": "제한없음(누구나)",
        "audienceTags": [
          "all"
        ],
        "receptionStartAt": "2026-11-10T12:00:00",
        "receptionEndAt": "2026-12-09T12:00:00",
        "useStartAt": "2026-11-09T00:00:00",
        "useEndAt": "2026-12-10T00:00:00",
        "serviceUrl": "https://yeyak.seoul.go.kr/web/reservation/selectReservView.do?rsv_svc_id=S261109150022261315",
        "imageUrl": "https://yeyak.seoul.go.kr/web/common/file/FileDown.do?file_id=1794204017924XL1VTGBJDCZQ2SCDW148F8FSI",
        "telephone": "",
        "detailText": "1. 공공시설 예약서비스 이용시 필수 준수사항\n모든 서비스의 이용은 담당 기관의 규정에 따릅니다. 각 시설의 규정 및 허가조건을 반드시 준수하여야 합니다.\n각 관리기관의 시설물과 부대시설을 이용함에 있어 담당자들과 협의 후 사용합니다.\n각 관리기관의 사고 발생시 서울시청에서는 어떠한 책임도 지지않습니다.\n시설이용료 납부는 각 관리기관에서 규정에 준 합니다.\n본 사이트와 각 관리기관의 규정을 위반할시에는 시설이용 취소 및 시설이용 불허의 조치를 취할 수 있습니다.\n접수시간을 기준으로 브라우저에서 새로고침을 하면 변경된 정보를 볼 수 있습니다.\n2. 시설예약\n비회원일 경우에는 실명 확인을 통하여 사용하실 수 있으며 서울시 통합 회원에 가입 하시게 되면 서울시에서 제공하는 다양하고 많은 혜택을 받으실 수 있습니다.\n3. 상세내용\n\n전통 한의학이 인공지능 (AI) 과 디지털 트윈 등 첨단 미래기술과 조우하여 새로운 전환점을 만지하고 있습니다 . 이번 세미나에서는 학계와 혁신 기술기업 , 인문 &middot;ESG 분야의 전문가들을 모시고 한의학의 미래 청사진을 논의하고자 합니다 . 동대문구와 서울한방진흥센터가 정성을 다해 마련하였습니다 . 관심있는 시민여러분들의 많은 참여를 부탁드립니다 . \n\n■ 대상 : 제한없음 ( 누구나 ) \n\n■ 장소 : 서울한방진흥센터 3 층 다목적 강당\n\n■ 일시 : 2026. 12. 10. 14:00 ~ 17:30 \n\n■ 접수기간 : 2026. 11. 10. 12:00 ~ 2026. 12. 09. 16:00 \n\n■ 선정방법 : 선착순( 60 명)\n\n■ 신청제한 : 1 회에 2 명까지만 가능\n\n■ 취소기간 : 이용일 1 일 전까지\n\n■ 문의 : 서울한방진흥센터장 / 서울약령시한의약박물관장 윤성준 (***) \n\n4. 주의사항"
      }
    ]
  },
  {
    "id": "seoul-education-150dbdc",
    "name": "서울동물복지지원센터 동대문",
    "fullPlaceName": "서울동물복지지원센터 동대문",
    "operationScope": "insideSeoul",
    "district": "동대문구",
    "locationLabel": "서울 동대문구",
    "primaryCategory": "craftMaking",
    "categoryNames": [
      "craftMaking",
      "natureEnvironment"
    ],
    "originalCategoryNames": [
      "기타"
    ],
    "longitude": 127.02937,
    "latitude": 37.58217,
    "imageUrl": "https://yeyak.seoul.go.kr/web/common/file/FileDown.do?file_id=17675802338791HDD03UQY44KAVCTRNZF1R9KP",
    "officialUrl": "https://yeyak.seoul.go.kr/web/reservation/selectReservView.do?rsv_svc_id=S250718140132534995",
    "programCount": 2,
    "programs": [
      {
        "serviceId": "S250718140132534995",
        "title": "★어린이 동물사랑 교육 {서울시립동물복지지원센터 동대문}",
        "originalCategory": "기타",
        "category": "natureEnvironment",
        "statusText": "예약마감",
        "paidType": "무료",
        "targetText": "어린이(6~7세), 초등학생(8~13세)",
        "audienceTags": [
          "children",
          "family"
        ],
        "receptionStartAt": "2026-02-23T00:01:00",
        "receptionEndAt": "2026-12-31T00:02:00",
        "useStartAt": "2026-01-01T00:00:00",
        "useEndAt": "2026-12-31T00:00:00",
        "serviceUrl": "https://yeyak.seoul.go.kr/web/reservation/selectReservView.do?rsv_svc_id=S250718140132534995",
        "imageUrl": "https://yeyak.seoul.go.kr/web/common/file/FileDown.do?file_id=17675802338791HDD03UQY44KAVCTRNZF1R9KP",
        "telephone": "02-921-2412",
        "detailText": "1. 공공시설 예약서비스 이용시 필수 준수사항\n모든 서비스의 이용은 담당 기관의 규정에 따릅니다. 각 시설의 규정 및 허가조건을 반드시 준수하여야 합니다.\n각 관리기관의 시설물과 부대시설을 이용함에 있어 담당자들과 협의 후 사용합니다.\n각 관리기관의 사고 발생시 서울시청에서는 어떠한 책임도 지지않습니다.\n시설이용료 납부는 각 관리기관에서 규정에 준 합니다.\n본 사이트와 각 관리기관의 규정을 위반할시에는 시설이용 취소 및 시설이용 불허의 조치를 취할 수 있습니다.\n접수시간을 기준으로 브라우저에서 새로고침을 하면 변경된 정보를 볼 수 있습니다.\n2. 시설예약\n비회원일 경우에는 실명 확인을 통하여 사용하실 수 있으며 서울시 통합 회원에 가입 하시게 되면 서울시에서 제공하는 다양하고 많은 혜택을 받으실 수 있습니다.\n3. 상세내용\n\n< 교육 목적 > \n\n미래에 반려인을 꿈꾸는 어린이들을 대상으로\n\n동물과 직접 만나보며 생명의 소중함을 알리고\n\n올바른 가치관 형성을 목표로 하는\n\n동물보호 교육입니다. \n\n<12 월 프로그램> \n\n12/12(토) 15:00 - 초등 교육 (초등고학년, 초등학교 4~6학년 대상) \n\n12/26(토) 15:00 - 어린이 교육 (미취학 아동, 초등학교 1~3학년 대상) \n\n*연령대 별로 프로그램 일정이 다르니 확인 후 신청 바랍니다.\n\n*일정 별로 시작하는 시간이 다르니 확인 후 신청 바랍니다. \n\n*이용자 신청 수는 참여하는 아동기준 입니다.\n\n*신청자에게 교육 전 문자 안내가 발송 됩니다. \n\n< 프로그램 내용 > \n\n① 초등 교육 ( 초등학교 4~6학년 대상 ) \n\n서울시립동물복지지원센터 동대문 역할 소개 및 시설 탐방 \n\n올바른 펫티켓 학습 (ABC 로 인사하기 , 나무자세로 서있기 ) \n\n유기동물 만나보기\n\n올바른 펫티켓 체험 \n\n행동언어 퀴즈 \n\n행동언어 탐구서 작성하기 \n\n② 어린이 교육 ( 미취학 아동 , 초등학교 1~3학년 대상 ) \n\n서울시립동물복지지원센터 동대문 역할 소개 및 시설 탐방 \n\n유기동물 이해하기 \n\n반려동물 입양 전 생각해야 할 것 \n\n유기동물 만나보기 \n\n입양 프로필 포스터 그리기 \n\n< 운영개요 > \n\n1) 모집기간 : 2026 년 매달 말, 1개월 단위로 모집 \n\n2) 교육날짜 : 희망하는 날짜에 신청 (대상연령 확인 필수) \n\n3)교육시간 : 14:00, 15:00 , 16:00 시작 (90 분 진행 ) \n\n*일정마다 교육 시간시작이 상이하니 꼭 확인 바랍니다. \n\n4) 모집대상 : 미취학 아동 (6~7 세 ), 초등학생 ( 1~6 학년) \n\n*보호자 미동반 교육입니다. 대기 공간이 따로 제공되지 않습니다. \n\n5) 모집인원 : 회차당 5 명 이상 ~12 명 이하 (정원 미달시 교육이 취소 될 수 있음) \n\n6) 교육장소 : 서울시립동물복지지원센터 동대문 ( 서울시 동대문구 무학로 201, 1 층 ) \n\n7) 신청방법 : 서울시공공서비스예약을 통해 신청 \n\n7) 참가비용 : 무료 \n\n* 교육 중 내부 기록용으로 사진촬영 이 이루어질 수 있음을 알려드립니다. 감사합니다. \n\n< 오시는 길 안내 > \n\n1) 대중교통 이용 : 6 호선 안암역 3 번 출구 - 도보 약 8 분 소요\n\n2) 자가용 이용 : 고려대 서울캠퍼스 후문 주차장 서울 성북구 안암로9가길 80-1(도보 5분, 유료, 2시간 기준 약 6,500원) \n\n문의 연락처 : 02-921-2412 \n\n4. 주의사항"
      },
      {
        "serviceId": "S260310175804655180",
        "title": "2026년 서울 반려동물 시민학교(동대문)",
        "originalCategory": "기타",
        "category": "craftMaking",
        "statusText": "접수종료",
        "paidType": "무료",
        "targetText": "성인",
        "audienceTags": [
          "adult",
          "family"
        ],
        "receptionStartAt": "2026-03-11T09:00:00",
        "receptionEndAt": "2026-11-30T00:00:00",
        "useStartAt": "2026-03-10T00:00:00",
        "useEndAt": "2026-12-31T00:00:00",
        "serviceUrl": "https://yeyak.seoul.go.kr/web/reservation/selectReservView.do?rsv_svc_id=S260310175804655180",
        "imageUrl": "https://yeyak.seoul.go.kr/web/common/file/FileDown.do?file_id=1785835394600TOEIVA3CMA9VFZ4HKMLXCR4D5",
        "telephone": "02-921-2412",
        "detailText": "1. 공공시설 예약서비스 이용시 필수 준수사항\n모든 서비스의 이용은 담당 기관의 규정에 따릅니다. 각 시설의 규정 및 허가조건을 반드시 준수하여야 합니다.\n각 관리기관의 시설물과 부대시설을 이용함에 있어 담당자들과 협의 후 사용합니다.\n각 관리기관의 사고 발생시 서울시청에서는 어떠한 책임도 지지않습니다.\n시설이용료 납부는 각 관리기관에서 규정에 준 합니다.\n본 사이트와 각 관리기관의 규정을 위반할시에는 시설이용 취소 및 시설이용 불허의 조치를 취할 수 있습니다.\n접수시간을 기준으로 브라우저에서 새로고침을 하면 변경된 정보를 볼 수 있습니다.\n2. 시설예약\n비회원일 경우에는 실명 확인을 통하여 사용하실 수 있으며 서울시 통합 회원에 가입 하시게 되면 서울시에서 제공하는 다양하고 많은 혜택을 받으실 수 있습니다.\n3. 상세내용\n\n2026년 서울 반려동물 시민학교(동대문) \n\n■ 교육장소: 서울시립동물복지지원센터 동대문 \n\n(서울 동대문구 무학로 201, 2층 교육실)\n\n■ 주차안내: 고려대 서울캠퍼스 후문 주차장/서울 성북구 안암로9가길 80-1(도보 5분, 유료, 2시간 기준 약 6,500원)\n\n■ 교육내용:\n\n1) 반려견 사회화교육 : 1회 신청시 3주 교육과정 \n\n일정= 매월 첫째주 토요일에 시작하여 3주 동안 매주 토요일 교육 참여 후 수료\n\n시간= 사회화 A반( 1살 미만 자견 ) : 10:00~11:30 / 사회화 B반( 1살 이상 성견 ) 12:00~13:30 \n\n대상= 타견, 타인, 환경 등 적응이 어려운 반려견의 교육이 필요한 반려가정에게 추천 \n\n인원= 1 마리당 보호자 최대 2인 (대표자 1명이 신청)\n\n※예시 : 9월달 중 8개월 자견 사회화 교육 희망할 시 &rarr; 9월 5일(토) 사회화 A반 신청 &rarr; 9월 5일, 12일, 19일 교육 (총 3회 참여)\n\n10월달 중 2살 성견 사회화 교육 희망할 시 &rarr; 10월 10일(토) 사회화 B반 신청 &rarr; 10월 10일, 17일, 24일 교육 (총 3회 참여)\n\n2) 반려견 문제행동 교정반 : 1회 신청시 4주 교육과정 \n\n일정= 매월 첫번째 일요일에 시작하여 4주 동안 매주 일요일 교육 참여 후 수료\n\n시간= 행동교정 A반 : 10:00~11:30 / 행동교정 B반 13:00~14:30 / 행동교정 C반 15:00~16:30 \n\n**<11월 핼동교정반 일정>\n\n11/1 \n\n11/8\n\n11/22\n\n11/29\n\n(*11/15 에는 강의가 없습니다 !! XXXX ★)\n\n대상= 짖음, 공격성, 산책, 배변 등 문제행동 교정 및 개선 이 필요한 반려가정에게 추천\n\n인원= 1 마리당 보호자 최대 2인 (대표자 1명이 신청)\n\n※예시 : 9월달 중 행동교정 교육 희망할 시 &rarr; 9월 6일(일) 행동교정(희망시간) 반 신청 &rarr; 9월 6일, 13일, 20일,27일 교육 (총 4회 참여)\n\n*행동교정 교육에는 반려견 나이에 관계없이 희망하는 시간대를 선택해주시면 됩니다.\n\n*9~10월 중 행동교정 수료 가정에는 11월 중 행동교정 심화반 참여 기회가 주어집니다. 10월 중 신청 오픈 예정. \n\n■ 교육비용: 무료\n\n(단, 더 많은 참여자에게 교육 기회를 나누기 위해 참여 및 수료 후 같은 교육과정 중복 수강 불가능합니다. ) \n\n■ 기타안내: 반려견을 동반하는 모든 수업은 강의 당일 현장에서 광견병 예방접종 확인 예정 \n\n정원 초과시 대기자로 접수되며, 취소건에 따라 순차적으로 자동 예약 확정 처리\n\n■ 자세한 문의: 동대문센터 02-921-2412\n\n4. 주의사항"
      }
    ]
  },
  {
    "id": "seoul-education-ff356993",
    "name": "서울한방진흥센터",
    "fullPlaceName": "서울한방진흥센터",
    "operationScope": "insideSeoul",
    "district": "동대문구",
    "locationLabel": "서울 동대문구",
    "primaryCategory": "historyCulture",
    "categoryNames": [
      "historyCulture"
    ],
    "originalCategoryNames": [
      "교양/어학"
    ],
    "longitude": 127.037586191,
    "latitude": 37.5805999642,
    "imageUrl": "https://yeyak.seoul.go.kr/web/common/file/FileDown.do?file_id=1795004159957I9CEARW95ULIT5RG5LGIFE0SD",
    "officialUrl": "https://yeyak.seoul.go.kr/web/reservation/selectReservView.do?rsv_svc_id=S261117161357239439",
    "programCount": 1,
    "programs": [
      {
        "serviceId": "S261117161357239439",
        "title": "[무료] 한방북토크 :『500년 전의 조선사람들, 펜데믹에 할퀴다』역사 속 전염병을 통해 만나는 조선 사람들의 삶과 건강 이야기",
        "originalCategory": "교양/어학",
        "category": "historyCulture",
        "statusText": "접수중",
        "paidType": "무료",
        "targetText": "제한없음(누구나)",
        "audienceTags": [
          "all"
        ],
        "receptionStartAt": "2026-11-18T12:00:00",
        "receptionEndAt": "2026-12-15T12:00:00",
        "useStartAt": "2026-11-18T00:00:00",
        "useEndAt": "2026-12-16T00:00:00",
        "serviceUrl": "https://yeyak.seoul.go.kr/web/reservation/selectReservView.do?rsv_svc_id=S261117161357239439",
        "imageUrl": "https://yeyak.seoul.go.kr/web/common/file/FileDown.do?file_id=1795004159957I9CEARW95ULIT5RG5LGIFE0SD",
        "telephone": "",
        "detailText": "1. 공공시설 예약서비스 이용시 필수 준수사항\n모든 서비스의 이용은 담당 기관의 규정에 따릅니다. 각 시설의 규정 및 허가조건을 반드시 준수하여야 합니다.\n각 관리기관의 시설물과 부대시설을 이용함에 있어 담당자들과 협의 후 사용합니다.\n각 관리기관의 사고 발생시 서울시청에서는 어떠한 책임도 지지않습니다.\n시설이용료 납부는 각 관리기관에서 규정에 준 합니다.\n본 사이트와 각 관리기관의 규정을 위반할시에는 시설이용 취소 및 시설이용 불허의 조치를 취할 수 있습니다.\n접수시간을 기준으로 브라우저에서 새로고침을 하면 변경된 정보를 볼 수 있습니다.\n2. 시설예약\n비회원일 경우에는 실명 확인을 통하여 사용하실 수 있으며 서울시 통합 회원에 가입 하시게 되면 서울시에서 제공하는 다양하고 많은 혜택을 받으실 수 있습니다.\n3. 상세내용\n\n2026년 '문화가 있는 날'과 연계한 무료 강좌 <한의사와 함께하는 한방북토크> \n\n500년 전 조선, 전염병과 마주하다 \n\n역사 속 전염병을 통해 만나는 조선 사람들의 삶과 건강 이야기 \n\n『500년 전의 조선사람들, 팬데믹에 할퀴다』의 저자, 연세대학교 의과대학 인문사회의학교실 이경록 교수님과 함께하는 특별한 한방북토크! \n\n500년 전 조선을 휩쓴 역병, 당시 사람들은 어떻게 질병에 맞서고 일상을 지켜냈을까요? \n\n조선시대 전염병의 발생과 확산, 그로 인한 사회적 변화와 백성들의 삶을 살펴보고, 과거의 전염병 역사를 통해 오늘날 팬데믹의 의미와 시대를 넘어 이어지는 건강과 삶의 지혜를 함께 나눕니다. \n\n과거의 역병에서 오늘의 팬데믹을 읽는 시간! \n\n역사와 건강에 관한 흥미로운 이야기가 펼쳐지는 한방북토크에 여러분을 초대합니다. \n\n● 일시 : 2026년 12월 16일(수) / 14:00 ~ 16:00\n\n● 주제 : 역병의 시대, 과거의 역병에서 오늘의 팬데믹을 읽다\n\n● 도서 : <500년 전의 조선사람들, 펜데믹에 할퀴다>\n\n● 강사 : 이경록 교수(연세대학교 의과대학 의사학과)\n\n● 장소 : 서울한방진흥센터(서울약령시한의약박물관) 3층 다목적 강당 \n\n4. 주의사항\n□ 매달 마지막 수요일 은 박물관 입장료 가 무료 입니다.\n\n□ 참여 취소를 원하는 분은 반드시 교육 1일 전까지 취소 해 주시기 바랍니다.\n\n□ 교육 당일은 잔여 인원에 한하여 전화신청 이 가능합니다.\n\n□ 상기 일정 및 내용은 박물관 사정에 의해 변경될 수 있습니다.\n\n□ 상기 교육은 별도의 수료증이나 확인서 발급이 불가합니다."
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
      "craftMaking"
    ],
    "originalCategoryNames": [
      "공예/취미",
      "자연/과학"
    ],
    "longitude": 126.91945700031397,
    "latitude": 37.49483898546161,
    "imageUrl": "https://yeyak.seoul.go.kr/web/common/file/FileDown.do?file_id=1796184685052VD1P0SE51HTD4HTNLRB9ICVCS",
    "officialUrl": "https://yeyak.seoul.go.kr/web/reservation/selectReservView.do?rsv_svc_id=S261119092454947039",
    "programCount": 2,
    "programs": [
      {
        "serviceId": "S261119093110912276",
        "title": "[보라매공원]  소소한 즐거움 가족가드닝 (12월)",
        "originalCategory": "자연/과학",
        "category": "craftMaking",
        "statusText": "예약마감",
        "paidType": "유료",
        "targetText": "가족(초등학생)",
        "audienceTags": [
          "children",
          "family"
        ],
        "receptionStartAt": "2026-11-25T10:00:00",
        "receptionEndAt": "2026-12-24T17:00:00",
        "useStartAt": "2026-11-25T00:00:00",
        "useEndAt": "2026-12-25T00:00:00",
        "serviceUrl": "https://yeyak.seoul.go.kr/web/reservation/selectReservView.do?rsv_svc_id=S261119093110912276",
        "imageUrl": "https://yeyak.seoul.go.kr/web/common/file/FileDown.do?file_id=17954786677525NPYW3PQQFTITWQ46VP9IHKMX",
        "telephone": "02-2181-1177, 02-300-5574",
        "detailText": "1. 공공시설 예약서비스 이용시 필수 준수사항\n모든 서비스의 이용은 담당 기관의 규정에 따릅니다. 각 시설의 규정 및 허가조건을 반드시 준수하여야 합니다.\n각 관리기관의 시설물과 부대시설을 이용함에 있어 담당자들과 협의 후 사용합니다.\n각 관리기관의 사고 발생시 서울시청에서는 어떠한 책임도 지지않습니다.\n시설이용료 납부는 각 관리기관에서 규정에 준 합니다.\n본 사이트와 각 관리기관의 규정을 위반할시에는 시설이용 취소 및 시설이용 불허의 조치를 취할 수 있습니다.\n접수시간을 기준으로 브라우저에서 새로고침을 하면 변경된 정보를 볼 수 있습니다.\n2. 시설예약\n비회원일 경우에는 실명 확인을 통하여 사용하실 수 있으며 서울시 통합 회원에 가입 하시게 되면 서울시에서 제공하는 다양하고 많은 혜택을 받으실 수 있습니다.\n3. 상세내용\n[ 보라매공원 ] 소소한 즐거움 가족가드닝 \n\n- 12월; 크리스마스 트리 만들기 \n\n- 일 시 : 12 월 19 일(토), 25일 (금 ) / 10:30~12:00 \n\n- 대 상 : 7 세 이상 어린이 가족 \n\n- 인 원 : 8 가족 / 회 (* 최대 3 명 / 1 가족 ) \n\n- 운영장소 : 보라매공원 정원문화센터 ( 관리사무소 2 층 ) \n\n- 참 가 비 : 5,000 원 / 가족 (**재료는 가족당 1개 제공 ) \n\n- 예약방법 : 서울시 공공서비스예약을 통한 선착순 접수 \n\n- 문의전화 : 02-2181-1177, 02-300-5574 \n\n*** 주차장이 매우 협소하오니 가급적 대중교통을 이용해 주시기 바랍니다 . \n\n4. 주의사항\n< 참여자 주의사항 > \n\n1. 프로그램 예약 시간 5 분 전 도착 해주세요 . \n\n2. 무단결석은 이용을 원하는 다른 분들에게 피해를 주는 일입니다 . \n\n3. 원활한 진행을 위해 예약 취소는 프로그램 진행 1 일전까지 꼭 취소해 주세요 . \n\n4. 「 서울특별시 도시공원조례 제 19 조 ( 요금 등의 환불 ) 」 일부 개정에 따라 취소 수수료 가 발생합니다 (2021.6.1. 일부터 ). \n\n취소일 \n환불비율 \n\n이용예정일 7 일전 \n전액 환불 \n\n이용예정일 6~3 일전 \n사전 납부된 금액의 10% 공제 후 환불 \n\n이용예정일 2~1 일전 \n사전 납부된 금액의 30% 공제 후 환불 \n\n이용 당일 \n환불 불가 \n\n5. 사전 취소 없이 불참한 경우 , 이후 신청 프로그램에서 제외 될 수 있습니다 . \n\n6. 프로그램 관련 ( 내용변경 , 취소 등 ) 안내시 문자로 연락드리오니 예약시 휴대폰 SMS 수신거부를 체크하지 마세요 . \n\n7. 프로그램 참여 현장에서 촬영된 사진이나 동영상은 서울시 홍보자료로 사용될 수 있으니 , 원하시지 않는 분은 프로그램 시작 전에 말씀하여 주시기 바랍니다. \n\n8. 프로그램 예약은 전달25일 10시에 접수 시작됩니다.( 주말, 공휴일일 경우에는 익일 접수)\n\n<오시는 길> \n\n보라매공원역(신림선) - 1번출구 도보3분 \n\n보라매공원관리사무소 2층 정원문화센터"
      },
      {
        "serviceId": "S261119092454947039",
        "title": "[보라매공원] 힐링원예교실(12월)",
        "originalCategory": "공예/취미",
        "category": "craftMaking",
        "statusText": "예약마감",
        "paidType": "유료",
        "targetText": "성인",
        "audienceTags": [
          "adult"
        ],
        "receptionStartAt": "2026-11-25T10:00:00",
        "receptionEndAt": "2026-12-24T17:00:00",
        "useStartAt": "2026-11-25T00:00:00",
        "useEndAt": "2026-12-24T00:00:00",
        "serviceUrl": "https://yeyak.seoul.go.kr/web/reservation/selectReservView.do?rsv_svc_id=S261119092454947039",
        "imageUrl": "https://yeyak.seoul.go.kr/web/common/file/FileDown.do?file_id=1796184685052VD1P0SE51HTD4HTNLRB9ICVCS",
        "telephone": "02-2181-1177, 02-300-5574",
        "detailText": "1. 공공시설 예약서비스 이용시 필수 준수사항\n모든 서비스의 이용은 담당 기관의 규정에 따릅니다. 각 시설의 규정 및 허가조건을 반드시 준수하여야 합니다.\n각 관리기관의 시설물과 부대시설을 이용함에 있어 담당자들과 협의 후 사용합니다.\n각 관리기관의 사고 발생시 서울시청에서는 어떠한 책임도 지지않습니다.\n시설이용료 납부는 각 관리기관에서 규정에 준 합니다.\n본 사이트와 각 관리기관의 규정을 위반할시에는 시설이용 취소 및 시설이용 불허의 조치를 취할 수 있습니다.\n접수시간을 기준으로 브라우저에서 새로고침을 하면 변경된 정보를 볼 수 있습니다.\n2. 시설예약\n비회원일 경우에는 실명 확인을 통하여 사용하실 수 있으며 서울시 통합 회원에 가입 하시게 되면 서울시에서 제공하는 다양하고 많은 혜택을 받으실 수 있습니다.\n3. 상세내용\n[ 보라매공원 힐링원예교실 ] \n\n- 12월: 크리스마스 리스 만들기 \n\n- 일 시 : 12월 10일, 17일, 24일 (목요일) /10:30~12:00\n\n- 대 상 : 성인\n\n- 인 원 : 12명/회 \n\n- 운영장소 : 보라매공원 정원문화센터 (보라매공원관리사무소 2층) \n\n- 참 가 비 : 5,000원/인 \n\n- 준 비 물 : 화분 담아갈 가방\n\n- 예약방법 : 서울시 공공서비스예약을 통한 선착순 접수\n\n- 문의전화 : 02-2181-1177, 02-300-5574\n\n4. 주의사항\n< 참여자 주의사항 > \n\n1. 프로그램 예약 시간 5 분 전 도착 해주세요 . \n\n2. 무단결석은 이용을 원하는 다른 분들에게 피해를 주는 일입니다 . \n\n3. 원활한 진행을 위해 예약 취소는 프로그램 진행 1 일전까지 꼭 취소해 주세요 . \n\n4. 「 서울특별시 도시공원조례 제 19 조 ( 요금 등의 환불 ) 」 일부 개정에 따라 취소 수수료가 발생합니다 (2021.6.1. 일부터 ). \n\n취소일 \n환불비율 \n\n이용예정일 7 일전 \n전액 환불 \n\n이용예정일 6~3 일전 \n사전 납부된 금액의 10% 공제 후 환불 \n\n이용예정일 2~1 일전 \n사전 납부된 금액의 30% 공제 후 환불 \n\n이용 당일 \n환불 불가 \n\n5. 사전 취소 없이 불참한 경우 , 이후 신청 프로그램에서 제외 될 수 있습니다 . \n\n6. 프로그램 관련 ( 내용변경 , 취소 등 ) 안내시 문자로 연락드리오니 예약시 휴대폰 SMS 수신거부를 체크하지 마세요 . \n\n7. 프로그램 참여 현장에서 촬영된 사진이나 동영상은 서울시 홍보자료로 사용될 수 있으니 , 원하시지 않는 분은 프로그램 시작 전에 말씀하여 주시기 바랍니다. \n\n<오시는 길 >\n\n보라매공원역(신림선) - 1번출구 도보3분 \n\n보라매공원관리사무소 2층, 정원문화센터"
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
    "imageUrl": "https://yeyak.seoul.go.kr/web/common/file/FileDown.do?file_id=1795493379077MQ63EZWPXIWZA5AX89TSX8I7S",
    "officialUrl": "https://yeyak.seoul.go.kr/web/reservation/selectReservView.do?rsv_svc_id=S261124130028390107",
    "programCount": 1,
    "programs": [
      {
        "serviceId": "S261124130028390107",
        "title": "[월드컵공원]  우리가족 생화 크리스마스리스 만들기 (12월)",
        "originalCategory": "자연/과학",
        "category": "cookingFood",
        "statusText": "예약마감",
        "paidType": "유료",
        "targetText": "가족(초등학생)",
        "audienceTags": [
          "children",
          "family"
        ],
        "receptionStartAt": "2026-11-25T10:00:00",
        "receptionEndAt": "2026-12-24T17:00:00",
        "useStartAt": "2026-11-25T00:00:00",
        "useEndAt": "2026-12-25T00:00:00",
        "serviceUrl": "https://yeyak.seoul.go.kr/web/reservation/selectReservView.do?rsv_svc_id=S261124130028390107",
        "imageUrl": "https://yeyak.seoul.go.kr/web/common/file/FileDown.do?file_id=1795493379077MQ63EZWPXIWZA5AX89TSX8I7S",
        "telephone": "02-302-6678, 02-300-5574",
        "detailText": "1. 공공시설 예약서비스 이용시 필수 준수사항\n모든 서비스의 이용은 담당 기관의 규정에 따릅니다. 각 시설의 규정 및 허가조건을 반드시 준수하여야 합니다.\n각 관리기관의 시설물과 부대시설을 이용함에 있어 담당자들과 협의 후 사용합니다.\n각 관리기관의 사고 발생시 서울시청에서는 어떠한 책임도 지지않습니다.\n시설이용료 납부는 각 관리기관에서 규정에 준 합니다.\n본 사이트와 각 관리기관의 규정을 위반할시에는 시설이용 취소 및 시설이용 불허의 조치를 취할 수 있습니다.\n접수시간을 기준으로 브라우저에서 새로고침을 하면 변경된 정보를 볼 수 있습니다.\n2. 시설예약\n비회원일 경우에는 실명 확인을 통하여 사용하실 수 있으며 서울시 통합 회원에 가입 하시게 되면 서울시에서 제공하는 다양하고 많은 혜택을 받으실 수 있습니다.\n3. 상세내용\n[ 월드컵공원 ] 우리가족 크리스마스 생화 리스 만들기 \n\n- 12월: 유칼립투스 크리스마스 리스 만들기 \n\n- 일 시 : 12 월 23 일(수), 25일 (금 ) / 14:30~16:00 \n\n- 대 상 : 7 세 이상 어린이 가족 \n\n- 인 원 : 10 가족 / 회 (* 최대 3 명 / 1 가족 ) \n\n- 운영장소 : 노을 에코교실 요리방 ( 노을공원 주차장 앞 ) \n\n- 참 가 비 : 5,000 원 / 가족 (**재료는 가족당 1개 제공 ) \n\n- 예약방법 : 서울시 공공서비스예약을 통한 선착순 접수 \n\n- 문의전화 : 02-302-6687, 02-300-5574 \n\n4. 주의사항\n< 참여자 주의사항 > \n\n1. 프로그램 예약 시간 5 분 전 도착 해주세요 . \n\n2. 무단결석은 이용을 원하는 다른 분들에게 피해를 주는 일입니다 . \n\n3. 원활한 진행을 위해 예약 취소는 프로그램 진행 1 일전까지 꼭 취소해 주세요 . \n\n4. 「 서울특별시 도시공원조례 제 19 조 ( 요금 등의 환불 ) 」 일부 개정에 따라 취소 수수료 가 발생합니다 (2021.6.1. 일부터 ). \n\n취소일 \n환불비율 \n\n이용예정일 7 일전 \n전액 환불 \n\n이용예정일 6~3 일전 \n사전 납부된 금액의 10% 공제 후 환불 \n\n이용예정일 2~1 일전 \n사전 납부된 금액의 30% 공제 후 환불 \n\n이용 당일 \n환불 불가 \n\n5. 사전 취소 없이 불참한 경우 , 이후 신청 프로그램에서 제외 될 수 있습니다 . \n\n6. 프로그램 관련 ( 내용변경 , 취소 등 ) 안내시 문자로 연락드리오니 예약시 휴대폰 SMS 수신거부를 체크하지 마세요 . \n\n7. 프로그램 참여 현장에서 촬영된 사진이나 동영상은 서울시 홍보자료로 사용될 수 있으니 , 원하시지 않는 분은 프로그램 시작 전에 말씀하여 주시기 바랍니다. \n\n8. 프로그램 예약은 전달25일 10시에 접수 시작됩니다.( 주말, 공휴일일 경우에는 익일 접수)"
      }
    ]
  },
  {
    "id": "seoul-education-a616f293",
    "name": "레드로드예술실험센터",
    "fullPlaceName": "레드로드예술실험센터",
    "operationScope": "insideSeoul",
    "district": "마포구",
    "locationLabel": "서울 마포구",
    "primaryCategory": "craftMaking",
    "categoryNames": [
      "craftMaking"
    ],
    "originalCategoryNames": [
      "교양/어학"
    ],
    "longitude": 126.92093,
    "latitude": 37.55248,
    "imageUrl": "https://yeyak.seoul.go.kr/web/common/file/FileDown.do?file_id=1796101519002HVVKEKDS533S2VQNTX1JSDT5R",
    "officialUrl": "https://yeyak.seoul.go.kr/web/reservation/selectReservView.do?rsv_svc_id=S261201140519973949",
    "programCount": 1,
    "programs": [
      {
        "serviceId": "S261201140519973949",
        "title": "명사초청 특별 강연 - 사람과 도시를 바꾸는 생각 (레드로드예술실험센터)",
        "originalCategory": "교양/어학",
        "category": "craftMaking",
        "statusText": "접수중",
        "paidType": "무료",
        "targetText": "제한없음",
        "audienceTags": [
          "all",
          "youth",
          "adult"
        ],
        "receptionStartAt": "2026-12-01T00:00:00",
        "receptionEndAt": "2026-12-09T00:00:00",
        "useStartAt": "2026-12-01T00:00:00",
        "useEndAt": "2026-12-11T00:00:00",
        "serviceUrl": "https://yeyak.seoul.go.kr/web/reservation/selectReservView.do?rsv_svc_id=S261201140519973949",
        "imageUrl": "https://yeyak.seoul.go.kr/web/common/file/FileDown.do?file_id=1796101519002HVVKEKDS533S2VQNTX1JSDT5R",
        "telephone": "02-322-6164",
        "detailText": "1. 공공시설 예약서비스 이용시 필수 준수사항\n모든 서비스의 이용은 담당 기관의 규정에 따릅니다. 각 시설의 규정 및 허가조건을 반드시 준수하여야 합니다.\n각 관리기관의 시설물과 부대시설을 이용함에 있어 담당자들과 협의 후 사용합니다.\n각 관리기관의 사고 발생시 서울시청에서는 어떠한 책임도 지지않습니다.\n시설이용료 납부는 각 관리기관에서 규정에 준 합니다.\n본 사이트와 각 관리기관의 규정을 위반할시에는 시설이용 취소 및 시설이용 불허의 조치를 취할 수 있습니다.\n접수시간을 기준으로 브라우저에서 새로고침을 하면 변경된 정보를 볼 수 있습니다.\n2. 시설예약\n비회원일 경우에는 실명 확인을 통하여 사용하실 수 있으며 서울시 통합 회원에 가입 하시게 되면 서울시에서 제공하는 다양하고 많은 혜택을 받으실 수 있습니다.\n3. 상세내용\n[모집 안내] \n\n운영 기간: 2026년 12월 11일 16:00 ~ 18:00 (1부 16:00~17:00, 2부 17:00~18:00)\n\n운영 장소: 레드로드 예술실험센터 \n\n모집 인원: 24명(선착순모집)\n\n신청 대상: 청년, 대학생, 문화기획자, 마포구 주민 등 누구나 참여가능\n\n모집 방식: 포스터 내 QR코드 신청 , 서울시공공예약서비스 예약\n\nURL: 12월 11일 명사초청 특별강연 사람과 도시를 바꾸는 생각 수강자 모집 - 네이버 폼 (*첨부한 URL 링크 작성 필수) \n\n강의 내용: 1부 류재현 감독(문화기획자&middot;상상공장) 도시는 어떻게 콘텐츠가 되는가? , 2부 안시준 대표(한국랩이어) 나는 지금 어떻게 살고 있는가? \n\n4. 주의사항\n* 신청 후 프로그램 당일에 사전 취소요청없이 미참여 시 이후 일정은 모두 일괄 취소 됩니다.\n\n* 참여일에 프로그램 미참여 시 이후 모든 프로그램에 참여 불가 합니다.(강의 시작일 2일 전까지 취소 연락 시 취소가능)\n\n*프로그램 참여자는 센터 공식 SNS 및 홍보물에 활용될 수 있는 사진 및 영상 촬영에 동의한 것으로 간주됩니다.\n\n* 참가 확정은 이메일 로 안내드립니다.-"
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
      "craftMaking",
      "scienceDigital"
    ],
    "originalCategoryNames": [
      "자연/과학"
    ],
    "longitude": 126.92192145382099,
    "latitude": 37.54410402749946,
    "imageUrl": "https://yeyak.seoul.go.kr/web/common/file/FileDown.do?file_id=1793060083019V6T8MUUCH0CEKX6KKHH06QERY",
    "officialUrl": "https://yeyak.seoul.go.kr/web/reservation/selectReservView.do?rsv_svc_id=S261019141333223259",
    "programCount": 4,
    "programs": [
      {
        "serviceId": "S261023162909946017",
        "title": "★마포365천문대_주말 관측 프로그램_초등학생 이상",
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
        "receptionEndAt": "2026-12-30T23:00:00",
        "useStartAt": "2026-10-23T00:00:00",
        "useEndAt": "2026-12-31T00:00:00",
        "serviceUrl": "https://yeyak.seoul.go.kr/web/reservation/selectReservView.do?rsv_svc_id=S261023162909946017",
        "imageUrl": "https://yeyak.seoul.go.kr/web/common/file/FileDown.do?file_id=179306037068557ZQXRFNIQJ5GDM1PRSFQBXCQ",
        "telephone": "02-6958-7056",
        "detailText": "1. 공공시설 예약서비스 이용시 필수 준수사항\n모든 서비스의 이용은 담당 기관의 규정에 따릅니다. 각 시설의 규정 및 허가조건을 반드시 준수하여야 합니다.\n각 관리기관의 시설물과 부대시설을 이용함에 있어 담당자들과 협의 후 사용합니다.\n각 관리기관의 사고 발생시 서울시청에서는 어떠한 책임도 지지않습니다.\n시설이용료 납부는 각 관리기관에서 규정에 준 합니다.\n본 사이트와 각 관리기관의 규정을 위반할시에는 시설이용 취소 및 시설이용 불허의 조치를 취할 수 있습니다.\n접수시간을 기준으로 브라우저에서 새로고침을 하면 변경된 정보를 볼 수 있습니다.\n2. 시설예약\n비회원일 경우에는 실명 확인을 통하여 사용하실 수 있으며 서울시 통합 회원에 가입 하시게 되면 서울시에서 제공하는 다양하고 많은 혜택을 받으실 수 있습니다.\n3. 상세내용\n\n4. 주의사항\n※ 신청 시 유의 사항 ※ \n\n&bull; 본 프로그램은 초등학생 이상(만 7세 이상) 신청 가능합니다. (미취악 아동은 신청 불가합니다 &rarr; 신청 시 자동 취소 처리 됨)\n\n&bull; 미성년자는 반드시 보호자를 포함하여 신청하여 주시고, 미성년자는 보호자 자격으로 신청이 불가합니다. \n\n&bull; 정규프로그램은 정원미달 시 폐강처리됩니다.(최소 운영 인원: 5명) \n\n&bull; 신청 시 학년을 표기하지 않은 경우 자동취소 처리됩니다. \n\n&bull; 날이 흐리거나, 우천 시 인공천체 수업으로 대체됩니다. \n\n&bull; 위의 유의 사항을 준수하지 않은 경우, 자동취소처리 되오니 유의하시기 바랍니다."
      },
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
        "receptionEndAt": "2026-12-30T23:00:00",
        "useStartAt": "2026-10-23T00:00:00",
        "useEndAt": "2026-12-31T00:00:00",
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
        "receptionEndAt": "2026-12-30T23:00:00",
        "useStartAt": "2026-10-23T00:00:00",
        "useEndAt": "2026-12-31T00:00:00",
        "serviceUrl": "https://yeyak.seoul.go.kr/web/reservation/selectReservView.do?rsv_svc_id=S261019141333223259",
        "imageUrl": "https://yeyak.seoul.go.kr/web/common/file/FileDown.do?file_id=1793060083019V6T8MUUCH0CEKX6KKHH06QERY",
        "telephone": "02-6958-7056",
        "detailText": "1. 공공시설 예약서비스 이용시 필수 준수사항\n모든 서비스의 이용은 담당 기관의 규정에 따릅니다. 각 시설의 규정 및 허가조건을 반드시 준수하여야 합니다.\n각 관리기관의 시설물과 부대시설을 이용함에 있어 담당자들과 협의 후 사용합니다.\n각 관리기관의 사고 발생시 서울시청에서는 어떠한 책임도 지지않습니다.\n시설이용료 납부는 각 관리기관에서 규정에 준 합니다.\n본 사이트와 각 관리기관의 규정을 위반할시에는 시설이용 취소 및 시설이용 불허의 조치를 취할 수 있습니다.\n접수시간을 기준으로 브라우저에서 새로고침을 하면 변경된 정보를 볼 수 있습니다.\n2. 시설예약\n비회원일 경우에는 실명 확인을 통하여 사용하실 수 있으며 서울시 통합 회원에 가입 하시게 되면 서울시에서 제공하는 다양하고 많은 혜택을 받으실 수 있습니다.\n3. 상세내용\n\n4. 주의사항\n※ 신청 시 유의 사항 ※ \n\n&bull; 본 프로그램은 초등학생 이상(만 7세 이상) 신청 가능합니다. (미취악 아동은 신청 불가합니다 &rarr; 신청 시 자동 취소 처리 됨)\n\n&bull; 미성년자는 반드시 보호자를 포함하여 신청하여 주시고, 미성년자는 보호자 자격으로 신청이 불가합니다. \n\n&bull; 정규프로그램은 정원미달 시 폐강처리됩니다.(최소 운영 인원: 5명) \n\n&bull; 신청 시 학년을 표기하지 않은 경우 자동취소 처리됩니다. \n\n&bull; 날이 흐리거나, 우천 시 인공천체 수업으로 대체됩니다. \n\n&bull; 위의 유의 사항을 준수하지 않은 경우, 자동취소처리 되오니 유의하시기 바랍니다."
      },
      {
        "serviceId": "S261130101012871186",
        "title": "마포365천문대 달 액자 만들기 원데이 클래스",
        "originalCategory": "자연/과학",
        "category": "craftMaking",
        "statusText": "접수중",
        "paidType": "유료",
        "targetText": "제한없음(중학생부터 성인까지)",
        "audienceTags": [
          "teen",
          "adult"
        ],
        "receptionStartAt": "2026-12-03T13:00:00",
        "receptionEndAt": "2026-12-22T17:00:00",
        "useStartAt": "2026-11-30T00:00:00",
        "useEndAt": "2026-12-23T00:00:00",
        "serviceUrl": "https://yeyak.seoul.go.kr/web/reservation/selectReservView.do?rsv_svc_id=S261130101012871186",
        "imageUrl": "https://yeyak.seoul.go.kr/web/common/file/FileDown.do?file_id=1796028742656INC1KQEG2CQWIE0TVV7XTD597",
        "telephone": "",
        "detailText": "1. 공공시설 예약서비스 이용시 필수 준수사항\n모든 서비스의 이용은 담당 기관의 규정에 따릅니다. 각 시설의 규정 및 허가조건을 반드시 준수하여야 합니다.\n각 관리기관의 시설물과 부대시설을 이용함에 있어 담당자들과 협의 후 사용합니다.\n각 관리기관의 사고 발생시 서울시청에서는 어떠한 책임도 지지않습니다.\n시설이용료 납부는 각 관리기관에서 규정에 준 합니다.\n본 사이트와 각 관리기관의 규정을 위반할시에는 시설이용 취소 및 시설이용 불허의 조치를 취할 수 있습니다.\n접수시간을 기준으로 브라우저에서 새로고침을 하면 변경된 정보를 볼 수 있습니다.\n2. 시설예약\n비회원일 경우에는 실명 확인을 통하여 사용하실 수 있으며 서울시 통합 회원에 가입 하시게 되면 서울시에서 제공하는 다양하고 많은 혜택을 받으실 수 있습니다.\n3. 상세내용\n\n&crarr; \n[해당 프로그램은 만들기 위주 프로그램으로 청소년(16세 이상)부터 성인까지만 참여가 가능합니다!] \n\n[기타 문의 전화]\n\nTel. ***[마포365천문대] \n\n4. 주의사항\n※ 주의 사항 ※ \n\n1. 본 프로그램은 청소년(16세 이상)부터 성인까지 모두가 참여가 가능한 프로그램입니다.\n\n2. 본 프로그램은 수강료 외 재료비(실비)가 모두 포함된 금액으로 운영되며, 수강료에 포함되어 있습니다.\n\n3. 본 프로그램은 사전예약제로 운영되며 접수 마감 시 종료됩니다.\n\n4. 원활한 프로그램 운영을 위하여 당일 노쇼의 경우, 차후 모든 프로그램 이용에 제한될 수 있습니다."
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
    "imageUrl": "https://yeyak.seoul.go.kr/web/common/file/FileDown.do?file_id=1795492473674RKIU3OMA2XPTM0HHVG3Q2TATT",
    "officialUrl": "https://yeyak.seoul.go.kr/web/reservation/selectReservView.do?rsv_svc_id=S261124093150069119",
    "programCount": 1,
    "programs": [
      {
        "serviceId": "S261124093150069119",
        "title": "[월드컵공원] 꽁지 불빛 반딧불이 해설(12월)",
        "originalCategory": "자연/과학",
        "category": "natureEnvironment",
        "statusText": "접수중",
        "paidType": "무료",
        "targetText": "제한없음",
        "audienceTags": [
          "all"
        ],
        "receptionStartAt": "2026-11-25T10:00:00",
        "receptionEndAt": "2026-12-28T17:00:00",
        "useStartAt": "2026-11-25T00:00:00",
        "useEndAt": "2026-12-29T00:00:00",
        "serviceUrl": "https://yeyak.seoul.go.kr/web/reservation/selectReservView.do?rsv_svc_id=S261124093150069119",
        "imageUrl": "https://yeyak.seoul.go.kr/web/common/file/FileDown.do?file_id=1795492473674RKIU3OMA2XPTM0HHVG3Q2TATT",
        "telephone": "02-302-6687",
        "detailText": "1. 공공시설 예약서비스 이용시 필수 준수사항\n모든 서비스의 이용은 담당 기관의 규정에 따릅니다. 각 시설의 규정 및 허가조건을 반드시 준수하여야 합니다.\n각 관리기관의 시설물과 부대시설을 이용함에 있어 담당자들과 협의 후 사용합니다.\n각 관리기관의 사고 발생시 서울시청에서는 어떠한 책임도 지지않습니다.\n시설이용료 납부는 각 관리기관에서 규정에 준 합니다.\n본 사이트와 각 관리기관의 규정을 위반할시에는 시설이용 취소 및 시설이용 불허의 조치를 취할 수 있습니다.\n접수시간을 기준으로 브라우저에서 새로고침을 하면 변경된 정보를 볼 수 있습니다.\n2. 시설예약\n비회원일 경우에는 실명 확인을 통하여 사용하실 수 있으며 서울시 통합 회원에 가입 하시게 되면 서울시에서 제공하는 다양하고 많은 혜택을 받으실 수 있습니다.\n3. 상세내용\n\n환경지표곤충, \n\n\"꽁지 불빛\" 반딧불이 해설 프로그램 \n\n- 운영장소 : 월드컵공원 반딧불이 생태관 (노을공원 주차장 입구 위치) \n\n- 운영일시 : 2026년 12월 8, 15, 22, 29일 ( 화요일) / 10시 30분 (30~40분)\n\n* 단체예약 시 일자 및 시간 변경은 담당자(02-302-6687)와 조율 후 가능합니다. \n\n* 해설 및 반딧불이 관리 시간에는 전화연결이 어려울 수 있습니다.\n\n- 접수일시 : 2026년 11월 25일 10시~ 12월 28일 17시\n\n- 모집대상 : 누구나 (20명) \n\n- 문의처 : 02-302-6687 \n\n- 매월 일요일 , 월요일 , 공휴일은 정기휴관 \n\n< 프로그램 내용 > \n\n1. 생태와 특성 \n\n- 빛나는 별 개똥벌레 이야기\n\n- 환경지표곤충\n\n- 사자성어 형설지공 유래\n\n2. 우리나라 반딧불이 \n\n- 우리나라에서 살고 있는 반딧불이 특성 비교\n\n- 애반딧불이, 늦반딧불이, 파파리반딧불이\n\n3. 관찰 \n\n- 시기별 반딧불이 관찰 (11월 : 유충 관찰)\n\n- 표본 현미경 관찰\n\n- 인공증식하는 방법 안내\n\n* 프로그램시간 외 자유관람 가능 합니다 . \n\n4. 주의사항\n\n<대중교통> \n\n- 버스, 도보 이용\n\n월드컵파크 3단지 (난지천공원) 또는 서부면허시험장 하차 -> 노을공원 주차장 (도보 약 15분~20분) \n\n당산역(9호선) 8번 출구에서 광역9707탑승 &rarr; 난지한강공원 정류장 하차 &rarr; 노을공원 주차장 입구(도보 약 5분) \n\n- 지하철 , 유료 전기차 이용\n\n현장 사정에 따라 노을공원까지 전기차 운행이 안될 수 있으니 사전 확인 필수 (문의전화 : ***) \n\n6호선 월드컵경기장역 1번출구 -> 월드컵경기장 4거리(약 800m/도보 약 10분) -> 난지천공원 주차장에서 맹꽁이 전기차 탑승(유로/약10분) \n\n  [ 자가용 ] \n\n- 자가용 이용 시 노을공원 주차장으로 오시면 됩니다 . ( 주소 : 서울시 마포구 하늘공원로 108 / 구주소 : 서울시 마포구 상암동 481-6) \n\n--> \n\n-->"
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
        "statusText": "안내중",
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
    "id": "seoul-education-c8ab93b9",
    "name": "서울동물복지지원센터 마포",
    "fullPlaceName": "서울동물복지지원센터 마포",
    "operationScope": "insideSeoul",
    "district": "마포구",
    "locationLabel": "서울 마포구",
    "primaryCategory": "craftMaking",
    "categoryNames": [
      "craftMaking"
    ],
    "originalCategoryNames": [
      "기타"
    ],
    "longitude": 126.8933306355115,
    "latitude": 37.574831926173495,
    "imageUrl": "https://yeyak.seoul.go.kr/web/common/file/FileDown.do?file_id=1769497056032PAZNMZI49DVX85FB4Q2K8IGYV",
    "officialUrl": "https://yeyak.seoul.go.kr/web/reservation/selectReservView.do?rsv_svc_id=S260127152845723203",
    "programCount": 1,
    "programs": [
      {
        "serviceId": "S260127152845723203",
        "title": "2026 어린이 동물보호교육 (서울시립동물복지지원센터(마포))",
        "originalCategory": "기타",
        "category": "craftMaking",
        "statusText": "예약마감",
        "paidType": "무료",
        "targetText": "어린이(만6~7세), 초등학생(8~13세)",
        "audienceTags": [
          "children",
          "family"
        ],
        "receptionStartAt": "2026-07-01T00:00:00",
        "receptionEndAt": "2026-12-30T00:00:00",
        "useStartAt": "2026-01-26T00:00:00",
        "useEndAt": "2026-12-31T00:00:00",
        "serviceUrl": "https://yeyak.seoul.go.kr/web/reservation/selectReservView.do?rsv_svc_id=S260127152845723203",
        "imageUrl": "https://yeyak.seoul.go.kr/web/common/file/FileDown.do?file_id=1769497056032PAZNMZI49DVX85FB4Q2K8IGYV",
        "telephone": "02-2124-2833",
        "detailText": "1. 공공시설 예약서비스 이용시 필수 준수사항\n모든 서비스의 이용은 담당 기관의 규정에 따릅니다. 각 시설의 규정 및 허가조건을 반드시 준수하여야 합니다.\n각 관리기관의 시설물과 부대시설을 이용함에 있어 담당자들과 협의 후 사용합니다.\n각 관리기관의 사고 발생시 서울시청에서는 어떠한 책임도 지지않습니다.\n시설이용료 납부는 각 관리기관에서 규정에 준 합니다.\n본 사이트와 각 관리기관의 규정을 위반할시에는 시설이용 취소 및 시설이용 불허의 조치를 취할 수 있습니다.\n접수시간을 기준으로 브라우저에서 새로고침을 하면 변경된 정보를 볼 수 있습니다.\n2. 시설예약\n비회원일 경우에는 실명 확인을 통하여 사용하실 수 있으며 서울시 통합 회원에 가입 하시게 되면 서울시에서 제공하는 다양하고 많은 혜택을 받으실 수 있습니다.\n3. 상세내용\n\n1. 교육 소개 \n본 교육은 6세 이상~13세 이하 어린이 또는 어린이 동반 가족 대상 교육입니다.\n\n생명존중, 동물사랑을 바탕으로 동물보호에 대한 올바른 정보 전달과 생명감수성 함양을 위해 서울시립복지시설 탐방, 반려동물 언어 이해하기 등 동물 복지, 반려동물에 관심을 둔 어린이들의 교육 참여를 기다립니다 :)\n\n2. 교육 모집 \n\n1) 모집 날짜 : 2월~6월 매주 수, 금 \n2) 교육 일시 : 오후3시~4시10분 (70분)\n\n3) 모집 대상 : 만 6세~13세 어린이, 어린이 동반 가족\n\n4) 교육 참여 인원 : 회차 당 최소 5명~ 최대10명 (※어린이 참여인원 기준, 인솔자 미포함)\n\n* 교육 이틀 전 5명 미만 모집 시 취소 될 수 있습니다. \n\n5) 교육 장소 : 서울시립동물복지지원센터 마포센터 (서울시 마포구 매봉산로 31, 지하1층)\n\n6) 교육 신청 및 문의 : 02-2124-2833(9~18시), ***@**.**접수\n\n7) 교육비 : 무료\n\n3. 프로그램 소개 (상세) \n\n1) 동물보호 입문(수요일) : 동물보호 교육이 처음인 어린이 또는 6세~9세 추천 \n\n서울시립동물복지지원센터 마포센터 시설 탐방 \n반려동물과 유기동물 이해하기 \n반려동물 입양 전 생각해야 할 것 \n유기동물 만나보기 \n입양홍보 포스터 만들기 \n\n2) 동물보호 탐구(금요일) : 동물보호 교육 경험이 있고, 동물과 만남이 친근한 어린이 또는 10~13세 추천 \n\n서울시립동물복지지원센터 마포센터 시설 탐방 \n올바른 펫티켓 학습하기 \n유기동물 만나보기 \n행동언어 관찰일지 작성 \n행동언어 빙고 게임 \n\n4. 주의사항\n* 서울시립동물복지지원센터 마포센터로 방문해 주셔야하는 교육입니다.\n\n1) 상단 [장소안내]를 확인하여 방문해주세요.\n\n2) 교육 중 유기동물 만남 시, 보호자 또는 인솔자가 반드시 동행해 해주세요.\n\n3) 교육 중 내부기록용, 보고용으로 사진촬영이 이루어 질 수 있습니다.\n\n4) 센터 사정으로 인한 취소가 발생할 수 있습니다. (예시: 입양이동으로 인해 계류 개체가 없는 경우)"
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
      "craftMaking",
      "natureEnvironment",
      "scienceDigital"
    ],
    "originalCategoryNames": [
      "교양/어학",
      "미술제작",
      "스포츠",
      "정보통신"
    ],
    "longitude": 126.9602,
    "latitude": 37.55701,
    "imageUrl": "https://yeyak.seoul.go.kr/web/common/file/FileDown.do?file_id=17866091564756OF3O02NSARDIS2KX68DHBYCD",
    "officialUrl": "https://yeyak.seoul.go.kr/web/reservation/selectReservView.do?rsv_svc_id=S260813171742922376",
    "programCount": 6,
    "programs": [
      {
        "serviceId": "S260813175356718291",
        "title": "묵향가득한 '문인화 교실'",
        "originalCategory": "미술제작",
        "category": "craftMaking",
        "statusText": "접수종료",
        "paidType": "무료",
        "targetText": "제한없음",
        "audienceTags": [
          "unspecified"
        ],
        "receptionStartAt": "2026-08-19T00:00:00",
        "receptionEndAt": "2026-08-31T23:59:00",
        "useStartAt": "2026-08-13T00:00:00",
        "useEndAt": "2026-12-31T00:00:00",
        "serviceUrl": "https://yeyak.seoul.go.kr/web/reservation/selectReservView.do?rsv_svc_id=S260813175356718291",
        "imageUrl": "https://yeyak.seoul.go.kr/web/common/file/FileDown.do?file_id=17866113441003KLT2XZWDCSHNAHS5W9MWHT24",
        "telephone": "",
        "detailText": "1. 공공시설 예약서비스 이용시 필수 준수사항\n모든 서비스의 이용은 담당 기관의 규정에 따릅니다. 각 시설의 규정 및 허가조건을 반드시 준수하여야 합니다.\n각 관리기관의 시설물과 부대시설을 이용함에 있어 담당자들과 협의 후 사용합니다.\n각 관리기관의 사고 발생시 서울시청에서는 어떠한 책임도 지지않습니다.\n시설이용료 납부는 각 관리기관에서 규정에 준 합니다.\n본 사이트와 각 관리기관의 규정을 위반할시에는 시설이용 취소 및 시설이용 불허의 조치를 취할 수 있습니다.\n접수시간을 기준으로 브라우저에서 새로고침을 하면 변경된 정보를 볼 수 있습니다.\n2. 시설예약\n비회원일 경우에는 실명 확인을 통하여 사용하실 수 있으며 서울시 통합 회원에 가입 하시게 되면 서울시에서 제공하는 다양하고 많은 혜택을 받으실 수 있습니다.\n3. 상세내용\n\n신청하기 - > 홈페이지(클릭!) 에서 회원가입 후 신청가능합니다~ \n\n문인화 교실 \n\n세부 안내 \n\n일정 및 교육장소 \n\n2026. 9 . 03.(목) ~ 12. 03.(목) 매주 목요일 오전 19:00 ~ 20:30 \n강북노동자복지관 2층 205호 \n\n모집대상 \n\n1순위 : 노동자(사무직,서비스직,프리랜서, 자영업자,공무원,교사,보험설계사,방문강사 ,대리운전기사,퀵서비스기사,택배기사, 예술인,방문판매원,기타 노동자 등 포함) \n2순위 : 재취업준비,은퇴자,주부,기타 비노동자등 \n※ 신청자중 2순위는 1순위 선발후 정원 미달된 경우에 선착순으로 선발됩니다. \n\n수강료 \n\n참여자 무료 \n\n모집기간 \n\n2026. 8. 19. ~ 8. 31. \n\n신청하기 \n\n아래 '프로그램 신청하기' 버튼 누르셔서 신청하시면 됩니다. \n모집인원 20명 \n유의사항) 신청 후 연락없이 불참 하시는 경우, 이후 참여에 제한이 있으니 이점 참고해주시기 바랍니다. \n교육과정(커리큘럼 참조) \n\n결과통보 \n\n개별 문자 또는 알림톡 안내 \n\n준비물 \n\n1.문인화 붓 (강사님이 개별 연락합니다) \n화선지 각자 준비 \n\n문의 및 협조사항 \n\n02-2088-0567 임소연 실장 \n주차는 불가합니다 \n\n신청하기 - > 홈페이지(클릭!) 에서 회원가입 후 신청가능합니다~ \n\n4. 주의사항"
      },
      {
        "serviceId": "S260813171742922376",
        "title": "직장인 스피치 교실",
        "originalCategory": "교양/어학",
        "category": "natureEnvironment",
        "statusText": "접수종료",
        "paidType": "무료",
        "targetText": "제한없음",
        "audienceTags": [
          "adult"
        ],
        "receptionStartAt": "2026-08-19T00:01:00",
        "receptionEndAt": "2026-09-07T23:59:00",
        "useStartAt": "2026-08-19T00:00:00",
        "useEndAt": "2026-12-12T00:00:00",
        "serviceUrl": "https://yeyak.seoul.go.kr/web/reservation/selectReservView.do?rsv_svc_id=S260813171742922376",
        "imageUrl": "https://yeyak.seoul.go.kr/web/common/file/FileDown.do?file_id=17866091564756OF3O02NSARDIS2KX68DHBYCD",
        "telephone": "",
        "detailText": "1. 공공시설 예약서비스 이용시 필수 준수사항\n모든 서비스의 이용은 담당 기관의 규정에 따릅니다. 각 시설의 규정 및 허가조건을 반드시 준수하여야 합니다.\n각 관리기관의 시설물과 부대시설을 이용함에 있어 담당자들과 협의 후 사용합니다.\n각 관리기관의 사고 발생시 서울시청에서는 어떠한 책임도 지지않습니다.\n시설이용료 납부는 각 관리기관에서 규정에 준 합니다.\n본 사이트와 각 관리기관의 규정을 위반할시에는 시설이용 취소 및 시설이용 불허의 조치를 취할 수 있습니다.\n접수시간을 기준으로 브라우저에서 새로고침을 하면 변경된 정보를 볼 수 있습니다.\n2. 시설예약\n비회원일 경우에는 실명 확인을 통하여 사용하실 수 있으며 서울시 통합 회원에 가입 하시게 되면 서울시에서 제공하는 다양하고 많은 혜택을 받으실 수 있습니다.\n3. 상세내용\n\n직장인 스피치 교실 \n\n\"방송인 출신의 베테랑 강사의 지도\" \n\n세부 안내 \n\n일정 및 교육장소 \n\n2026. 9 .10. ~ 12. 3. 매주 목요일 19:00 ~ 20:30 \n강북노동자복지관 2층 201호 시청각교육실 \n\n모집대상 \n\n1순위 : 노동자(사무직,서비스직,프리랜서, 자영업자,공무원,교사,보험설계사,방문강사 ,대리운전기사,퀵서비스기사,택배기사, 예술인,방문판매원,기타 노동자 등 포함) \n2순위 : 재취업준비,은퇴자,주부,기타 비노동자등 \n※ 신청자중 2순위는 1순위 선발후 정원 미달된 경우에 선착순으로 선발됩니다. \n\n수강료 \n\n참여자 무료 \n\n모집기간 \n\n2026. 8. 19. ~ 9. 7. \n\n신청하기 \n\n아래 '프로그램 신청하기' 버튼 누르셔서 신청하시면 됩니다. \n모집인원 30명 \n유의사항 : 신청 후 연락없이 불참 하시는 경우, 이후 참여에 제한이 있으니 이점 참고해주시기 바랍니다. 노쇼 (No Show)는 다른분에게도 기회가 가지 않을수 있으니 신중히 신청 바랍니다 \n교육과정(커리큘럼 참조) \n\n결과통보 \n\n개별 문자 또는 알림톡 안내 \n\n준비물 \n\n수업교재는 강사님께서 전 주에 배포(온라인) \n*별도로 프린트물로 나눠드리지 않으니 각자 출력하시거나 혹은 스마트 기기에 저장해서 수업시간에 지참하시기 바랍니다. 따로 복사해드리지 않습니다. \n\n문의 및 협조사항 \n\n02-2088-0567 \n주차는 불가 합니다 \n\n참여방법 \n\n아래 신청하기 클릭! \n신청하기 - > 홈페이지(클릭!) \n프로그램 신청하기 (강북노동자복지관 홈페이지 클릭! ) \n-> http://www.4gbw.org/sub_program/operate.php#docScroll \n\n문자통보 (선착순 30명) \n문의 : *** \n\n4. 주의사항"
      },
      {
        "serviceId": "S260813172316620579",
        "title": "필라테스&요가 레슨",
        "originalCategory": "스포츠",
        "category": "craftMaking",
        "statusText": "접수종료",
        "paidType": "무료",
        "targetText": "제한없음",
        "audienceTags": [
          "unspecified"
        ],
        "receptionStartAt": "2026-08-19T00:00:00",
        "receptionEndAt": "2026-11-17T23:59:00",
        "useStartAt": "2026-08-13T00:00:00",
        "useEndAt": "2026-12-31T00:00:00",
        "serviceUrl": "https://yeyak.seoul.go.kr/web/reservation/selectReservView.do?rsv_svc_id=S260813172316620579",
        "imageUrl": "https://yeyak.seoul.go.kr/web/common/file/FileDown.do?file_id=1786609497998GM7IDJ1H0FOFMTUOY5S3LTKR0",
        "telephone": "",
        "detailText": "1. 공공시설 예약서비스 이용시 필수 준수사항\n모든 서비스의 이용은 담당 기관의 규정에 따릅니다. 각 시설의 규정 및 허가조건을 반드시 준수하여야 합니다.\n각 관리기관의 시설물과 부대시설을 이용함에 있어 담당자들과 협의 후 사용합니다.\n각 관리기관의 사고 발생시 서울시청에서는 어떠한 책임도 지지않습니다.\n시설이용료 납부는 각 관리기관에서 규정에 준 합니다.\n본 사이트와 각 관리기관의 규정을 위반할시에는 시설이용 취소 및 시설이용 불허의 조치를 취할 수 있습니다.\n접수시간을 기준으로 브라우저에서 새로고침을 하면 변경된 정보를 볼 수 있습니다.\n2. 시설예약\n비회원일 경우에는 실명 확인을 통하여 사용하실 수 있으며 서울시 통합 회원에 가입 하시게 되면 서울시에서 제공하는 다양하고 많은 혜택을 받으실 수 있습니다.\n3. 상세내용\nStrengthen Your Body & Mind! \n\n필라테스&요가 레슨 \n\n전문 지도사의 지도로 이루어지는 '필라테스와 요가' 레슨! \n\nPiates & Yoga를 함께 각각의 장점을 다 배울 수 있는 절호의 기회! \n\nㅇ 신청방법 : 강북노동자복지관 회원가입 후 신청하시면 됩니다! \n\nhttps://www.4gbw.org/sub_program/operate.php#docScroll (클릭!) \n\n※ 서울시 공공예약이 아닌 위 링크(강북노동자복지관 홈페이지)에서 접수 진행합니다 ^^\n\n세부 안내 \n\n일정 및 교육장소 \n\n2026. 9 .1.(화) ~ 11. 17.(화) 매주 화 19:00 ~ 20:30 \n강북노동자복지관 1층 생활체육실 \n\n모집대상 \n\n1순위 : 노동자(사무직,서비스직,프리랜서, 자영업자,공무원,교사,보험설계사,방문강사 ,대리운전기사,퀵서비스기사,택배기사, 예술인,방문판매원,기타 노동자 등 포함) \n2순위 : 재취업준비,은퇴자,주부,기타 비노동자등 \n※ 신청자중 2순위는 1순위 선발후 정원 미달된 경우에 선착순으로 선발됩니다. \n\n수강료 \n\n참여자 무료 \n\n모집기간 \n\n2026. 8. 19. ~ 8. 31. \n\n신청하기 \n\n아래 '프로그램 신청하기' 버튼 누르셔서 신청하시면 됩니다. \n모집인원 20명 \n유의사항: 신청 후 연락없이 불참 하시는 경우, 이후 참여에 제한이 있으니 이점 참고해주시기 바랍니다. \n교육과정(커리큘럼 참조) \n\n결과통보 \n\n개별 문자 또는 알림톡 안내 \n\n준비물 \n\n요가매트 , 블록 / 복장 : 편한 복장( 트레이닝복 추천) \n\n*단, 기본 요가매트와 블록의 경우 복지관에 구비되어 있지만 본인 소유의 것을 사용하시기를 원하시는 분은 지참하시기 바랍니다. \n\n* 특기사항 \n\n- 지도강사의 매주 다른 테마 \n\n- 참여자분들의 몸상태에 따라서 난이도 조정 등 유연한 진행 ( 예정 ) \n\n문의 및 협조사항 \n\n02-2088-0567 \n주차는 불가합니다 \n\n4. 주의사항"
      },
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
      },
      {
        "serviceId": "S260813174808568623",
        "title": "AI 에이전트 클라스",
        "originalCategory": "정보통신",
        "category": "scienceDigital",
        "statusText": "접수종료",
        "paidType": "무료",
        "targetText": "제한없음",
        "audienceTags": [
          "unspecified"
        ],
        "receptionStartAt": "2026-08-19T00:00:00",
        "receptionEndAt": "2026-08-31T00:01:00",
        "useStartAt": "2026-08-13T00:00:00",
        "useEndAt": "2026-12-31T00:00:00",
        "serviceUrl": "https://yeyak.seoul.go.kr/web/reservation/selectReservView.do?rsv_svc_id=S260813174808568623",
        "imageUrl": "https://yeyak.seoul.go.kr/web/common/file/FileDown.do?file_id=1786610961932TZ0M6TVDWTP8TZ4AE14JPBFTD",
        "telephone": "",
        "detailText": "1. 공공시설 예약서비스 이용시 필수 준수사항\n모든 서비스의 이용은 담당 기관의 규정에 따릅니다. 각 시설의 규정 및 허가조건을 반드시 준수하여야 합니다.\n각 관리기관의 시설물과 부대시설을 이용함에 있어 담당자들과 협의 후 사용합니다.\n각 관리기관의 사고 발생시 서울시청에서는 어떠한 책임도 지지않습니다.\n시설이용료 납부는 각 관리기관에서 규정에 준 합니다.\n본 사이트와 각 관리기관의 규정을 위반할시에는 시설이용 취소 및 시설이용 불허의 조치를 취할 수 있습니다.\n접수시간을 기준으로 브라우저에서 새로고침을 하면 변경된 정보를 볼 수 있습니다.\n2. 시설예약\n비회원일 경우에는 실명 확인을 통하여 사용하실 수 있으며 서울시 통합 회원에 가입 하시게 되면 서울시에서 제공하는 다양하고 많은 혜택을 받으실 수 있습니다.\n3. 상세내용\n\n* 교육신청하기 -> 홈페이지(클릭!) 이동, 회원가입 후 신청하시면 됩니다 . \n\nAI 에이전트 클라스 \n\n\"AI의 도움을 받아 업무자동화와 최고의 성과를! \" \n\n\"AI의 도움을 반복되고 소모적인 업무를 자동화하여 업무 효율성을 극대화 는 등 스마트워크를 구현할 수 있도록 교육! \" \n\n세부 안내 \n\n일정 및 교육장소 \n\n2026. 9 .30. ~ 12. 16. 매주 수요일 19:00 ~ 20:30 \n강북노동자복지관 2층 201호 시청각교육실 \n\n모집대상 \n\n1순위 : 노동자(사무직,서비스직,프리랜서, 자영업자,공무원,교사,보험설계사,방문강사 ,대리운전기사,퀵서비스기사,택배기사, 예술인,방문판매원,기타 노동자 등 포함) \n2순위 : 재취업준비,은퇴자,주부,기타 비노동자등 \n※ 신청자중 2순위는 1순위 선발후 정원 미달된 경우에 선착순으로 선발됩니다. \n\n수강료 \n\n참여자 무료 \n\n모집기간 \n\n2026. 8. 19. ~ 8. 31. \n\n신청하기 \n\n아래 '프로그램 신청하기' 버튼 누르셔서 신청하시면 됩니다. \n모집인원 40명 \n유의사항:신청 후 연락없이 불참 하시는 경우, 이후 참여에 제한이 있으니 이점 참고해주시기 바랍니다. \n교육과정(커리큘럼 참조) \n\n결과통보 \n\n개별 문자 또는 알림톡 안내 \n\n준비물 \n\n소지하신 노트북 또는 테블릿PC (가급적 노트북을 지참해주시기 바랍니다.) \n\n문의 및 협조사항 \n\n*** \n주차 불가 \n\n* 교육신청하기 -> 홈페이지(클릭!) 이동, 회원가입 후 신청하시면 됩니다. \n\n4. 주의사항"
      },
      {
        "serviceId": "S260813173543067631",
        "title": "AI 창업교실",
        "originalCategory": "정보통신",
        "category": "scienceDigital",
        "statusText": "접수종료",
        "paidType": "무료",
        "targetText": "제한없음",
        "audienceTags": [
          "unspecified"
        ],
        "receptionStartAt": "2026-08-19T00:00:00",
        "receptionEndAt": "2026-08-27T23:59:00",
        "useStartAt": "2026-08-13T00:00:00",
        "useEndAt": "2026-12-19T00:00:00",
        "serviceUrl": "https://yeyak.seoul.go.kr/web/reservation/selectReservView.do?rsv_svc_id=S260813173543067631",
        "imageUrl": "https://yeyak.seoul.go.kr/web/common/file/FileDown.do?file_id=1786610210113MOLEGRF4LJVAQHGNXRMIUYGKX",
        "telephone": "",
        "detailText": "1. 공공시설 예약서비스 이용시 필수 준수사항\n모든 서비스의 이용은 담당 기관의 규정에 따릅니다. 각 시설의 규정 및 허가조건을 반드시 준수하여야 합니다.\n각 관리기관의 시설물과 부대시설을 이용함에 있어 담당자들과 협의 후 사용합니다.\n각 관리기관의 사고 발생시 서울시청에서는 어떠한 책임도 지지않습니다.\n시설이용료 납부는 각 관리기관에서 규정에 준 합니다.\n본 사이트와 각 관리기관의 규정을 위반할시에는 시설이용 취소 및 시설이용 불허의 조치를 취할 수 있습니다.\n접수시간을 기준으로 브라우저에서 새로고침을 하면 변경된 정보를 볼 수 있습니다.\n2. 시설예약\n비회원일 경우에는 실명 확인을 통하여 사용하실 수 있으며 서울시 통합 회원에 가입 하시게 되면 서울시에서 제공하는 다양하고 많은 혜택을 받으실 수 있습니다.\n3. 상세내용\n\n* 교육신청하기 -> 홈페이지(클릭!) 이동, 회원가입 후 신청하시면 됩니다. \n\n창업 생초보를 위한 아이템 발굴&middot;제작&middot;홍보 실습과정 \n\n세부 안내 \n\n일정 및 교육장소 \n\n2026. 8 . 29.(토) ~ 12. 5.(토) 매주 토요일 11:00 ~ 12:30 \n※9 월12일/26일 휴강/10월3일 휴강 \n강북노동자복지관 2층 201호 \n\n모집대상 \n\n1순위 : 노동자(사무직,서비스직,프리랜서, 자영업자,공무원,교사,보험설계사,방문강사 ,대리운전기사,퀵서비스기사,택배기사, 예술인,방문판매원,기타 노동자 등 포함) \n2순위 : 재취업준비,은퇴자,주부,기타 비노동자등 \n※ 신청자중 2순위는 1순위 선발후 정원 미달된 경우에 선착순으로 선발됩니다. \n\n수강료 \n\n참여자 무료 \n\n모집기간 \n\n2026. 8. 19. ~ 8. 27. \n\n신청하기 \n\n아래 '프로그램 신청하기' 버튼 누르셔서 신청하시면 됩니다. \n모집인원 40명 \n유의사항) 신청 후 불참 하시는 경우, 다른분에게 기회가 가지 않음을 참고해주시기 바랍니다. 노쇼 (No Show)는 다른분에게도 기회가 가지 않을수 있으니 신중히 신청 바랍니다 \n교육과정(커리큘럼 참조) \n\n결과통보 \n\n개별 문자 또는 알림톡 안내 \n\n준비물 \n\n노트북 \n\n문의 및 협조사항 \n\n02-2088-0567 임소연 실장 \n주차는 불가합니다 \n\n4. 주의사항"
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
    "primaryCategory": "craftMaking",
    "categoryNames": [
      "careerYouth",
      "craftMaking",
      "healthSportsSafety"
    ],
    "originalCategoryNames": [
      "공예/취미",
      "기타",
      "청년정보"
    ],
    "longitude": 126.91224,
    "latitude": 37.55009,
    "imageUrl": "https://yeyak.seoul.go.kr/web/common/file/FileDown.do?file_id=1792733087842PELVXO0FHW8PBRSIUKWRTJIA7",
    "officialUrl": "https://yeyak.seoul.go.kr/web/reservation/selectReservView.do?rsv_svc_id=S261023142145295135",
    "programCount": 9,
    "programs": [
      {
        "serviceId": "S261202114339016280",
        "title": "[서울청년센터 마포] 만들기는 핑계고 : 취창업 티톡 프로그램 참여자 모집",
        "originalCategory": "청년정보",
        "category": "craftMaking",
        "statusText": "접수중",
        "paidType": "무료",
        "targetText": "청년(19세~39세)",
        "audienceTags": [
          "youth"
        ],
        "receptionStartAt": "2026-12-02T00:00:00",
        "receptionEndAt": "2026-12-10T14:00:00",
        "useStartAt": "2026-12-02T00:00:00",
        "useEndAt": "2026-12-14T00:00:00",
        "serviceUrl": "https://yeyak.seoul.go.kr/web/reservation/selectReservView.do?rsv_svc_id=S261202114339016280",
        "imageUrl": "https://yeyak.seoul.go.kr/web/common/file/FileDown.do?file_id=17961795565935EGPXEYIB3P1RUU3OSILMB4SH",
        "telephone": "",
        "detailText": "1. 공공시설 예약서비스 이용시 필수 준수사항\n모든 서비스의 이용은 담당 기관의 규정에 따릅니다. 각 시설의 규정 및 허가조건을 반드시 준수하여야 합니다.\n각 관리기관의 시설물과 부대시설을 이용함에 있어 담당자들과 협의 후 사용합니다.\n각 관리기관의 사고 발생시 서울시청에서는 어떠한 책임도 지지않습니다.\n시설이용료 납부는 각 관리기관에서 규정에 준 합니다.\n본 사이트와 각 관리기관의 규정을 위반할시에는 시설이용 취소 및 시설이용 불허의 조치를 취할 수 있습니다.\n접수시간을 기준으로 브라우저에서 새로고침을 하면 변경된 정보를 볼 수 있습니다.\n2. 시설예약\n비회원일 경우에는 실명 확인을 통하여 사용하실 수 있으며 서울시 통합 회원에 가입 하시게 되면 서울시에서 제공하는 다양하고 많은 혜택을 받으실 수 있습니다.\n3. 상세내용\n\n🎄 크리스마스 만들기는 핑계고 : 취창업 정책 티톡 🎄\n\n크리스마스 리스부터 귀여운 나만의 반려돌까지!\n\n이번 티톡에서는 두 가지 만들기 활동을 한 번에 즐겨요! 🎁\n\n취업을 준비하고 있지만 어떤 지원을 받을 수 있는지 모르겠다면? 창업에 관심은 있지만 어디서부터 시작해야 할지 막막하다면?\n\n크리스마스 리스와 쫀득돌을 만들며 나에게 필요한 청년 취&middot;창업 지원 정책을 함께 알아봐요!\n\n💼 취창업 정책 티톡에서는 이런 내용을 다뤄요! \n\n청년 취업지원 및 구직활동 지원 정책\n\n직무교육 및 일경험 지원 사업\n\n청년 창업자금&middot;공간&middot;컨설팅 지원 정책\n\n나에게 필요한 청년정책 찾는 방법\n\n🎨 두 가지 만들기 활동까지! \n\n크리스마스 분위기를 더해줄 귀여운 리스 만들기\n\n쫀득쫀득! 나만의 개성 넘치는 반려돌 만들기\n\n📌 프로그램 안내 \n\n일시 : 12월 14일(월) 오후 2시\n\n장소 : 서울청년센터 마포 성장공간\n\n대상 : 19~39세 청년\n\n내용 : 청년 취&middot;창업 지원 정책 안내 및 크리스마스 리스&middot;쫀득돌 만들기\n\n문의 : 02-336-3690\n\n올해의 마무리는 즐겁게, 새로운 시작은 든든하게! ✨\n\n잠시 취업과 창업에 대한 고민을 내려놓고, 만들기 활동을 즐기며 다가오는 2027년을 함께 준비해 봐요. 💚\n\n청년 여러분의 많은 관심과 참여 바랍니다!\n\n#서울청년센터마포 #청년정책 #취창업티톡 #청년취업지원 #청년창업지원 #취업준비 #크리스마스리스 #쫀득돌 #반려돌 #크리스마스 #청년프로그램 #마포청년 #서울청년\n\n서울청년센터 마포와 함께 따뜻하고 알찬 연말을 준비해 보세요. 💚\n\n#서울청년센터마포 #청년정책 #주거지원 #주거티톡 #청년주거정책 #청년월세지원 #모루트리 #미니트리만들기 #크리스마스 #청년프로그램 #마포청년 #서울청년\n\n4. 주의사항\n🐤 유의사항 🐤 \n\n*당일 취소 및 결석 시 이후 서울청년센터 마포 프로그램 선정에 3개월 간 불이익이 발생합니다. \n\n일정이 가능한지 확인 후 신청해주세요."
      },
      {
        "serviceId": "S261202102740078165",
        "title": "서비스안정화검증",
        "originalCategory": "기타",
        "category": "careerYouth",
        "statusText": "접수중",
        "paidType": "무료",
        "targetText": "청년",
        "audienceTags": [
          "youth"
        ],
        "receptionStartAt": "2026-12-01T09:00:00",
        "receptionEndAt": "2026-12-09T18:01:00",
        "useStartAt": "2026-12-01T00:00:00",
        "useEndAt": "2026-12-31T00:00:00",
        "serviceUrl": "https://yeyak.seoul.go.kr/web/reservation/selectReservView.do?rsv_svc_id=S261202102740078165",
        "imageUrl": "https://yeyak.seoul.go.kr/web/common/file/FileDown.do?file_id=1796174973479BBYJEJ0II6WYEYLOHYAL7YZCT",
        "telephone": "",
        "detailText": "1. 공공시설 예약서비스 이용시 필수 준수사항\n모든 서비스의 이용은 담당 기관의 규정에 따릅니다. 각 시설의 규정 및 허가조건을 반드시 준수하여야 합니다.\n각 관리기관의 시설물과 부대시설을 이용함에 있어 담당자들과 협의 후 사용합니다.\n각 관리기관의 사고 발생시 서울시청에서는 어떠한 책임도 지지않습니다.\n시설이용료 납부는 각 관리기관에서 규정에 준 합니다.\n본 사이트와 각 관리기관의 규정을 위반할시에는 시설이용 취소 및 시설이용 불허의 조치를 취할 수 있습니다.\n접수시간을 기준으로 브라우저에서 새로고침을 하면 변경된 정보를 볼 수 있습니다.\n2. 시설예약\n비회원일 경우에는 실명 확인을 통하여 사용하실 수 있으며 서울시 통합 회원에 가입 하시게 되면 서울시에서 제공하는 다양하고 많은 혜택을 받으실 수 있습니다.\n3. 상세내용\n\n📢 2026 NCS 필기시험 대비 특강 참여자 모집 \n\n📌 모집 안내 \n\n▪ 모집기간 : 12. 1.(화) ~ 12. 6.(일)\n\n▪ 모집대상 : 공기업 및 공공기관 취업을 준비하거나 NCS 필기시험에 관심 있는 만 19~39세 청년\n\n▪ 모집인원 : 25명\n\n▪ 참여 확정 안내 : 12. 7.(월) 개별 문자 발송\n\n📚 프로그램 일정 및 내용 \n\n▪ 1회차 | 12. 8.(화) : 공공기관 NCS의 특징 및 의사소통능력(긴 지문 독해)\n\n▪ 2회차 | 12. 9.(수) : 수리능력 기본\n\n▪ 3회차 | 12. 17.(목) : 문제해결능력(명제 및 상황 제시)\n\n▪ 4회차 | 12. 18.(금) : 수리능력 응용\n\n⏰ 운영시간 : 각 회차 19:00~21:00\n\n📍 운영장소 : 서울청년센터 마포 함께공간\n\n📱 신청방법 : 홍보 포스터 내 QR코드 접속 후 신청\n\n혼자 준비하기 막막했던 NCS 필기시험!\n\n서울청년센터 마포와 함께 취업 준비의 첫걸음을 시작해 보세요. 💙\n\n청년 여러분의 많은 관심과 참여 바랍니다!\n\n4. 주의사항\n*당일 취소 및 50% 이상 불참 시 이후 서울청년센터 마포 프로그램 선정에 3개월 간 불이익이 발생합니다.\n\n꼭 일정이 가능한지 확인 후 신청해주세요."
      },
      {
        "serviceId": "S261201163020228731",
        "title": "[서울청년센터 마포]  NCS 필기시험 대비 특강",
        "originalCategory": "기타",
        "category": "careerYouth",
        "statusText": "접수종료",
        "paidType": "무료",
        "targetText": "청년",
        "audienceTags": [
          "youth"
        ],
        "receptionStartAt": "2026-12-01T00:00:00",
        "receptionEndAt": "2026-12-06T23:59:00",
        "useStartAt": "2026-12-01T00:00:00",
        "useEndAt": "2026-12-08T00:00:00",
        "serviceUrl": "https://yeyak.seoul.go.kr/web/reservation/selectReservView.do?rsv_svc_id=S261201163020228731",
        "imageUrl": "https://yeyak.seoul.go.kr/web/common/file/FileDown.do?file_id=1796111117936F7ZNYHNIKWN9DYBMCBYDVZ6FE",
        "telephone": "",
        "detailText": "1. 공공시설 예약서비스 이용시 필수 준수사항\n모든 서비스의 이용은 담당 기관의 규정에 따릅니다. 각 시설의 규정 및 허가조건을 반드시 준수하여야 합니다.\n각 관리기관의 시설물과 부대시설을 이용함에 있어 담당자들과 협의 후 사용합니다.\n각 관리기관의 사고 발생시 서울시청에서는 어떠한 책임도 지지않습니다.\n시설이용료 납부는 각 관리기관에서 규정에 준 합니다.\n본 사이트와 각 관리기관의 규정을 위반할시에는 시설이용 취소 및 시설이용 불허의 조치를 취할 수 있습니다.\n접수시간을 기준으로 브라우저에서 새로고침을 하면 변경된 정보를 볼 수 있습니다.\n2. 시설예약\n비회원일 경우에는 실명 확인을 통하여 사용하실 수 있으며 서울시 통합 회원에 가입 하시게 되면 서울시에서 제공하는 다양하고 많은 혜택을 받으실 수 있습니다.\n3. 상세내용\n\n📢 2026 NCS 필기시험 대비 특강 참여자 모집 \n\n📌 모집 안내 \n\n▪ 모집기간 : 12. 1.(화) ~ 12. 6.(일)\n\n▪ 모집대상 : 공기업 및 공공기관 취업을 준비하거나 NCS 필기시험에 관심 있는 만 19~39세 청년\n\n▪ 모집인원 : 25명\n\n▪ 참여 확정 안내 : 12. 7.(월) 개별 문자 발송\n\n📚 프로그램 일정 및 내용 \n\n▪ 1회차 | 12. 8.(화) : 공공기관 NCS의 특징 및 의사소통능력(긴 지문 독해)\n\n▪ 2회차 | 12. 9.(수) : 수리능력 기본\n\n▪ 3회차 | 12. 17.(목) : 문제해결능력(명제 및 상황 제시)\n\n▪ 4회차 | 12. 18.(금) : 수리능력 응용\n\n⏰ 운영시간 : 각 회차 19:00~21:00\n\n📍 운영장소 : 서울청년센터 마포 함께공간\n\n📱 신청방법 : 홍보 포스터 내 QR코드 접속 후 신청\n\n혼자 준비하기 막막했던 NCS 필기시험!\n\n서울청년센터 마포와 함께 취업 준비의 첫걸음을 시작해 보세요. 💙\n\n청년 여러분의 많은 관심과 참여 바랍니다!\n\n4. 주의사항\n*당일 취소 및 50% 이상 불참 시 이후 서울청년센터 마포 프로그램 선정에 3개월 간 불이익이 발생합니다.\n\n꼭 일정이 가능한지 확인 후 신청해주세요."
      },
      {
        "serviceId": "S261030183319504849",
        "title": "[서울청년센터 마포] <독서 동아리> 참여자 모집",
        "originalCategory": "기타",
        "category": "careerYouth",
        "statusText": "접수종료",
        "paidType": "무료",
        "targetText": "청년(19세~39세)",
        "audienceTags": [
          "all",
          "youth"
        ],
        "receptionStartAt": "2026-10-30T00:00:00",
        "receptionEndAt": "2026-11-30T00:00:00",
        "useStartAt": "2026-10-30T00:00:00",
        "useEndAt": "2026-12-31T00:00:00",
        "serviceUrl": "https://yeyak.seoul.go.kr/web/reservation/selectReservView.do?rsv_svc_id=S261030183319504849",
        "imageUrl": "https://yeyak.seoul.go.kr/web/common/file/FileDown.do?file_id=179335306783518MGCTPLP6QT9F05HPT067PRS",
        "telephone": "",
        "detailText": "1. 공공시설 예약서비스 이용시 필수 준수사항\n모든 서비스의 이용은 담당 기관의 규정에 따릅니다. 각 시설의 규정 및 허가조건을 반드시 준수하여야 합니다.\n각 관리기관의 시설물과 부대시설을 이용함에 있어 담당자들과 협의 후 사용합니다.\n각 관리기관의 사고 발생시 서울시청에서는 어떠한 책임도 지지않습니다.\n시설이용료 납부는 각 관리기관에서 규정에 준 합니다.\n본 사이트와 각 관리기관의 규정을 위반할시에는 시설이용 취소 및 시설이용 불허의 조치를 취할 수 있습니다.\n접수시간을 기준으로 브라우저에서 새로고침을 하면 변경된 정보를 볼 수 있습니다.\n2. 시설예약\n비회원일 경우에는 실명 확인을 통하여 사용하실 수 있으며 서울시 통합 회원에 가입 하시게 되면 서울시에서 제공하는 다양하고 많은 혜택을 받으실 수 있습니다.\n3. 상세내용\n\n📚 혼자 읽던 책, 이제 함께 읽어볼까요? \n\n책은 읽고 싶은데 혼자서는 자꾸 미루게 된다면?\n\n읽은 책에 대한 생각을 누군가와 나누고 싶었다면?\n\n서울청년센터 마포의 독서동아리 에 함께해요! 💛\n\n정해진 책도, 정해진 일정도 없는 자율 독서모임! \n\n각자 읽고 싶은 책을 가져와 자유롭게 읽고,\n\n책을 통해 느낀 생각과 감상을 함께 나누는 시간이에요. 📖\n\n책을 많이 읽지 않아도, 독서가 익숙하지 않아도 괜찮아요!\n\n책을 좋아하는 마음만 있다면 누구나 환영합니다. 🌿\n\n📌 모임 안내 \n\n📍 장소 : 서울청년센터 마포\n\n🗓 일정 : 참여자들의 일정을 조율해 자유롭게 진행\n\n📚 준비물 : 각자 읽고 싶은 책 1권\n\n💬 활동 : 자유 독서 및 감상&middot;후기 나눔\n\n🎁 우수 참여자에게는 특별한 책 선물까지! \n\n부담 없이 모여 각자의 속도로 책을 읽고,\n\n서로의 이야기를 나누며 독서의 즐거움을 발견해 보세요.\n\n책으로 연결되는 느슨하고 편안한 모임,\n\n여러분의 참여를 기다립니다! 💌\n\n#서울청년센터마포 #서울청년센터 #마포청년 #독서동아리 #독서모임 #자율모임 #청년동아리 #책스타그램 #독서스타그램 #독서습관 #청년커뮤니티\n\n📌 모집 기간\n\n11월 30일까지\n\n📌 선정 발표\n\n매주 금요일 오후 12시 이후\n\n⚠ 보내드리는 최종 참여 확인 링크에 응답이 없을 경우 참여가 취소될 수 있습니다\n\n4. 주의사항\n🐤 유의사항 🐤 \n\n*당일 취소 및 결석 시 이후 서울청년센터 마포 프로그램 선정에 3개월 간 불이익이 발생합니다. \n\n꼭 모든 일정이 가능한지 확인 후 신청해주세요."
      },
      {
        "serviceId": "S261023142145295135",
        "title": "[서울청년센터 마포] <보드게임 동아리> 프로그램 참여자 모집",
        "originalCategory": "공예/취미",
        "category": "craftMaking",
        "statusText": "접수종료",
        "paidType": "무료",
        "targetText": "청년(19세~39세)",
        "audienceTags": [
          "all",
          "youth"
        ],
        "receptionStartAt": "2026-10-23T00:00:00",
        "receptionEndAt": "2026-11-02T12:00:00",
        "useStartAt": "2026-10-23T00:00:00",
        "useEndAt": "2026-12-12T00:00:00",
        "serviceUrl": "https://yeyak.seoul.go.kr/web/reservation/selectReservView.do?rsv_svc_id=S261023142145295135",
        "imageUrl": "https://yeyak.seoul.go.kr/web/common/file/FileDown.do?file_id=1792733087842PELVXO0FHW8PBRSIUKWRTJIA7",
        "telephone": "",
        "detailText": "1. 공공시설 예약서비스 이용시 필수 준수사항\n모든 서비스의 이용은 담당 기관의 규정에 따릅니다. 각 시설의 규정 및 허가조건을 반드시 준수하여야 합니다.\n각 관리기관의 시설물과 부대시설을 이용함에 있어 담당자들과 협의 후 사용합니다.\n각 관리기관의 사고 발생시 서울시청에서는 어떠한 책임도 지지않습니다.\n시설이용료 납부는 각 관리기관에서 규정에 준 합니다.\n본 사이트와 각 관리기관의 규정을 위반할시에는 시설이용 취소 및 시설이용 불허의 조치를 취할 수 있습니다.\n접수시간을 기준으로 브라우저에서 새로고침을 하면 변경된 정보를 볼 수 있습니다.\n2. 시설예약\n비회원일 경우에는 실명 확인을 통하여 사용하실 수 있으며 서울시 통합 회원에 가입 하시게 되면 서울시에서 제공하는 다양하고 많은 혜택을 받으실 수 있습니다.\n3. 상세내용\n\n🎲 토요일 오후 3시, 보드게임 한 판 어때요? 🎲\n\n혼자 보내기 아쉬운 주말,\n\n새로운 사람들과 함께 웃고 떠들며 즐겨봐요! 💛\n\n전략 게임부터 웃음이 끊이지 않는 파티 게임까지!\n\n다양한 보드게임을 즐기며 자연스럽게 친해지는 시간 ✨\n\n보드게임을 잘 몰라도 괜찮아요!\n\n처음이어도, 혼자 와도 누구나 환영합니다 🙌\n\n🎮 서울청년센터 마포 보드게임 동아리 \n\n📅 활동 기간: 2026년 11월 7일(토)부터 12월 12일(토)까지\n\n⏰ 활동 일시: 매주 토요일 오후 3시\n\n📍 활동 장소: 서울청년센터 마포\n\n👥 참여 대상: 보드게임을 좋아하거나 새로운 사람들과 교류하고 싶은 청년\n\n💬 게임도 하고, 이야기도 나누고!\n\n이번 주 토요일은 보드게임으로 함께해요 💕\n\n📌 모집 기간\n\n11월 2일 월요일 오후 12시까지\n\n📌 선정 발표\n\n11월 2일 월요일 오후 2시 이후 개별 연락\n\n선발자에 한해 개별 안내하며, 미선발자에게는 별도 연락하지 않습니다.\n\n⚠ 보내드리는 최종 참여 확인 링크에 응답이 없을 경우 참여가 취소될 수 있습니다\n\n#서울청년센터마포 #서울청년센터 #티톡 #자산형성 #청년정책 #청년지원금 #청년통장 #청년대출 #금융교육 #슬랑이만들기 #원데이클래스 #청년프로그램\n\n4. 주의사항\n🐤 유의사항 🐤 \n\n*당일 취소 및 결석 시 이후 서울청년센터 마포 프로그램 선정에 3개월 간 불이익이 발생합니다. \n\n일정이 가능한지 확인 후 신청해주세요."
      },
      {
        "serviceId": "S261028165152733567",
        "title": "[서울청년센터 마포] <클라이밍 중급반> 프로그램 참여자 모집",
        "originalCategory": "기타",
        "category": "healthSportsSafety",
        "statusText": "접수종료",
        "paidType": "무료",
        "targetText": "청년(19세~39세)",
        "audienceTags": [
          "youth"
        ],
        "receptionStartAt": "2026-10-28T00:00:00",
        "receptionEndAt": "2026-11-05T12:00:00",
        "useStartAt": "2026-10-28T00:00:00",
        "useEndAt": "2026-12-08T00:00:00",
        "serviceUrl": "https://yeyak.seoul.go.kr/web/reservation/selectReservView.do?rsv_svc_id=S261028165152733567",
        "imageUrl": "https://yeyak.seoul.go.kr/web/common/file/FileDown.do?file_id=17931741904958RQYUETL07A4LJTNDDPEI82BP",
        "telephone": "",
        "detailText": "1. 공공시설 예약서비스 이용시 필수 준수사항\n모든 서비스의 이용은 담당 기관의 규정에 따릅니다. 각 시설의 규정 및 허가조건을 반드시 준수하여야 합니다.\n각 관리기관의 시설물과 부대시설을 이용함에 있어 담당자들과 협의 후 사용합니다.\n각 관리기관의 사고 발생시 서울시청에서는 어떠한 책임도 지지않습니다.\n시설이용료 납부는 각 관리기관에서 규정에 준 합니다.\n본 사이트와 각 관리기관의 규정을 위반할시에는 시설이용 취소 및 시설이용 불허의 조치를 취할 수 있습니다.\n접수시간을 기준으로 브라우저에서 새로고침을 하면 변경된 정보를 볼 수 있습니다.\n2. 시설예약\n비회원일 경우에는 실명 확인을 통하여 사용하실 수 있으며 서울시 통합 회원에 가입 하시게 되면 서울시에서 제공하는 다양하고 많은 혜택을 받으실 수 있습니다.\n3. 상세내용\n\n🧗&zwj;♀️ 더 높이, 더 멋지게! 클라이밍 LEVEL UP! 🔥 \n\n클라이밍의 매력에 푹 빠진 청년들 주목! 👀\n\n기초는 이제 충분하다면?\n\n이제는 한 단계 더 성장할 시간! 💪\n\n서울청년센터 마포에서 클라이밍 중급반 참여자를 모집합니다! 🎉\n\n다양한 루트에 도전하고, 중급 기술을 익히며 클라이밍 실력을 한 단계 끌어올려 보세요!\n\n📌 프로그램 안내 \n\n📅 일정: 11월 10일(화)부터 매주 화요일\n\n⏰ 시간: 오후 5시\n\n🧗 운영: 총 4회차 (11/10, 11/17, 11/24, 12/1)\n\n👥 모집 인원: 12명\n\n🏢 주관: 서울청년센터 마포\n\n✨ 이런 분들께 추천해요! \n\n✔️ 클라이밍 기초 경험이 있는 청년\n\n✔️ 다양한 난이도의 루트에 도전하고 싶은 청년\n\n✔️ 클라이밍 실력을 한 단계 성장시키고 싶은 청년\n\n✔️ 꾸준히 운동하며 새로운 사람들과 교류하고 싶은 청년\n\n🚨 참여 전 꼭 확인해 주세요! \n\n본 프로그램은 총 4회차로 진행되는 다회차 프로그램입니다.\n\n✅ 4회차 모두 참여 가능한 분에 한해 선발할 예정입니다. \n\n단순 체험을 넘어 꾸준한 도전과 성장을 함께할 청년들의 많은 관심과 신청 바랍니다! 💚\n\n📌 모집 기간\n\n11월 5일 목요일 오후 12시까지\n\n📌 선정 발표\n\n11월 5일 목요일 오후 2시 이후 개별 연락\n\n선발자에 한해 개별 안내하며, 미선발자에게는 별도 연락하지 않습니다.\n\n⚠ 보내드리는 최종 참여 확인 링크에 응답이 없을 경우 참여가 취소될 수 있습니다\n\n🧗&zwj;♂️ 우리 함께 한 단계 더 올라가 볼까요? \n\n#서울청년센터마포 #클라이밍중급반 #클라이밍 #청년프로그램 #청년활동 #운동프로그램 #마포청년 #클라이밍레벨업\n\n4. 주의사항\n🐤 유의사항 🐤 \n\n*당일 취소 및 결석 시 이후 서울청년센터 마포 프로그램 선정에 3개월 간 불이익이 발생합니다. \n\n꼭 모든 일정이 가능한지 확인 후 신청해주세요."
      },
      {
        "serviceId": "S261126103927904330",
        "title": "[서울청년센터 마포] 미니 트리는 핑계고 : 주거 티톡 프로그램 참여자 모집",
        "originalCategory": "청년정보",
        "category": "craftMaking",
        "statusText": "접수종료",
        "paidType": "무료",
        "targetText": "청년(19세~39세)",
        "audienceTags": [
          "youth"
        ],
        "receptionStartAt": "2026-11-26T00:00:00",
        "receptionEndAt": "2026-12-04T14:00:00",
        "useStartAt": "2026-11-26T00:00:00",
        "useEndAt": "2026-12-07T00:00:00",
        "serviceUrl": "https://yeyak.seoul.go.kr/web/reservation/selectReservView.do?rsv_svc_id=S261126103927904330",
        "imageUrl": "https://yeyak.seoul.go.kr/web/common/file/FileDown.do?file_id=1795657249332G42FDNELY140OEXHXH01624BB",
        "telephone": "",
        "detailText": "1. 공공시설 예약서비스 이용시 필수 준수사항\n모든 서비스의 이용은 담당 기관의 규정에 따릅니다. 각 시설의 규정 및 허가조건을 반드시 준수하여야 합니다.\n각 관리기관의 시설물과 부대시설을 이용함에 있어 담당자들과 협의 후 사용합니다.\n각 관리기관의 사고 발생시 서울시청에서는 어떠한 책임도 지지않습니다.\n시설이용료 납부는 각 관리기관에서 규정에 준 합니다.\n본 사이트와 각 관리기관의 규정을 위반할시에는 시설이용 취소 및 시설이용 불허의 조치를 취할 수 있습니다.\n접수시간을 기준으로 브라우저에서 새로고침을 하면 변경된 정보를 볼 수 있습니다.\n2. 시설예약\n비회원일 경우에는 실명 확인을 통하여 사용하실 수 있으며 서울시 통합 회원에 가입 하시게 되면 서울시에서 제공하는 다양하고 많은 혜택을 받으실 수 있습니다.\n3. 상세내용\n\n🎄 미니 트리 만들기는 핑계고 : 주거지원 티톡 🏠\n\n내 손으로 만드는 작은 크리스마스 트리, 내일을 위한 든든한 주거 정보!\n\n다가오는 크리스마스를 맞아 포근하고 귀여운 모루 미니 트리를 만들어 보는 건 어떨까요?\n\n나만의 크리스마스 트리를 만들며 놓치고 있었던 청년 주거지원 정책까지 함께 알아봐요! ✨\n\n🏡 주거지원 티톡에서는 이런 내용을 다뤄요! \n\n청년월세지원 및 주거비 지원 정책\n\n청년주택 및 주택청약 정보\n\n청년 전&middot;월세 보증금 지원 정책\n\n나에게 필요한 주거정책 찾는 방법\n\n📌 프로그램 안내 \n\n일시 : 12월 7일(월) 14:00~16:00\n\n장소 : 서울청년센터 마포 성장공간\n\n대상 : 19~39세 청년\n\n내용 : 청년 주거지원 정책 안내 및 모루 미니 트리 만들기\n\n선발 : 12월 1일(화) - 보내드리는 링크에 응답이 없으면 취소될 수 있습니다.\n\n문의 : 02-336-3690\n\n올겨울, 나만의 공간을 따뜻하게 채워줄 크리스마스 트리부터 주거비 부담을 덜어줄 청년정책까지! 🎁\n\n서울청년센터 마포와 함께 따뜻하고 알찬 연말을 준비해 보세요. 💚\n\n#서울청년센터마포 #청년정책 #주거지원 #주거티톡 #청년주거정책 #청년월세지원 #모루트리 #미니트리만들기 #크리스마스 #청년프로그램 #마포청년 #서울청년\n\n4. 주의사항\n🐤 유의사항 🐤 \n\n*당일 취소 및 결석 시 이후 서울청년센터 마포 프로그램 선정에 3개월 간 불이익이 발생합니다. \n\n일정이 가능한지 확인 후 신청해주세요."
      },
      {
        "serviceId": "S261124175456414433",
        "title": "[서울청년센터 마포] 진주 보석 십자수는 핑계고 : 주거 티톡 프로그램 참여자 모집",
        "originalCategory": "청년정보",
        "category": "craftMaking",
        "statusText": "접수종료",
        "paidType": "무료",
        "targetText": "청년(19세~39세)",
        "audienceTags": [
          "youth"
        ],
        "receptionStartAt": "2026-11-24T00:00:00",
        "receptionEndAt": "2026-12-01T14:00:00",
        "useStartAt": "2026-11-24T00:00:00",
        "useEndAt": "2026-12-07T00:00:00",
        "serviceUrl": "https://yeyak.seoul.go.kr/web/reservation/selectReservView.do?rsv_svc_id=S261124175456414433",
        "imageUrl": "https://yeyak.seoul.go.kr/web/common/file/FileDown.do?file_id=1795512212224JHCQKG3HYBT92HWSG6NNHZY1P",
        "telephone": "",
        "detailText": "1. 공공시설 예약서비스 이용시 필수 준수사항\n모든 서비스의 이용은 담당 기관의 규정에 따릅니다. 각 시설의 규정 및 허가조건을 반드시 준수하여야 합니다.\n각 관리기관의 시설물과 부대시설을 이용함에 있어 담당자들과 협의 후 사용합니다.\n각 관리기관의 사고 발생시 서울시청에서는 어떠한 책임도 지지않습니다.\n시설이용료 납부는 각 관리기관에서 규정에 준 합니다.\n본 사이트와 각 관리기관의 규정을 위반할시에는 시설이용 취소 및 시설이용 불허의 조치를 취할 수 있습니다.\n접수시간을 기준으로 브라우저에서 새로고침을 하면 변경된 정보를 볼 수 있습니다.\n2. 시설예약\n비회원일 경우에는 실명 확인을 통하여 사용하실 수 있으며 서울시 통합 회원에 가입 하시게 되면 서울시에서 제공하는 다양하고 많은 혜택을 받으실 수 있습니다.\n3. 상세내용\n\n🎄 진주보석십자수는 핑계고 : 주거 티톡 🏠\n\n반짝반짝 빛나는 크리스마스 장식도 만들고, 나에게 필요한 청년 주거정책도 알아보는 시간!\n\n월세 부담은 줄이고 싶은데 어떤 지원을 받을 수 있는지 모르겠다면? 독립을 준비하고 있지만 어디서부터 시작해야 할지 막막하다면?\n\n서울청년센터 마포에서 진주보석십자수를 만들며 청년 주거정책에 대해 쉽고 재미있게 알아봐요! 💎\n\n🏡 어떤 내용을 알아보나요? \n\n청년월세지원 및 주거비 지원 정책\n\n청년주택 및 주택청약 정보\n\n청년 전&middot;월세 보증금 지원 정책\n\n나에게 필요한 주거정책 찾는 방법\n\n📌 프로그램 안내 \n\n일시 : 12월 3일(목) 14:00~16:00\n\n장소 : 서울청년센터 마포 성장공간\n\n대상 : 19~39세 청년\n\n내용 : 청년 주거정책 안내 및 진주보석십자수 만들기\n\n선정 : 11월 30일(월) 오후 2시 이후 \n\n보내드리는 링크에 응답이 없으면 취소될 수 있습니다.\n\n문의 : 02-336-3690\n\n직접 만든 크리스마스 장식으로 연말 분위기도 내고, 내년을 위한 주거 정보도 챙겨가세요! 🎁\n\n청년 여러분의 많은 관심과 참여 바랍니다. ❤️\n\n#서울청년센터마포 #청년정책 #주거티톡 #청년주거정책 #청년월세지원 #진주보석십자수 #크리스마스 #청년프로그램 #마포청년 #서울청년\n\n4. 주의사항\n🐤 유의사항 🐤 \n\n*당일 취소 및 결석 시 이후 서울청년센터 마포 프로그램 선정에 3개월 간 불이익이 발생합니다. \n\n일정이 가능한지 확인 후 신청해주세요."
      },
      {
        "serviceId": "S261120153438870006",
        "title": "[서울청년센터 마포]크리스마스 쿠키는 핑계고 - 경제 티톡 프로그램 참여자 모집",
        "originalCategory": "청년정보",
        "category": "craftMaking",
        "statusText": "접수종료",
        "paidType": "무료",
        "targetText": "청년(19세~39세)",
        "audienceTags": [
          "youth"
        ],
        "receptionStartAt": "2026-11-20T00:00:00",
        "receptionEndAt": "2026-12-04T12:00:00",
        "useStartAt": "2026-11-20T00:00:00",
        "useEndAt": "2026-12-08T00:00:00",
        "serviceUrl": "https://yeyak.seoul.go.kr/web/reservation/selectReservView.do?rsv_svc_id=S261120153438870006",
        "imageUrl": "https://yeyak.seoul.go.kr/web/common/file/FileDown.do?file_id=1795156635317HZRJ9JK0GQ5W522MBGHEKRYWX",
        "telephone": "",
        "detailText": "1. 공공시설 예약서비스 이용시 필수 준수사항\n모든 서비스의 이용은 담당 기관의 규정에 따릅니다. 각 시설의 규정 및 허가조건을 반드시 준수하여야 합니다.\n각 관리기관의 시설물과 부대시설을 이용함에 있어 담당자들과 협의 후 사용합니다.\n각 관리기관의 사고 발생시 서울시청에서는 어떠한 책임도 지지않습니다.\n시설이용료 납부는 각 관리기관에서 규정에 준 합니다.\n본 사이트와 각 관리기관의 규정을 위반할시에는 시설이용 취소 및 시설이용 불허의 조치를 취할 수 있습니다.\n접수시간을 기준으로 브라우저에서 새로고침을 하면 변경된 정보를 볼 수 있습니다.\n2. 시설예약\n비회원일 경우에는 실명 확인을 통하여 사용하실 수 있으며 서울시 통합 회원에 가입 하시게 되면 서울시에서 제공하는 다양하고 많은 혜택을 받으실 수 있습니다.\n3. 상세내용\n\n🎄🍪 [서울청년센터 마포] 12월 그룹상담 티톡 「크리스마스 쿠키는 핑계고」 참여자 모집 🍪🎄\n\n안녕하세요 :) 서울청년센터 마포 햇살 매니저입니다 ☀️\n\n이번 12월 티톡에서는 크리스마스 아이싱 쿠키를 만들며 청년 경제 정책 이야기 를 나눠요!\n\n&ldquo;청년을 위한 경제 지원 정책에는 어떤 게 있나요?&rdquo;\n\n&ldquo;나에게 맞는 정책은 어디에서 찾아볼 수 있나요?&rdquo;\n\n평소 궁금했던 질문을 편하게 나누고, 내게 필요한 청년 정책도 함께 알아봐요. 쿠키 위에 아이싱을 한 줄씩 그리다 보면, 처음 만난 청년들과도 자연스럽게 이야기를 시작할 수 있을 거예요 🎁\n\n🍪 12월 그룹상담 티톡 「크리스마스 쿠키는 핑계고」 \n\n📅 일시 \n\n2026년 12월 8일(화) 14:00~16:00\n\n📍 장소 \n\n서울청년센터 마포 성장공간\n\n👥 모집대상 \n\n19~39세 청년\n\n💬 프로그램 내용 \n\n✔ 청년 경제 정책 알아보기\n\n✔ 나만의 크리스마스 아이싱 쿠키 만들기\n\n🌟 이런 청년에게 추천해요! \n\n✔ 청년 경제 지원 정책이 궁금했지만 어디서부터 찾아볼지 막막했던 분\n\n✔ 크리스마스 쿠키를 직접 꾸며보고 싶은 분\n\n✔ 쿠키를 만들며 다른 청년들과 편하게 이야기 나누고 싶은 분\n\n📝 모집기간 \n\n2026년 12월 4일(금)까지\n\n✍️ 신청방법 \n\n홍보 포스터 내 신청 QR코드 스캔\n\n📞 문의 \n\n햇살 매니저 ***\n\n❤️&zwj;🔥 선정기준 \n\n신청자 수가 10명을 넘을경우\n\n4대 취약청년, 마포구 거주 청년, 지원동기 성실기입 청년 우대\n\n쿠키는 핑계고, 우리 이야기 나눠요. 12월 티톡에서 만나요! 🎄🍪\n\n#서울청년센터마포 #청년정책종합상담 #그룹상담 #티톡 #경제티톡 #청년경제정책 #크리스마스쿠키는핑계고 #아이싱쿠키만들기 #마포청년 #청년프로그램\n\n4. 주의사항\n4배수 이상 신청으로 조기 마감되었습니다. 양해 부탁드립니다.\n\n🐤 유의사항 🐤 \n\n*당일 취소 및 결석 시 이후 서울청년센터 마포 프로그램 선정에 3개월 간 불이익이 발생합니다. \n\n일정이 가능한지 확인 후 신청해주세요."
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
    "primaryCategory": "natureEnvironment",
    "categoryNames": [
      "craftMaking",
      "natureEnvironment"
    ],
    "originalCategoryNames": [
      "자연/과학"
    ],
    "longitude": 127.03655,
    "latitude": 37.46961,
    "imageUrl": "https://yeyak.seoul.go.kr/web/common/file/FileDown.do?file_id=1795752746363GIAEG7ULD5VGO9LYSXVEVJ4TO",
    "officialUrl": "https://yeyak.seoul.go.kr/web/reservation/selectReservView.do?rsv_svc_id=S261123092429076331",
    "programCount": 3,
    "programs": [
      {
        "serviceId": "S261123130846634529",
        "title": "(매헌시민의숲)(목금,10시)조물조물 만들기 숲유치원(단체)/12월",
        "originalCategory": "자연/과학",
        "category": "craftMaking",
        "statusText": "접수중",
        "paidType": "무료",
        "targetText": "유아(예비초 7세반 유아기관단체)",
        "audienceTags": [
          "children"
        ],
        "receptionStartAt": "2026-11-25T09:00:00",
        "receptionEndAt": "2026-12-17T16:00:00",
        "useStartAt": "2026-11-25T00:00:00",
        "useEndAt": "2026-12-18T00:00:00",
        "serviceUrl": "https://yeyak.seoul.go.kr/web/reservation/selectReservView.do?rsv_svc_id=S261123130846634529",
        "imageUrl": "https://yeyak.seoul.go.kr/web/common/file/FileDown.do?file_id=1795751905020WT4OEU5CWBMA2MRIBE9XDZVV4",
        "telephone": "02-460-2910",
        "detailText": "1. 공공시설 예약서비스 이용시 필수 준수사항\n모든 서비스의 이용은 담당 기관의 규정에 따릅니다. 각 시설의 규정 및 허가조건을 반드시 준수하여야 합니다.\n각 관리기관의 시설물과 부대시설을 이용함에 있어 담당자들과 협의 후 사용합니다.\n각 관리기관의 사고 발생시 서울시청에서는 어떠한 책임도 지지않습니다.\n시설이용료 납부는 각 관리기관에서 규정에 준 합니다.\n본 사이트와 각 관리기관의 규정을 위반할시에는 시설이용 취소 및 시설이용 불허의 조치를 취할 수 있습니다.\n접수시간을 기준으로 브라우저에서 새로고침을 하면 변경된 정보를 볼 수 있습니다.\n2. 시설예약\n비회원일 경우에는 실명 확인을 통하여 사용하실 수 있으며 서울시 통합 회원에 가입 하시게 되면 서울시에서 제공하는 다양하고 많은 혜택을 받으실 수 있습니다.\n3. 상세내용\n프로그램명 : 조물조물 만들기 숲유치원\n\n- 주제 : 도토리천연비누 만들기 \n\n- 운영일 :매주 목,금/10시~11시\n\n- 대상 : 7세이상 유아기관 단체\n\n- 인원 :15명( 유치원 졸업반 7세만 예약가능합니다. )\n\n- 인원 미달, 초과시 (02-460-2910) 문의 주세요. \n\n- 기상악화시(우천,미세) 취소될 수 있습니다.\n\n- 이용예정일 1~2일 전 만나는 장소, 만나는 방법, 진행방법등 전화로 안내해 드립니다. \n\n4. 주의사항"
      },
      {
        "serviceId": "S261123092429076331",
        "title": "(매헌시민의숲)(토,오전)사계절 숲 속 놀이터/12월",
        "originalCategory": "자연/과학",
        "category": "natureEnvironment",
        "statusText": "예약마감",
        "paidType": "유료",
        "targetText": "가족(6세이상 어린이와 보호자)",
        "audienceTags": [
          "children",
          "family"
        ],
        "receptionStartAt": "2026-11-25T09:00:00",
        "receptionEndAt": "2026-12-11T16:00:00",
        "useStartAt": "2026-11-23T00:00:00",
        "useEndAt": "2026-12-12T00:00:00",
        "serviceUrl": "https://yeyak.seoul.go.kr/web/reservation/selectReservView.do?rsv_svc_id=S261123092429076331",
        "imageUrl": "https://yeyak.seoul.go.kr/web/common/file/FileDown.do?file_id=1795752746363GIAEG7ULD5VGO9LYSXVEVJ4TO",
        "telephone": "02-460-2910",
        "detailText": "1. 공공시설 예약서비스 이용시 필수 준수사항\n모든 서비스의 이용은 담당 기관의 규정에 따릅니다. 각 시설의 규정 및 허가조건을 반드시 준수하여야 합니다.\n각 관리기관의 시설물과 부대시설을 이용함에 있어 담당자들과 협의 후 사용합니다.\n각 관리기관의 사고 발생시 서울시청에서는 어떠한 책임도 지지않습니다.\n시설이용료 납부는 각 관리기관에서 규정에 준 합니다.\n본 사이트와 각 관리기관의 규정을 위반할시에는 시설이용 취소 및 시설이용 불허의 조치를 취할 수 있습니다.\n접수시간을 기준으로 브라우저에서 새로고침을 하면 변경된 정보를 볼 수 있습니다.\n2. 시설예약\n비회원일 경우에는 실명 확인을 통하여 사용하실 수 있으며 서울시 통합 회원에 가입 하시게 되면 서울시에서 제공하는 다양하고 많은 혜택을 받으실 수 있습니다.\n3. 상세내용\n- 프로그램명 ; 사계절 숲 속 놀이터\n\n- 주제 : 겨울생물 숨바꼭질 놀이터\n\n- 운영일 : 12월 5,12일(토)/11시~12시30분\n\n- 인원/대상 : 15명(6세이상 어린이+보호자)-보호자도 예약인원에 포함해 주세요.\n\n- 참가비 : 천원/인 \n\n- 만나는곳 : 윤봉길기념관 뒷쪽 매헌시민의숲 관리사무소앞 커뮤니티센터 \n\n*우천,폭염,폭설,한파, 최소 인원(2인)예약시 취소 될 수 있습니다. 4. 주의사항\n** 참여자 주의 사항 ** \n\n1. 프로그램 예약 시간 10 분 전 도착해주세요 . \n\n2. 무단결석은 이용을 원하는 다른 분들에게 피해를 주는 일입니다 . \n\n3. 원활한 진행을 위해 예약 취소는 프로그램 진행 1 일전까지 꼭 취소해 주세요 . \n\n4. 사전 취소 없이 불참한 경우 , 이후 신청 프로그램에서 제외 될 수 있습니다 . \n\n5. 취소수수료는 서울특별시 도시공원조례 제 19 조 ( 요금 등의 환불 ) 내용에 따릅니다 . \n\n6. 프로그램 관련 ( 내용변경 , 취소 등 ) 안내시 문자로 연락드리오니 예약시 휴대폰 SMS 수신거부를 체크하지 마세요 . \n\n7. 프로그램 참여 현장에서 촬영된 사진이나 동영상은 서울시 홍보자료로 사용될 수 있으니 , 원하시지 않는 분은 프로그램 시작 전에 말씀하여 주시기 바랍니다 . \n\n** 환불규정안내 ** \n\n「 서울특별시 도시공원 조례 」 일부 개정에 따라 이용료 환불규정이 변경되었으니 아래 내용을 확인 후 이용 신청 바랍니다 . \n\n< 서울특별시 도시공원 조례 > \n\n제 19 조 ( 요금 등의 환불 ) ※ 부칙 ( 시행일 : 21. 6. 1.) \n\n① 사전 납부된 입장료 ・ 이용료는 환불할 수 있으며 이용자가 취소하는 경우에는 다음 각 호의 \n\n구분에 따라 납부된 이용료를 반환하여야 한다 . \n\n1 . 천재지변 및 불가항력 등의 사유로 인하여 취소한 경우 : 이용료 전액 반환 \n\n2. 사용일 7 일 전까지 취소한 경우 또는 예약당일 취소 : 이용료 전액 반환 \n\n3. 사용일 6 일 ~3 일 전까지 취소한 경우 : 이용료의 100 분의 10 을 공제 한 나머지 금액 반환 \n\n4. 사용일 2 일 ~1 일전까지 취소한 경우 : 이용료의 100 분의 30 을 공제 한 나머지 금액 반환 \n\n5. 사용일 이후 취소한 경우 : 환불 불가"
      },
      {
        "serviceId": "S261123093850713201",
        "title": "(매헌시민의숲)(토,오후)정원에서 배우다/12월",
        "originalCategory": "자연/과학",
        "category": "natureEnvironment",
        "statusText": "예약마감",
        "paidType": "유료",
        "targetText": "가족(초등생+보호자)",
        "audienceTags": [
          "children",
          "family"
        ],
        "receptionStartAt": "2026-11-25T09:00:00",
        "receptionEndAt": "2026-12-11T16:00:00",
        "useStartAt": "2026-11-23T00:00:00",
        "useEndAt": "2026-12-12T00:00:00",
        "serviceUrl": "https://yeyak.seoul.go.kr/web/reservation/selectReservView.do?rsv_svc_id=S261123093850713201",
        "imageUrl": "https://yeyak.seoul.go.kr/web/common/file/FileDown.do?file_id=1795395936810I86HWBBI808AA4MNQHW84853A",
        "telephone": "02-460-2910",
        "detailText": "1. 공공시설 예약서비스 이용시 필수 준수사항\n모든 서비스의 이용은 담당 기관의 규정에 따릅니다. 각 시설의 규정 및 허가조건을 반드시 준수하여야 합니다.\n각 관리기관의 시설물과 부대시설을 이용함에 있어 담당자들과 협의 후 사용합니다.\n각 관리기관의 사고 발생시 서울시청에서는 어떠한 책임도 지지않습니다.\n시설이용료 납부는 각 관리기관에서 규정에 준 합니다.\n본 사이트와 각 관리기관의 규정을 위반할시에는 시설이용 취소 및 시설이용 불허의 조치를 취할 수 있습니다.\n접수시간을 기준으로 브라우저에서 새로고침을 하면 변경된 정보를 볼 수 있습니다.\n2. 시설예약\n비회원일 경우에는 실명 확인을 통하여 사용하실 수 있으며 서울시 통합 회원에 가입 하시게 되면 서울시에서 제공하는 다양하고 많은 혜택을 받으실 수 있습니다.\n3. 상세내용\n*프로그램명 : 정원에서 배우다\n\n- 주제 ; 생물의 겨울나기를 배우다\n\n- 운영일 :12일(토)/15시~16시30분\n\n- 인원 : 12명\n\n- 대상 : 초등생 + 보호자(보호자도 예약인원에 포함해 주세요.)\n\n- 내용 : 여름동안 안보였던 다양한 새들의 둥지도 찾아보고 생물들은 겨울에 어떤 모습으로 겨울을 이겨내는지\n\n알아보며 추위를 이기는 재미있는 놀이도 함께 합니다. \n\n*우천, 기상악화시 또는 2인이하 예약시 취소될 수 있습니다. \n\n*시작하는곳 : 윤봉길의사 기념관 뒷편에 위치한 매헌시민의숲관리사무소앞 커뮤니티센터\n\n* 서울국제정원박람회로 주변주차장이 매우 혼잡하여 주차가 어려울 수 있으니 대중교통을 이용하시기 바랍니다. 4. 주의사항\n** 참여자 주의 사항 ** \n\n1. 프로그램 예약 시간 10 분 전 도착해주세요 . \n\n2. 무단결석은 이용을 원하는 다른 분들에게 피해를 주는 일입니다 . \n\n3. 원활한 진행을 위해 예약 취소는 프로그램 진행 1 일전까지 꼭 취소해 주세요 . \n\n4. 사전 취소 없이 불참한 경우 , 이후 신청 프로그램에서 제외 될 수 있습니다 . \n\n5. 취소수수료는 서울특별시 도시공원조례 제 19 조 ( 요금 등의 환불 ) 내용에 따릅니다 . \n\n6. 프로그램 관련 ( 내용변경 , 취소 등 ) 안내시 문자로 연락드리오니 예약시 휴대폰 SMS 수신거부를 체크하지 마세요 . \n\n7. 프로그램 참여 현장에서 촬영된 사진이나 동영상은 서울시 홍보자료로 사용될 수 있으니 , 원하시지 않는 분은 프로그램 시작 전에 말씀하여 주시기 바랍니다 . \n\n** 환불규정안내 ** \n\n「 서울특별시 도시공원 조례 」 일부 개정에 따라 이용료 환불규정이 변경되었으니 아래 내용을 확인 후 이용 신청 바랍니다 . \n\n< 서울특별시 도시공원 조례 > \n\n제 19 조 ( 요금 등의 환불 ) ※ 부칙 ( 시행일 : 21. 6. 1.) \n\n① 사전 납부된 입장료 ・ 이용료는 환불할 수 있으며 이용자가 취소하는 경우에는 다음 각 호의 \n\n구분에 따라 납부된 이용료를 반환하여야 한다 . \n\n1 . 천재지변 및 불가항력 등의 사유로 인하여 취소한 경우 : 이용료 전액 반환 \n\n2. 사용일 7 일 전까지 취소한 경우 또는 예약당일 취소 : 이용료 전액 반환 \n\n3. 사용일 6 일 ~3 일 전까지 취소한 경우 : 이용료의 100 분의 10 을 공제 한 나머지 금액 반환 \n\n4. 사용일 2 일 ~1 일전까지 취소한 경우 : 이용료의 100 분의 30 을 공제 한 나머지 금액 반환 \n\n5. 사용일 이후 취소한 경우 : 환불 불가"
      }
    ]
  },
  {
    "id": "seoul-education-d7451335",
    "name": "서울시 농업기술센터",
    "fullPlaceName": "서울시 농업기술센터",
    "operationScope": "insideSeoul",
    "district": "서초구",
    "locationLabel": "서울 서초구",
    "primaryCategory": "urbanAgriculture",
    "categoryNames": [
      "urbanAgriculture"
    ],
    "originalCategoryNames": [
      "도시농업"
    ],
    "longitude": 127.08973402274366,
    "latitude": 37.465697652476436,
    "imageUrl": "https://yeyak.seoul.go.kr/web/common/file/FileDown.do?file_id=17358865818994MEYOZSH1430C228XINGT5D5G",
    "officialUrl": "https://yeyak.seoul.go.kr/web/reservation/selectReservView.do?rsv_svc_id=S250103153915708411",
    "programCount": 1,
    "programs": [
      {
        "serviceId": "S250103153915708411",
        "title": "광역반려식물병원(26년 11월~12월)",
        "originalCategory": "도시농업",
        "category": "urbanAgriculture",
        "statusText": "접수중",
        "paidType": "무료",
        "targetText": "제한없음(서울시민 누구나)",
        "audienceTags": [
          "all"
        ],
        "receptionStartAt": "2026-01-01T00:00:00",
        "receptionEndAt": "2026-12-31T00:00:00",
        "useStartAt": "2026-01-01T00:00:00",
        "useEndAt": "2026-12-31T00:00:00",
        "serviceUrl": "https://yeyak.seoul.go.kr/web/reservation/selectReservView.do?rsv_svc_id=S250103153915708411",
        "imageUrl": "https://yeyak.seoul.go.kr/web/common/file/FileDown.do?file_id=17358865818994MEYOZSH1430C228XINGT5D5G",
        "telephone": "02-6956-8240~1",
        "detailText": "1. 공공시설 예약서비스 이용시 필수 준수사항\n모든 서비스의 이용은 담당 기관의 규정에 따릅니다. 각 시설의 규정 및 허가조건을 반드시 준수하여야 합니다.\n각 관리기관의 시설물과 부대시설을 이용함에 있어 담당자들과 협의 후 사용합니다.\n각 관리기관의 사고 발생시 서울시청에서는 어떠한 책임도 지지않습니다.\n시설이용료 납부는 각 관리기관에서 규정에 준 합니다.\n본 사이트와 각 관리기관의 규정을 위반할시에는 시설이용 취소 및 시설이용 불허의 조치를 취할 수 있습니다.\n접수시간을 기준으로 브라우저에서 새로고침을 하면 변경된 정보를 볼 수 있습니다.\n2. 시설예약\n비회원일 경우에는 실명 확인을 통하여 사용하실 수 있으며 서울시 통합 회원에 가입 하시게 되면 서울시에서 제공하는 다양하고 많은 혜택을 받으실 수 있습니다.\n3. 상세내용\n\n■ 운영정보 \n\n󰏚 운영시간 : 평일 10:00~17:00 (점심시간 12~13시 제외)\n\n󰏚 운영장소 : 서울특별시농업기술센터 청사 및 온실 (서초구 헌인릉1길 83-9)\n\n○ 반려식물 접수처 : 농업기술센터 청사 1층 진단상담실 \n\n󰏚 대 상 : 서울시민 누구나\n\n󰏚 신청방법 : 서울시공공서비스 예약시스템에서 신청\n\n󰏚 운영내용 : 반려식물 진단, 처방, 입원, 상담, 교육 등 \n\n■ 이용안내 \n\n󰏚 전화상담 : 반려식물에 대한 간단한 문제 해결 \n\n○ 방법 : 농업기술센터 식물병원 유선전화 상담(☎02-6956-8240~1) \n\n○ 내용 : 가정에서 식물을 키울 때 발생되는 궁금증이나 , 간단한 진료상담 \n\n※ 전화로 해결이 어려울시 영상진료로 전환하여 진행 \n\n󰏚 영상진료 : 병충해 발생 등 영상을 통한 진단이 필요할 시 \n\n○ 방법 : 실시간 영상회의 시스템을 활용한 영상진료 (예약 확정 시 안내) \n\n○ 내용 : 말로 설명하기 어려운 병충해와 식물재배상의 애로사항에 대해 영상을 통해 실시간으로 진단하며 문제 해결 \n\n󰏚 방문진료 : 방문 또는 입원치료가 필요한 병든 식물 \n\n○ 방법 : 서울시 공공서비스 예약시스템 ( https://yeyak.seoul.go.kr/) 사전접수 \n\n○ 시간 : 평일 10 :00 ~17:00 중 30 분 단위로 인터넷 예약후 방문 \n\n○ 내용 : 접수가능 화분수는 1 인 3 개 이하, 방문 시 치료동의서 작성 후 상담 진행. \n\n※ 치료동의서 : 식물명 , 증상 , 키우는 장소 , 물주는 횟수 , 특이사항 및 동의서 작성 \n\n󰏚 입원치료 서비스 : 당일 치료가 어려운 병든 식물 \n\n○ 대상 : 정밀진단 후 입원치료가 필요하다고 판단되는 식물 \n\n○ 기간 : 7 일부터 최대 3 개월까지 입원치료 지원 \n\n※ 방문 및 입원치료 제외 대상\n\n&middot; 화분 높이 포함 100cm 이상 수목류\n\n&middot; 화분 지름 50cm 이상 대형화분 \n\n&middot; 분재류 \n\n&middot; 고가식물 ( 시가 50 만원 이상 ) \n\n&middot; 희귀식물 ( 시중에서 일반적으로 구입할 수 없는 종) \n\n&middot; 실외 재배 식물류\n\n&middot; 치료 목적이 아닌 단순 입원 및 분갈이 목적 방문 \n\n󰏚 찾아가는 진료서비스 \n\n○ 대상 : 생활권 자치구에 반려식물클리닉이 설치되지 않은 노약자, 장애인 등 영상진료가 어려운 취약계층 \n\n○ 운영 : 월 2 회 건별 취합하여 일괄 처리 \n\n4. 주의사항"
      }
    ]
  },
  {
    "id": "seoul-education-dcb3591c",
    "name": "잠원한강공원 자연학습장",
    "fullPlaceName": "잠원한강공원 자연학습장",
    "operationScope": "insideSeoul",
    "district": "서초구",
    "locationLabel": "서울 서초구",
    "primaryCategory": "natureEnvironment",
    "categoryNames": [
      "natureEnvironment"
    ],
    "originalCategoryNames": [
      "자연/과학"
    ],
    "longitude": 127.0112372417208,
    "latitude": 37.52067262771379,
    "imageUrl": "https://yeyak.seoul.go.kr/web/common/file/FileDown.do?file_id=1790519302096BGDW8KU7W3Z7U4YTTNUD6XUI6",
    "officialUrl": "https://yeyak.seoul.go.kr/web/reservation/selectReservView.do?rsv_svc_id=S260927232104670812",
    "programCount": 1,
    "programs": [
      {
        "serviceId": "S260927232104670812",
        "title": "[한강생태탐사교실] 잠원한강공원 생태탐사",
        "originalCategory": "자연/과학",
        "category": "natureEnvironment",
        "statusText": "접수중",
        "paidType": "무료",
        "targetText": "제한없음",
        "audienceTags": [
          "children",
          "family"
        ],
        "receptionStartAt": "2026-09-27T00:00:00",
        "receptionEndAt": "2026-12-31T00:00:00",
        "useStartAt": "2026-09-27T00:00:00",
        "useEndAt": "2026-12-31T00:00:00",
        "serviceUrl": "https://yeyak.seoul.go.kr/web/reservation/selectReservView.do?rsv_svc_id=S260927232104670812",
        "imageUrl": "https://yeyak.seoul.go.kr/web/common/file/FileDown.do?file_id=1790519302096BGDW8KU7W3Z7U4YTTNUD6XUI6",
        "telephone": "02 3780 0849",
        "detailText": "1. 공공시설 예약서비스 이용시 필수 준수사항\n모든 서비스의 이용은 담당 기관의 규정에 따릅니다. 각 시설의 규정 및 허가조건을 반드시 준수하여야 합니다.\n각 관리기관의 시설물과 부대시설을 이용함에 있어 담당자들과 협의 후 사용합니다.\n각 관리기관의 사고 발생시 서울시청에서는 어떠한 책임도 지지않습니다.\n시설이용료 납부는 각 관리기관에서 규정에 준 합니다.\n본 사이트와 각 관리기관의 규정을 위반할시에는 시설이용 취소 및 시설이용 불허의 조치를 취할 수 있습니다.\n접수시간을 기준으로 브라우저에서 새로고침을 하면 변경된 정보를 볼 수 있습니다.\n2. 시설예약\n비회원일 경우에는 실명 확인을 통하여 사용하실 수 있으며 서울시 통합 회원에 가입 하시게 되면 서울시에서 제공하는 다양하고 많은 혜택을 받으실 수 있습니다.\n3. 상세내용\n[한강생태탐사교실] 잠원한강공원 생태탐사 \n\n활동대상 :가족(6세 이상 아동 포함)\n\n활동인원 : 회당 20명 내외\n\n-접수시 참여가족수를 모두 신청해 주시기 바랍니다.\n\n-유아, 초등학생 포함 가족단위로 진행합니다. \n\n활동일정 : \n\n-12월13일(일) 09:00~10:00\n\n-12월13일(일) 10:00~11:00\n\n활동장소 : 잠원한강공원 생태학습원 잠원한강공원 생태학습원 서울 서초구 잠원동 156-1\n\nhttps://kko.to/nrpUSgGJ8r\n\n활동내용\n\n-잠원강공원(생태학습원) 야생생물 관찰 기록\n\n-쌍안경, 도감 사용법 알아보기\n\n-맨눈으로 보기, 쌍안경으로 보기\n\n-오늘의 생물 찾아보기\n\n준비물 : 쌍안경\n\n4. 주의사항\n- 접수시 참여자 모두 신청해 주시기 바랍니다.\n\n- 프로그램 시간을 지켜주시기 바랍니다.\n\n- 예약인원이 5명 이하일 경우 프로그램이 취소될 수 있습니다.\n\n- 기상 및 장상황에 따라 프로그램이 변경 또는 취소될 수 있습니다.\n\n- 예약취소는 2일 전까지 해주시기 바랍니다."
      }
    ]
  },
  {
    "id": "seoul-education-853e9c4d",
    "name": "청년COFFEE LAB(고속터미널 경부선 하차",
    "fullPlaceName": "청년COFFEE LAB(고속터미널 경부선 하차",
    "operationScope": "insideSeoul",
    "district": "서초구",
    "locationLabel": "서울 서초구",
    "primaryCategory": "cookingFood",
    "categoryNames": [
      "cookingFood"
    ],
    "originalCategoryNames": [
      "청년정보"
    ],
    "longitude": 127.00683,
    "latitude": 37.50644,
    "imageUrl": "https://yeyak.seoul.go.kr/web/common/file/FileDown.do?file_id=1796198164170Z28OIKFP109AE00ZV0EZKTKCG",
    "officialUrl": "https://yeyak.seoul.go.kr/web/reservation/selectReservView.do?rsv_svc_id=S261202164754173542",
    "programCount": 1,
    "programs": [
      {
        "serviceId": "S261202164754173542",
        "title": "서울특별시 \"신세계센트럴과 함께하는 청년 커피 창업 교육 \"12월 참여자 모집",
        "originalCategory": "청년정보",
        "category": "cookingFood",
        "statusText": "접수중",
        "paidType": "무료",
        "targetText": "청년(19~39세 서울 거주 청년)",
        "audienceTags": [
          "youth"
        ],
        "receptionStartAt": "2026-12-03T00:01:00",
        "receptionEndAt": "2026-12-13T23:59:00",
        "useStartAt": "2026-12-03T00:00:00",
        "useEndAt": "2026-12-17T00:00:00",
        "serviceUrl": "https://yeyak.seoul.go.kr/web/reservation/selectReservView.do?rsv_svc_id=S261202164754173542",
        "imageUrl": "https://yeyak.seoul.go.kr/web/common/file/FileDown.do?file_id=1796198164170Z28OIKFP109AE00ZV0EZKTKCG",
        "telephone": "02-2133-6592",
        "detailText": "1. 공공시설 예약서비스 이용시 필수 준수사항\n모든 서비스의 이용은 담당 기관의 규정에 따릅니다. 각 시설의 규정 및 허가조건을 반드시 준수하여야 합니다.\n각 관리기관의 시설물과 부대시설을 이용함에 있어 담당자들과 협의 후 사용합니다.\n각 관리기관의 사고 발생시 서울시청에서는 어떠한 책임도 지지않습니다.\n시설이용료 납부는 각 관리기관에서 규정에 준 합니다.\n본 사이트와 각 관리기관의 규정을 위반할시에는 시설이용 취소 및 시설이용 불허의 조치를 취할 수 있습니다.\n접수시간을 기준으로 브라우저에서 새로고침을 하면 변경된 정보를 볼 수 있습니다.\n2. 시설예약\n비회원일 경우에는 실명 확인을 통하여 사용하실 수 있으며 서울시 통합 회원에 가입 하시게 되면 서울시에서 제공하는 다양하고 많은 혜택을 받으실 수 있습니다.\n3. 상세내용\n신세계센트럴과 함께하는 청년 커피 창업 교육\n\n서울 거주 청년들을 위한 특별한 기회! 커피 창업을 꿈꾸는 분들을 위해 실무 중심의 교육을 제공합니다.\n\n창업 멘토링부터 로스팅 및 핸드드립 실습까지, 직접 경험하며 배울 수 있는 프로그램입니다.\n\n📌 교육 개요\n\n교육일시: 2026년 12월 17일(목) 13:00~16:30 \n\n교육장소: 청년 COFFEE LAB (고속터미널 경부선 하차장 2층)\n\n(*참여자는 반드시 교육장소를 사전에 숙지하고 방문하여 주시기 바랍니다.) \n\n📌 신청 안내\n\n신청기간: 2026년 12월 3일(목) 부터 선착순 마감\n\n신청방법: 서울시 공공서비스예약 누리집 온라인 신청\n\n교육대상 및 인원: 19~39세 서울 거주 청년 6명 (선착순) / 참여자 모집완료시 선정자 개별연락 \n\n*취소자 발생시 대기자 순차 연락 \n\n참가비용: 무료 (단, 교육 시 필요한 원두 비용은 개인 부담) \n\n🎁 혜택: 교육 수료 시 로스팅 교육 원두 50% 할인 제공\n\n원두가격 : 1만3천원~2만1천원 &rarr; 교육생 할인 적용 시, 6천500원~1만500원 \n\n📌 교육 내용\n\n1⃣ 커피 창업 멘토링 (60분)\n\n창업 관련 실무 멘토링 및 Q&A\n\n강사: 청년커피랩 출신 창업자\n\n2⃣ 커피 교육 (120분)\n\n로스팅 이론 및 실습\n\n추출 변수의 이해 및 핸드드립 실습\n\n강사: 전문 강사\n\n커피 창업을 준비하는 청년들의 많은 관심과 참여 바랍니다! ☕🚀\n\n4. 주의사항"
      }
    ]
  },
  {
    "id": "seoul-education-1aa75a31",
    "name": "서울숲 곤충식물원",
    "fullPlaceName": "서울숲>서울숲 곤충식물원",
    "operationScope": "insideSeoul",
    "district": "성동구",
    "locationLabel": "서울 성동구",
    "primaryCategory": "historyCulture",
    "categoryNames": [
      "historyCulture"
    ],
    "originalCategoryNames": [
      "자연/과학"
    ],
    "longitude": 127.03917562015728,
    "latitude": 37.541245683748755,
    "imageUrl": "https://yeyak.seoul.go.kr/web/common/file/FileDown.do?file_id=1794983466707ZA3AMYDCHVN4J7DKZ9N6XRLS4",
    "officialUrl": "https://yeyak.seoul.go.kr/web/reservation/selectReservView.do?rsv_svc_id=S261118152535942411",
    "programCount": 1,
    "programs": [
      {
        "serviceId": "S261118152535942411",
        "title": "(서울숲)(토) 신기한 곤충나라 (2026서울숲 곤충아카데미③)",
        "originalCategory": "자연/과학",
        "category": "historyCulture",
        "statusText": "예약마감",
        "paidType": "유료",
        "targetText": "어린이(초등학생 이상)",
        "audienceTags": [
          "children"
        ],
        "receptionStartAt": "2026-11-20T18:00:00",
        "receptionEndAt": "2026-12-25T23:59:00",
        "useStartAt": "2026-11-20T00:00:00",
        "useEndAt": "2026-12-26T00:00:00",
        "serviceUrl": "https://yeyak.seoul.go.kr/web/reservation/selectReservView.do?rsv_svc_id=S261118152535942411",
        "imageUrl": "https://yeyak.seoul.go.kr/web/common/file/FileDown.do?file_id=1794983466707ZA3AMYDCHVN4J7DKZ9N6XRLS4",
        "telephone": "02-460-2974, 010-3069-8300",
        "detailText": "1. 공공시설 예약서비스 이용시 필수 준수사항\n모든 서비스의 이용은 담당 기관의 규정에 따릅니다. 각 시설의 규정 및 허가조건을 반드시 준수하여야 합니다.\n각 관리기관의 시설물과 부대시설을 이용함에 있어 담당자들과 협의 후 사용합니다.\n각 관리기관의 사고 발생시 서울시청에서는 어떠한 책임도 지지않습니다.\n시설이용료 납부는 각 관리기관에서 규정에 준 합니다.\n본 사이트와 각 관리기관의 규정을 위반할시에는 시설이용 취소 및 시설이용 불허의 조치를 취할 수 있습니다.\n접수시간을 기준으로 브라우저에서 새로고침을 하면 변경된 정보를 볼 수 있습니다.\n2. 시설예약\n비회원일 경우에는 실명 확인을 통하여 사용하실 수 있으며 서울시 통합 회원에 가입 하시게 되면 서울시에서 제공하는 다양하고 많은 혜택을 받으실 수 있습니다.\n3. 상세내용\n\n※ 동일 아이디로 최대 4번(4명)까지 예약 가능합니다.\n\n(예약 1건당 1명씩 예약됩니다) \n\n예) 어린이 3명 예약 필요할 시 -> 동일 아이디로 3번 예약 \n\n해외의 여러가지 거대한 곤충의 종류와 생태를 시청각 자료를 통해 배우며, \n\n곤충의 역사를 이해할 수 있는 프로그램입니다.\n\n또한 오각뿔장수풍뎅이 디오라마 를 만들며 곤충의 몸 구조를 더 잘 이해할 수 있습니다. \n\n제작결과물(예시) \n\n(사진은 샘플입니다. 디오라마 재료 등 세부 내용은 변경될 수 있습니다) \n\n교육 내용 (예정시간)\n\n14:00~14:10 곤충식물원 로비 내에 집합\n\n14:10~14:40 곤충교실 내에서 교육자료를 시청각 교육 ( 세계의 거대곤충 등) \n\n14:40~15:00 장수풍뎅이 애벌레 등 곤충 만져보기 체험 \n\n15:00~15:30 곤충교실 내에서 곤충 표본 제작 ( 곤충 디오라마-오각뿔장수풍뎅이 등) \n\n※ 학습내용은 다소 변경 될 수 있습니다. \n\n※ 예약시 실 학습인원(어린이) 인원수 기준으로 예약해주시기 바랍니다 \n\n*주차장이 혼잡하니 대중교통을 이용 부탁드립니다. \n\n4. 주의사항\n\n주의사항 \n\n** 코로나 19 관련 주의사항 ** \n\n- 발열 , 호흡기 증상이 있거나 최근 14 일 이내 해외여행을 한 경우 프로그램 참여 제한 \n\n- 고위험군 (65 세 이상 , 임신 , 만성질환 등 ) 의 경우 가급적 참여 자제 요청 \n\n- 방문시 마스크를 착용하고 증상여부 ( 발열 , 호흡기 증상 등 ) 확인 등 방역 협조 \n\n- 손씻기 , 기침예절 준수 , 씻지 않은 손으로 얼굴 만지지 않기 , 비치된 손 소독제 이용하기 등 \n\n** 참여자 주의 사항 ** \n\n1. 프로그램 예약 시간 10 분 전 도착해주세요 . \n\n2. 무단결석은 이용을 원하는 다른 분들에게 피해를 주는 일입니다 . \n\n3. 원활한 진행을 위해 예약 취소는 프로그램 진행 1 일전까지 꼭 취소해 주세요 . \n\n4. 사전 취소 없이 불참한 경우 , 이후 신청 프로그램에서 제외 될 수 있습니다 . \n\n5. 취소수수료는 서울특별시 도시공원조례 제 19 조 ( 요금 등의 환불 ) 내용에 따릅니다 . \n\n6. 프로그램 관련 ( 내용변경 , 취소 등 ) 안내시 문자로 연락드리오니 예약시 휴대폰 SMS 수신거부를 체크하지 마세요 . \n\n7. 프로그램 참여 현장에서 촬영된 사진이나 동영상은 서울시 홍보자료로 사용될 수 있으니 , 원하시지 않는 분은 프로그램 시작 전에 말씀하여 주시기 바랍니다 . \n\n** 환불규정안내 ** \n\n「 서울특별시 도시공원 조례 」 일부 개정에 따라 이용료 환불규정이 변경되었으니 아래 내용을 확인 후 이용 신청 바랍니다 . \n\n< 서울특별시 도시공원 조례 > 제 19 조 ( 요금 등의 환불 ) \n\n※ 부칙 ( 시행일 : 21. 6. 1.) ① 사전 납부된 입장료 ・ 이용료는 환불…"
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
    "longitude": 127.04214653922062,
    "latitude": 37.54410100793263,
    "imageUrl": "https://yeyak.seoul.go.kr/web/common/file/FileDown.do?file_id=1795399924853LANSI6OAL4GVWJYUEALNS9MV4",
    "officialUrl": "https://yeyak.seoul.go.kr/web/reservation/selectReservView.do?rsv_svc_id=S261123110137974224",
    "programCount": 2,
    "programs": [
      {
        "serviceId": "S261123110137974224",
        "title": "(서울숲) 정원이 즐겁다(토) / 12월",
        "originalCategory": "자연/과학",
        "category": "natureEnvironment",
        "statusText": "접수중",
        "paidType": "무료",
        "targetText": "가족(초등가족)",
        "audienceTags": [
          "children",
          "family"
        ],
        "receptionStartAt": "2026-11-25T09:00:00",
        "receptionEndAt": "2026-12-18T16:00:00",
        "useStartAt": "2026-11-23T00:00:00",
        "useEndAt": "2026-12-19T00:00:00",
        "serviceUrl": "https://yeyak.seoul.go.kr/web/reservation/selectReservView.do?rsv_svc_id=S261123110137974224",
        "imageUrl": "https://yeyak.seoul.go.kr/web/common/file/FileDown.do?file_id=1795399924853LANSI6OAL4GVWJYUEALNS9MV4",
        "telephone": "02-460-2909,2910",
        "detailText": "1. 공공시설 예약서비스 이용시 필수 준수사항\n모든 서비스의 이용은 담당 기관의 규정에 따릅니다. 각 시설의 규정 및 허가조건을 반드시 준수하여야 합니다.\n각 관리기관의 시설물과 부대시설을 이용함에 있어 담당자들과 협의 후 사용합니다.\n각 관리기관의 사고 발생시 서울시청에서는 어떠한 책임도 지지않습니다.\n시설이용료 납부는 각 관리기관에서 규정에 준 합니다.\n본 사이트와 각 관리기관의 규정을 위반할시에는 시설이용 취소 및 시설이용 불허의 조치를 취할 수 있습니다.\n접수시간을 기준으로 브라우저에서 새로고침을 하면 변경된 정보를 볼 수 있습니다.\n2. 시설예약\n비회원일 경우에는 실명 확인을 통하여 사용하실 수 있으며 서울시 통합 회원에 가입 하시게 되면 서울시에서 제공하는 다양하고 많은 혜택을 받으실 수 있습니다.\n3. 상세내용\n\n<서울숲, 정원이 즐겁다 > \n\n자연속에서 가족이 함께 보고, 체험하며 정원에 담긴 이야기를 발견하는 특별한 시간입니다. \n\n- 운영 일정 - \n\n&middot; 날짜: 12월 12일,19일 (토요일) 오전 10:00~11:00 ( 60 분 진행 )\n\n12월 12일(토요일) 오후 14:00~15:00 ( 60 분 진행 ) \n\n&middot; 대상 : 가족(초등이상+보호자) \n\n&middot; 인원 : 12명/회 \n\n&middot; 참가 비 : 무료 \n\n&middot; 집결장소 : 서울숲 군마상앞 (공원 2번출입구앞- 지하철 2번출입구 아닙니다.) \n\n지도 어플에서 검색 가능 \n\n&middot; 예약방법 : 선착순 온라인 예약 \n\n&middot; 문 의 : 02- 460-2909,2910 ( 연결 가능 시간 08:50~17:00 ) \n\n* 불참하시는 경우 예약을 원하는 다른 참여자를 위해 미리 취소 바랍니다.\n\n* 예약인원이 최소인원 2명 프로그램이 취소될 수 있습니다. \n\n4. 주의사항\n\n► 사전 취소 없이 불참한 경우 , 이후 신청 프로그램에서 제외될 수 있습니다 . \n\n► 예약 취소는 프로그램 진행 하루 전 16 시 까지 반드시 하셔야 합니다 . (이후 유선으로 연락) \n\n► 미세먼지 저감 조치 발생 시 등 기상 상황에 따라 프로그램이 취소될 수 있습니다 . \n\n► 프로그램중 촬영된 사진은 서울시 홍보 목적으로 사용될 수 있습니다."
      },
      {
        "serviceId": "S261118164457493480",
        "title": "서울숲, 정원이 즐겁다(겨울 나무)",
        "originalCategory": "자연/과학",
        "category": "natureEnvironment",
        "statusText": "접수중",
        "paidType": "무료",
        "targetText": "성인",
        "audienceTags": [
          "adult"
        ],
        "receptionStartAt": "2026-11-25T09:00:00",
        "receptionEndAt": "2026-12-28T16:00:00",
        "useStartAt": "2026-11-20T00:00:00",
        "useEndAt": "2026-12-29T00:00:00",
        "serviceUrl": "https://yeyak.seoul.go.kr/web/reservation/selectReservView.do?rsv_svc_id=S261118164457493480",
        "imageUrl": "https://yeyak.seoul.go.kr/web/common/file/FileDown.do?file_id=1794987953295MZMJ7LY1WWGMKMG3KFK64CWJT",
        "telephone": "02-460-2909(주중 9:00~16:00)",
        "detailText": "1. 공공시설 예약서비스 이용시 필수 준수사항\n모든 서비스의 이용은 담당 기관의 규정에 따릅니다. 각 시설의 규정 및 허가조건을 반드시 준수하여야 합니다.\n각 관리기관의 시설물과 부대시설을 이용함에 있어 담당자들과 협의 후 사용합니다.\n각 관리기관의 사고 발생시 서울시청에서는 어떠한 책임도 지지않습니다.\n시설이용료 납부는 각 관리기관에서 규정에 준 합니다.\n본 사이트와 각 관리기관의 규정을 위반할시에는 시설이용 취소 및 시설이용 불허의 조치를 취할 수 있습니다.\n접수시간을 기준으로 브라우저에서 새로고침을 하면 변경된 정보를 볼 수 있습니다.\n2. 시설예약\n비회원일 경우에는 실명 확인을 통하여 사용하실 수 있으며 서울시 통합 회원에 가입 하시게 되면 서울시에서 제공하는 다양하고 많은 혜택을 받으실 수 있습니다.\n3. 상세내용\n2\n\n&crarr; \n\n4. 주의사항\n*최소인원 2인예약시 취소될 수 있습니다. \n\n* 무단 결석은 이용을 원하는 다른 분들에게 피해를 주는 일입니다.\n\n* 원활한 진행을 위해 예약 취소는 프로그램 신청 1일 전까지 꼭 취소해 주세요.\n\n* 프로그램은 그 과정이 사진/영상촬영될 수 있으며, 내부 보고용 및 서울시 홍보목적으로 사용될 수 있습니다.\n\n* 식수, 일회용품 등이 제공되지 않으니 개인 물 등을 지참해주세요.\n\n* 가급적 대중교통을 이용해주세요(주차비는 지원되지 않습니다.) \n\n* 폭설, 한파, 미세먼지, 우천 등 기상 상황, 모집인원 미달 등에 따라 프로그램이 취소 될 수 있습니다. \n\n* 취소수수료는 서울특별시 도시공원조례 제19조(요금 등의 환불) 내용에 따릅니다. \n\n1. 천재지변 및 불가항력 등의 사유로 인하여 취소한 경우: 이용료 전액 반환\n\n2. 사용일 7일 전까지 취소한 경우 또는 예약당일 취소: 이용료 전액 반환\n\n3. 사용일 6일 ~ 3일전까지 취소한 경우: 이용료의 100분의 10을 공제한 나머지 금액 반환\n\n4. 사용일 2일 ~ 1일전까지 취소한 경우: 이용료의 100분의 30을 공제한 나머지 금액 반환 5. 사용일 이후 취소한 경우: 환불불가\n\n오시는 길\n\n공원 2번 출입구로 들어서면 보이는 서울숲의 상징 조형물입니다.\n\n1. 대중교통 이용 시 \n\n* 수인분당선 서울숲역\n\n4번 출구 (언더스탠드 에비뉴로 나와서 우측으로 횡단보도 건너면 바로 정면에 군마상 위치) \n\n3번 출구 (90m직진 후 사거리에서 우회전, 100m 직진하여 횡단보도 건너면 방문자센터, 방문자센터 바라본 상태에서 우측으로 200m이동 하면 군마상)\n\n2. 차량 이용 시 \n\n네비게이션에 '서울숲 주차장' 검색. 주차장에서 군마상까지 도보로 약10분 소요\n\n주차비 유료 _ 이용객이 많은 계절, 특히 주말에는 주차장이 혼잡하여 주차가 어려울 수 있음"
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
    "imageUrl": "https://yeyak.seoul.go.kr/web/common/file/FileDown.do?file_id=1795406569384YATMNQRMMN868H7L1YSQGCT65",
    "officialUrl": "https://yeyak.seoul.go.kr/web/reservation/selectReservView.do?rsv_svc_id=S261123130101786768",
    "programCount": 1,
    "programs": [
      {
        "serviceId": "S261123130101786768",
        "title": "(서울숲) 정원이 즐겁다(수, 10시/ 금, 10시) / 12월",
        "originalCategory": "자연/과학",
        "category": "natureEnvironment",
        "statusText": "접수중",
        "paidType": "무료",
        "targetText": "제한없음(일반 단체 및 개인)",
        "audienceTags": [
          "all",
          "adult"
        ],
        "receptionStartAt": "2026-11-25T09:00:00",
        "receptionEndAt": "2026-12-29T16:00:00",
        "useStartAt": "2026-11-25T00:00:00",
        "useEndAt": "2026-12-30T00:00:00",
        "serviceUrl": "https://yeyak.seoul.go.kr/web/reservation/selectReservView.do?rsv_svc_id=S261123130101786768",
        "imageUrl": "https://yeyak.seoul.go.kr/web/common/file/FileDown.do?file_id=1795406569384YATMNQRMMN868H7L1YSQGCT65",
        "telephone": "02-460-2945",
        "detailText": "1. 공공시설 예약서비스 이용시 필수 준수사항\n모든 서비스의 이용은 담당 기관의 규정에 따릅니다. 각 시설의 규정 및 허가조건을 반드시 준수하여야 합니다.\n각 관리기관의 시설물과 부대시설을 이용함에 있어 담당자들과 협의 후 사용합니다.\n각 관리기관의 사고 발생시 서울시청에서는 어떠한 책임도 지지않습니다.\n시설이용료 납부는 각 관리기관에서 규정에 준 합니다.\n본 사이트와 각 관리기관의 규정을 위반할시에는 시설이용 취소 및 시설이용 불허의 조치를 취할 수 있습니다.\n접수시간을 기준으로 브라우저에서 새로고침을 하면 변경된 정보를 볼 수 있습니다.\n2. 시설예약\n비회원일 경우에는 실명 확인을 통하여 사용하실 수 있으며 서울시 통합 회원에 가입 하시게 되면 서울시에서 제공하는 다양하고 많은 혜택을 받으실 수 있습니다.\n3. 상세내용\n\n<서울숲, 정원이 즐겁다 > \n\n국제정원박람회와 함께하는 서울숲 정원산책, \n\n시원한 숲길과 정원을 걸으며 숲해설가와 함께 식물과 곤충의 생태 이야기,\n\n정원에 담긴 디자인과 숨은 의미를 쉽고 재미있게 알아보는 프로그램입니다.\n\n숲과 정원에 관심이 있는 시민 누구나 참여하실 수 있습니다. \n\n- 운영 일정 - \n\n&middot; 날짜: 수요일 오전 10:00~11:00 / 금요일 오전 10:00~11:00 ( 60 분 진행 ) \n\n&middot; 대상 : 성인, 단체\n\n&middot; 인원 : 12명/회 \n\n&middot; 참가 비 : 무료 \n\n&middot; 집결장소 : 서울숲 칠엽수마당 (지도 어플에서 '서울숲 방문자센터'검색) \n\n&middot; 예약방법 : 선착순 온라인 예약\n\n&middot; 단체예약 시 전화로 문의해주세요. \n\n&middot; 문 의 : 02- 460-2945 ( 연결 가능 시간 08:50~17:00 ) \n\n* 예약 취소 는 2일 전까지 가능, 당일에는 유선으로 연락 바랍니다.\n\n* 불참하시는 경우 예약을 원하는 다른 참여자를 위해 미리 취소 바랍니다.\n\n* 예약인원이 3명 미만일 경우 프로그램이 취소될 수 있습니다. \n\n<집결장소> \n\n지도 어플에서 '서울숲 방문자 센터 또는 서울숲 1번 출입구' 검색\n\n(서울숲 역 3번 출입구에서 직진 100m 오신 후 우회전 해서 직진으로 도보 150m) \n\n4. 주의사항\n\n► 사전 취소 없이 불참한 경우 , 이후 신청 프로그램에서 제외될 수 있습니다 . \n\n► 예약 취소는 프로그램 진행 이틀 전 16 시 까지 반드시 하셔야 합니다 . (이후 유선으로 연락) \n\n► 미세먼지 저감 조치 발생 시 등 기상 상황에 따라 프로그램이 취소될 수 있습니다 . \n\n► 프로그램중 촬영된 사진은 서울시 홍보 목적으로 사용될 수 있습니다."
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
      "natureEnvironment"
    ],
    "originalCategoryNames": [
      "자연/과학"
    ],
    "longitude": 127.03793027199953,
    "latitude": 37.544718569858595,
    "imageUrl": "https://yeyak.seoul.go.kr/web/common/file/FileDown.do?file_id=1795399725930BOS7Z94X6DK0FHTAB9PHO7L4W",
    "officialUrl": "https://yeyak.seoul.go.kr/web/reservation/selectReservView.do?rsv_svc_id=S261123110756317542",
    "programCount": 4,
    "programs": [
      {
        "serviceId": "S261123125700091944",
        "title": "[서울숲] 어린이탐조교실 (12월)-목",
        "originalCategory": "자연/과학",
        "category": "natureEnvironment",
        "statusText": "접수중",
        "paidType": "유료",
        "targetText": "어린이(6~9세 이상 어린이와 보호자)",
        "audienceTags": [
          "children",
          "family"
        ],
        "receptionStartAt": "2026-11-25T09:00:00",
        "receptionEndAt": "2026-12-23T16:00:00",
        "useStartAt": "2026-11-25T00:00:00",
        "useEndAt": "2026-12-24T00:00:00",
        "serviceUrl": "https://yeyak.seoul.go.kr/web/reservation/selectReservView.do?rsv_svc_id=S261123125700091944",
        "imageUrl": "https://yeyak.seoul.go.kr/web/common/file/FileDown.do?file_id=1795406260932IB9MLEZ89JISIKA3MYV7T03T5",
        "telephone": "02-460-2945",
        "detailText": "1. 공공시설 예약서비스 이용시 필수 준수사항\n모든 서비스의 이용은 담당 기관의 규정에 따릅니다. 각 시설의 규정 및 허가조건을 반드시 준수하여야 합니다.\n각 관리기관의 시설물과 부대시설을 이용함에 있어 담당자들과 협의 후 사용합니다.\n각 관리기관의 사고 발생시 서울시청에서는 어떠한 책임도 지지않습니다.\n시설이용료 납부는 각 관리기관에서 규정에 준 합니다.\n본 사이트와 각 관리기관의 규정을 위반할시에는 시설이용 취소 및 시설이용 불허의 조치를 취할 수 있습니다.\n접수시간을 기준으로 브라우저에서 새로고침을 하면 변경된 정보를 볼 수 있습니다.\n2. 시설예약\n비회원일 경우에는 실명 확인을 통하여 사용하실 수 있으며 서울시 통합 회원에 가입 하시게 되면 서울시에서 제공하는 다양하고 많은 혜택을 받으실 수 있습니다.\n3. 상세내용\n&crarr; &crarr; &crarr; \n\n4. 주의사항\n\n► 프로그램 이용 시 1회용품이 제공되지 않으니 물병, 손수건 및 물티슈, 핫팩 등는 개인 지참 부탁드립니다.\n\n► 프로그램 예약 후 필히 프로그램 운영장소를 지도 상에서 확인해 주세요. \n\n► 무단 결석은 이용을 원하는 다른 분들에게 피해를 주는 일입니다. \n\n► 원활한 진행을 위해 예약 취소는 프로그램 신청 1일 전까지 꼭 취소해 주세요. \n\n► 프로그램은 그 과정이 사진/영상촬영될 수 있으며, 내부 보고용 및 서울시 홍보목적으로 사용될 수 있습니다. \n\n► 식수, 일회용품 등이 제공되지 않으니 개인 물 등을 지참해주세요. \n\n► 가급적 대중교통을 이용해주세요. (주차비는 지원되지 않습니다.) \n\n► 폭설, 한파, 미세먼지, 우천 등 기상 상황, 모집인원 미달 등에 따라 프로그램이 취소 될 수 있습니다. \n\n► 취소수수료는 서울특별시 도시공원조례 제19조(요금 등의 환불) 내용에 따릅니다. \n\n[도시공원 조례 시행규칙 - 제19조 (요금 등의 환불) ] \n\n1. 천재지변 및 불가항력 등의 사유로 인하여 취소한 경우: 이용료 전액 반환 \n\n2. 사용일 7일 전까지 취소한 경우 또는 예약당일 취소: 이용료 전액 반환 \n\n3. 사용일 6일 ~ 3일전까지 취소한 경우: 이용료의 100분의 10을 공제한 나머지 금액 반환 \n\n4. 사용일 2일 ~ 1일전까지 취소한 경우: 이용료의 100분의 30을 공제한 나머지 금액 반환 5. 사용일 이후 취소한 경우: 환불불가 \n\n<집합장소>\n\n지도 어플에서 '서울숲 커뮤니티센터' 검색"
      },
      {
        "serviceId": "S261123125224530347",
        "title": "[서울숲] 재미있는 곤충이야기  (12월)-화",
        "originalCategory": "자연/과학",
        "category": "natureEnvironment",
        "statusText": "접수중",
        "paidType": "유료",
        "targetText": "어린이(6~9세 이상 어린이와 보호자)",
        "audienceTags": [
          "children",
          "family"
        ],
        "receptionStartAt": "2026-11-25T09:00:00",
        "receptionEndAt": "2026-12-28T16:00:00",
        "useStartAt": "2026-11-25T00:00:00",
        "useEndAt": "2026-12-29T00:00:00",
        "serviceUrl": "https://yeyak.seoul.go.kr/web/reservation/selectReservView.do?rsv_svc_id=S261123125224530347",
        "imageUrl": "https://yeyak.seoul.go.kr/web/common/file/FileDown.do?file_id=1795406019034XVW9NYS9NWZD1TAEB9DFYZ1HC",
        "telephone": "02-460-2945",
        "detailText": "1. 공공시설 예약서비스 이용시 필수 준수사항\n모든 서비스의 이용은 담당 기관의 규정에 따릅니다. 각 시설의 규정 및 허가조건을 반드시 준수하여야 합니다.\n각 관리기관의 시설물과 부대시설을 이용함에 있어 담당자들과 협의 후 사용합니다.\n각 관리기관의 사고 발생시 서울시청에서는 어떠한 책임도 지지않습니다.\n시설이용료 납부는 각 관리기관에서 규정에 준 합니다.\n본 사이트와 각 관리기관의 규정을 위반할시에는 시설이용 취소 및 시설이용 불허의 조치를 취할 수 있습니다.\n접수시간을 기준으로 브라우저에서 새로고침을 하면 변경된 정보를 볼 수 있습니다.\n2. 시설예약\n비회원일 경우에는 실명 확인을 통하여 사용하실 수 있으며 서울시 통합 회원에 가입 하시게 되면 서울시에서 제공하는 다양하고 많은 혜택을 받으실 수 있습니다.\n3. 상세내용\n&crarr; &crarr; &crarr; \n\n4. 주의사항\n\n► 프로그램 이용 시 1회용품이 제공되지 않으니 물병, 손수건 및 물티슈, 핫팩 등는 개인 지참 부탁드립니다.\n\n► 프로그램 예약 후 필히 프로그램 운영장소를 지도 상에서 확인해 주세요. \n\n► 무단 결석은 이용을 원하는 다른 분들에게 피해를 주는 일입니다. \n\n► 원활한 진행을 위해 예약 취소는 프로그램 신청 1일 전까지 꼭 취소해 주세요. \n\n► 프로그램은 그 과정이 사진/영상촬영될 수 있으며, 내부 보고용 및 서울시 홍보목적으로 사용될 수 있습니다. \n\n► 식수, 일회용품 등이 제공되지 않으니 개인 물 등을 지참해주세요. \n\n► 가급적 대중교통을 이용해주세요. (주차비는 지원되지 않습니다.) \n\n► 폭설, 한파, 미세먼지, 우천 등 기상 상황, 모집인원 미달 등에 따라 프로그램이 취소 될 수 있습니다. \n\n► 취소수수료는 서울특별시 도시공원조례 제19조(요금 등의 환불) 내용에 따릅니다. \n\n[도시공원 조례 시행규칙 - 제19조 (요금 등의 환불) ] \n\n1. 천재지변 및 불가항력 등의 사유로 인하여 취소한 경우: 이용료 전액 반환 \n\n2. 사용일 7일 전까지 취소한 경우 또는 예약당일 취소: 이용료 전액 반환 \n\n3. 사용일 6일 ~ 3일전까지 취소한 경우: 이용료의 100분의 10을 공제한 나머지 금액 반환 \n\n4. 사용일 2일 ~ 1일전까지 취소한 경우: 이용료의 100분의 30을 공제한 나머지 금액 반환 5. 사용일 이후 취소한 경우: 환불불가 \n\n<집합장소>\n\n지도 어플에서 '서울숲 커뮤니티센터' 검색"
      },
      {
        "serviceId": "S261123110756317542",
        "title": "[서울숲]  공원생물탐사대 (12월) -일",
        "originalCategory": "자연/과학",
        "category": "natureEnvironment",
        "statusText": "예약마감",
        "paidType": "유료",
        "targetText": "가족(7세 이상 어린이와 보호자)",
        "audienceTags": [
          "children",
          "family"
        ],
        "receptionStartAt": "2026-11-25T09:00:00",
        "receptionEndAt": "2026-12-18T16:00:00",
        "useStartAt": "2026-11-25T00:00:00",
        "useEndAt": "2026-12-20T00:00:00",
        "serviceUrl": "https://yeyak.seoul.go.kr/web/reservation/selectReservView.do?rsv_svc_id=S261123110756317542",
        "imageUrl": "https://yeyak.seoul.go.kr/web/common/file/FileDown.do?file_id=1795399725930BOS7Z94X6DK0FHTAB9PHO7L4W",
        "telephone": "02-460-2945",
        "detailText": "1. 공공시설 예약서비스 이용시 필수 준수사항\n모든 서비스의 이용은 담당 기관의 규정에 따릅니다. 각 시설의 규정 및 허가조건을 반드시 준수하여야 합니다.\n각 관리기관의 시설물과 부대시설을 이용함에 있어 담당자들과 협의 후 사용합니다.\n각 관리기관의 사고 발생시 서울시청에서는 어떠한 책임도 지지않습니다.\n시설이용료 납부는 각 관리기관에서 규정에 준 합니다.\n본 사이트와 각 관리기관의 규정을 위반할시에는 시설이용 취소 및 시설이용 불허의 조치를 취할 수 있습니다.\n접수시간을 기준으로 브라우저에서 새로고침을 하면 변경된 정보를 볼 수 있습니다.\n2. 시설예약\n비회원일 경우에는 실명 확인을 통하여 사용하실 수 있으며 서울시 통합 회원에 가입 하시게 되면 서울시에서 제공하는 다양하고 많은 혜택을 받으실 수 있습니다.\n3. 상세내용\n&crarr; &crarr; &crarr; \n\n4. 주의사항\n► 본 프로그램은 야외 탐사 프로그램 입니다. 야외활동에 맞는 복장 (운동화, 모자 등 )으로 참여 부탁드립니다.\n\n► 프로그램 이용 시 1회용품이 제공되지 않으니 물병, 손수건 및 물티슈, 핫팩 등는 개인 지참 부탁드립니다.\n\n► 프로그램 예약 후 필히 프로그램 운영장소를 지도 상에서 확인해 주세요. \n\n► 무단 결석은 이용을 원하는 다른 분들에게 피해를 주는 일입니다. \n\n► 원활한 진행을 위해 예약 취소는 프로그램 신청 1일 전까지 꼭 취소해 주세요. \n\n► 프로그램은 그 과정이 사진/영상촬영될 수 있으며, 내부 보고용 및 서울시 홍보목적으로 사용될 수 있습니다. \n\n► 식수, 일회용품 등이 제공되지 않으니 개인 물 등을 지참해주세요. \n\n► 가급적 대중교통을 이용해주세요. (주차비는 지원되지 않습니다.) \n\n► 폭설, 한파, 미세먼지, 우천 등 기상 상황, 모집인원 미달 등에 따라 프로그램이 취소 될 수 있습니다. \n\n► 취소수수료는 서울특별시 도시공원조례 제19조(요금 등의 환불) 내용에 따릅니다. \n\n[도시공원 조례 시행규칙 - 제19조 (요금 등의 환불) ] \n\n1. 천재지변 및 불가항력 등의 사유로 인하여 취소한 경우: 이용료 전액 반환 \n\n2. 사용일 7일 전까지 취소한 경우 또는 예약당일 취소: 이용료 전액 반환 \n\n3. 사용일 6일 ~ 3일전까지 취소한 경우: 이용료의 100분의 10을 공제한 나머지 금액 반환 \n\n4. 사용일 2일 ~ 1일전까지 취소한 경우: 이용료의 100분의 30을 공제한 나머지 금액 반환 5. 사용일 이후 취소한 경우: 환불불가 \n\n<집합장소>\n\n지도 어플에서 '서울숲 커뮤니티센터' 검색"
      },
      {
        "serviceId": "S261123111441483389",
        "title": "[서울숲]신기한생물교실 (12월)-일",
        "originalCategory": "자연/과학",
        "category": "natureEnvironment",
        "statusText": "예약마감",
        "paidType": "유료",
        "targetText": "어린이(8세 이상 어린이)",
        "audienceTags": [
          "children"
        ],
        "receptionStartAt": "2026-11-25T09:00:00",
        "receptionEndAt": "2026-12-18T16:00:00",
        "useStartAt": "2026-11-25T00:00:00",
        "useEndAt": "2026-12-20T00:00:00",
        "serviceUrl": "https://yeyak.seoul.go.kr/web/reservation/selectReservView.do?rsv_svc_id=S261123111441483389",
        "imageUrl": "https://yeyak.seoul.go.kr/web/common/file/FileDown.do?file_id=1795400271342PL7FS9952001XEOTQWJIZTBSE",
        "telephone": "02-460-2945",
        "detailText": "1. 공공시설 예약서비스 이용시 필수 준수사항\n모든 서비스의 이용은 담당 기관의 규정에 따릅니다. 각 시설의 규정 및 허가조건을 반드시 준수하여야 합니다.\n각 관리기관의 시설물과 부대시설을 이용함에 있어 담당자들과 협의 후 사용합니다.\n각 관리기관의 사고 발생시 서울시청에서는 어떠한 책임도 지지않습니다.\n시설이용료 납부는 각 관리기관에서 규정에 준 합니다.\n본 사이트와 각 관리기관의 규정을 위반할시에는 시설이용 취소 및 시설이용 불허의 조치를 취할 수 있습니다.\n접수시간을 기준으로 브라우저에서 새로고침을 하면 변경된 정보를 볼 수 있습니다.\n2. 시설예약\n비회원일 경우에는 실명 확인을 통하여 사용하실 수 있으며 서울시 통합 회원에 가입 하시게 되면 서울시에서 제공하는 다양하고 많은 혜택을 받으실 수 있습니다.\n3. 상세내용\n&crarr; &crarr; \n\n4. 주의사항\n► 프로그램 이용 시 1회용품이 제공되지 않으니 물병, 손수건 및 물티슈는 개인 지참 부탁드립니다.\n\n► 프로그램 예약 후 필히 프로그램 운영장소를 지도 상에서 확인해 주세요. \n\n► 무단 결석은 이용을 원하는 다른 분들에게 피해를 주는 일입니다.\n\n► 원활한 진행을 위해 예약 취소는 프로그램 신청 1일 전까지 꼭 취소해 주세요.\n\n► 프로그램은 그 과정이 사진/영상촬영될 수 있으며, 내부 보고용 및 서울시 홍보목적으로 사용될 수 있습니다.\n\n► 식수, 일회용품 등이 제공되지 않으니 개인 물 등을 지참해주세요.\n\n► 가급적 대중교통을 이용해주세요. (주차비는 지원되지 않습니다.) \n\n► 폭설, 한파, 미세먼지, 우천 등 기상 상황, 모집인원 미달 등에 따라 프로그램이 취소 될 수 있습니다.\n\n► 취소수수료는 서울특별시 도시공원조례 제19조(요금 등의 환불) 내용에 따릅니다. \n\n[도시공원 조례 시행규칙 - 제19조 (요금 등의 환불) ] \n\n1. 천재지변 및 불가항력 등의 사유로 인하여 취소한 경우: 이용료 전액 반환 \n\n2. 사용일 7일 전까지 취소한 경우 또는 예약당일 취소: 이용료 전액 반환 \n\n3. 사용일 6일 ~ 3일전까지 취소한 경우: 이용료의 100분의 10을 공제한 나머지 금액 반환 \n\n4. 사용일 2일 ~ 1일전까지 취소한 경우: 이용료의 100분의 30을 공제한 나머지 금액 반환 5. 사용일 이후 취소한 경우: 환불불가 \n\n<집합장소>\n\n지도 어플에서 '서울숲 커뮤니티센터' 검색"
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
    "imageUrl": "https://yeyak.seoul.go.kr/web/common/file/FileDown.do?file_id=1782433357667ZVE2SZRW6CVBA0H2TPMT8N1YV",
    "officialUrl": "https://yeyak.seoul.go.kr/web/reservation/selectReservView.do?rsv_svc_id=S260123134318852685",
    "programCount": 1,
    "programs": [
      {
        "serviceId": "S260123134318852685",
        "title": "(서울숲)카드로 배우는 정원속 나무친구들/12월",
        "originalCategory": "자연/과학",
        "category": "natureEnvironment",
        "statusText": "접수중",
        "paidType": "유료",
        "targetText": "가족(7세이상 어린이와 보호자)",
        "audienceTags": [
          "children",
          "family"
        ],
        "receptionStartAt": "2026-11-25T09:00:00",
        "receptionEndAt": "2026-12-18T16:00:00",
        "useStartAt": "2026-11-23T00:00:00",
        "useEndAt": "2026-12-19T00:00:00",
        "serviceUrl": "https://yeyak.seoul.go.kr/web/reservation/selectReservView.do?rsv_svc_id=S260123134318852685",
        "imageUrl": "https://yeyak.seoul.go.kr/web/common/file/FileDown.do?file_id=1782433357667ZVE2SZRW6CVBA0H2TPMT8N1YV",
        "telephone": "02-460-2910",
        "detailText": "1. 공공시설 예약서비스 이용시 필수 준수사항\n모든 서비스의 이용은 담당 기관의 규정에 따릅니다. 각 시설의 규정 및 허가조건을 반드시 준수하여야 합니다.\n각 관리기관의 시설물과 부대시설을 이용함에 있어 담당자들과 협의 후 사용합니다.\n각 관리기관의 사고 발생시 서울시청에서는 어떠한 책임도 지지않습니다.\n시설이용료 납부는 각 관리기관에서 규정에 준 합니다.\n본 사이트와 각 관리기관의 규정을 위반할시에는 시설이용 취소 및 시설이용 불허의 조치를 취할 수 있습니다.\n접수시간을 기준으로 브라우저에서 새로고침을 하면 변경된 정보를 볼 수 있습니다.\n2. 시설예약\n비회원일 경우에는 실명 확인을 통하여 사용하실 수 있으며 서울시 통합 회원에 가입 하시게 되면 서울시에서 제공하는 다양하고 많은 혜택을 받으실 수 있습니다.\n3. 상세내용\n*프로그램명 : (카드로 배우는)정원 속 나무친구들\n\n- 시간 : 12월 19일(토) 14:00~15:30\n\n- 대상 : 7세이상 어린이와 보호자\n\n- 내용 : 나무카드 읽는법을 배워보고(실내,PPT)\n\n내가 가진 카드와 나무를 비교해 보고, 놀이로 기억하고(실외) 재미있는 나무카드게임방법을 배워봅니다.(실내)\n\n- 인원 : 4팀(4가족)\n\n- 참가비 : 2,000원/팀(가족)\n\n- 만나는 장소 : 서울숲 커뮤니티센터 1층 \n\n*최소인원(2인) 예약시 취소 될 수 있습니다. \n\n4. 주의사항\n**참여자 주의 사항**\n\n1. 프로그램 예약 시간 10분 전 도착해주세요.\n\n2. 무단결석은 이용을 원하는 다른 분들에게 피해를 주는 일입니다.\n\n3. 원활한 진행을 위해 예약 취소는 프로그램 진행 1일전까지 꼭 취소해 주세요.\n\n4. 사전 취소 없이 불참한 경우, 이후 신청 프로그램에서 제외 될 수 있습니다.\n\n5. 취소수수료는 서울특별시 도시공원조례 제19조(요금 등의 환불) 내용에 따릅니다.\n\n6. 프로그램 관련 (내용변경, 취소 등) 안내시 문자로 연락드리오니 예약시 휴대폰 SMS 수신거부를 체크하지 마세요.\n\n7. 프로그램 참여 현장에서 촬영된 사진이나 동영상은 서울시 홍보자료로 사용될 수 있으니, 원하시지 않는 분은 프로그램 시작 전에 말씀하여 주시기 바랍니다.\n\n**환불규정안내**\n\n「서울특별시 도시공원 조례」 일부 개정에 따라 이용료 환불규정이 변경되었으니 아래 내용을 확인 후 이용 신청 바랍니다.\n\n<서울특별시 도시공원 조례>\n\n제19조(요금 등의 환불) ※ 부칙(시행일: 21. 6. 1.)\n\n① 사전 납부된 입장료・이용료는 환불할 수 있으며 이용자가 취소하는 경우에는 다음 각 호의\n\n구분에 따라 납부된 이용료를 반환하여야 한다.\n\n1 .천재지변 및 불가항력 등의 사유로 인하여 취소한 경우: 이용료 전액 반환\n\n2. 사용일 7일 전까지 취소한 경우 또는 예약당일 취소: 이용료 전액 반환\n\n3. 사용일 6일~3일 전까지 취소한 경우: 이용료의 100분의 10을 공제한 나머지 금액 반환\n\n4. 사용일 2일~1일전까지 취소한 경우: 이용료의 100분의 30을 공제한 나머지 금액 반환\n\n5. 사용일 이후 취소한 경우: 환불 불가"
      }
    ]
  },
  {
    "id": "seoul-education-85f00bb2",
    "name": "서울하수도과학관",
    "fullPlaceName": "서울하수도과학관",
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
    "longitude": 127.05795956832736,
    "latitude": 37.557704075170065,
    "imageUrl": "https://yeyak.seoul.go.kr/web/common/file/FileDown.do?file_id=1779261899908JJE96GBCQ9839LDBJFSWBRJ75",
    "officialUrl": "https://yeyak.seoul.go.kr/web/reservation/selectReservView.do?rsv_svc_id=S260520152312300689",
    "programCount": 1,
    "programs": [
      {
        "serviceId": "S260520152312300689",
        "title": "[현장/단체/유아]우수수 친구들의 마술쇼!",
        "originalCategory": "자연/과학",
        "category": "natureEnvironment",
        "statusText": "예약마감",
        "paidType": "무료",
        "targetText": "성인(만 18세 이상 ), 어린이(초등학생), 유아(만3세~만6세)",
        "audienceTags": [
          "children",
          "adult"
        ],
        "receptionStartAt": "2026-05-27T10:00:00",
        "receptionEndAt": "2026-12-08T23:00:00",
        "useStartAt": "2026-05-20T00:00:00",
        "useEndAt": "2026-12-09T00:00:00",
        "serviceUrl": "https://yeyak.seoul.go.kr/web/reservation/selectReservView.do?rsv_svc_id=S260520152312300689",
        "imageUrl": "https://yeyak.seoul.go.kr/web/common/file/FileDown.do?file_id=1779261899908JJE96GBCQ9839LDBJFSWBRJ75",
        "telephone": "02-2211-2551",
        "detailText": "1. 공공시설 예약서비스 이용시 필수 준수사항\n모든 서비스의 이용은 담당 기관의 규정에 따릅니다. 각 시설의 규정 및 허가조건을 반드시 준수하여야 합니다.\n각 관리기관의 시설물과 부대시설을 이용함에 있어 담당자들과 협의 후 사용합니다.\n각 관리기관의 사고 발생시 서울시청에서는 어떠한 책임도 지지않습니다.\n시설이용료 납부는 각 관리기관에서 규정에 준 합니다.\n본 사이트와 각 관리기관의 규정을 위반할시에는 시설이용 취소 및 시설이용 불허의 조치를 취할 수 있습니다.\n접수시간을 기준으로 브라우저에서 새로고침을 하면 변경된 정보를 볼 수 있습니다.\n2. 시설예약\n비회원일 경우에는 실명 확인을 통하여 사용하실 수 있으며 서울시 통합 회원에 가입 하시게 되면 서울시에서 제공하는 다양하고 많은 혜택을 받으실 수 있습니다.\n3. 상세내용\n\n프로그램 이용 안내\n\n1. 운영일시: 6~12월 중 두 번째 수요일 혹은 목요일 오전\n\n2. 운영시간: 오전 10시 40분 ~ 11시 40분(60분, 사진 촬영 시간 포함)\n\n3. 운영내용: 재미있는 마술 공연과 접목한 깨끗한 물의 중요성 소개\n\n4. 참여대상: 어린이집 및 유치원 등 유아 단체\n\n5. 참여방법: 서울시공공서비스예약에서 사전 접수 후 이용 / 하나의 계정으로 최소 10명 ~ 최대 50명 접수 가능 \n\n* 해당 프로그램은 유아 및 초등 저학년 단체 대상(어린이집, 유치원,초등학교 등) 프로그램입니다.\n\n개인이 신청하실 경우에는 사전 예고 없이 취소되며, 개인 대상 프로그램 운영은 추후 안내드리겠습니다.\n\n* 하나의 계정으로 최소 10명~최대 50명까지 신청 할 수 있습니다.\n\n* 입장을 희망하는 인원 전체 인원수만큼 예약해주세요. (예) 6세반 유아 17명, 인솔교사 3명 -> 20명 예약 /인솔자 인원 포함 필수 \n\n* 예약 후 사전 연락없이 방문하지 않는 단체는 예약 불량자로 간주되며, 2026년 운영되는 모든 프로그램 참여가 불가합니다. \n\n* 해당 프로그램은 서울하수도과학관 1층 영상실에서 운영됩니다. \n\n4. 주의사항\n\n1. 유아 및 초등 저학년 단체 대상 프로그램입니다.\n\n2. 하나의 계정으로 최소 10명~최대 50명까지 신청가능합니다.\n\n3. 입장을 희망하는 인원 전체 인원수만큼 예약해주세요. (예) 6세반 유아 17명, 인솔교사 3명 -> 20명 예약 * 인솔자 인원도 참여인원에 포함 필수 \n\n4. 예약 후 사전 연락없이 방문하지 않는 경우 예약 불량자로 간주되며, 2026년 운영되는 모든 프로그램 참여가 불가합니다."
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
    "imageUrl": "https://yeyak.seoul.go.kr/web/common/file/FileDown.do?file_id=17665508565752SNE49UAG0NEKTVPGYS6DLMNR",
    "officialUrl": "https://yeyak.seoul.go.kr/web/reservation/selectReservView.do?rsv_svc_id=S251224131709674675",
    "programCount": 7,
    "programs": [
      {
        "serviceId": "S251224131709674675",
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
        "receptionStartAt": "2025-12-24T10:00:00",
        "receptionEndAt": "2026-12-19T14:00:00",
        "useStartAt": "2025-12-24T00:00:00",
        "useEndAt": "2026-12-31T00:00:00",
        "serviceUrl": "https://yeyak.seoul.go.kr/web/reservation/selectReservView.do?rsv_svc_id=S251224131709674675",
        "imageUrl": "https://yeyak.seoul.go.kr/web/common/file/FileDown.do?file_id=17665508565752SNE49UAG0NEKTVPGYS6DLMNR",
        "telephone": "02-2211-2551",
        "detailText": "1. 공공시설 예약서비스 이용시 필수 준수사항\n모든 서비스의 이용은 담당 기관의 규정에 따릅니다. 각 시설의 규정 및 허가조건을 반드시 준수하여야 합니다.\n각 관리기관의 시설물과 부대시설을 이용함에 있어 담당자들과 협의 후 사용합니다.\n각 관리기관의 사고 발생시 서울시청에서는 어떠한 책임도 지지않습니다.\n시설이용료 납부는 각 관리기관에서 규정에 준 합니다.\n본 사이트와 각 관리기관의 규정을 위반할시에는 시설이용 취소 및 시설이용 불허의 조치를 취할 수 있습니다.\n접수시간을 기준으로 브라우저에서 새로고침을 하면 변경된 정보를 볼 수 있습니다.\n2. 시설예약\n비회원일 경우에는 실명 확인을 통하여 사용하실 수 있으며 서울시 통합 회원에 가입 하시게 되면 서울시에서 제공하는 다양하고 많은 혜택을 받으실 수 있습니다.\n3. 상세내용\n서울하수도과학관은 국내 최초 하수도 전문과학관입니다.\n\n전시해설프로그램은 초등학생 이상이라면 누구나 참여 가능한 상설 교육 프로그램으로\n\n전시해설사와 함께 하수도의 발달과정 및 하수처리 방법 및 미래상을 함께 살펴보는 내용으로 구성되어 있습니다. \n\n* 30명 이상 단체 혹은 통역 동반 외국인 해설이 필요하신 경우는 아래 링크의 서식을 먼저 작성하시어 제출 후 전화 문의 부탁드립니다. \n\n원하시는 내용 및 연락 가능한 번호를 기재 부탁드립니다. (모든 일정의 확정은 상호 협의 후 진행되며 상황에 따라 희망 일정 및 프로그램 진행이 어려울 수 있습니다.) \n\n사전 방문 신청서 바로 가기 (<- 글씨를 클릭하시면 해당 서식으로 이동합니다.)\n\n전화문의: 02-2211-2551 \n\n* 이용안내 \n\nㅇ신청대상: 6세 이상 어린이 ~ 일반 성인 \n\nㅇ운영시간: 매일 화~토 *일요일 오후 해설은 2월부터 운영 \nㅇ신청인원: 최소 1인 ~ 최대 30인 \nㅇ해설내용\n\n- 초등학생 ~ 성인: 하수도의 발달과정 및 하수처리 방법 및 미래상 확인(1층 상설전시실) \n\n- 6~7세 어린이: 2층 어린이전시실 체험 및 애니메이션 시청(2층 어린이전시실) \n\n* 유의사항 \n\nㅇ 상업적 목적을 가지고 운영하는 해설 단체는 본 프로그램을 이용할 수 없습니다\n\nㅇ 해설 소요시간은 약 40분~45분 내외입니다\n\nㅇ 1월1일, 설날, 추석 명절 당일, 매주 월요일은 휴관이며, 공휴일에는 해설 프로그램이 운영되지 않습니다.\n\nㅇ 예약 후 사전 통보 없이 해설 시작 시간 10분이 지나도 도착하지 않을시 자동 예약취소 됩니다\n\nㅇ 예약 후 사전 통보 없이 참석하지 않으면 예약불량자로 등록되며, 2개월간 하수도과학관의 모든 프로그램 예약이 불가할 수 있습니다 \n\nㅇ 예약 취소는 이용 하루 전까지 마이페이지에서 직접 하실 수 있습니다. 취소 기한이 지난 이후에는 전화주시면 취소 처리 도와드립니다.\n\nㅇ 관람료 : 무료\n\nㅇ 오시는길 : 서울시 성동구 자동차시장 3길 64 중랑물재생센터 서울하수도과학관\n\nㅇ 주차: 최초 30분 무료, 추가 10분당 300원씩 과금 *주차 공간이 협소합니다. 되도록이면 대중교통 이용을 권장합니다. \n\nㅇ 문의 : 02) 2211-2540 (서울하수도과학관 대표번호) \n\n4. 주의사항\n\n1. 전시해설 프로그램은 공휴일 및 기관 내부 행사 등의 특수한 일정이 있는 경우 진행되지 않습니다. 이용에 참고 부탁드립니다.\n\n2. 프로그램 운영 중 촬영된 사진은 과학관 홍보 및 발간물 등의 자료로 활용될 수 있습니다."
      },
      {
        "serviceId": "S260909165201790436",
        "title": "[주말/토 오후/초등 1~3학년]물방울의 변신",
        "originalCategory": "자연/과학",
        "category": "craftMaking",
        "statusText": "접수중",
        "paidType": "무료",
        "targetText": "어린이(초등1~6학년)",
        "audienceTags": [
          "children",
          "family"
        ],
        "receptionStartAt": "2026-09-16T10:00:00",
        "receptionEndAt": "2026-12-12T09:00:00",
        "useStartAt": "2026-09-09T00:00:00",
        "useEndAt": "2026-12-12T00:00:00",
        "serviceUrl": "https://yeyak.seoul.go.kr/web/reservation/selectReservView.do?rsv_svc_id=S260909165201790436",
        "imageUrl": "https://yeyak.seoul.go.kr/web/common/file/FileDown.do?file_id=1788940638549ZS0B1L8MVF0YA9A0BHAEWCV4B",
        "telephone": "02-2211-2556",
        "detailText": "1. 공공시설 예약서비스 이용시 필수 준수사항\n모든 서비스의 이용은 담당 기관의 규정에 따릅니다. 각 시설의 규정 및 허가조건을 반드시 준수하여야 합니다.\n각 관리기관의 시설물과 부대시설을 이용함에 있어 담당자들과 협의 후 사용합니다.\n각 관리기관의 사고 발생시 서울시청에서는 어떠한 책임도 지지않습니다.\n시설이용료 납부는 각 관리기관에서 규정에 준 합니다.\n본 사이트와 각 관리기관의 규정을 위반할시에는 시설이용 취소 및 시설이용 불허의 조치를 취할 수 있습니다.\n접수시간을 기준으로 브라우저에서 새로고침을 하면 변경된 정보를 볼 수 있습니다.\n2. 시설예약\n비회원일 경우에는 실명 확인을 통하여 사용하실 수 있으며 서울시 통합 회원에 가입 하시게 되면 서울시에서 제공하는 다양하고 많은 혜택을 받으실 수 있습니다.\n3. 상세내용\n\n2026년 서울하수도과학관 \n\n□ \n\n10~12월 토요일 교육프로그램 \n\n○ \n\n<물방울의 변신 > \n\n□ \n\n● 교육일시 ● \n\n□ □ \n\n2026년 10월 10일 ~ 12월 12일 중 \n\n□ \n\n매주 토요일 오후 2:30~4:10(100분) \n\n□ \n\n● 교육대상 ● \n\n□ \n\n초등학생 1~3학년 \n\n□ \n\n● 교육인원 ● \n\n□ \n\n1회당 최대 20명 \n\n(ID 계정당 교육생 1명 신청 가능)\n\n* 2명 이상 예약이 필요한 경우,\n\n다른 보호자의 계정이용 또는 교육생 본인의 계정을 생성하시어 예약해주세요. \n\n□ \n\n● 교육내용 ● \n\n□ \n\n서울하수도과학관 상설전시 관람\n\n어린이 취재기자가 되어 \n\n물의 성질(용해성, 비중, 표면장력)을 실험으로 이해하고,\n\n물방울의 변신 취재하기 미션 \n\n하수처리과정을 알아보고, 깨끗한 물의 순환 중요성 이해하기 \n\n□ \n\n● 유의사항 ● \n\n□ \n\n본 교육은 일회성 프로그램입니다.\n\n교육 중 모둠 활동이 포함되어 있으며, 해당 교육 연령이 아닌 경우\n\n교육생 스스로 참여에 어려움을 느낄 수 있습니다.\n\n모두에게 만족도 높은 교육 환경이 제공될 수 있도록\n\n교육 연령을 반드시 준수하여 주시기 바랍니다. \n\n□ □ □\n\n□ □\n\n□\n\n□\n\n□\n\n□ \n\n□ \n\n4. 주의사항\n▶ 하나의 계정(ID)당 1명씩 신청할 수 있습니다.\n\n2명 이상 예약이 필요한 보호자께서는 다른 보호자의 계정을 이용하시거나 교육생 본인의 계정을 생성하시어 예약바랍니다. \n\n▶ 예약시 예약 확정 인지, 예약 대기 상태 인지 반드시 확인 후 방문 부탁드립니다.\n\n예약 후에는 카카오톡 내 '서울톡'에서 대기접수 또는 예약 확정 예약 현황을 확인하실 수 있습니다. \n\n▶ 예약 후 부득이 방문이 어려우신 경우, 수업 참여를 대기하시는 분들을 위하여 반드시 취소 부탁드립니다. \n\n▶ 예약 후 교육 당일 연락 없이 불참 시 *예약 부도*에 해당 합니다.\n\n예약 부도자는 불참한 교육일로부터 60일 간 우리 관 교육프로그램 예약 이용이 불가 합니다.\n\n예약 접수 시 입력하신 연락처로 안내문자가 발송되오니 연락처 오기재에 유의해주세요.\n\n관련 문의는 02-2211-2556으로 연락바랍니다. \n\n▶ 본 교육프로그램은 일회성 교육입니다. \n\n▶ 더욱 많은 교육생이 수업에 참여할 수 있도록 최대 1회까지 참여 가능합니다. \n\n▶ 교육 중 촬영된 사진은 서울하수도과학관 홍보 및 발간물 등의 자료로 활용될 수 있습니다.\n\n▶ 교육 대상 연령이 아닌 경우, 예약하셔도 교육 참여가 불가합니다."
      },
      {
        "serviceId": "S260630095858201798",
        "title": "[유아단체/10~12월]하수야, 어디 가?",
        "originalCategory": "자연/과학",
        "category": "craftMaking",
        "statusText": "접수종료",
        "paidType": "무료",
        "targetText": "유아(만 4세~6세 유아 단체)",
        "audienceTags": [
          "children"
        ],
        "receptionStartAt": "2026-07-01T10:00:00",
        "receptionEndAt": "2026-12-03T23:59:00",
        "useStartAt": "2026-06-30T00:00:00",
        "useEndAt": "2026-12-11T00:00:00",
        "serviceUrl": "https://yeyak.seoul.go.kr/web/reservation/selectReservView.do?rsv_svc_id=S260630095858201798",
        "imageUrl": "https://yeyak.seoul.go.kr/web/common/file/FileDown.do?file_id=17827813413206FGEL2L0TT56AR34LFO8O47W9",
        "telephone": "02-2211-2556",
        "detailText": "1. 공공시설 예약서비스 이용시 필수 준수사항\n모든 서비스의 이용은 담당 기관의 규정에 따릅니다. 각 시설의 규정 및 허가조건을 반드시 준수하여야 합니다.\n각 관리기관의 시설물과 부대시설을 이용함에 있어 담당자들과 협의 후 사용합니다.\n각 관리기관의 사고 발생시 서울시청에서는 어떠한 책임도 지지않습니다.\n시설이용료 납부는 각 관리기관에서 규정에 준 합니다.\n본 사이트와 각 관리기관의 규정을 위반할시에는 시설이용 취소 및 시설이용 불허의 조치를 취할 수 있습니다.\n접수시간을 기준으로 브라우저에서 새로고침을 하면 변경된 정보를 볼 수 있습니다.\n2. 시설예약\n비회원일 경우에는 실명 확인을 통하여 사용하실 수 있으며 서울시 통합 회원에 가입 하시게 되면 서울시에서 제공하는 다양하고 많은 혜택을 받으실 수 있습니다.\n3. 상세내용\n\n서울하수도과학관 유아단체 교육프로그램 \n\nㅁ \n\n하수야, 어디 가? \n\n● 교육 일시 ● \n\n[1~2월 : 2026. 1. 13. (화) ~ 2. 26. (목)] \n\nㅁ \n\n[4~6월 : 2026. 4. 2. (목) ~ 6. 25. (목)] \n\nㅁ \n\n[7~9월 : 2026. 7. 2. (목) ~ 7. 23. (목), \n\n○ \n\n2026. 8. 18.(화) ~ 9. 29. (목)] \n\nㅁ \n\n[10~12월 : 2026. 10. 1. (목) ~ 12. 10. (목)] \n\n○ ○ \n\n매주 화, 목 오전 10:30~12:00 (90분) \n\n○ \n\n● 교육 대상 ● \n\n○ \n\n만 4~6세 유아 단체 \n\n○ ○ \n\n(2020년 ~ 2022년 출생 유아 해당) \n\n● 교육 인원 ● \n\n최소 15명~ 최대 35명 , 1회 1팀 운영 \n\n● 교육 내용 ● \n\n서울하수도과학관 상설전시 관람 \n\n과학관 선생님과 함께\n\n중랑물재생센터의 하수처리과정 탐구 \n\n애니메이션 시청 및 공예활동 \n\n4. 주의사항\n▶ 교육은 현장 대면 방식으로 운영됩니다. \n\n○ \n\n▶ 본 교육은 1~2월, 4~6월, 7~9월, 10~12월 접수 일정이 다릅니다. (3월은 교육을 진행하지 않습니다.)\n\n10~!2월 교육은 7월 1일 (수) 10:00 부터 선착순으로 접수 가 진행됩니다.\n\n○ \n\n▶ 기관의 상황에 따라 만들기(꼬물꼬물 종이 미생물 만들기, 물감으로 미생물 만들기 등) 및 체험 프로그램이 변경될 수 있습니다.\n\n○ \n\n▶ 신청 후 취소를 희망하시는 경우 반드시 전화연락 부탁드립니다.\n\n○ \n\n▶ 신청 후 사전 연락 없이 교육 당일 불참 시 *예약 부도*에 해당합니다. \n\n예약 부도 시, 예약불량 기관으로 등록되며 예약 부도한 날로부터 2026년에 운영되는 모든 수업 참여가 제한됩니다. \n\n○ \n\n▶ 예약 접수 시 입력하신 연락처로 안내 연락을 드리고 있으니, 연락처 오기재에 유의해주세요.\n\n기관 견학 담당자 변경 등으로 인한 예약 부도 시의 책임은 예약 접수한 기관에 있습니다.\n\n관련 문의는 02) 2211-2556으로 연락바랍니다.\n\n○ \n\n▶ 본 교육은 일회성 교육이며, 2025년 유아단체 대상 '하수야, 어디 가?' 프로그램과 유사한 내용으로 진행됩니다. 예약 시 참고해주세요. \n\n○ \n\n▶ 교육 중 촬영된 사진은 과학관 홍보 및 발간물 등의 자료로 활용될 수 있습니다."
      },
      {
        "serviceId": "S260909164536101527",
        "title": "[주말/토 오전/초등 1~6학년]측간 귀신과 함께 찾는 경복궁 화장실의 비밀",
        "originalCategory": "자연/과학",
        "category": "craftMaking",
        "statusText": "예약마감",
        "paidType": "무료",
        "targetText": "어린이(초등 1~6학년)",
        "audienceTags": [
          "children",
          "family"
        ],
        "receptionStartAt": "2026-09-16T10:00:00",
        "receptionEndAt": "2026-12-12T00:10:00",
        "useStartAt": "2026-09-09T00:00:00",
        "useEndAt": "2026-12-12T00:00:00",
        "serviceUrl": "https://yeyak.seoul.go.kr/web/reservation/selectReservView.do?rsv_svc_id=S260909164536101527",
        "imageUrl": "https://yeyak.seoul.go.kr/web/common/file/FileDown.do?file_id=17889400376946ZG7837QLD75GL1755K3YZGAK",
        "telephone": "02-2211-2556",
        "detailText": "1. 공공시설 예약서비스 이용시 필수 준수사항\n모든 서비스의 이용은 담당 기관의 규정에 따릅니다. 각 시설의 규정 및 허가조건을 반드시 준수하여야 합니다.\n각 관리기관의 시설물과 부대시설을 이용함에 있어 담당자들과 협의 후 사용합니다.\n각 관리기관의 사고 발생시 서울시청에서는 어떠한 책임도 지지않습니다.\n시설이용료 납부는 각 관리기관에서 규정에 준 합니다.\n본 사이트와 각 관리기관의 규정을 위반할시에는 시설이용 취소 및 시설이용 불허의 조치를 취할 수 있습니다.\n접수시간을 기준으로 브라우저에서 새로고침을 하면 변경된 정보를 볼 수 있습니다.\n2. 시설예약\n비회원일 경우에는 실명 확인을 통하여 사용하실 수 있으며 서울시 통합 회원에 가입 하시게 되면 서울시에서 제공하는 다양하고 많은 혜택을 받으실 수 있습니다.\n3. 상세내용\n\n2026년 서울하수도과학관 \n\n□ \n\n10~12월 토요일 교육프로그램 \n\n○ \n\n- 측간 귀신과 함께 찾는 - \n\n경복궁 화장실의 비밀 \n\n□ \n\n● 교육일시 ● \n\n□ □ \n\n2026년 10월 10일 ~ 12월 12일 중 \n\n□ \n\n매주 토 오전 10:00~12:00(120분) \n\n□ \n\n● 교육대상 ● \n\n□ \n\n초등학생 1~6학년 \n\n□ \n\n● 교육인원 ● \n\n□ \n\n1회당 최대 20명 \n\n(ID 계정당 교육생 1명 신청 가능)\n\n* 2명 이상 예약이 필요한 경우,\n\n다른 보호자의 계정이용 또는 교육생 본인의 계정을 생성하시어 예약해주세요. \n\n□ \n\n● 교육내용 ● \n\n□ \n\n서울하수도과학관 상설전시 관람\n\n옛날 화장실의 모습은 어땠을까? - 경복궁 동궁 권역의 화장실 유적 이해\n\n정화조에는 000이 있다?! - 정화조의 원리 이해\n\n물에 뜨는 물체와 가라앉는 물체?! - 다양한 물질의 밀도 차이 관찰 실험\n\n밀도병 만들기 \n\n□ \n\n● 유의사항 ● \n\n□ \n\n본 교육은 일회성 프로그램입니다.\n\n교육 중 저학년부터 고학년까지 함께 활동합니다.\n\n모둠별로 미션 활동 및 다양한 실험 활동이 진행되어\n\n참여 어린이들의 배려심과 협동심이 필요합니다.\n\n교육 신청 전, 이 점을 유의해주시고\n\n어린이가 이 점을 인지하고 교육에 참여할 수 있도록\n\n보호자의 지도 부탁드립니다. \n\n□ □ □\n\n□ □\n\n□\n\n□\n\n□\n\n□ \n\n□ \n\n4. 주의사항\n▶ 하나의 계정(ID)당 1명씩 신청할 수 있습니다.\n\n2명 이상 예약이 필요한 보호자께서는 다른 보호자의 계정을 이용하시거나 교육생 본인의 계정을 생성하시어 예약바랍니다. \n\n▶ 예약시 예약 확정 인지, 예약 대기 상태 인지 반드시 확인 후 방문 부탁드립니다.\n\n예약 후에는 카카오톡 내 '서울톡'에서 대기접수 또는 예약 확정 예약 현황을 확인하실 수 있습니다. \n\n▶ 예약 후 부득이 방문이 어려우신 경우, 수업 참여를 대기하시는 분들을 위하여 반드시 취소 부탁드립니다. \n\n▶ 예약 후 교육 당일 연락 없이 불참 시 *예약 부도*에 해당 합니다.\n\n예약 부도자는 불참한 교육일로부터 60일 간 우리 관 교육프로그램 예약 이용이 불가 합니다.\n\n예약 접수 시 입력하신 연락처로 안내문자가 발송되오니 연락처 오기재에 유의해주세요.\n\n관련 문의는 02-2211-2556으로 연락바랍니다. \n\n▶ 본 교육프로그램은 일회성 교육입니다. \n\n▶ 더욱 많은 교육생이 수업에 참여할 수 있도록 최대 1회까지 참여 가능합니다. \n\n▶ 교육 중 촬영된 사진은 서울하수도과학관 홍보 및 발간물 등의 자료로 활용될 수 있습니다.\n\n▶ 교육 대상 연령이 아닌 경우, 예약하셔도 교육 참여가 불가합니다.(본 교육은 초등 1~6학년 어린이 대상 교육입니다.)"
      },
      {
        "serviceId": "S260909164007890753",
        "title": "[주말/토 오후/초등 3~6학년]크게 보는 작은 세계: 미생물 관찰하기",
        "originalCategory": "자연/과학",
        "category": "craftMaking",
        "statusText": "예약마감",
        "paidType": "무료",
        "targetText": "어린이(초등3~6학년)",
        "audienceTags": [
          "children",
          "family"
        ],
        "receptionStartAt": "2026-09-16T10:00:00",
        "receptionEndAt": "2026-12-12T09:00:00",
        "useStartAt": "2026-09-09T00:00:00",
        "useEndAt": "2026-12-12T00:00:00",
        "serviceUrl": "https://yeyak.seoul.go.kr/web/reservation/selectReservView.do?rsv_svc_id=S260909164007890753",
        "imageUrl": "https://yeyak.seoul.go.kr/web/common/file/FileDown.do?file_id=1788939801470HFILHHV6ZQE43RMLXDODO2T3Y",
        "telephone": "02-2211-2556",
        "detailText": "1. 공공시설 예약서비스 이용시 필수 준수사항\n모든 서비스의 이용은 담당 기관의 규정에 따릅니다. 각 시설의 규정 및 허가조건을 반드시 준수하여야 합니다.\n각 관리기관의 시설물과 부대시설을 이용함에 있어 담당자들과 협의 후 사용합니다.\n각 관리기관의 사고 발생시 서울시청에서는 어떠한 책임도 지지않습니다.\n시설이용료 납부는 각 관리기관에서 규정에 준 합니다.\n본 사이트와 각 관리기관의 규정을 위반할시에는 시설이용 취소 및 시설이용 불허의 조치를 취할 수 있습니다.\n접수시간을 기준으로 브라우저에서 새로고침을 하면 변경된 정보를 볼 수 있습니다.\n2. 시설예약\n비회원일 경우에는 실명 확인을 통하여 사용하실 수 있으며 서울시 통합 회원에 가입 하시게 되면 서울시에서 제공하는 다양하고 많은 혜택을 받으실 수 있습니다.\n3. 상세내용\n\n2026년 서울하수도과학관 \n\n□ \n\n10~12월 토요일 교육프로그램 \n\n○ \n\n<크게 보는 작은 세계: 미생물 관찰하기 > \n\n□ \n\n● 교육일시 ● \n\n□ □ \n\n2026년 10월 10일 ~ 12월 12일 중 \n\n□ \n\n매주 토요일 오후 2:00~4:00(120분) \n\n□ \n\n● 교육대상 ● \n\n□ \n\n초등학생 3~6학년 \n\n□ \n\n● 교육인원 ● \n\n□ \n\n1회당 최대 20명 \n\n(ID 계정당 교육생 1명 신청 가능)\n\n* 2명 이상 예약이 필요한 경우,\n\n다른 보호자의 계정이용 또는 교육생 본인의 계정을 생성하시어 예약해주세요. \n\n□ \n\n● 교육내용 ● \n\n□ \n\n서울하수도과학관 상설전시 관람\n\n하수처리과정을 알아보고,\n\n하수의 정화 과정 속 미생물의 역할 이해하기\n\n미생물의 다양한 특징과 일상 속 이용 사례 찾아보기\n\n현미경 사용법 이해 및 다양한 미생물 관찰 실험 \n\n□ \n\n● 유의사항 ● \n\n□ \n\n본 교육은 일회성 프로그램입니다.\n\n교육 중 모둠 활동이 포함되어 있으며, 해당 교육 연령이 아닌 경우\n\n교육생 스스로 참여에 어려움을 느낄 수 있습니다.\n\n모두에게 만족도 높은 교육 환경이 제공될 수 있도록\n\n교육 연령을 반드시 준수하여 주시기 바랍니다. \n\n□ □ □\n\n□ □\n\n□\n\n□\n\n□\n\n□ \n\n□ \n\n4. 주의사항\n▶ 하나의 계정(ID)당 1명씩 신청할 수 있습니다.\n\n2명 이상 예약이 필요한 보호자께서는 다른 보호자의 계정을 이용하시거나 교육생 본인의 계정을 생성하시어 예약바랍니다. \n\n▶ 예약시 예약 확정 인지, 예약 대기 상태 인지 반드시 확인 후 방문 부탁드립니다.\n\n예약 후에는 카카오톡 내 '서울톡'에서 대기접수 또는 예약 확정 예약 현황을 확인하실 수 있습니다. \n\n▶ 예약 후 부득이 방문이 어려우신 경우, 수업 참여를 대기하시는 분들을 위하여 반드시 취소 부탁드립니다. \n\n▶ 예약 후 교육 당일 연락 없이 불참 시 *예약 부도*에 해당 합니다.\n\n예약 부도자는 불참한 교육일로부터 60일 간 우리 관 교육프로그램 예약 이용이 불가 합니다.\n\n예약 접수 시 입력하신 연락처로 안내문자가 발송되오니 연락처 오기재에 유의해주세요.\n\n관련 문의는 02-2211-2556으로 연락바랍니다. \n\n▶ 본 교육프로그램은 일회성 교육입니다. \n\n▶ 더욱 많은 교육생이 수업에 참여할 수 있도록 최대 1회까지 참여 가능합니다. \n\n▶ 교육 중 촬영된 사진은 서울하수도과학관 홍보 및 발간물 등의 자료로 활용될 수 있습니다.\n\n▶ 교육 대상 연령이 아닌 경우, 예약하셔도 교육 참여가 불가합니다."
      },
      {
        "serviceId": "S260706095456822519",
        "title": "[현장/단체/어르신/장애인]신통방통 하수와 만나다!(9~12월)",
        "originalCategory": "자연/과학",
        "category": "craftMaking",
        "statusText": "접수종료",
        "paidType": "무료",
        "targetText": "성인(어르신(만 60세 이상)), 장애인(초등학생 수준 이상)",
        "audienceTags": [
          "children",
          "adult",
          "senior"
        ],
        "receptionStartAt": "2026-07-08T10:00:00",
        "receptionEndAt": "2026-12-04T23:59:00",
        "useStartAt": "2026-07-06T00:00:00",
        "useEndAt": "2026-12-11T00:00:00",
        "serviceUrl": "https://yeyak.seoul.go.kr/web/reservation/selectReservView.do?rsv_svc_id=S260706095456822519",
        "imageUrl": "https://yeyak.seoul.go.kr/web/common/file/FileDown.do?file_id=1783299971817NFU9JKJ7X2IQKDFD9SRDB1ADW",
        "telephone": "02-2211-2556",
        "detailText": "1. 공공시설 예약서비스 이용시 필수 준수사항\n모든 서비스의 이용은 담당 기관의 규정에 따릅니다. 각 시설의 규정 및 허가조건을 반드시 준수하여야 합니다.\n각 관리기관의 시설물과 부대시설을 이용함에 있어 담당자들과 협의 후 사용합니다.\n각 관리기관의 사고 발생시 서울시청에서는 어떠한 책임도 지지않습니다.\n시설이용료 납부는 각 관리기관에서 규정에 준 합니다.\n본 사이트와 각 관리기관의 규정을 위반할시에는 시설이용 취소 및 시설이용 불허의 조치를 취할 수 있습니다.\n접수시간을 기준으로 브라우저에서 새로고침을 하면 변경된 정보를 볼 수 있습니다.\n2. 시설예약\n비회원일 경우에는 실명 확인을 통하여 사용하실 수 있으며 서울시 통합 회원에 가입 하시게 되면 서울시에서 제공하는 다양하고 많은 혜택을 받으실 수 있습니다.\n3. 상세내용\n\n서울하수도과학관 힐링 환경 교육프로그램 \n\n○ \n\n신통방통 하수와 만나다! \n\n○ \n\n○ \n\n● 교육일시 ● \n\n○ \n\n[하반기 : 2026. 9. 4. (금) ~ 12. 11. (금)] \n\n○ \n\n매주 수, 목, 금 오후 2:30~4:00 (90분 내외)\n\n○ \n\n*수, 금 오전으로 일정 변경 가능 \n\n○ \n\n○ \n\n● 교육대상 ● \n\n○ \n\n어르신 또는 장애인 단체 \n\n○ \n\n*어르신은 만 60세 이상, 장애인은 초등학생 지능수준 이상 해당 \n\n○ \n\n*야외 활동이 가능한 분들께 권장합니다. \n\n○ \n\n○ \n\n● 교육인원 ● \n\n○ \n\n최소 11명 ~ 최대 30명(인솔자 포함, 1회 1팀 운영) \n\n○ \n\n○ \n\n● 교육내용 ● \n\n○ \n\n서울하수도과학관의 변천사와 물순환의 필요성 이해(실내, 시청각교육)\n\n○ \n\n과학관 선생님과 함께하는 물순환테마파크 견학(야외) \n\n○ \n\n폴리곤아트를 활용한 스티커 컬러링 엽서 공예활동(실내) \n\n○ \n\n○ \n\n● 협의사항 ● \n\n○ \n\n(1) 교육일정 변경 관련 \n\n○ \n\n본 교육은 매주 수, 목, 금 오후 2:30~4:00에 운영되지만 \n\n○ \n\n참여단체의 요청에 따라 수 오전 또는 금 오전 중 90~100분으로 교육 변경이 가능합니다. \n\n○ \n\n예약 시 희망교육일이 있는 주간의 금요일로 신청하시기 바랍니다. \n\n○ \n\nex. 9월 9일 수요일 10시 교육 희망 시, 9월 11일 금요일로 신청 후 변경희망 일정 기재. \n\n○ \n\n○ \n\n(2) 사전 협의사항 관련 \n\n○ \n\n교육담당자가 교육일 이전 안내 연락을 드릴 예정입니다. \n\n○ \n\n인솔자 연락처 및 기관 연락처와 이메일주소를 정확히 기재해주세요. \n\n○ \n\n어르신 및 장애인 전담시설이 아니므로 이용에 불편함이 있을 수 있습니다. \n\n○ \n\n사전에 참고해야 할 내용은 담당자가 연락드릴 때에 알려주시고, 협의 부탁드립니다. \n\n○ \n\n○ \n\n(3) 기타 안내사항\n\n○ \n\n공휴일과 과학관 휴관일(월요일)에는 교육을 진행하지 않습니다. 양해바랍니다. \n\n○ \n\n9월 24~25일 추석연휴, 10월 9일 한글날 : 교육 운영 불가 ○ \n\n○ \n4. 주의사항\n▶ 교육은 현장 대면 방식으로 운영됩니다. \n\n○ \n\n▶ 본 교육은 상반기, 하반기 접수 일정이 다릅니다. 일정을 확인해주시고 신청바랍니다.\n\n○ \n\n▶ 기관의 사정 및 교육 당일의 기상 상황에 따라 견학 활동이 축소 또는 취소될 수 있습니다.\n\n○ \n\n▶ 어르신 및 장애인 전담시설이 아니므로 이용에 불편함을 드릴 수 있습니다. 양해바랍니다. \n\n또한 교육일 이전 안내 연락을 드릴 예정입니다. 원활한 교육 운영을 위해 참고해야 할 사항을 자세히 전달해주시기 바랍니다.\n\n○ \n\n▶ 신청 후 취소를 희망하시는 경우 반드시 전화연락 부탁드립니다.\n\n○ \n\n▶ 신청 후 사전 연락 없이 교육 당일 불참 시…"
      },
      {
        "serviceId": "S260706094430244268",
        "title": "[현장&비대면/단체/초4.중.고등] 나도 수질연구사!",
        "originalCategory": "자연/과학",
        "category": "natureEnvironment",
        "statusText": "접수종료",
        "paidType": "무료",
        "targetText": "청소년(중고등학생 학급 단체), 초등학생(초4~6학년 학급 단체)",
        "audienceTags": [
          "children",
          "teen"
        ],
        "receptionStartAt": "2026-07-08T10:00:00",
        "receptionEndAt": "2026-12-01T23:59:00",
        "useStartAt": "2026-07-06T00:00:00",
        "useEndAt": "2026-12-08T00:00:00",
        "serviceUrl": "https://yeyak.seoul.go.kr/web/reservation/selectReservView.do?rsv_svc_id=S260706094430244268",
        "imageUrl": "https://yeyak.seoul.go.kr/web/common/file/FileDown.do?file_id=17832989327037KOZW6OVLAX1WU22HUGPLSEQE",
        "telephone": "02-2211-2556",
        "detailText": "1. 공공시설 예약서비스 이용시 필수 준수사항\n모든 서비스의 이용은 담당 기관의 규정에 따릅니다. 각 시설의 규정 및 허가조건을 반드시 준수하여야 합니다.\n각 관리기관의 시설물과 부대시설을 이용함에 있어 담당자들과 협의 후 사용합니다.\n각 관리기관의 사고 발생시 서울시청에서는 어떠한 책임도 지지않습니다.\n시설이용료 납부는 각 관리기관에서 규정에 준 합니다.\n본 사이트와 각 관리기관의 규정을 위반할시에는 시설이용 취소 및 시설이용 불허의 조치를 취할 수 있습니다.\n접수시간을 기준으로 브라우저에서 새로고침을 하면 변경된 정보를 볼 수 있습니다.\n2. 시설예약\n비회원일 경우에는 실명 확인을 통하여 사용하실 수 있으며 서울시 통합 회원에 가입 하시게 되면 서울시에서 제공하는 다양하고 많은 혜택을 받으실 수 있습니다.\n3. 상세내용\n\n서울하수도과학관 청소년 단체 교육프로그램 \n\n○ \n\n나도 수질연구사! \n\n● 교육일시 ● \n\n○ \n\n[하반기 : 2026. 9. 1. (화) ~ 12. 8. (화) ] \n\n○ \n\n매주 화 오전 10:00~12:00 (120분) \n\n○ \n\n*요일 및 시간은 협의가능합니다. \n\n○ \n\n● 교육대상 ● \n\n○ \n\n초등 4학년 ~ 중.고등학생 학급 단체 \n\n○ \n\n● 교육인원 ● \n\n○ \n\n최소 15명 ~ 최대 30명, 1회 1팀 운영 \n\n○ \n\n● 협의사항 ● \n\n○ \n\n(1) 비대면 / 대면 중 교육 방식을 택일하여\n\n예약 접수 시 기재해주세요. \n\n○ \n\n(2) 교육일정 변경 관련 \n\n○ \n\n본 교육은 매주 화요일 오전 10:00~12:00에 운영되지만 \n\n○ \n\n기관 요청에 따라 평일 화~금 오전/오후 중 2시간으로 조율 가능합니다. \n\n○ \n\n예약 시 희망교육일이 있는 주간의 화요일로 신청하시기 바랍니다. \n\n○ \n\nex. 9월 9일 수요일 10시 교육 희망 시, 9월 8일 화요일로 신청 후 변경 희망일정 기재.\n\n○ \n\n*공휴일 및 과학관 휴관일(매주 월요일) 등은 교육 진행이 어렵습니다. \n\n○ \n\n* 9월 24~25일 추석, 10월 9일 한글날 : 미운영 \n4. 주의사항\n▶ 본 교육은 현장 대면 교육 또는 비대면 교육 방식으로 운영됩니다.\n\n(비대면 교육 신청 시 교육키트를 학교에 배송해드리며, 줌(zoom)을 활용한 비대면 화상강의로 운영됩니다.)\n\n▶ 본 교육은 매주 화요일 오전 10:00~12:00 운영으로 기획되었지만, 기관의 요청에 따라 평일 화~금 오전/ 오후 중 2시간으로 일정 조율이 가능합니다.\n\n단, 공휴일 및 과학관 휴관일(매주 월요일)은 교육 진행이 어렵습니다. 양해바랍니다.\n\n▶ 신청 후 취소를 희망하시는 경우 반드시 전화 연락 부탁드립니다.\n\n▶ 신청 후 사전 연락 없이 교육 당일 불참 시 *예약 부도*에 해당합니다. \n\n예약 부도 시, 예약 불량 기관으로 등록되며 예약 부도한 날로부터 2026년에 운영되는 모든 수업 참여가 제한됩니다. \n\n▶ 예약 접수 시 입력하신 연락처로 안내 연락을 드리고 있으니, 연락처 오기재에 유의해주세요.\n\n학급 담당자 변경 등으로 인한 예약 부도 시의 책임은 예약 접수한 기관에 있습니다.\n\n관련 문의는 02) 2211-2556으로 연락바랍니다.\n\n▶ 본 교육은 일회성 교육이며, 2025년 학급 대상 '나도 수질연구사!' 프로그램과 유사한 내용으로 진행됩니다. 예약 시 참고해주세요. \n\n▶ 교육 중 촬영된 사진은 과학관 홍보 및 발간물 등의 자료로 활용될 수 있습니다."
      }
    ]
  },
  {
    "id": "seoul-education-d193ae8a",
    "name": "청계천 생태학교",
    "fullPlaceName": "청계천 생태학교",
    "operationScope": "insideSeoul",
    "district": "성동구",
    "locationLabel": "서울 성동구",
    "primaryCategory": "craftMaking",
    "categoryNames": [
      "craftMaking"
    ],
    "originalCategoryNames": [
      "자연/과학"
    ],
    "longitude": 127.0451511903,
    "latitude": 37.5697024868,
    "imageUrl": "https://yeyak.seoul.go.kr/web/common/file/FileDown.do?file_id=1793669854784MVQSMS5FIXN9W9849Y1RT8SJY",
    "officialUrl": "https://yeyak.seoul.go.kr/web/reservation/selectReservView.do?rsv_svc_id=S261021101114485173",
    "programCount": 2,
    "programs": [
      {
        "serviceId": "S261021101114485173",
        "title": "[평일/만4세이상 단체]11-12월 청계천에서 놀자[데굴데굴 솔방울]",
        "originalCategory": "자연/과학",
        "category": "craftMaking",
        "statusText": "접수종료",
        "paidType": "유료",
        "targetText": "어린이(만4세 이상)",
        "audienceTags": [
          "children"
        ],
        "receptionStartAt": "2026-10-21T09:00:00",
        "receptionEndAt": "2026-12-18T18:00:00",
        "useStartAt": "2026-10-21T00:00:00",
        "useEndAt": "2026-12-23T00:00:00",
        "serviceUrl": "https://yeyak.seoul.go.kr/web/reservation/selectReservView.do?rsv_svc_id=S261021101114485173",
        "imageUrl": "https://yeyak.seoul.go.kr/web/common/file/FileDown.do?file_id=1793669854784MVQSMS5FIXN9W9849Y1RT8SJY",
        "telephone": "02-2290-6859",
        "detailText": "1. 공공시설 예약서비스 이용시 필수 준수사항\n모든 서비스의 이용은 담당 기관의 규정에 따릅니다. 각 시설의 규정 및 허가조건을 반드시 준수하여야 합니다.\n각 관리기관의 시설물과 부대시설을 이용함에 있어 담당자들과 협의 후 사용합니다.\n각 관리기관의 사고 발생시 서울시청에서는 어떠한 책임도 지지않습니다.\n시설이용료 납부는 각 관리기관에서 규정에 준 합니다.\n본 사이트와 각 관리기관의 규정을 위반할시에는 시설이용 취소 및 시설이용 불허의 조치를 취할 수 있습니다.\n접수시간을 기준으로 브라우저에서 새로고침을 하면 변경된 정보를 볼 수 있습니다.\n2. 시설예약\n비회원일 경우에는 실명 확인을 통하여 사용하실 수 있으며 서울시 통합 회원에 가입 하시게 되면 서울시에서 제공하는 다양하고 많은 혜택을 받으실 수 있습니다.\n3. 상세내용\n\n<모집안내> \n\n청계천 생태학교에서 '청계천에서 놀자! - 데굴데굴 솔방울' 프로그램을 운영합니다. \n\n만 4세이상~초등학생 저학년 단체 대상 수업이며 \n\n청계천 생태해설사 와 함께 계절별 주제에 대한 수업을 듣고 청계천의 자연 속에서 뛰놀며 생태 체험 도 할 수 있습니다.\n\n청계천에서의 즐거운 경험을 통해 생태자원의 중요성 을 느낄 수 있도록 구성된 수업입니다. \n\n'청계천에서 놀자!' 월별 주제 안내 \n\n3 월 : 힘내라 새싹아 ! \n4~5 월 : 개구리는 개굴개굴 \n6월 : 나무야 고마워 \n\n식물들의 겨울나기 방법들\n\n봄을 맞은 새싹들 관찰하기\n\n씨앗폭탄 만들어 던지기 \n개구리의 한 살이 알기\n\n개구리 알/올챙이 관찰하기\n\n개구리 점프놀이 \n나무가 고마운 4가지 이유\n\n다양한 나뭇잎 관찰하기\n\n나뭇잎으로 손수건 물들이기 \n\n9 월 : 가을열매 운동회 \n10 월 : 가을전시회를 열어요 \n11-12 월 : 데굴데굴 솔방울 \n\n열매와 씨앗에 대해 알아보기\n\n다양한 열매와 씨앗 놀이\n\n솔방울로 죽방울 만들기 \n낙엽 보자기 놀이/낙엽 전시\n\n인형 낙엽옷 입히기\n\n나만의 낙엽액자 만들기 \n모여라 솔방울! 다양한 솔방울 관찰\n\n솔방울 농구, 탑쌓기 놀이\n\n솔방울 트리 만들기 \n\n* 프로그램 세부 내용은 변경될 수 있습니다. \n\n- 운영일시 : 2026. 11. 3. ~ 12. 23. (매주 화/수) 10:00 ~ 11:30 *담당자와 유선통화 후 날짜 및 시간 조정 가능합니다.\n\n- 운영장소 : 청계천 생태학교 (서울시 성동구 살곶이길 69)\n\n- 운영내용 \n\n오리엔테이션 \n◇ 참가자 확인 및 강사 소개 , 오늘 일정 소개 \n10:00~10:05 (5 분 ) \n실내 \n\n실내교육 \n◇ 겨울을 준비하는 동물/식물들의 모습\n\n◇ 모여라 솔방울! 다양한 솔방울 관찰하기 \n10:05~10:25 (15 분 ) \n실내 \n\n놀이활동 \n◇ 다양한 솔방울 게임\n\n(솔방울 농구, 탑쌓기, 멀리날리기 등) \n\n◇ 겨울을 준비하는 청계천의 모습 관찰 \n10:25~11:05 (40 분 ) \n실외 \n\n만들기활동 \n◇ 솔방울로 크리스마스 트리 만들기 \n11:05~11:25 (20 분 ) \n실내 \n\n마무리 \n◇ 발표 및 정리 \n\n◇ 사진촬영 및 마무리 인사 \n11:25~11:30 (5 분 ) \n실내 \n\n* 날씨 및 기관사정에 따라 내용 및 시간이 변경될 수 있습니다.\n\n- 참여대상 : 만4세이상~초등학교 저학년 기관 단체 \n\n- 모집인원 : 최소 10명 ~ 최대 30명 \n\n- 참가비용 : 1,000원/인 \n\n- 준비물 : 편안한 복장(모자, 운동화)\n\n- 신청기간 : 이용일 5일전 18시까지\n\n* 취소는 이용일 2일전까지 인터넷으로 가능\n\n** 접수 신청 후 2시간 이내 결제완료 하지 않으시면 시스템에서 자동으로 예약이 취소되오니, 꼭 확인하여 주시기 바랍니다. \n\n- 문의전화…"
      },
      {
        "serviceId": "S261029162424631611",
        "title": "[평일/만4세이상 단체]크리스마스 트리 만들기(자연물 만들기)",
        "originalCategory": "자연/과학",
        "category": "craftMaking",
        "statusText": "접수종료",
        "paidType": "유료",
        "targetText": "어린이(만4세 이상)",
        "audienceTags": [
          "children"
        ],
        "receptionStartAt": "2026-10-29T09:00:00",
        "receptionEndAt": "2026-12-13T18:00:00",
        "useStartAt": "2026-10-29T00:00:00",
        "useEndAt": "2026-12-18T00:00:00",
        "serviceUrl": "https://yeyak.seoul.go.kr/web/reservation/selectReservView.do?rsv_svc_id=S261029162424631611",
        "imageUrl": "https://yeyak.seoul.go.kr/web/common/file/FileDown.do?file_id=1793259490821OZ7F2LSZYOFKSL5I2LQ48JZLT",
        "telephone": "02-2290-6859",
        "detailText": "1. 공공시설 예약서비스 이용시 필수 준수사항\n모든 서비스의 이용은 담당 기관의 규정에 따릅니다. 각 시설의 규정 및 허가조건을 반드시 준수하여야 합니다.\n각 관리기관의 시설물과 부대시설을 이용함에 있어 담당자들과 협의 후 사용합니다.\n각 관리기관의 사고 발생시 서울시청에서는 어떠한 책임도 지지않습니다.\n시설이용료 납부는 각 관리기관에서 규정에 준 합니다.\n본 사이트와 각 관리기관의 규정을 위반할시에는 시설이용 취소 및 시설이용 불허의 조치를 취할 수 있습니다.\n접수시간을 기준으로 브라우저에서 새로고침을 하면 변경된 정보를 볼 수 있습니다.\n2. 시설예약\n비회원일 경우에는 실명 확인을 통하여 사용하실 수 있으며 서울시 통합 회원에 가입 하시게 되면 서울시에서 제공하는 다양하고 많은 혜택을 받으실 수 있습니다.\n3. 상세내용\n\n<모집안내> \n\n청계천 생태학교에서 '자연물 꼼지락 교실 - 크리스마스 트리 만들기' 프로그램을 운영합니다. \n\n만 4세이상~초등학생 저학년 단체 대상 수업이며 \n\n청계천 생태해설사 와 함께 다양한 솔방울의 종류를 학습 하고,\n\n솔방울의 한 종류인 메타세콰이어 열매로 크리스마스 트리 를 만드는 활동입니다. \n\n- 운영일시 : 2026. 11. 12. ~ 12. 18. (매주 목/금) 10:00 ~ 11:30 *담당자 유선연락으로 날짜 및 시간 조정 가능합니다.\n\n- 운영장소 : 청계천 생태학교 (서울시 성동구 살곶이길 69)\n\n- 운영내용 \n\n오리엔테이션 \n◇ 참가자 확인 및 강사 소개 , 오늘 일정 소개 \n10:00~10:05 (5 분 ) \n실내 \n\n실내교육 \n◇ 겨울을 준비하는 동물/식물들의 모습\n\n◇ 모여라 솔방울! 다양한 솔방울 관찰하기 \n10:05~10:25 (15 분 ) \n실내 \n\n놀이활동 \n◇ 다양한 솔방울 게임\n\n(솔방울 농구, 탑쌓기, 멀리날리기 등) \n10:25~10:45 (20 분 ) \n실외 \n\n만들기활동 \n◇ 메타세콰이어 열매로 크리스마스 트리 만들기 \n10:45~11:25 (40 분 ) \n실내 \n\n마무리 \n◇ 사진촬영 및 마무리 인사 \n11:25~11:30 (5 분 ) \n실내 \n\n* 날씨 및 기관사정에 따라 내용 및 시간이 변경될 수 있습니다.\n\n- 참여대상 : 만4세이상~초등학교 저학년 단체 \n\n- 모집인원 : 최소 10명 ~ 최대 30명 \n\n- 참가비용 : 1,000원/인 \n\n- 준비물 : 편안한 복장(모자, 운동화)\n\n- 신청기간 : 이용일 5일전 18시까지\n\n* 취소는 이용일 2일전까지 인터넷으로 가능\n\n** 접수 신청 후 2시간 이내 결제완료 하지 않으시면 시스템에서 자동으로 예약이 취소되오니, 꼭 확인하여 주시기 바랍니다. \n\n- 문의전화 : 02-2290-6859(평일 09~17시) 4. 주의사항\n- 프로그램 시작 시간 전까지 생태학교에 도착해 주시기 바랍니다 . \n\n( 당일취소, 무단결석(노쇼), 지각 으로 운영에 어려움이 많습니다. 원활한 수업진행에 협조하여 주시면 감사하겠습니다.) \n\n- 청계천은 도심 속 하천으로 주차장이 따로 없으며 인근 공영주차장을 유료 로 이용하셔야 합니다 . \n\n< 주차안내 > 는 상세페이지의 약도를 참고해주세요 . \n- 단체 프로그램의 경우, 청계장원아파트 맞은편 청계천 진입 게이트에서 어린이들 하차 후 차량 이동하시면 안전합니다. \n\n- 날씨상황에 따라 프로그램이 변경 또는 취소될 수 있습니다. (프로그램 1일 전 안내 문자 발송) \n\n※ 우천 , 고온 (33 도 이상 ), 저온 (-12 도 이하 ), 폭설 , 미세먼지 ( 고농도 미세먼지 비상저감조치 발령시 ) \n\n- 프로그램 취소는 프로그램 운영 2일 전까지 인터넷으로만 가능 하며, 운영일 1일전~당일 취소 시 환불이 불…"
      }
    ]
  },
  {
    "id": "seoul-education-a48a0b40",
    "name": "서울청년센터 성북",
    "fullPlaceName": "서울청년센터 성북",
    "operationScope": "insideSeoul",
    "district": "성북구",
    "locationLabel": "서울 성북구",
    "primaryCategory": "careerYouth",
    "categoryNames": [
      "careerYouth",
      "craftMaking"
    ],
    "originalCategoryNames": [
      "청년정보"
    ],
    "longitude": 127.03548073425982,
    "latitude": 37.59442429532809,
    "imageUrl": "https://yeyak.seoul.go.kr/web/common/file/FileDown.do?file_id=17949856318119SUV5PJWGW4YHNT9AFB29VUIS",
    "officialUrl": "https://yeyak.seoul.go.kr/web/reservation/selectReservView.do?rsv_svc_id=S261118160050379715",
    "programCount": 4,
    "programs": [
      {
        "serviceId": "S261203203335152759",
        "title": "(추가모집) 서울청년센터성북 [월간 성북 : 연극] 바바서커스 존X무의미해",
        "originalCategory": "청년정보",
        "category": "careerYouth",
        "statusText": "접수중",
        "paidType": "무료",
        "targetText": "청년",
        "audienceTags": [
          "youth"
        ],
        "receptionStartAt": "2026-12-04T00:00:00",
        "receptionEndAt": "2026-12-07T17:00:00",
        "useStartAt": "2026-12-04T00:00:00",
        "useEndAt": "2026-12-09T00:00:00",
        "serviceUrl": "https://yeyak.seoul.go.kr/web/reservation/selectReservView.do?rsv_svc_id=S261203203335152759",
        "imageUrl": "https://yeyak.seoul.go.kr/web/common/file/FileDown.do?file_id=1796383699828SS0ZCZGDNWVI7UOI1C9WQ2M34",
        "telephone": "",
        "detailText": "1. 공공시설 예약서비스 이용시 필수 준수사항\n모든 서비스의 이용은 담당 기관의 규정에 따릅니다. 각 시설의 규정 및 허가조건을 반드시 준수하여야 합니다.\n각 관리기관의 시설물과 부대시설을 이용함에 있어 담당자들과 협의 후 사용합니다.\n각 관리기관의 사고 발생시 서울시청에서는 어떠한 책임도 지지않습니다.\n시설이용료 납부는 각 관리기관에서 규정에 준 합니다.\n본 사이트와 각 관리기관의 규정을 위반할시에는 시설이용 취소 및 시설이용 불허의 조치를 취할 수 있습니다.\n접수시간을 기준으로 브라우저에서 새로고침을 하면 변경된 정보를 볼 수 있습니다.\n2. 시설예약\n비회원일 경우에는 실명 확인을 통하여 사용하실 수 있으며 서울시 통합 회원에 가입 하시게 되면 서울시에서 제공하는 다양하고 많은 혜택을 받으실 수 있습니다.\n3. 상세내용\n\n[월간 성북 : 연극] 바바서커스 <존X무의미해> \n\n\"수능 끝나고 해~\", \"대학 가서 해~\" \n\n모든 것이 '수능 이후'로 미뤄지던 고3, 기억하시나요? \n\n긴 시간 수능을 준비해 온 여러분, 정말 고생 많았어요! \n\n이제는 미뤄두었던 나만의 시간을 가지시길 바랍니다. :) \n\n고3이라는 이름 뒤에는 늘 수능이 따라붙었지만, 우리의 고3 시절에 수능만 있었던 건 아니잖아요. 책상과 의자 사이에서 끝내 터져 나오던 그 시절의 외침! \n\n존X 무의미해서, 어쩌면 존X 유의미하게 기억될 고3의 순간을 극단 바바서커스의 무대에서 다시 만나보세요. 🎭 \n\n수능을 막 끝낸 예비 청년은 물론, 그 시절의 나를 다시 들여다보고 싶은 만 19~39세 청년도 환영합니다! \n\n이번 활동에서는 연극도 보고, 공연이 끝난 뒤에는 연출님과 직접 이야기도 나눠요! \n\n작품에 대한 좀 더 깊이있는 이야기를 들어볼 수 있는 특별한 시간이 마련되어 있어요. 🙌 \n\n📅 진행일시 \n\n2026년 12월 9일(수) 19:20 ~ 21:30 \n\n※ 공연 관람 후 공연 제작진과의 대화 및 간단한 교류 시간이 진행됩니다. \n\n📅 모집기간 \n\n~ 12월 7일(월) 17:00까지 \n\n※ 12월 7일(월) 추첨을 통해 선정된 분께 개별 연락드릴 예정입니다. \n\n👥 참여대상 \n\n&middot; 수능을 갓 마친 예비 청년 \n\n&middot; 수능을 준비하던 시절의 나를 들여다보고 싶은 청년 (만 19~39세) \n\n🔢 모집인원 \n\n16명 \n\n※ 추첨을 통해 선정하며, 취소자가 발생하면 추가 추첨으로 충원할 예정입니다. \n\n🎬 활동내용 \n\n① 공연 전 단체 채팅방에 사전 기대평 남기기 \n\n② 극단 바바서커스의 연극 함께 관람하기 \n\n③ 공연 연출님과 작품에 관한 이야기 나누기 \n\n④ 공연 후 소감 나누며 참여자들과 교류하기 \n\n✍️ 신청방법 \n\n&middot; 공공서비스예약 \n\n링크 : https://yeyak.seoul.go.kr/web/reservation/selectReservView.do?rsv_svc_id=S******52759 \n\n📍 진행장소 \n\n아르코예술극장 소극장 (서울특별시 종로구 대학로8길 7) \n\n☎️ 문의 \n\n*** (젬마 매니저) \n\n4. 주의사항"
      },
      {
        "serviceId": "S261127194126093394",
        "title": "[서울청년센터성북] 12월 월간 성북 : 도시락 케이크 만들기 참여자 모집",
        "originalCategory": "청년정보",
        "category": "craftMaking",
        "statusText": "접수중",
        "paidType": "무료",
        "targetText": "청년",
        "audienceTags": [
          "all",
          "youth"
        ],
        "receptionStartAt": "2026-11-27T00:00:00",
        "receptionEndAt": "2026-12-06T17:00:00",
        "useStartAt": "2026-11-27T00:00:00",
        "useEndAt": "2026-12-09T00:00:00",
        "serviceUrl": "https://yeyak.seoul.go.kr/web/reservation/selectReservView.do?rsv_svc_id=S261127194126093394",
        "imageUrl": "https://yeyak.seoul.go.kr/web/common/file/FileDown.do?file_id=179577614610547S6I0FUWOB53Z6SZJ0EO76UD",
        "telephone": "02-921-5330",
        "detailText": "1. 공공시설 예약서비스 이용시 필수 준수사항\n모든 서비스의 이용은 담당 기관의 규정에 따릅니다. 각 시설의 규정 및 허가조건을 반드시 준수하여야 합니다.\n각 관리기관의 시설물과 부대시설을 이용함에 있어 담당자들과 협의 후 사용합니다.\n각 관리기관의 사고 발생시 서울시청에서는 어떠한 책임도 지지않습니다.\n시설이용료 납부는 각 관리기관에서 규정에 준 합니다.\n본 사이트와 각 관리기관의 규정을 위반할시에는 시설이용 취소 및 시설이용 불허의 조치를 취할 수 있습니다.\n접수시간을 기준으로 브라우저에서 새로고침을 하면 변경된 정보를 볼 수 있습니다.\n2. 시설예약\n비회원일 경우에는 실명 확인을 통하여 사용하실 수 있으며 서울시 통합 회원에 가입 하시게 되면 서울시에서 제공하는 다양하고 많은 혜택을 받으실 수 있습니다.\n3. 상세내용\n\n[서울청년센터 성북] 12월 월간성북 : 도시락 케이크 만들기 🎂\n\n🎄 조금 이른 크리스마스, 달콤한 케이크로 연말을 채워 봐요!\n\n어느덧 2026년의 마지막 달, 12월이 찾아오고 있어요!\n\n다가오는 크리스마스를 기다리며 나만의 작은 케이크를 만들어 보는 건 어떨까요?\n\n이번 월간성북에서는 귀여운 딸기 산타로 크리스마스 분위기를 가득 담은 미니 도시락 케이크를 만들어 보려고 해요. 🍰\n\n케이크 만들기에 관심 있는 청년이라면 누구나 환영!\n\n달콤한 케이크를 직접 만들며 조금 이른 크리스마스와 연말의 설렘을 함께 나눠요. ❤️\n\n📅 진행 일시\n\n1회차 : 12월 9일(수) 14:00~15:30\n\n2회차 : 12월 9일(수) 15:30~17:00\n\n※ 각 회차의 진행 내용은 동일합니다.\n\n🎁 진행 내용\n\n① 케이크 만들기에 관심 있는 청년들과 소통하기\n\n② 나만의 크리스마스 미니 도시락 케이크 직접 만들어 보기\n\n👥 모집 대상\n\n올 해를 돌아보고, 나만의 크리스마스를 담은 도시락 케이크를 만들고 싶은 만 19~39세 청년\n\n회차별 25명, 총 50명\n\n※ 1인당 1회 참여 가능\n\n※ 추첨을 통해 선정하며, 취소자가 발생하면 추가 추첨으로 충원할 예정입니다.\n\n🗓️ 모집 기간\n\n~ 12월 6일(일) 17:00까지\n\n12월 7일(월) 추첨을 통해 참여자 선정 및 개별 안내\n\n✍️ 신청방법\n\n공공서비스 예약\n\n(링크 : https://yeyak.seoul.go.kr/web/reservation/selectReservView.do?rsv_svc_id=S******93394 )\n\n📍 진행 장소\n\n서울청년센터 성북 4층 멀티룸\n\n(서울 성북구 종암로5길 7)\n\n📞 문의\n\n*** (윤슬 매니저)\n\n조금 이르게 만나는 크리스마스!\n\n귀여운 딸기 산타와 함께 나만의 달콤한 연말을 만들어 보아요. 🎅🏻\n\n4. 주의사항"
      },
      {
        "serviceId": "S261123120413901478",
        "title": "[서울청년센터성북] 12월 월간 성북 : 패브릭 달력 만들기 참여자 모집",
        "originalCategory": "청년정보",
        "category": "craftMaking",
        "statusText": "접수종료",
        "paidType": "무료",
        "targetText": "청년",
        "audienceTags": [
          "all",
          "youth"
        ],
        "receptionStartAt": "2026-11-23T00:00:00",
        "receptionEndAt": "2026-12-03T17:00:00",
        "useStartAt": "2026-11-23T00:00:00",
        "useEndAt": "2026-12-08T00:00:00",
        "serviceUrl": "https://yeyak.seoul.go.kr/web/reservation/selectReservView.do?rsv_svc_id=S261123120413901478",
        "imageUrl": "https://yeyak.seoul.go.kr/web/common/file/FileDown.do?file_id=1795403456257QLZ0VFYUS3F61U201AMP9F99E",
        "telephone": "02-921-5330",
        "detailText": "1. 공공시설 예약서비스 이용시 필수 준수사항\n모든 서비스의 이용은 담당 기관의 규정에 따릅니다. 각 시설의 규정 및 허가조건을 반드시 준수하여야 합니다.\n각 관리기관의 시설물과 부대시설을 이용함에 있어 담당자들과 협의 후 사용합니다.\n각 관리기관의 사고 발생시 서울시청에서는 어떠한 책임도 지지않습니다.\n시설이용료 납부는 각 관리기관에서 규정에 준 합니다.\n본 사이트와 각 관리기관의 규정을 위반할시에는 시설이용 취소 및 시설이용 불허의 조치를 취할 수 있습니다.\n접수시간을 기준으로 브라우저에서 새로고침을 하면 변경된 정보를 볼 수 있습니다.\n2. 시설예약\n비회원일 경우에는 실명 확인을 통하여 사용하실 수 있으며 서울시 통합 회원에 가입 하시게 되면 서울시에서 제공하는 다양하고 많은 혜택을 받으실 수 있습니다.\n3. 상세내용\n\n[서울청년센터 성북] 12월 월간 성북 : 나만의 패브릭 달력 만들기 📅🧵 \n\n어느덧 2026년의 마지막 달, 12월이 다가왔어요!\n\n올해 이루었던 일들을 돌아보고, 다가오는 2027년에는 어떤 일들을 기록하고 싶으신가요?\n\n새로운 목표를 세우기도 하고, 꼭 이루고 싶은 계획을 적어보기도 하는 연말\n\n이번 월간 성북에서는 다가오는 새해를 조금 더 특별하게 맞이할 수 있도록 나만의 패브릭 달력을 만들어 보려고 합니다. ✨\n\n매일 바라보게 될 달력에 내가 좋아하는 취향을 담고, 2027년에 꼭 기록하고 싶은 일들도 함께 나눠봐요!\n\n한 해를 마무리하는 지금, 나만의 속도로 새해를 준비해 보는 건 어떨까요? 😊\n\n패브릭 달력을 직접 만들고 싶은 청년이라면 누구나 환영합니다!\n\n📅 진행일시\n\n① 1회차 : 2026년 12월 8일(화) 17:00~19:00\n\n② 2회차 : 2026년 12월 8일(화) 19:00~21:00\n\n※ 각 회차의 진행 내용은 동일합니다.\n\n📅 모집기간\n\n~ 12월 3일(목) 17:00까지\n\n※ 12월 4일(금) 참여자 선정 후 개별 문자 안내 예정입니다.\n\n👥 참여대상\n\n한 해를 마무리하고 새해를 맞이하며 나만의 패브릭 달력(연력)을 만들고 싶은 만 19~39세 청년 누구나\n\n🔢 모집인원\n\n총 50명 (회차별 25명)\n\n※ 1인당 1회만 참여 가능합니다.\n\n※ 추첨을 통하여 선정, 취소자가 발생하면 추가 추첨으로 충원할 예정입니다.\n\n🧵 📅활동내용\n\n① 2027년에 꼭 기록하고 싶은 일 공유하기\n\n② 나만의 연력(1년) 패브릭 달력 만들기\n\n✍️ 신청방법\n\n공공서비스예약\n\n링크 : https://yeyak.seoul.go.kr/web/reservation/selectReservView.do?rsv_svc_id=S******01478\n\n📍 진행장소\n\n서울청년센터 성북 4층 멀티룸\n\n(서울특별시 성북구 종암로5길 7)\n\n☎️ 문의\n\n*** (윤슬 매니저)\n\n4. 주의사항"
      },
      {
        "serviceId": "S261118160050379715",
        "title": "서울청년센터 성북 [월간 성북 : 연극] 바바서커스 존X무의미해",
        "originalCategory": "청년정보",
        "category": "careerYouth",
        "statusText": "접수종료",
        "paidType": "무료",
        "targetText": "청년",
        "audienceTags": [
          "youth"
        ],
        "receptionStartAt": "2026-11-19T20:00:00",
        "receptionEndAt": "2026-12-04T17:00:00",
        "useStartAt": "2026-11-19T00:00:00",
        "useEndAt": "2026-12-09T00:00:00",
        "serviceUrl": "https://yeyak.seoul.go.kr/web/reservation/selectReservView.do?rsv_svc_id=S261118160050379715",
        "imageUrl": "https://yeyak.seoul.go.kr/web/common/file/FileDown.do?file_id=17949856318119SUV5PJWGW4YHNT9AFB29VUIS",
        "telephone": "",
        "detailText": "1. 공공시설 예약서비스 이용시 필수 준수사항\n모든 서비스의 이용은 담당 기관의 규정에 따릅니다. 각 시설의 규정 및 허가조건을 반드시 준수하여야 합니다.\n각 관리기관의 시설물과 부대시설을 이용함에 있어 담당자들과 협의 후 사용합니다.\n각 관리기관의 사고 발생시 서울시청에서는 어떠한 책임도 지지않습니다.\n시설이용료 납부는 각 관리기관에서 규정에 준 합니다.\n본 사이트와 각 관리기관의 규정을 위반할시에는 시설이용 취소 및 시설이용 불허의 조치를 취할 수 있습니다.\n접수시간을 기준으로 브라우저에서 새로고침을 하면 변경된 정보를 볼 수 있습니다.\n2. 시설예약\n비회원일 경우에는 실명 확인을 통하여 사용하실 수 있으며 서울시 통합 회원에 가입 하시게 되면 서울시에서 제공하는 다양하고 많은 혜택을 받으실 수 있습니다.\n3. 상세내용\n\n[월간 성북 : 연극] 바바서커스 <존X무의미해> \n\n\"수능 끝나고 해~\", \"대학 가서 해~\" \n\n모든 것이 '수능 이후'로 미뤄지던 고3, 기억하시나요? \n\n긴 시간 수능을 준비해 온 여러분, 정말 고생 많았어요! \n\n이제는 미뤄두었던 나만의 시간을 가지시길 바랍니다. :) \n\n고3이라는 이름 뒤에는 늘 수능이 따라붙었지만, 우리의 고3 시절에 수능만 있었던 건 아니잖아요. 책상과 의자 사이에서 끝내 터져 나오던 그 시절의 외침! \n\n존X 무의미해서, 어쩌면 존X 유의미하게 기억될 고3의 순간을 극단 바바서커스의 무대에서 다시 만나보세요. 🎭 \n\n수능을 막 끝낸 예비 청년은 물론, 그 시절의 나를 다시 들여다보고 싶은 만 19~39세 청년도 환영합니다! \n\n이번 활동에서는 연극도 보고, 공연이 끝난 뒤에는 연출님과 직접 이야기도 나눠요! \n\n작품에 대한 좀 더 깊이있는 이야기를 들어볼 수 있는 특별한 시간이 마련되어 있어요. 🙌 \n\n📅 진행일시 \n\n2026년 12월 9일(수) 19:20 ~ 21:30 \n\n※ 공연 관람 후 공연 제작진과의 대화 및 간단한 교류 시간이 진행됩니다. \n\n📅 모집기간 \n\n~ 12월 3일(목) 17:00까지 \n\n※ 12월 4일(금) 추첨을 통해 선정된 분께 개별 연락드릴 예정입니다. \n\n👥 참여대상 \n\n&middot; 수능을 갓 마친 예비 청년 \n\n&middot; 수능을 준비하던 시절의 나를 들여다보고 싶은 청년 (만 19~39세) \n\n🔢 모집인원 \n\n40명 \n\n※ 추첨을 통해 선정하며, 취소자가 발생하면 추가 추첨으로 충원할 예정입니다. \n\n🎬 활동내용 \n\n① 공연 전 단체 채팅방에 사전 기대평 남기기 \n\n② 극단 바바서커스의 연극 함께 관람하기 \n\n③ 공연 연출님과 작품에 관한 이야기 나누기 \n\n④ 공연 후 소감 나누며 참여자들과 교류하기 \n\n✍️ 신청방법 \n\n&middot; 공공서비스예약 \n\n링크 : https://yeyak.seoul.go.kr/web/reservation/selectReservView.do?rsv_svc_id=S******79715&locale=ko \n\n📍 진행장소 \n\n아르코예술극장 소극장 (서울특별시 종로구 대학로8길 7) \n\n☎️ 문의 \n\n*** (젬마 매니저) \n\n4. 주의사항"
      }
    ]
  },
  {
    "id": "seoul-education-b866a761",
    "name": "성북구보건소 심폐소생술 상설교육장",
    "fullPlaceName": "성북구보건소 심폐소생술 상설교육장",
    "operationScope": "insideSeoul",
    "district": "성북구",
    "locationLabel": "서울 성북구",
    "primaryCategory": "healthSportsSafety",
    "categoryNames": [
      "healthSportsSafety"
    ],
    "originalCategoryNames": [
      "기타"
    ],
    "longitude": 127.03955,
    "latitude": 37.60269,
    "imageUrl": "https://yeyak.seoul.go.kr/web/common/file/FileDown.do?file_id=1739186224931JMLQB1YUHZ7YYWQVFRS75DSDE",
    "officialUrl": "https://yeyak.seoul.go.kr/web/reservation/selectReservView.do?rsv_svc_id=S240704111150040674",
    "programCount": 2,
    "programs": [
      {
        "serviceId": "S240704111150040674",
        "title": "성북구보건소 심폐소생술 교육 (80분)",
        "originalCategory": "기타",
        "category": "healthSportsSafety",
        "statusText": "접수중",
        "paidType": "무료",
        "targetText": "제한없음",
        "audienceTags": [
          "unspecified"
        ],
        "receptionStartAt": "2026-01-02T00:00:00",
        "receptionEndAt": "2026-12-31T00:00:00",
        "useStartAt": "2026-01-02T00:00:00",
        "useEndAt": "2026-12-31T00:00:00",
        "serviceUrl": "https://yeyak.seoul.go.kr/web/reservation/selectReservView.do?rsv_svc_id=S240704111150040674",
        "imageUrl": "https://yeyak.seoul.go.kr/web/common/file/FileDown.do?file_id=1739186224931JMLQB1YUHZ7YYWQVFRS75DSDE",
        "telephone": "02-2241-6060",
        "detailText": "1. 공공시설 예약서비스 이용시 필수 준수사항\n모든 서비스의 이용은 담당 기관의 규정에 따릅니다. 각 시설의 규정 및 허가조건을 반드시 준수하여야 합니다.\n각 관리기관의 시설물과 부대시설을 이용함에 있어 담당자들과 협의 후 사용합니다.\n각 관리기관의 사고 발생시 서울시청에서는 어떠한 책임도 지지않습니다.\n시설이용료 납부는 각 관리기관에서 규정에 준 합니다.\n본 사이트와 각 관리기관의 규정을 위반할시에는 시설이용 취소 및 시설이용 불허의 조치를 취할 수 있습니다.\n접수시간을 기준으로 브라우저에서 새로고침을 하면 변경된 정보를 볼 수 있습니다.\n2. 시설예약\n비회원일 경우에는 실명 확인을 통하여 사용하실 수 있으며 서울시 통합 회원에 가입 하시게 되면 서울시에서 제공하는 다양하고 많은 혜택을 받으실 수 있습니다.\n3. 상세내용\n[성북구보건소 심폐소생술 체험 ] \n\n○ 운영일정 : 매일 4회 운영(평일)\n\n,,,, - 오전 : 9시 ~ 10시, 11시 30분 ~ 12시 \n\n,,,, - 오후 : 1시 ~ 1시 30분, 3시 ~ 6시 \n○ 장 소 : 성북구보건소 6층 심폐소생술 교육장(성북구 화랑로 63, 월곡역 2번 출구) \n○ 교육내용 : 심폐소생술, 자동심장충격기 사용법(10분)\n\n○ 신청방법 : 체험 운영시간에 교육장 방문(방문 접수)\n\n○ 문 의 : 성북구 심폐소생술 교육장(☎ 02-2241-6060) \n\n[성북구보건소 심폐소생술 교육 ] \n\n○ 교육일정 : 매일 2회 운영(평일)\n\n,,,, - 오전 : 10시 ~ 11시 20분 ( 80분 ) \n\n,,,, - 오후 : 1시 30분 ~ 2시 50분 ( 80분 ) \n\n○ 교육장소 : 성북구보건소 6층 심폐소생술 교육장(성북구 화랑로 63, 월곡역 2번 출구) \n○ 교육내용 : 일반인 심폐소생술 교육(80분)\n\n,,,, - 심폐소생술과 자동심장충격기 사용법 이론 및 실습\n\n○ 교육신청\n\n,,,, - 인터넷 접수 : 성북학습포털 또는 서울시 공공서비스 예약\n\n,,,, - 전화 접수 : 성북구 심폐소생술 교육장(☎ 02-2241-6060) \n\n○ 수료증 : 심폐소생술 교육 수료증(개인정보 동의 필요) 4. 주의사항\n​​​​​​ ○ 교육 시작 15분이 지난 경우 교육이수가 불가능합니다. \n\n○ 수료증은 교육 종료 후 익일 문자로 발송 해드립니다.\n\n,,,, (수료증 발급 희망자는 교육 당일 개인정보제공동의서 작성 ) \n\n○ 단체/기관 교육 문의 : 유선(☎02-2241-6060)\n\n,,,, ※ 교육인원 30인 이상 모집 시 출장 교육 가능"
      },
      {
        "serviceId": "S240805160654612059",
        "title": "성북구보건소 AED 관리자 심폐소생술 교육",
        "originalCategory": "기타",
        "category": "healthSportsSafety",
        "statusText": "접수중",
        "paidType": "무료",
        "targetText": "제한없음",
        "audienceTags": [
          "unspecified"
        ],
        "receptionStartAt": "2026-01-02T00:00:00",
        "receptionEndAt": "2026-12-31T00:00:00",
        "useStartAt": "2026-01-02T00:00:00",
        "useEndAt": "2026-12-31T00:00:00",
        "serviceUrl": "https://yeyak.seoul.go.kr/web/reservation/selectReservView.do?rsv_svc_id=S240805160654612059",
        "imageUrl": "https://yeyak.seoul.go.kr/web/common/file/FileDown.do?file_id=1722841614570VYVUJZ2LATGVID56XS7MMMHCK",
        "telephone": "02-2241-6060",
        "detailText": "1. 공공시설 예약서비스 이용시 필수 준수사항\n모든 서비스의 이용은 담당 기관의 규정에 따릅니다. 각 시설의 규정 및 허가조건을 반드시 준수하여야 합니다.\n각 관리기관의 시설물과 부대시설을 이용함에 있어 담당자들과 협의 후 사용합니다.\n각 관리기관의 사고 발생시 서울시청에서는 어떠한 책임도 지지않습니다.\n시설이용료 납부는 각 관리기관에서 규정에 준 합니다.\n본 사이트와 각 관리기관의 규정을 위반할시에는 시설이용 취소 및 시설이용 불허의 조치를 취할 수 있습니다.\n접수시간을 기준으로 브라우저에서 새로고침을 하면 변경된 정보를 볼 수 있습니다.\n2. 시설예약\n비회원일 경우에는 실명 확인을 통하여 사용하실 수 있으며 서울시 통합 회원에 가입 하시게 되면 서울시에서 제공하는 다양하고 많은 혜택을 받으실 수 있습니다.\n3. 상세내용\n[성북구보건소 AED관리자 심폐소생술 교육] \n\n○ 교육일정 : 매월 마지막주 목요일 오후 1시 30분 ~ 3시 10분 \n\n○ 교육대상 : 성북구 관내 AED(자동심장충격기) 설치기관 관리책임자\n\n○ 장 소 : 성 북구보건소 6층 심폐소생술 교육장 \n\n○ 교육내용 : AED 관리자 심폐소생술 교육(100분)\n\n- 전화도움 심폐소생술\n\n- AED 원리와 적용\n\n- AED 관리방법\n\n○ 신청방법\n\n- 인터넷 접수 : 성북학습포털 또는 서울시 공공서비스 예약\n\n- 전화접수 : 성북구 심폐소생술 교육장(☎02-2241-6060)\n\n○ 수료증 : 심폐소생술 교육 수료증(개인정보 동의 필요) \n\n4. 주의사항\n○ 교육시작 15분이 지난 경우 교육이수가 불가능합니다.\n\n○ 수료증은 교육 종류 후 익일 이메일로 발송해드립니다.\n\n(수료증 발급 희망자는 교육 당일 개인정보제공동의서 작성 )"
      }
    ]
  },
  {
    "id": "seoul-education-95870184",
    "name": "문화실험공간 호수",
    "fullPlaceName": "문화실험공간 호수",
    "operationScope": "insideSeoul",
    "district": "송파구",
    "locationLabel": "서울 송파구",
    "primaryCategory": "craftMaking",
    "categoryNames": [
      "cookingFood",
      "craftMaking"
    ],
    "originalCategoryNames": [
      "공예/취미",
      "미술제작"
    ],
    "longitude": 127.101092270844,
    "latitude": 37.5103180005696,
    "imageUrl": "https://yeyak.seoul.go.kr/web/common/file/FileDown.do?file_id=1794708433552IGM6TC1F1JGX21R9V5XNOTOIR",
    "officialUrl": "https://yeyak.seoul.go.kr/web/reservation/selectReservView.do?rsv_svc_id=S261115102750586463",
    "programCount": 13,
    "programs": [
      {
        "serviceId": "S261119144937518348",
        "title": "문화실험공간 호수 [월간 호수랩 12월]  김튜달 작가와 12월 디지털 드로잉 수집 일기 : 크리스마스 오브제편",
        "originalCategory": "미술제작",
        "category": "craftMaking",
        "statusText": "접수중",
        "paidType": "무료",
        "targetText": "제한없음(초등 고학년 이상 누구나)",
        "audienceTags": [
          "all",
          "children",
          "adult"
        ],
        "receptionStartAt": "2026-11-20T11:00:00",
        "receptionEndAt": "2026-12-20T00:00:00",
        "useStartAt": "2026-11-20T00:00:00",
        "useEndAt": "2026-12-31T00:00:00",
        "serviceUrl": "https://yeyak.seoul.go.kr/web/reservation/selectReservView.do?rsv_svc_id=S261119144937518348",
        "imageUrl": "https://yeyak.seoul.go.kr/web/common/file/FileDown.do?file_id=1795137412506EM412Z9LZAOGJ9LZ6TKFW2BPT",
        "telephone": "02-3431-9784",
        "detailText": "1. 공공시설 예약서비스 이용시 필수 준수사항\n모든 서비스의 이용은 담당 기관의 규정에 따릅니다. 각 시설의 규정 및 허가조건을 반드시 준수하여야 합니다.\n각 관리기관의 시설물과 부대시설을 이용함에 있어 담당자들과 협의 후 사용합니다.\n각 관리기관의 사고 발생시 서울시청에서는 어떠한 책임도 지지않습니다.\n시설이용료 납부는 각 관리기관에서 규정에 준 합니다.\n본 사이트와 각 관리기관의 규정을 위반할시에는 시설이용 취소 및 시설이용 불허의 조치를 취할 수 있습니다.\n접수시간을 기준으로 브라우저에서 새로고침을 하면 변경된 정보를 볼 수 있습니다.\n2. 시설예약\n비회원일 경우에는 실명 확인을 통하여 사용하실 수 있으며 서울시 통합 회원에 가입 하시게 되면 서울시에서 제공하는 다양하고 많은 혜택을 받으실 수 있습니다.\n3. 상세내용\n&crarr; \n문화실험공간 호수 클래스 \n\n월간 호수랩 12월 \n\n<김튜달 작가와 12월 디지털 드로잉 수집 일기 : 크리스마스 오브제 편> \n\n크리스마스를 특별하게 기념하는 방식, 미션! 시작하시겠습니까? \n\n(먼저, 아쉽지만 디지털 드로잉 수업으로 패드가 없는 수강생분들은 다음 수업을 기약하겠습니다.) \n\n이번 미션은 일러스트 작가로 활동 중인 김튜달 작가님과 함께합니다.\n\n크리스마스 시즌이 다가오면 트리를 꾸미고 싶어지죠?우리는 일상 속 나무를 크리스마스 트리로 변신시킬 거예요!\n\n대신, 여러분이 꼭 준비 해 오셔야 할 것이 있어요.\n\n미션 1. 일상에서 만난 나무 사진을 찰칵 촬영해주세요. 이 나무가 당신만의 특별한 트리가 된답니다!\n\n미션 2. 길을 걷다 마주친 마음에 드는 크리스마스 오브제(장식, 소품 등)사진을 가져와주세요.\n\n나무 사진 위에 직접 그려 넣으며 나만의 트리를 꾸며볼 예정입니다!\n\n그럼 일상 속에서 미션을 잘 완수하시고, 수업 날 뵙겠습니다! \n\n*아이패드, 갤럭시 탭 등 패드로 진행되는 디지털 드로잉 프로그램입니다.\n\n*상단 내용을 꼭 확인해 수업에 참여해주세요. \n\n| 대상 | \n\n초등 고학년 이상~성인 \n\n| 인원 | \n\n회차당 10 명 \n\n| 준비물 | \n\n- 패드(아이패드,갤럭시탭 등..), 드로잉 앱(프로크레이트, 스케치업 등..), 패드 펜, \n\n| 재료비 | \n\nX \n\n※ 재료비 입금 계좌 및 방법 ※ \n\n​ - 반드시 서울시공공서비스예약 사이트에서 예약 후 재료비 송금해 주세요 . \n\n- 입금시 입금자명에 날짜기입 필수 \n\n( 예시 : 신청자 홍길동 / 수업일 12 월 21 일 = 홍길동 1221) \n\n- 이용자명 과 입금자명 을 동일하게 해주세요 . \n\n| 수업일시 | \n\n1회차 씩 진행되는 원데이 클래스입니다. \n\n회차 \n수업일시 \n강의내용 \n목표 \n재료비 \n\n1 \n12 월 6 일 ( 일 ) \n\n14:00 ~ 16:00 \n오브제를 사진으로 수집하고 , 나무 사진 위에 디지털 드로잉하여 크리스마스 트리를 완성 \n일러스트 작품 1 점 완성 \n0 원 \n\n2 \n12 월 13 일 ( 일 ) \n\n14:00 ~ 16:00 \n오브제를 사진으로 수집하고 , 나무 사진 위에 디지털 드로잉하여 크리스마스 트리를 완성 \n일러스트 작품 1 점 완성 \n0 원 \n\n3 \n12 월 20 일 ( 일 ) \n\n14:00 ~ 16:00 \n오브제를 사진으로 수집하고 , 나무 사진 위에 디지털 드로잉하여 크리스마스 트리를 완성 \n일러스트 작품 1 점 완성 \n0 원 \n\n4. 주의사항\n\n- 수업 신청이 정상적으로 완료되면 '서울톡'에서 예약 완료 카톡 알림이 발송 됩니다. \n\n- 수업 신청 시 재료비 입금까지 완료해 주셔야 신청이 확정 됩니다. \n\n- 수업 신청 후 3일 이상 재료비 미입금 시 예약이 취소 될 수 있습니다.\n\n- 정원이 마감…"
      },
      {
        "serviceId": "S261115102750586463",
        "title": "문화실험공간 호수 [월간 호수랩 12월] <김나연 작가와 스마트폰 카메라 완전 정복! 브이! 인생샷 나가요!>",
        "originalCategory": "공예/취미",
        "category": "craftMaking",
        "statusText": "접수중",
        "paidType": "무료",
        "targetText": "성인(중장년 및 시니어)",
        "audienceTags": [
          "adult",
          "senior"
        ],
        "receptionStartAt": "2026-11-20T11:00:00",
        "receptionEndAt": "2026-12-23T00:00:00",
        "useStartAt": "2026-11-20T00:00:00",
        "useEndAt": "2026-12-31T00:00:00",
        "serviceUrl": "https://yeyak.seoul.go.kr/web/reservation/selectReservView.do?rsv_svc_id=S261115102750586463",
        "imageUrl": "https://yeyak.seoul.go.kr/web/common/file/FileDown.do?file_id=1794708433552IGM6TC1F1JGX21R9V5XNOTOIR",
        "telephone": "02-3431-9784",
        "detailText": "1. 공공시설 예약서비스 이용시 필수 준수사항\n모든 서비스의 이용은 담당 기관의 규정에 따릅니다. 각 시설의 규정 및 허가조건을 반드시 준수하여야 합니다.\n각 관리기관의 시설물과 부대시설을 이용함에 있어 담당자들과 협의 후 사용합니다.\n각 관리기관의 사고 발생시 서울시청에서는 어떠한 책임도 지지않습니다.\n시설이용료 납부는 각 관리기관에서 규정에 준 합니다.\n본 사이트와 각 관리기관의 규정을 위반할시에는 시설이용 취소 및 시설이용 불허의 조치를 취할 수 있습니다.\n접수시간을 기준으로 브라우저에서 새로고침을 하면 변경된 정보를 볼 수 있습니다.\n2. 시설예약\n비회원일 경우에는 실명 확인을 통하여 사용하실 수 있으며 서울시 통합 회원에 가입 하시게 되면 서울시에서 제공하는 다양하고 많은 혜택을 받으실 수 있습니다.\n3. 상세내용\n&crarr; \n문화실험공간 호수 클래스 \n\n월간 호수랩 12월 \n\n<김나연 작가와 스마트폰 카메라 완전 정복! 브이! 인생샷 나가요!> \n\n스마트폰 사진 촬영을 배워,일상을 기록하는 기록가로 거듭나봅시다. \n\n※본 수업은 스마트폰을 기초부터 배우고 싶은 중장년층 및 어르신들을 위한 클래스입니다. \n\n카메라를 들어도 무엇을 찍어야 할지 막막하셨나요? 혹은 낯선 스마트폰 속 수많은 버튼이 어렵게 느껴지셨나요?\n\n이 클래스는 스마트폰 촬영이 어렵게만 느껴지는 분들을 위해 마련되었습니다. \n\n'찰칵', 단순한 셔터음이 '찰칵', 나의 일상을 멋지게 기록하는 소리로 바뀝니다.\n\n그저 버튼을 눌러 찍는 사진이 아니라, 의미를 담아 구도를 잡고 빛을 이해하며 소중한 순간을 담아내 보아요. \n\n안녕, 지난날의 나의 사진 실력! \n\n★★★ \n\n| 대상 | \n\n중장년 및 시니어\n\n| 인원 |\n\n회차당 10명 \n\n| 준비물 |\n\n마실 물(정수기가 비치되어 있지 않습니다.), 스마트폰 \n\n| 재료비 | \n\n※ 재료비 입금 계좌 및 방법 ※ \n\n​ - 반드시 서울시공공서비스예약 사이트에서 예약 후 재료비 송금해 주세요 . \n\n- 입금시 입금자명에 날짜기입 필수 \n\n( 예시 : 신청자 홍길동 / 수업일 12 월 21 일 = 홍길동 1221) \n\n- 이용자명 과 입금자명 을 동일하게 해주세요 . \n\n| 수업일시 | \n\n1회차 수강시 원데이로 진행되는 클래스입니다. \n\n회차 \n수업일시 \n강의내용 \n목표 \n\n1 \n12 월 2 일 ( 수 ) \n\n14:00 &ndash; 16:00 \n1. 사진과 기록의 의미 이해하기 \n\n2. 스마트폰 카메라 기본 설정 및 \n\n기능 익히기 \n\n3. 구도와 빛을 고려한 사진 촬영하기 \n\n4. 인물과 주변 풍경을 잘 담는 방법 \n\n배우기 \n\n5. 스마트폰 사진 촬영 및 편집 \n\n실습하기 \n1. 기록사진의 개념과 의미에 대한 \n\n이해한다 . \n\n2. 스마트폰 카메라의 기본 설정을 \n\n익혀 촬영에 활용할 수 있다 . \n\n3. 수직 &middot; 수평과 촬영 위치 , 빛의 방향 \n\n등을 고려하여 안정적이고 전달력 \n\n있는 사진을 촬영할 수 있다 . \n\n4. 인물과 배경의 조화를 고려하고 , \n\n촬영 거리와 구도를 조절하여 \n\n자연스러운 사진을 촬영할 수 있다 . \n\n5. 간단한 사진을 촬영해 보고 , 자동 \n\n보정과 사진 자르기 등의 기능을 \n\n활용하여 사진을 보정하고 기록의 \n\n완성도를 높일 수 있다 . \n\n2 \n12 월 9 일 ( 수 ) \n\n14:00 &ndash; 16:00 \n\n3 \n12 월 23 일 ( 수 ) \n\n14:00 &ndash; 16:00 \n\n4. 주의사항\n\n- 수업 신청이 정상적으로 완료되면 '서울톡'에서 예약 완료 카톡 알림이 발송 됩니다. \n\n- 수업 신청 시 재료비 입금까지 완료해 주셔야 신청이 확정 됩니다. \n\n- 수업 신청…"
      },
      {
        "serviceId": "S261115135907827476",
        "title": "문화실험공간 호수 [월간 호수랩 12월] 며리 작가와 겨울, 수채로 담아내기",
        "originalCategory": "미술제작",
        "category": "cookingFood",
        "statusText": "접수중",
        "paidType": "유료(요금안내문의)",
        "targetText": "제한없음(중학생 이상 누구나)",
        "audienceTags": [
          "all",
          "teen"
        ],
        "receptionStartAt": "2026-11-20T11:00:00",
        "receptionEndAt": "2026-12-29T00:00:00",
        "useStartAt": "2026-11-20T00:00:00",
        "useEndAt": "2026-12-31T00:00:00",
        "serviceUrl": "https://yeyak.seoul.go.kr/web/reservation/selectReservView.do?rsv_svc_id=S261115135907827476",
        "imageUrl": "https://yeyak.seoul.go.kr/web/common/file/FileDown.do?file_id=1794721065482DC2IAQLCZ41JV9IEOEZL8YHA5",
        "telephone": "02-3431-9784",
        "detailText": "1. 공공시설 예약서비스 이용시 필수 준수사항\n모든 서비스의 이용은 담당 기관의 규정에 따릅니다. 각 시설의 규정 및 허가조건을 반드시 준수하여야 합니다.\n각 관리기관의 시설물과 부대시설을 이용함에 있어 담당자들과 협의 후 사용합니다.\n각 관리기관의 사고 발생시 서울시청에서는 어떠한 책임도 지지않습니다.\n시설이용료 납부는 각 관리기관에서 규정에 준 합니다.\n본 사이트와 각 관리기관의 규정을 위반할시에는 시설이용 취소 및 시설이용 불허의 조치를 취할 수 있습니다.\n접수시간을 기준으로 브라우저에서 새로고침을 하면 변경된 정보를 볼 수 있습니다.\n2. 시설예약\n비회원일 경우에는 실명 확인을 통하여 사용하실 수 있으며 서울시 통합 회원에 가입 하시게 되면 서울시에서 제공하는 다양하고 많은 혜택을 받으실 수 있습니다.\n3. 상세내용\n&crarr; \n문화실험공간 호수 클래스 \n\n월간 호수랩 12월 \n\n<며리 작가와 겨울, 수채로 담아내기> \n\n수채의 매력에 퐁당 빠져볼까요? 그리고 계절이 느껴지는 작품을 만들어봐요! \n\n(본 수업은 연강 수업으로 2주간 총 2회 진행되는 연강 수업이며, 수업별로 프로그램이 다르니 꼭 확인 부탁드립니다.) \n\n먼저 두 수업 모두 수채화의 기본 특성과 채색 기법 함께 배워요!\n\n물 조절도 해보고~ 앗~ 물이 너무 많으면 종이가 푹 젖어버려요~ \n\n이럴때 우리 며리 작가님이 짠! 나타나 요리조리 그림을 살려내 주신답니다!\n\n그렇게 수채화에 대해 감 잡으신 다음에는,\n\n크리스마스 스노우볼 오너먼트 만들기 혹은 수채화로 그리는 겨울풍경을 체험해보게 됩니다.\n\n2주 동안 붓 잡는 폼도 익혀보고, 쓱쓱 작품을 만들어보세요. \n\n당신의 붓질이 따뜻한 겨울을 담아낼 거에요! \n\n<- 좌 크리스마스 스노우볼 오너먼트 / 수채화로 그리는 겨울풍경 우 -> \n\n| 대상 | \n\n중학생 이상 \n\n| 인원 | \n\n총 6명 \n\n| 준비물 | \n\n기본 준비물 : \n\n- 연필, 지우개 등 간단한 필기구 \n\n선택 준비물 : \n\n- 수강생 본인의 미술용품 (개인 수채화 물감, 팔레트, 붓 등...) \n\n★ 기존에 사용하시던 것이 편한 수강생 들을 위한 선택 준비물입니다. 미술용품이 없으셔도 수강 가능합니다. \n\n- 물 (공간 내 정수기 x) \n\n| 재료비 | \n\n계좌 : 3333107281601 카카오뱅크\n\n예금주 : 최미열\n\n2주 일괄 : 5,000 원 \n\n| 수업일시 |\n\n※ 1회차 수강시 2주간 이어지는 연강 클래스입니다.\n\n1회차 12/8~15 (화) \n\n2 회차 12/22~29 (화) \n\n수업 내용 확인 후 회차를 선택해주세요. \n\n회차 \n수업일시 \n강의내용 \n목표 \n재료비 \n\n1 \n12 월 8 일 ( 화 ) \n\n12 월 15 일 ( 화 ) \n\n13:00-15:00 \n\n수채화로 그리는 겨울 풍경 \n\n재료의 특성과 기본 사용법 이해하기 \n\n양에 따른 색의 농담 , 번짐 , 색 혼합 연습하기 \n풍경에 활용할 나무와 집 표현 연습하기 \n\n기법을 활용하여 겨울 숲 풍경 엽서 그리기 \n\n겨울 풍경 엽서 \n\n1 점을 완성 \n\n2 주 일괄 \n\n5000 원 \n\n2 \n12 월 22 일 ( 화 ) \n\n12 월 29 일 ( 화 ) \n\n13:00-15:00 \n\n크리스마스 스노우볼 오너먼트 만들기 \n\n, 눈사람 , 선물 등 장식 요소 그리기 \n\n안에 들어갈 요소를 선택하고 구도 구성하기 \n모양의 수채화지에 나만의 크리스마스 풍경 채색하기 \n\n작품에 끈을 연결하여 오너먼트 제작하기 \n\n트리에 장식할 수 있는 종이 스노우볼 오너먼트 1 점을 완성 \n2 주 일괄 \n\n5000 원 \n\n4. 주의사항\n\n- 수업 신청이 정상적으로 완료되면 '서울톡'에서 예약 완료 카톡 알림이 발송 됩니다. \n\n- 정원…"
      },
      {
        "serviceId": "S261115111016522816",
        "title": "문화실험공간 호수 [월간 호수랩 12월] 아동<김나연 작가와 호수 사진 탐험대>",
        "originalCategory": "공예/취미",
        "category": "craftMaking",
        "statusText": "접수중",
        "paidType": "무료",
        "targetText": "어린이(초등 3 -6학년)",
        "audienceTags": [
          "children"
        ],
        "receptionStartAt": "2026-11-20T11:00:00",
        "receptionEndAt": "2026-12-19T00:00:00",
        "useStartAt": "2026-11-20T00:00:00",
        "useEndAt": "2026-12-31T00:00:00",
        "serviceUrl": "https://yeyak.seoul.go.kr/web/reservation/selectReservView.do?rsv_svc_id=S261115111016522816",
        "imageUrl": "https://yeyak.seoul.go.kr/web/common/file/FileDown.do?file_id=1794709546848J24QN0NGX5TJZHXJP4V2GK019",
        "telephone": "02-3431-9784",
        "detailText": "1. 공공시설 예약서비스 이용시 필수 준수사항\n모든 서비스의 이용은 담당 기관의 규정에 따릅니다. 각 시설의 규정 및 허가조건을 반드시 준수하여야 합니다.\n각 관리기관의 시설물과 부대시설을 이용함에 있어 담당자들과 협의 후 사용합니다.\n각 관리기관의 사고 발생시 서울시청에서는 어떠한 책임도 지지않습니다.\n시설이용료 납부는 각 관리기관에서 규정에 준 합니다.\n본 사이트와 각 관리기관의 규정을 위반할시에는 시설이용 취소 및 시설이용 불허의 조치를 취할 수 있습니다.\n접수시간을 기준으로 브라우저에서 새로고침을 하면 변경된 정보를 볼 수 있습니다.\n2. 시설예약\n비회원일 경우에는 실명 확인을 통하여 사용하실 수 있으며 서울시 통합 회원에 가입 하시게 되면 서울시에서 제공하는 다양하고 많은 혜택을 받으실 수 있습니다.\n3. 상세내용\n&crarr; \n문화실험공간 호수 클래스 \n\n월간 호수랩 12월 \n\n<김나연 작가와 호수 사진 탐험대> \n\n평소 미처 발견하지 못한 아름다움을 발견해봐요. \n\n사시사철 아름다운 문화실험공간 호수와 반짝이는 호기심이 만나면?\n\n※ 야외 활동이 있을 수 있습니다. (악천후시 실내 수업)\n\n※ 스마트폰이 필요한 수업입니다. (사진 촬영용) \n\n우당탕 뛰어다니느라, 혹은 휴대폰만 보느라 아름다운 세상을 놓치진 않았나요?\n\n사진 작업을 하고 계신 김나연 작가와 함께 세상을 풍부하게 보는 법을 배워보아요!\n\n그리고 그 풍부해진 시선으로 찰칵, 기록물을 남겨봅시다.\n\n따분한 줄 알았던 세상 구석구석 멋진 것들이 가득하다는 걸 알게 될 거에요!\n\n걷고, 발견하고, 사진으로 기록하고 이야기 나누어요!\n\n여러분의 손으로 아름다움을 발견해봐요! 호수 탐험대! \n\n★★★ \n\n| 대상 | \n\n초등 3 - 6 학년\n\n| 인원 |\n\n회차당 10명 \n\n| 준비물 |\n\n마실 물(정수기가 비치되어 있지 않습니다.), 스마트폰 \n\n| 재료비 | \n\n※ 재료비 입금 계좌 및 방법 ※ \n\n​ - 반드시 서울시공공서비스예약 사이트에서 예약 후 재료비 송금해 주세요 . \n\n- 입금시 입금자명에 날짜기입 필수 \n\n( 예시 : 신청자 홍길동 / 수업일 12 월 21 일 = 홍길동 1221) \n\n- 이용자명 과 입금자명 을 동일하게 해주세요 . \n\n| 수업일시 | \n\n1회차 수강시 원데이로 진행되는 클래스입니다. \n\n회차 \n수업일시 \n강의내용 \n목표 \n\n1 \n12 월 5 일 ( 토 ) \n\n11:00 &ndash; 12:30 \n1. 오늘의 활동 및 공간 소개 \n\n나만의 시선으로 사진 찍는 법 \n\n2. 아름다운 문화실험공간 호수 , 석촌호수 ( 서호 ) 를 함께 결어보며 사진찍기 \n\n3. 촬영한 사진 중 마음에 드는 사진 고르기 \n\n- 내가 발견한 장면과 촬영한 이유 발표하기 \n\n- 친구들의 사진 감상하고 서로의 시선 나누기 \n1. 주변의 풍경과 사물을 새로운 \n\n시선으로 관찰하는 방법을 익 \n\n힌다 . \n\n2. 자신만의 시선으로 아름다운 \n\n순간을 발견하고 사진으로 \n\n표현한다 . \n\n3. 사진에 담긴 생각과 느낌을 \n\n표현하며 친구들과 서로의 \n\n다양한 시선을 공유한다 . \n\n2 \n12 월 12 일 ( 토 ) \n\n11:00 &ndash; 12:30 \n\n3 \n12 월 19 일 ( 토 ) \n\n11:00 &ndash; 12:30 \n\n4. 주의사항\n\n- 수업 신청이 정상적으로 완료되면 '서울톡'에서 예약 완료 카톡 알림이 발송 됩니다. \n\n- 수업 신청 시 재료비 입금까지 완료해 주셔야 신청이 확정 됩니다. \n\n- 수업 신청 후 3일 이상 재료비 미입금 시 예약이 취소 될 수 있습니다.\n\n- 정원이 마감된 수업 을 예약할 경우 대기자 로 예약됩니다. \n\n- 수업 당일 신청 시 수강이 어렵습니다.…"
      },
      {
        "serviceId": "S261116103339034427",
        "title": "문화실험공간 호수 [월간 호수랩 12월] 양승원 작가의 오늘은 내가 도예가",
        "originalCategory": "공예/취미",
        "category": "craftMaking",
        "statusText": "접수중",
        "paidType": "유료(요금안내문의)",
        "targetText": "초등학생(초등학생 (회차별 상이))",
        "audienceTags": [
          "children"
        ],
        "receptionStartAt": "2026-11-20T11:00:00",
        "receptionEndAt": "2026-12-27T00:00:00",
        "useStartAt": "2026-11-20T00:00:00",
        "useEndAt": "2026-12-31T00:00:00",
        "serviceUrl": "https://yeyak.seoul.go.kr/web/reservation/selectReservView.do?rsv_svc_id=S261116103339034427",
        "imageUrl": "https://yeyak.seoul.go.kr/web/common/file/FileDown.do?file_id=1794793885059GGEIXBGTEE9LG1JGZ4ZVTR0GK",
        "telephone": "02-3431-9784",
        "detailText": "1. 공공시설 예약서비스 이용시 필수 준수사항\n모든 서비스의 이용은 담당 기관의 규정에 따릅니다. 각 시설의 규정 및 허가조건을 반드시 준수하여야 합니다.\n각 관리기관의 시설물과 부대시설을 이용함에 있어 담당자들과 협의 후 사용합니다.\n각 관리기관의 사고 발생시 서울시청에서는 어떠한 책임도 지지않습니다.\n시설이용료 납부는 각 관리기관에서 규정에 준 합니다.\n본 사이트와 각 관리기관의 규정을 위반할시에는 시설이용 취소 및 시설이용 불허의 조치를 취할 수 있습니다.\n접수시간을 기준으로 브라우저에서 새로고침을 하면 변경된 정보를 볼 수 있습니다.\n2. 시설예약\n비회원일 경우에는 실명 확인을 통하여 사용하실 수 있으며 서울시 통합 회원에 가입 하시게 되면 서울시에서 제공하는 다양하고 많은 혜택을 받으실 수 있습니다.\n3. 상세내용\n&crarr; \n문화실험공간 호수 클래스 \n\n월간 호수랩 12월 \n\n<양승원 작가와 오늘은 내가 도예가 > \n\n그리고 LAYR The Studio(레이어 더 스튜디오) 가 함께합니다! \n\n※ 원데이 수업 총 4회차 중 마지막 1회차 12/27(일)만! 저학년 대상으로 진행됩니다. \n\n아이들 손으로 탄생하는 우리 집 세라믹 휴지케이스! \n\n우리 집 아주 고마운 휴지 친구에게 집을 만들어 줄까요?\n\n아이들이 직접이요!\n\n*핸드빌딩 방식으로 정해진 규칙과 경계 없이!\n\n주무르는대로 케이스가 만들어지고~ 상상 한대로 완성되는 magic!\n\n올겨울에는 휴지도 추울지 몰라요, 우리 집 꼬마 친구가 휴지케이스를 만들어보는 건 어떨까요? \n\n*핸드빌딩: 도구 없이 손으로 흙을 주물러 모양을 만드는 방법이에요. \n\n★★★ \n\n★수령 방법 \n\n도자기가 구워지는데 약 3주가 소요됩니다.\n\n3주 후 수령 방법은 두가지로 안내드립니다.\n\n1. 문화실험공간 호수 방문 수령 (운영시간 내 언제든 가능, 화-일 10:00~17:00)\n\n2. 택배 수령 (택배비 4,500원추가) \n\n| 대상 | \n\n초등학생 4 - 6 학년 (12/6, 12/13, 12/20) \n\n초등학생 1 - 3 학년 (12/27) \n\n| 인원 | \n\n회차당 10명 \n\n| 준비물 | \n\n앞치마, 토시(선택사항),마실 물(정수기가 비치되어 있지 않습니다.) \n\n| 재료비 | \n\n회차당 : 35,000 \n\n입금 계좌 : 케이뱅크 100300826335 윤주(레이어 컴퍼니) \n\n※ 재료비 입금 계좌 및 방법 ※ \n\n​ - 반드시 서울시공공서비스예약 사이트에서 예약 후 재료비 송금해 주세요 . \n\n- 입금시 입금자명에 날짜기입 필수 \n\n( 예시 : 신청자 홍길동 / 수업일 12 월 21 일 = 홍길동 1221) \n\n- 이용자명 과 입금자명 을 동일하게 해주세요 . \n\n| 수업일시 | \n\n1 회차 씩 진행되는 원데이 클래스입니다. \n\n회차 \n수업일시 \n강의내용 \n목표 \n재료비 \n\n1 \n12 월 6일 ( 일 ) \n\n(10:00-11:30) \n흙으로 짓는 나만의 작은 집 \n세라믹 휴지케이스 완성 \n35,000원 \n\n2 \n12 월 13 일 ( 일 ) \n\n(10:00-11:30) \n흙으로 짓는 나만의 작은 집 \n세라믹 휴지케이스 완성 \n35,000원 \n\n3 \n12 월 20 일 ( 일 ) \n\n(10:00-11:30) \n흙으로 짓는 나만의 작은 집 \n세라믹 휴지케이스 완성 \n35,000원 \n\n4 \n12 월 27 일 ( 일 ) \n\n(10:00-11:30) \n흙으로 짓는 나만의 작은 집 \n세라믹 휴지케이스 완성 \n35,000원 \n\n4. 주의사항\n\n- 수업 신청이 정상적으로 완료되면 '서울톡'에서 예약 완료 카톡 알림이 발송 됩니다. \n\n- 수업 신청 시 재료비 입금까지 완료해 주셔야 신청이 확정 됩니다. \n\n- 수업 신청 후…"
      },
      {
        "serviceId": "S261116110821290542",
        "title": "문화실험공간 호수 [월간 호수랩 12월] 요우망고 작가처럼 한국화 그리기",
        "originalCategory": "미술제작",
        "category": "craftMaking",
        "statusText": "접수중",
        "paidType": "유료(요금안내문의)",
        "targetText": "성인",
        "audienceTags": [
          "adult"
        ],
        "receptionStartAt": "2026-11-20T11:00:00",
        "receptionEndAt": "2026-12-27T00:00:00",
        "useStartAt": "2026-11-20T00:00:00",
        "useEndAt": "2026-12-31T00:00:00",
        "serviceUrl": "https://yeyak.seoul.go.kr/web/reservation/selectReservView.do?rsv_svc_id=S261116110821290542",
        "imageUrl": "https://yeyak.seoul.go.kr/web/common/file/FileDown.do?file_id=17951513530435YDWUXW15GINIBLTBR023PU3M",
        "telephone": "02-3431-9784",
        "detailText": "1. 공공시설 예약서비스 이용시 필수 준수사항\n모든 서비스의 이용은 담당 기관의 규정에 따릅니다. 각 시설의 규정 및 허가조건을 반드시 준수하여야 합니다.\n각 관리기관의 시설물과 부대시설을 이용함에 있어 담당자들과 협의 후 사용합니다.\n각 관리기관의 사고 발생시 서울시청에서는 어떠한 책임도 지지않습니다.\n시설이용료 납부는 각 관리기관에서 규정에 준 합니다.\n본 사이트와 각 관리기관의 규정을 위반할시에는 시설이용 취소 및 시설이용 불허의 조치를 취할 수 있습니다.\n접수시간을 기준으로 브라우저에서 새로고침을 하면 변경된 정보를 볼 수 있습니다.\n2. 시설예약\n비회원일 경우에는 실명 확인을 통하여 사용하실 수 있으며 서울시 통합 회원에 가입 하시게 되면 서울시에서 제공하는 다양하고 많은 혜택을 받으실 수 있습니다.\n3. 상세내용\n&crarr; \n문화실험공간 호수 클래스 \n\n월간 호수랩 12월 \n\n<요우망고 작가처럼 한국화 그리기 > \n\n※ 1회차당 2주씩 진행되는 연강 클래스입니다.\n\n1회차 (12.6-12.13) 2회차 (12.20-12.27) \n\n요우망고 작가 처럼 한국화 그리기! 작가만의 독특한 퓨전 한국화 배워볼 더없는 기회! \n\n활발하게 활동 중인 요우망고 작가의 작품 제작 과정을 직접 체험해볼 수 있어요!\n\n한지와 전통 안료, 그리고 색연필이 만나면? 이게 바로 요우망고 스타일입니다! \n\n이 방식을 바탕으로 여러분의 작은 장면을 그려봐요.\n\n고양이와 카페, 식물처럼 일상 등...\n\n다양한 소재들을 화면에 구성하고 작품으로 남겨보아요! \n\n이런 수업은 오직 요우망고 작가님만 하실 수 있답니다 ! \n\n| 대상 | \n\n성인 \n\n| 인원 | \n\n6명 \n\n| 준비물 | \n\n마실 물(정수기가 비치되어 있지 않습니다.) \n\n| 재료비 | \n\n2주 일괄 : 20,000 \n\n입금 계좌 : 김윤우 신한은행 110 333 926493 \n\n※ 재료비 입금 계좌 및 방법 ※ \n\n​ - 반드시 서울시공공서비스예약 사이트에서 예약 후 재료비 송금해 주세요 . \n\n- 입금시 입금자명에 날짜기입 필수 \n\n( 예시 : 신청자 홍길동 / 수업일 12 월 21 일 = 홍길동 1221) \n\n- 이용자명 과 입금자명 을 동일하게 해주세요 . \n\n| 수업일시 | \n\n1 회차 선택시 2주간 진행되는 연강 클래스입니다. \n\n회차 \n수업일시 \n강의내용 \n목표 \n재료비 \n\n1 \n12 월 6 일 ( 일 ) \n\n~ 12 월 13 일 ( 일 ) \n\n11:00 &ndash; 13:00 \n한지와 전통 안료로 만드는 푸른 바탕 \n\n- 한지와 전통 한국화 재료인 아교 , 분채의 특징 알아보기 \n\n- 작은 캔버스에 한지를 붙여 작업 바탕 만들기 \n\n- 아교를 활용한 한지 표면 처리와 전통 채색 기법 경험하기 \n\n- 분채를 이용해 푸른색 배경 채색하기 \n\n* 건조 시간동안 2 회차 스케치 , 연습 \n한지와 아교 , 분채 등 전통 한국화 재료의 특성을 이해한다 . \n\n한지의 질감과 분채의 색감을 활용해 작품의 기본 바탕을 완성한다 . \n\n2 주 일괄 \n\n20,000 \n\n2 \n색연필로 표현하는 작은 풍경 \n\n- 작가의 작품을 참고해 색채와 공간 구성 방식 살펴보기 \n\n- 고양이 , 식물 , 카페 소품 등 원하는 소재를 선택하고 밑그림 구성하기 \n\n- 먹지를 활용해 밑그림을 한지 위에 옮기기 \n\n- 색연필로 색을 겹쳐 칠하며 사물의 형태와 질감 표현하기 \n\n- 색면 사이에 배경을 남기는 방식으로 형태와 공간 완성하기 \n작가의 색채와 공간 표현 방식을 이해하고 자신만의 그림으로 응용한다 . \n\n전통 안료와 색연필의 조합을 통해 다양한 색과 질감을 표현한다 . \n\n일상 속 소재와 준비된 자료를 활용해 개성 있는 작은 원화 한 점을…"
      },
      {
        "serviceId": "S261119132042155161",
        "title": "문화실험공간 호수 [월간 호수랩 12월] 이경수 작가와 연말 맞이 전통 회화",
        "originalCategory": "미술제작",
        "category": "craftMaking",
        "statusText": "접수중",
        "paidType": "유료(요금안내문의)",
        "targetText": "제한없음(중학생 이상 누구나)",
        "audienceTags": [
          "all",
          "teen",
          "adult"
        ],
        "receptionStartAt": "2026-11-20T11:00:00",
        "receptionEndAt": "2026-12-27T00:00:00",
        "useStartAt": "2026-11-20T00:00:00",
        "useEndAt": "2026-12-31T00:00:00",
        "serviceUrl": "https://yeyak.seoul.go.kr/web/reservation/selectReservView.do?rsv_svc_id=S261119132042155161",
        "imageUrl": "https://yeyak.seoul.go.kr/web/common/file/FileDown.do?file_id=1795324486956LN7AMGJRTSM60DYXBRLL43K8G",
        "telephone": "02-3431-9784",
        "detailText": "1. 공공시설 예약서비스 이용시 필수 준수사항\n모든 서비스의 이용은 담당 기관의 규정에 따릅니다. 각 시설의 규정 및 허가조건을 반드시 준수하여야 합니다.\n각 관리기관의 시설물과 부대시설을 이용함에 있어 담당자들과 협의 후 사용합니다.\n각 관리기관의 사고 발생시 서울시청에서는 어떠한 책임도 지지않습니다.\n시설이용료 납부는 각 관리기관에서 규정에 준 합니다.\n본 사이트와 각 관리기관의 규정을 위반할시에는 시설이용 취소 및 시설이용 불허의 조치를 취할 수 있습니다.\n접수시간을 기준으로 브라우저에서 새로고침을 하면 변경된 정보를 볼 수 있습니다.\n2. 시설예약\n비회원일 경우에는 실명 확인을 통하여 사용하실 수 있으며 서울시 통합 회원에 가입 하시게 되면 서울시에서 제공하는 다양하고 많은 혜택을 받으실 수 있습니다.\n3. 상세내용\n&crarr; \n문화실험공간 호수 클래스 \n\n월간 호수랩 12월 \n\n<이경수 작가와 연말 맞이 전통 회화> (민화로 그리는 크리스마스 리스) \n\n집 안에 크리스마스 리스 걸어두고 싶은 사람! 집 안을 멋있게 장식하고 싶은 사람! 여기 모여라~ \n\n이번 12월, 이경수 작가와 함께 민화 소품작을 만들어봐요. 크리스마스 리스를 직접 그려볼 텐데, \n\n평소 쉽게 접해보지 못한 전통 회화 방식으로 진행된답니다!\n\n한 붓, 한 붓 열심히 정성을 쏟아 그리다 보면 어느새 완성된답니다.\n\n내 안의 예술 영감을 꺼내볼 준비 됐나요?\n\n자세는 꼿꼿하게! 붓은 차분하게 쥐고 한 획씩 그려나가봅시다.\n\n당신의 첫 작품, 민화로 시작해보는 건 어떠세요? \n\n★ 낙관을 찍고 싶으신 분들은 도장과 잉크를 지참해주세요. \n\n| 대상 | \n\n성인 \n\n| 인원 | \n\n총 6명 \n\n| 준비물 | \n\n선택 준비물 : \n\n- 물 (3시간 수업으로 목이 마를 수 있습니다. ) , 도장과 잉크 (낙관 찍고 싶은 분) \n\n| 재료비 | \n\n재료비: 30,000 \n예금주: 이경수 \n\n입금계좌: 우리은행 *** \n\n| 수업일시 | \n\n회차 \n수업일시 \n강의내용 \n목표 \n재료비 \n\n1 \n12 월 6 일 ( 일 ) \n\n13:00~16:00 \n민화 소품작 완성하기 \n민화 소품작 완성 \n30,000 \n\n2 \n12 월 13 일 ( 일 ) \n\n13:00~16:00 \n민화 소품작 완성하기 \n민화 소품작 완성 \n30,000 \n\n3 \n12 월 20 일 ( 일 ) \n\n13:00~16:00 \n민화 소품작 완성하기 \n민화 소품작 완성 \n30,000 \n\n4 \n12 월 27 일 ( 일 ) \n\n13:00~16:00 \n민화 소품작 완성하기 \n민화 소품작 완성 \n30,000 \n\n4. 주의사항\n\n- 수업 신청이 정상적으로 완료되면 '서울톡'에서 예약 완료 카톡 알림이 발송 됩니다. \n\n- 정원이 마감된 수업 을 예약할 경우 대기자 로 예약됩니다. \n\n- 수업 당일 신청 시 수강이 어렵습니다.\n\n- 수업 신청 인원이 4인 미만일 경우 폐강 됩니다. \n\n수업 장소 \n\n문화실험공간호수 3층 \n\n송파구 잠실동 송파나루길 256 \n\n​ \n\n문의전화 \n\n02-3431-9784 \n\n상담 안내 \n\n문의사항은 카카오톡으로 보내주시면\n\n확인 후 답변해 드리겠습니다.\n\n카카오톡 채팅 시작하기\n\n평일 09:00 - 18:00 운영"
      },
      {
        "serviceId": "S261119151117533412",
        "title": "문화실험공간 호수 [월간 호수랩 12월]  변주현 연주자와 사이의 소리, 해금",
        "originalCategory": "공예/취미",
        "category": "craftMaking",
        "statusText": "예약마감",
        "paidType": "유료",
        "targetText": "성인",
        "audienceTags": [
          "adult",
          "family"
        ],
        "receptionStartAt": "2026-11-20T11:00:00",
        "receptionEndAt": "2026-12-18T00:00:00",
        "useStartAt": "2026-11-20T00:00:00",
        "useEndAt": "2026-12-31T00:00:00",
        "serviceUrl": "https://yeyak.seoul.go.kr/web/reservation/selectReservView.do?rsv_svc_id=S261119151117533412",
        "imageUrl": "https://yeyak.seoul.go.kr/web/common/file/FileDown.do?file_id=1795069592066C7S6V17Y8AM38Y4KF0ZS7K8RP",
        "telephone": "02-3431-9784",
        "detailText": "1. 공공시설 예약서비스 이용시 필수 준수사항\n모든 서비스의 이용은 담당 기관의 규정에 따릅니다. 각 시설의 규정 및 허가조건을 반드시 준수하여야 합니다.\n각 관리기관의 시설물과 부대시설을 이용함에 있어 담당자들과 협의 후 사용합니다.\n각 관리기관의 사고 발생시 서울시청에서는 어떠한 책임도 지지않습니다.\n시설이용료 납부는 각 관리기관에서 규정에 준 합니다.\n본 사이트와 각 관리기관의 규정을 위반할시에는 시설이용 취소 및 시설이용 불허의 조치를 취할 수 있습니다.\n접수시간을 기준으로 브라우저에서 새로고침을 하면 변경된 정보를 볼 수 있습니다.\n2. 시설예약\n비회원일 경우에는 실명 확인을 통하여 사용하실 수 있으며 서울시 통합 회원에 가입 하시게 되면 서울시에서 제공하는 다양하고 많은 혜택을 받으실 수 있습니다.\n3. 상세내용\n&crarr; \n문화실험공간 호수 클래스 \n\n※※※※원활한 수업준비 및 노쇼 방지를 위해 예약 보증금 5,000원이 발생됩니다.\n\n수업이 끝나면 자동 환불됩니다.※※※※ \n\n월간 호수랩 12월 \n\n<변주현 연주자와 사이의 소리, 해금> \n\n**해금 개별 준비** \n\n해금으로 울려라~ 징글벨 징글벨 우리 악기로 내보는 크리스마스 송 \n\n구슬프고도 정겨운 소리를 지닌 해금으로, 크리스마스를 대표하는 곡을 연주해보는 특별한 시간입니다.\n\n해금은 두 줄의 현 사이에 활을 끼워 켜는 우리 전통 악기예요.\n\n사람의 목소리와 닮은 소리로 '우리 악기의 바이올린'이라 불리기도 하죠.\n\n이 해금이 들려주는 징글벨은 어디서도 들어보지 못한 색다른 크리스마스 캐럴이 될 거예요.\n\n징글벨을 완곡하고 나면, 올 크리스마스에는 집 안에서 작은 콘서트를 열어보는 건 어떨까요?\n\n가족과 친구를 위한 해금 연주, 올겨울 가장 특별한 선물이 되어줄 거예요 \n\n※ 이번 클래스는 해금으로 진행되며, 해금 악기를 소지하신 분에 한해 참여 가능합니다.\n\n※ 기본 연주가 가능한 분에 한해서 진행됩니다. \n\n| 대상 | \n\n성인 \n\n| 인원 | \n\n총 8명 \n\n| 준비물 | \n\n- 마실 물(선택사항), 해금(필수) \n\n| 재료비 | \n\n없음. (무료) \n\n| 수업일시 |\n\n※ 1회차 수강시 3주 까지 이어지는 연강 클래스입니다. \n\n회차 \n수업일시 \n강의내용 \n목표 \n재료비 \n\n1 \n12 월 4 일 ( 금 ) \n\n15:30-16:30 \n곡 : 징글벨 \n주요 멜로디 및 박자 익히기 \n무료 \n\n2 \n12 월 11 일 ( 금 ) \n\n15:30-16:30 \n곡 : 징글벨 \n처음부터 끝까지 완성도 높여 완곡 연주해보기 / 징글벨 락 주요 멜로디 및 리듬 익히기 \n무료 \n\n3 \n12 월 18 일 ( 금 ) \n\n15:30-16:30 \n곡 : 징글벨 \n징글벨 락 처음부터 끝까지 완성도 높여 완곡 연주해보기 \n무료 \n\n4. 주의사항\n\n- 수업 신청이 정상적으로 완료되면 '서울톡'에서 예약 완료 카톡 알림이 발송 됩니다. \n\n- 정원이 마감된 수업 을 예약할 경우 대기자 로 예약됩니다. \n\n- 수업 당일 신청 시 수강이 어렵습니다.\n\n- 수업 신청 인원이 4인 미만일 경우 폐강 됩니다. \n\n수업 장소 \n\n문화실험공간호수 3층 \n\n송파구 잠실동 송파나루길 256 \n\n​ \n\n문의전화 \n\n02-3431-9784 \n\n상담 안내 \n\n문의사항은 카카오톡으로 보내주시면\n\n확인 후 답변해 드리겠습니다.\n\n카카오톡 채팅 시작하기\n\n평일 09:00 - 18:00 운영"
      },
      {
        "serviceId": "S261116144542092336",
        "title": "문화실험공간 호수 [월간 호수랩 12월] (아동) 백자현 샹송 소프라노와 같이 불러요. 샹송",
        "originalCategory": "공예/취미",
        "category": "craftMaking",
        "statusText": "접수종료",
        "paidType": "무료",
        "targetText": "초등학생(초등 3,4,5학년)",
        "audienceTags": [
          "children"
        ],
        "receptionStartAt": "2026-11-20T11:00:00",
        "receptionEndAt": "2026-11-28T00:00:00",
        "useStartAt": "2026-11-20T00:00:00",
        "useEndAt": "2026-12-31T00:00:00",
        "serviceUrl": "https://yeyak.seoul.go.kr/web/reservation/selectReservView.do?rsv_svc_id=S261116144542092336",
        "imageUrl": "https://yeyak.seoul.go.kr/web/common/file/FileDown.do?file_id=1794808733110HFHE1R1ZHMNT69YLYYR2G8PS7",
        "telephone": "02-3431-9784",
        "detailText": "1. 공공시설 예약서비스 이용시 필수 준수사항\n모든 서비스의 이용은 담당 기관의 규정에 따릅니다. 각 시설의 규정 및 허가조건을 반드시 준수하여야 합니다.\n각 관리기관의 시설물과 부대시설을 이용함에 있어 담당자들과 협의 후 사용합니다.\n각 관리기관의 사고 발생시 서울시청에서는 어떠한 책임도 지지않습니다.\n시설이용료 납부는 각 관리기관에서 규정에 준 합니다.\n본 사이트와 각 관리기관의 규정을 위반할시에는 시설이용 취소 및 시설이용 불허의 조치를 취할 수 있습니다.\n접수시간을 기준으로 브라우저에서 새로고침을 하면 변경된 정보를 볼 수 있습니다.\n2. 시설예약\n비회원일 경우에는 실명 확인을 통하여 사용하실 수 있으며 서울시 통합 회원에 가입 하시게 되면 서울시에서 제공하는 다양하고 많은 혜택을 받으실 수 있습니다.\n3. 상세내용\n&crarr; \n문화실험공간 호수 클래스 \n\n월간 호수랩 12월 \n\n<백자현 샹송 소프라노와 같이 불러요. 샹송 > \n\n아-아~아!아~아~ 모두 목 풀고, 처음 보는 친구와도 ,누구든지! 함께 샹송!! \n\n노래 불러볼까요? 홀로 울려퍼지는 목소리도 멋지지만, \n\n친구와 함께 부르는 노래도 정말 근사하답니다!\n\n각자의 개성 넘치는 멋진 목소리로 화음쌓아 부르면, 우리 모두의 목소리가 모여!\n\n또 하나의 새로운 목소리가 만들어져요.\n\n그리고 여기에 선생님의 근사한 목소리 한 스푼 더하면, 교실이 감미로운 화음에 사르르 녹아버릴지도요!\n\n※ 가사가 많은 샹송 특징상 아이들 수업은 1절만 진행됩니다. \n\n| 대상 | \n\n씩씩하고 멋지게 노래할 수 있는 초등 3,4,5 학년\n\n| 인원 | \n\n10명 \n\n| 준비물 | \n\n마실 물(정수기가 비치되어 있지 않습니다.) \n\n| 재료비 | \n\n※ 재료비 입금 계좌 및 방법 ※ \n\n​ - 반드시 서울시공공서비스예약 사이트에서 예약 후 재료비 송금해 주세요 . \n\n- 입금시 입금자명에 날짜기입 필수 \n\n( 예시 : 신청자 홍길동 / 수업일 12 월 21 일 = 홍길동 1221) \n\n- 이용자명 과 입금자명 을 동일하게 해주세요 . \n\n| 수업일시 | \n\n1 회차씩 진행되는 원데이 클래스입니다. \n\n회차 \n수업일시 \n강의내용 \n목표 \n\n1 \n12 월 12 일 ( 토 ) \n\n16:00 &ndash; 17:00 \nLes Champs-&Eacute;lys&eacute;es ( 오 샹젤리제 ) \n샹송 한 곡 부르기 \n\n2 \n12 월 19 일 ( 토 ) \n\n16:00 &ndash; 17:00 \nVive le vent (징글벨의 프랑스버전) \n샹송 한 곡 부르기 \n\n4. 주의사항\n\n- 수업 신청이 정상적으로 완료되면 '서울톡'에서 예약 완료 카톡 알림이 발송 됩니다. \n\n- 수업 신청 시 재료비 입금까지 완료해 주셔야 신청이 확정 됩니다. \n\n- 수업 신청 후 3일 이상 재료비 미입금 시 예약이 취소 될 수 있습니다.\n\n- 정원이 마감된 수업 을 예약할 경우 대기자 로 예약됩니다. \n\n- 수업 당일 신청 시 수강이 어렵습니다.\n\n- 수업 신청 인원이 4인 미만일 경우 폐강 됩니다. \n\n- 수업일 3일 전까지 취소가능 하며 이후 재료비 환불 불가 합니다. \n\n※ 환불 접수: 카카오톡 채널 검색창에 '문화실험공간 호수' 검색 후 환불 정보를 기재하여 보내주세요.\n\n예시)프로그램명/수업날짜/계좌정보/예금주 \n\n또는 문화실험공간 호수 02-3431-9784 전화주세요. \n\n​ \n\n수업 장소 \n\n문화실험공간호수 3층 \n\n송파구 잠실동 송파나루길 256 \n\n​ \n\n문의전화 \n\n02-3431-9784 \n\n상담 안내 \n\n문의사항은 카카오톡으로 보내주시면\n\n확인 후 답변해 드리겠습니다.\n\n카카오톡 채팅 시작하기\n\n평일 09:00 - 18:00…"
      },
      {
        "serviceId": "S261116140616536473",
        "title": "문화실험공간 호수 [월간 호수랩 12월] <백자현 샹송 소프라노와 같이 불러요. 샹송>",
        "originalCategory": "공예/취미",
        "category": "craftMaking",
        "statusText": "예약마감",
        "paidType": "무료",
        "targetText": "성인",
        "audienceTags": [
          "adult"
        ],
        "receptionStartAt": "2026-11-20T11:00:00",
        "receptionEndAt": "2026-12-24T00:00:00",
        "useStartAt": "2026-11-20T00:00:00",
        "useEndAt": "2026-12-31T00:00:00",
        "serviceUrl": "https://yeyak.seoul.go.kr/web/reservation/selectReservView.do?rsv_svc_id=S261116140616536473",
        "imageUrl": "https://yeyak.seoul.go.kr/web/common/file/FileDown.do?file_id=1794807811133VH3UPFMQBANF4HQM5WYES4ZLH",
        "telephone": "02-3431-9784",
        "detailText": "1. 공공시설 예약서비스 이용시 필수 준수사항\n모든 서비스의 이용은 담당 기관의 규정에 따릅니다. 각 시설의 규정 및 허가조건을 반드시 준수하여야 합니다.\n각 관리기관의 시설물과 부대시설을 이용함에 있어 담당자들과 협의 후 사용합니다.\n각 관리기관의 사고 발생시 서울시청에서는 어떠한 책임도 지지않습니다.\n시설이용료 납부는 각 관리기관에서 규정에 준 합니다.\n본 사이트와 각 관리기관의 규정을 위반할시에는 시설이용 취소 및 시설이용 불허의 조치를 취할 수 있습니다.\n접수시간을 기준으로 브라우저에서 새로고침을 하면 변경된 정보를 볼 수 있습니다.\n2. 시설예약\n비회원일 경우에는 실명 확인을 통하여 사용하실 수 있으며 서울시 통합 회원에 가입 하시게 되면 서울시에서 제공하는 다양하고 많은 혜택을 받으실 수 있습니다.\n3. 상세내용\n&crarr; \n문화실험공간 호수 클래스 \n\n월간 호수랩 12월 \n\n<백자현 샹송 소프라노와 같이 불러요. 샹송 > \n\n아-아~아!아~아~ 모두 목 풀고, 올 연말 샹송 부를 준비 됐나요? \n\n샹송~ ♬ 소복이 내린 눈을 창밖으로 바라보며, 어디선가 벨이 울리면, 노래를 불러봐요.\n\n마치 프랑스의 어느 거리에서 있는 듯한 기분이 들 거예요.\n\n로맨틱한 노래를 우리 입으로 직접 불러볼까요? 올 연말, 낭만의 주인공이 되실 분들을 모십니다~\n\n각 회차마다 부르는 노래가 다르니, 꼭 확인하고 만나요!\n\n그럼, 오 르부아르(Au revoir)~ \n\n| 대상 | \n\n성인 \n\n| 인원 | \n\n10명 \n\n| 준비물 | \n\n마실 물(정수기가 비치되어 있지 않습니다.) \n\n| 재료비 | \n\n※ 재료비 입금 계좌 및 방법 ※ \n\n​ - 반드시 서울시공공서비스예약 사이트에서 예약 후 재료비 송금해 주세요 . \n\n- 입금시 입금자명에 날짜기입 필수 \n\n( 예시 : 신청자 홍길동 / 수업일 12 월 21 일 = 홍길동 1221) \n\n- 이용자명 과 입금자명 을 동일하게 해주세요 . \n\n| 수업일시 | \n\n1 회차씩 진행되는 원데이 클래스입니다. \n\n회차 \n수업일시 \n강의내용 \n목표 \n\n1 \n12 월 17 일 ( 목 ) \n\n11:00 &ndash; 12:00 \n1 회차 : Les Champs-&Eacute;lys&eacute;es ( 오 샹젤리제 ) \n샹송 한 곡 부르기 \n\n2 \n12 월 24 일 ( 목 ) \n\n11:00 &ndash; 12:00 \n2 회차 : La vie en rose ( 장미빛 인생 ) \n샹송 한 곡 부르기 \n\n4. 주의사항\n\n- 수업 신청이 정상적으로 완료되면 '서울톡'에서 예약 완료 카톡 알림이 발송 됩니다. \n\n- 수업 신청 시 재료비 입금까지 완료해 주셔야 신청이 확정 됩니다. \n\n- 수업 신청 후 3일 이상 재료비 미입금 시 예약이 취소 될 수 있습니다.\n\n- 정원이 마감된 수업 을 예약할 경우 대기자 로 예약됩니다. \n\n- 수업 당일 신청 시 수강이 어렵습니다.\n\n- 수업 신청 인원이 4인 미만일 경우 폐강 됩니다. \n\n- 수업일 3일 전까지 취소가능 하며 이후 재료비 환불 불가 합니다. \n\n※ 환불 접수: 카카오톡 채널 검색창에 '문화실험공간 호수' 검색 후 환불 정보를 기재하여 보내주세요.\n\n예시)프로그램명/수업날짜/계좌정보/예금주 \n\n또는 문화실험공간 호수 02-3431-9784 전화주세요. \n\n​ \n\n수업 장소 \n\n문화실험공간호수 3층 \n\n송파구 잠실동 송파나루길 256 \n\n​ \n\n문의전화 \n\n02-3431-9784 \n\n상담 안내 \n\n문의사항은 카카오톡으로 보내주시면\n\n확인 후 답변해 드리겠습니다.\n\n카카오톡 채팅 시작하기\n\n평일 09:00 - 18:00 운영"
      },
      {
        "serviceId": "S261115132158026192",
        "title": "문화실험공간 호수 [월간 호수랩 12월] <조윤진 작가와 테이프를 찢고 잘라 트리 만들기>",
        "originalCategory": "미술제작",
        "category": "craftMaking",
        "statusText": "예약마감",
        "paidType": "유료(요금안내문의)",
        "targetText": "어린이(6세 이상 ~ 초등학생)",
        "audienceTags": [
          "children"
        ],
        "receptionStartAt": "2026-11-20T11:00:00",
        "receptionEndAt": "2026-12-19T00:00:00",
        "useStartAt": "2026-11-20T00:00:00",
        "useEndAt": "2026-12-31T00:00:00",
        "serviceUrl": "https://yeyak.seoul.go.kr/web/reservation/selectReservView.do?rsv_svc_id=S261115132158026192",
        "imageUrl": "https://yeyak.seoul.go.kr/web/common/file/FileDown.do?file_id=1794717297469VXFJHK2XJW8YZOH5AL1L8VFLN",
        "telephone": "02-3431-9784",
        "detailText": "1. 공공시설 예약서비스 이용시 필수 준수사항\n모든 서비스의 이용은 담당 기관의 규정에 따릅니다. 각 시설의 규정 및 허가조건을 반드시 준수하여야 합니다.\n각 관리기관의 시설물과 부대시설을 이용함에 있어 담당자들과 협의 후 사용합니다.\n각 관리기관의 사고 발생시 서울시청에서는 어떠한 책임도 지지않습니다.\n시설이용료 납부는 각 관리기관에서 규정에 준 합니다.\n본 사이트와 각 관리기관의 규정을 위반할시에는 시설이용 취소 및 시설이용 불허의 조치를 취할 수 있습니다.\n접수시간을 기준으로 브라우저에서 새로고침을 하면 변경된 정보를 볼 수 있습니다.\n2. 시설예약\n비회원일 경우에는 실명 확인을 통하여 사용하실 수 있으며 서울시 통합 회원에 가입 하시게 되면 서울시에서 제공하는 다양하고 많은 혜택을 받으실 수 있습니다.\n3. 상세내용\n&crarr; \n문화실험공간 호수 클래스 \n\n월간 호수랩 12월 \n\n<조윤진 작가와 테이프를 찢고 잘라 트리 만들기> \n\n붙일 때 쓰는 테이프가 작품이 된다고? 거짓말! \n\n이 아닙니다. 테이프 아티스트 조윤진과 함께 작품 한번 만들어 보실까요!\n\n※ 가위질이 미숙한 아이들은 안전가위 지참 부탁드립니다. \n\n테이프도 여러 가지 종류가 있답니다. 콕콕 박힌 점 무늬, 길쭉길쭉 번개모양, 비치는 유리테이프, 종이질감의 테이프까지!\n\n우리가 몰랐던 테이프의 세계가 펼쳐져요!\n\n이 많은 테이프를 자유롭게 찢고, 자르고 다시 조합하며 화면을 구성해봐요.\n\n서로 다른 색과 무늬가 어우러진 크리스마스 작품 한 점이 완성됩니다!\n\n어쩌면, 올해 제일 특별한 크리스마스 트리 가 되지 않을까요? \n\n★★★ \n\n| 대상 | \n\n6세 이상 어린이 ~ 초등학생\n\n| 인원 |\n\n회차당 6명 \n\n| 준비물 |\n\n마실 물(정수기가 비치되어 있지 않습니다.) \n\n| 재료비 | \n\n계좌 : 우리은행 ***\n\n예금주 : 조윤진\n\n재료비 : 9,000원 \n\n※ 재료비 입금 계좌 및 방법 ※ \n\n​ - 반드시 서울시공공서비스예약 사이트에서 예약 후 재료비 송금해 주세요 . \n\n- 입금시 입금자명에 날짜기입 필수 \n\n( 예시 : 신청자 홍길동 / 수업일 12 월 21 일 = 홍길동 1221) \n\n- 이용자명 과 입금자명 을 동일하게 해주세요 . \n\n| 수업일시 | \n\n1 회차 씩 진행되는 원데이 클래스입니다. \n\n회차 \n수업일시 \n강의내용 \n목표 \n재료비 \n\n1 \n12 월 5 일 ( 토 ) \n\n(14:00-15:30) \n테이프를 찢고 자르고 겹쳐 붙이는 기법으로 색과 형태를 조합하며 나만의 테이프 아트 작품 완성하기 \nA4 사이즈의 작품 완성 \n9000 원 \n\n2 \n12 월 12 일 ( 토 ) \n\n(14:00-15:30) \n테이프를 찢고 자르고 겹쳐 붙이는 기법으로 색과 형태를 조합하며 나만의 테이프 아트 작품 완성하기 \nA4 사이즈의 작품 완성 \n9000 원 \n\n3 \n12 월 19 일 ( 토 ) \n\n(14:00-15:30) \n테이프를 찢고 자르고 겹쳐 붙이는 기법으로 색과 형태를 조합하며 나만의 테이프 아트 작품 완성하기 \nA4 사이즈의 작품 완성 \n9000 원 \n\n4. 주의사항\n\n- 수업 신청이 정상적으로 완료되면 '서울톡'에서 예약 완료 카톡 알림이 발송 됩니다. \n\n- 수업 신청 시 재료비 입금까지 완료해 주셔야 신청이 확정 됩니다. \n\n- 수업 신청 후 3일 이상 재료비 미입금 시 예약이 취소 될 수 있습니다.\n\n- 정원이 마감된 수업 을 예약할 경우 대기자 로 예약됩니다. \n\n- 수업 당일 신청 시 수강이 어렵습니다.\n\n- 수업 신청 인원이 4인 미만일 경우 폐강 됩니다. \n\n- 수업일 3일 전까지 취소가능 하며 이후 재료비 환불 불가 합니다. \n\n※ 환불 접수: 카카오톡…"
      },
      {
        "serviceId": "S261119153720373956",
        "title": "문화실험공간 호수 [월간 호수랩 12월] 양진수 소리꾼과 우리 소리, 아리랑",
        "originalCategory": "공예/취미",
        "category": "craftMaking",
        "statusText": "예약마감",
        "paidType": "무료",
        "targetText": "성인",
        "audienceTags": [
          "adult"
        ],
        "receptionStartAt": "2026-11-20T11:00:00",
        "receptionEndAt": "2026-12-18T00:00:00",
        "useStartAt": "2026-11-20T00:00:00",
        "useEndAt": "2026-12-31T00:00:00",
        "serviceUrl": "https://yeyak.seoul.go.kr/web/reservation/selectReservView.do?rsv_svc_id=S261119153720373956",
        "imageUrl": "https://yeyak.seoul.go.kr/web/common/file/FileDown.do?file_id=1795071173658YAUNN69LQ49RTG9844BKEB5U0",
        "telephone": "02-3431-9784",
        "detailText": "1. 공공시설 예약서비스 이용시 필수 준수사항\n모든 서비스의 이용은 담당 기관의 규정에 따릅니다. 각 시설의 규정 및 허가조건을 반드시 준수하여야 합니다.\n각 관리기관의 시설물과 부대시설을 이용함에 있어 담당자들과 협의 후 사용합니다.\n각 관리기관의 사고 발생시 서울시청에서는 어떠한 책임도 지지않습니다.\n시설이용료 납부는 각 관리기관에서 규정에 준 합니다.\n본 사이트와 각 관리기관의 규정을 위반할시에는 시설이용 취소 및 시설이용 불허의 조치를 취할 수 있습니다.\n접수시간을 기준으로 브라우저에서 새로고침을 하면 변경된 정보를 볼 수 있습니다.\n2. 시설예약\n비회원일 경우에는 실명 확인을 통하여 사용하실 수 있으며 서울시 통합 회원에 가입 하시게 되면 서울시에서 제공하는 다양하고 많은 혜택을 받으실 수 있습니다.\n3. 상세내용\n&crarr; \n문화실험공간 호수 클래스 \n\n월간 호수랩 12월 \n\n<양진수 소리꾼과 우리 소리 아리랑 > \n\n내 목소리의 아름다움과 우리 소리의 아름다움을 깨우치는 시간, 얼쑤! \n\n여러분의 18번 곡은 무엇일까요~? 각자 자신 있는 노래가 하나쯤은 있겠죠~? \n\n그런데 우리 민요 딱 한 곡, 끝까지 완창할 수 있다면 그보다 뿌듯한 일이 또 있을까요?\n\n우리 노래에 대해 알아보고, 직접 불러보는 시간도 가져보아요. \n\n신명 나게 불러보자, 우리 소리! \n\n※ 수업 시간은 진행 상황에 따라 다소 늘어나거나 줄어들 수 있습니다. \n\n| 대상 | \n\n성인 \n\n| 인원 | \n\n8명 \n\n| 준비물 | \n\n마실 물(정수기가 비치되어 있지 않습니다.) \n\n| 재료비 | \n\n※ 재료비 입금 계좌 및 방법 ※ \n\n​ - 반드시 서울시공공서비스예약 사이트에서 예약 후 재료비 송금해 주세요 . \n\n- 입금시 입금자명에 날짜기입 필수 \n\n( 예시 : 신청자 홍길동 / 수업일 12 월 21 일 = 홍길동 1221) \n\n- 이용자명 과 입금자명 을 동일하게 해주세요 . \n\n| 수업일시 | \n\n1 회차씩 진행되는 원데이 클래스입니다. \n\n회차 \n수업일시 \n강의내용 \n목표 \n재료비 \n\n1 \n12 월 4 일 ( 금 ) \n\n11:00 &ndash; 12:30 \n우리 소리의 결을 느끼고 , 내 목소리로 민요를 불러보는 시간 \n' 본조아리랑' 곡 부르기 \nx \n\n2 \n12 월 11 일 ( 금 ) \n\n11:00 &ndash; 12:30 \n우리 소리의 결을 느끼고 , 내 목소리로 민요를 불러보는 시간 \n'태평가' 곡 부르기 \n\n3 \n12 월 18 일 ( 금 ) \n\n11:00 &ndash; 12:30 \n우리 소리의 결을 느끼고 , 내 목소리로 민요를 불러보는 시간 \n'노들강변' 곡 부르기 \n\n4. 주의사항\n\n- 수업 신청이 정상적으로 완료되면 '서울톡'에서 예약 완료 카톡 알림이 발송 됩니다. \n\n- 수업 신청 시 재료비 입금까지 완료해 주셔야 신청이 확정 됩니다. \n\n- 수업 신청 후 3일 이상 재료비 미입금 시 예약이 취소 될 수 있습니다.\n\n- 정원이 마감된 수업 을 예약할 경우 대기자 로 예약됩니다. \n\n- 수업 당일 신청 시 수강이 어렵습니다.\n\n- 수업 신청 인원이 4인 미만일 경우 폐강 됩니다. \n\n- 수업일 3일 전까지 취소가능 하며 이후 재료비 환불 불가 합니다. \n\n※ 환불 접수: 카카오톡 채널 검색창에 '문화실험공간 호수' 검색 후 환불 정보를 기재하여 보내주세요.\n\n예시)프로그램명/수업날짜/계좌정보/예금주 \n\n또는 문화실험공간 호수 02-3431-9784 전화주세요. \n\n​ \n\n수업 장소 \n\n문화실험공간호수 3층 \n\n송파구 잠실동 송파나루길 256 \n\n​ \n\n문의전화 \n\n02-3431-9784 \n\n상담 안내 \n\n문의사항은 카카오톡으로 보내주시면\n\n확인 후 답변해…"
      },
      {
        "serviceId": "S261115154444635413",
        "title": "문화실험공간 호수 2026 더 임팩트 전시 연계 교육 강연수 작가의 \"나만의 물결 그리기\" 월간 호수랩",
        "originalCategory": "미술제작",
        "category": "craftMaking",
        "statusText": "접수종료",
        "paidType": "유료(요금안내문의)",
        "targetText": "성인(1 - 4 )",
        "audienceTags": [
          "adult"
        ],
        "receptionStartAt": "2026-11-20T11:00:00",
        "receptionEndAt": "2026-12-05T00:00:00",
        "useStartAt": "2026-11-20T00:00:00",
        "useEndAt": "2026-12-31T00:00:00",
        "serviceUrl": "https://yeyak.seoul.go.kr/web/reservation/selectReservView.do?rsv_svc_id=S261115154444635413",
        "imageUrl": "https://yeyak.seoul.go.kr/web/common/file/FileDown.do?file_id=1794725985823J1Y1XAEP65CB9FPWSDB8GKTS3",
        "telephone": "02-3431-9784",
        "detailText": "1. 공공시설 예약서비스 이용시 필수 준수사항\n모든 서비스의 이용은 담당 기관의 규정에 따릅니다. 각 시설의 규정 및 허가조건을 반드시 준수하여야 합니다.\n각 관리기관의 시설물과 부대시설을 이용함에 있어 담당자들과 협의 후 사용합니다.\n각 관리기관의 사고 발생시 서울시청에서는 어떠한 책임도 지지않습니다.\n시설이용료 납부는 각 관리기관에서 규정에 준 합니다.\n본 사이트와 각 관리기관의 규정을 위반할시에는 시설이용 취소 및 시설이용 불허의 조치를 취할 수 있습니다.\n접수시간을 기준으로 브라우저에서 새로고침을 하면 변경된 정보를 볼 수 있습니다.\n2. 시설예약\n비회원일 경우에는 실명 확인을 통하여 사용하실 수 있으며 서울시 통합 회원에 가입 하시게 되면 서울시에서 제공하는 다양하고 많은 혜택을 받으실 수 있습니다.\n3. 상세내용\n문화실험공간 호수 \n\n2026 더 임팩트 선정 작가 강연수 《나만의 물결 그리기 》 전시 연계 교육 \n\n《 흐르는 호수처럼 》 전시 작가 강연수와 나만의 흐르는 물결 만들기 \n\n\"호크니.. 알긴 아는데...?\" 현대미술에 관심이 조금이라도 있다면! 혹은 나의 감각을 깨워보고 싶다면! \n\n지금 전시연계프로그램에 참여해보세요.\n\n데이비드 호크니의 대표작 《 A Bigger Splash( 더 큰 첨벙 ) 》 을 함께 감상해봐요. \n\n그리고 작품 속 수영장을 '푸어링 기법'으로 재해석해, 물결을 자유로이 표현해봅시다!\n\n이렇게 직접 참여해보며 현대미술을 바라보는 시각을 넓~히고, 자유로운 색채 표현과 우연적 효과를 활용해 \n\n자신만의 작품을 완성해봅시다!. \n\n※ 1회차 선택시 2주간 이어지는 연강수업으로 진행됩니다. \n\n[교육 유의사항]\n\n1. 선착순 예약 신청\n\n2. 재료비 입금까지 하셔야 예약이 확정됩니다. \n\n3. 공간 내 물이나 음료가 제공되지 않으니 개인 지참을 권장드립니다. \n\n※수강 시 1회차 선택시 2주간 이어지는 연강 수업입니다. \n\n회차 \n수업일시 \n강의내용 \n목표 \n재료비 \n\n1 \n12 월 01 일 ( 화 ) 13:00-14:40 \n작품 감상 및 구도 설정 , 스케치 , 푸어링 기법을 활용한 색채 표현 \n원작 감상 및 스케치 , 푸어링 기법 실습 \n2 주 일괄 \n\n20,000 원 \n\n2 \n12 월 08 일 ( 화 ) 13:00-14:40 \n추가 채색 및 세부 표현 , \n\n작품 마무리 및 완성 \n추가 채색 및 나만의 캔버스 작품 완성 \n\n1 \n12 월 05 일 ( 토 ) 13:00-14:40 \n작품 감상 및 구도 설정 , 스케치 , 푸어링 기법을 활용한 색채 표현 \n원작 감상 및 스케치 , 푸어링 기법 실습 \n2 주 일괄 \n\n20,000 원 \n\n2 \n12 월 12 일 ( 토 ) 13:00-14:40 \n추가 채색 및 세부 표현 , \n\n작품 마무리 및 완성 \n추가 채색 및 나만의 캔버스 작품 완성 \n\n[재료비 입금 방법] \n\n​- 반드시 서울시공공서비스예약 사이트에서 예약 후 재료비 송금해 주세요.\n\n- 입금시 입금자명에 날짜기입 필수\n\n(예시: 신청자 홍길동 / 수업일 12월 21일 = 홍길동1221)\n\n- 이용자명과 입금자명을 동일하게 해주세요. \n\n| 대상 | \n\n성인\n\n| 인원 | \n\n회차당 6명 \n\n| 준비물 | \n\n※ 선택사항: 마실 물 (물이 제공되지 않으니 참여 시 유의바랍니다.) \n\n| 재료비 | \n\n회차당 : 20,000원 \n\n| 재료비 입금계좌 | \n\n예금주: 강연수 \n입금계좌: 3333227701958 카카오뱅크 \n\n4. 주의사항\n- 수업 신청이 정상적으로 완료되면 '서울톡'에서 예약 완료 카톡 알림이 발송 됩니다.\n\n- 수업 신청 시 재료비 입금까지 완료해 주셔야 신청이 확정 됩니다.\n\n- 수업 신청 후 3일 이…"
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
    "primaryCategory": "craftMaking",
    "categoryNames": [
      "craftMaking",
      "historyCulture"
    ],
    "originalCategoryNames": [
      "교양/어학",
      "역사"
    ],
    "longitude": 127.12430724494273,
    "latitude": 37.52386710929202,
    "imageUrl": "https://yeyak.seoul.go.kr/web/common/file/FileDown.do?file_id=17936955061169NJL1VJ81DST80SOPE22ONM9Y",
    "officialUrl": "https://yeyak.seoul.go.kr/web/reservation/selectReservView.do?rsv_svc_id=S260516145308344865",
    "programCount": 2,
    "programs": [
      {
        "serviceId": "S260516145308344865",
        "title": "[서울백제어린이박물관]  2026 서울문화의 밤 연계 교육 <백제의 나무 편지, 목간>",
        "originalCategory": "역사",
        "category": "historyCulture",
        "statusText": "접수종료",
        "paidType": "무료",
        "targetText": "가족(초등학교 1~3학년)",
        "audienceTags": [
          "children",
          "family"
        ],
        "receptionStartAt": "2026-11-17T10:00:00",
        "receptionEndAt": "2026-11-26T08:00:00",
        "useStartAt": "2026-05-16T00:00:00",
        "useEndAt": "2026-12-31T00:00:00",
        "serviceUrl": "https://yeyak.seoul.go.kr/web/reservation/selectReservView.do?rsv_svc_id=S260516145308344865",
        "imageUrl": "https://yeyak.seoul.go.kr/web/common/file/FileDown.do?file_id=17936955061169NJL1VJ81DST80SOPE22ONM9Y",
        "telephone": "02-2152-5899",
        "detailText": "1. 공공시설 예약서비스 이용시 필수 준수사항\n모든 서비스의 이용은 담당 기관의 규정에 따릅니다. 각 시설의 규정 및 허가조건을 반드시 준수하여야 합니다.\n각 관리기관의 시설물과 부대시설을 이용함에 있어 담당자들과 협의 후 사용합니다.\n각 관리기관의 사고 발생시 서울시청에서는 어떠한 책임도 지지않습니다.\n시설이용료 납부는 각 관리기관에서 규정에 준 합니다.\n본 사이트와 각 관리기관의 규정을 위반할시에는 시설이용 취소 및 시설이용 불허의 조치를 취할 수 있습니다.\n접수시간을 기준으로 브라우저에서 새로고침을 하면 변경된 정보를 볼 수 있습니다.\n2. 시설예약\n비회원일 경우에는 실명 확인을 통하여 사용하실 수 있으며 서울시 통합 회원에 가입 하시게 되면 서울시에서 제공하는 다양하고 많은 혜택을 받으실 수 있습니다.\n3. 상세내용\n\n[모집안내] 2026 서울문화의 밤 연계 교육 \"백제의 나무 편지, 목간\" \n\n한성백제박물관 부속시설인 서울백제어린이박물관에서 초등 1~3학년 어린이 동반 가족 을 대상으로 11월 20일, 27일 금요일에 야간 교육 \"백제의 나무 편지, 목간\"을 운영합니다.\n\n고대에 종이 역할을 했던 '목간' 에 대해 알아보고 , 나의 소망을 담은 목간 풍경을 만들어볼 수 있는 프로그램 에 많은 관심과 참여 부탁드립니다 . \n\n1) 교육개요 \n\n○교육이름: <뮤지엄 휴휴프로그램3> \"백제의 나무 편지, 목간\" \n\n○ 교육대상: 초등 1-3학년 어린이 동반 가족 ※ 적정 연령이 아닌 어린이의 교육 참여가 어려울 수 있음 . \n\n○ 모집일시: (3회차) 11월 10일(화) 10시~마감시/ (4회차) 11월 17일(화) 10시~마감시 \n\n○ 교육일시: 5월 29일(금), 6월 12일(금) , 11월 20일(금), 11월 27일(금) 17시 30분~19시 30분 ※교육일 상황에 따라 10~20분 정도 일찍 끝날 수 있음. \n\n○신청방법: 서울시공공서비스예약 선착순 접수 \n\n○교육장소: 서울백제어린이박물관 교육실, 전시실\n\n○수 강 료: 무료 \n\n○준 비 물: 별도의 준비물 없음. \n\n2) 교육 내용 및 일정 \n\n3) 연락처 \n\n○ 서울백제어린이박물관 학예연구실 02-2152-5899/5898\n\n○ 서울백제어린이박물관 누리집(홈페이지) http://www.baekjemuseum.seoul.go.kr/dreamvillage \n\n4. 주의사항\n▶ \"백제의 나무 편지, 목간\" 교육은 사전 신청한 가족만 교육에 참여할 수 있습니다. \n\n▶ 원활한 진행과 모든 어린이의 즐거운 참여를 위해, 상황에 따라 보호자와 함께 잠시 휴식을 안내드릴 수 있습니다.\n\n▶ 가족 대상 교육으로 직계 가족만 함께 교육에 참여할 수 있습니다. \n\n▶ 취소는 교육 이틀 전까지만 가능합니다.\n\n▶교육 당일 취소 및 무단 결석할 경우 향후 진행되는 교육 및 행사 참여가 어려울 수 있습니다.\n\n▶ 교육의 임의 양도는 인정되지 않습니다.\n\n▶ 교육 참여 시 초상권 활용에 동의한 것으로 간주하여 교육 중 촬영한 동영상과 사진은 누리집, SNS, 블로그, 홍보 기사, 발간물 등에 활용될 수 있습니다."
      },
      {
        "serviceId": "S261102104408336438",
        "title": "[서울백제어린이박물관] 초등 1~3학년 어린이 대상 <뮤지엄 휴휴프로그램7> \"이야기를 들려줘\"(프랑스그림책)",
        "originalCategory": "교양/어학",
        "category": "craftMaking",
        "statusText": "접수종료",
        "paidType": "무료",
        "targetText": "어린이(초등 1-3학년 어린이)",
        "audienceTags": [
          "children"
        ],
        "receptionStartAt": "2026-11-03T10:00:00",
        "receptionEndAt": "2026-11-12T08:00:00",
        "useStartAt": "2026-11-02T00:00:00",
        "useEndAt": "2026-12-31T00:00:00",
        "serviceUrl": "https://yeyak.seoul.go.kr/web/reservation/selectReservView.do?rsv_svc_id=S261102104408336438",
        "imageUrl": "https://yeyak.seoul.go.kr/web/common/file/FileDown.do?file_id=17935838481557JR4NKX2TSR1R05NXG7LBO7QK",
        "telephone": "02-2152-5899/5898/5889/5900",
        "detailText": "1. 공공시설 예약서비스 이용시 필수 준수사항\n모든 서비스의 이용은 담당 기관의 규정에 따릅니다. 각 시설의 규정 및 허가조건을 반드시 준수하여야 합니다.\n각 관리기관의 시설물과 부대시설을 이용함에 있어 담당자들과 협의 후 사용합니다.\n각 관리기관의 사고 발생시 서울시청에서는 어떠한 책임도 지지않습니다.\n시설이용료 납부는 각 관리기관에서 규정에 준 합니다.\n본 사이트와 각 관리기관의 규정을 위반할시에는 시설이용 취소 및 시설이용 불허의 조치를 취할 수 있습니다.\n접수시간을 기준으로 브라우저에서 새로고침을 하면 변경된 정보를 볼 수 있습니다.\n2. 시설예약\n비회원일 경우에는 실명 확인을 통하여 사용하실 수 있으며 서울시 통합 회원에 가입 하시게 되면 서울시에서 제공하는 다양하고 많은 혜택을 받으실 수 있습니다.\n3. 상세내용\n[모집안내] 초등 1~3학년 어린이 대상 <뮤지엄 휴휴프로그램7> \"이야기를 들려줘!\"(프랑스 그림책 워크숍) \n\n한성백제박물관 부속시설인 서울백제어린이박물관에서 11월 13일(금)에 초등 1~3학년 어린이 대상으로 <뮤지엄 휴휴프로그램7> \"이야기를 들려줘!\"를 운영합니다. \n\n본 교육은 프랑스 수교 140주년을 기념하여 주한 프랑스 대사관 문화과와 연계한 교육프로그램입니다. 프랑스인 강사와 한국인 강사가 함께 진행하며, 프랑스어와 한국어로 그림책을 읽은 후 창작 워크숍에 참여하며 프랑스어와 프랑스 문화를 친근하게 접할 수 있도로고 구성되었습니다. \n\n초등 1~3학년 어린이의 많은 관심과 참여 부탁드립니다. \n\n1) 교육 개요 \n\n○교육이름: <뮤지엄 휴휴프로그램7> \"이야기를 들려줘!\" \n\n○교육대상: 초등 1~3학년 어린이, 회차별 15명 \n\n○교육일시: 11월 13일(금) 1회차 16:30~17:30, 2회차 18:00~19:00 \n\n○모집기간: 11월 3일(화) 10:00~마감시 \n\n○모집방법: 서울시공공서비스예약 선착순 접수 \n\n○교육강사: Jean-Baptiste Causse(장-밥티스트 코스), 노수린(주한 프랑스대사관 어학센터 강사)\n\n○준비물: 몸을 많이 움직이는 스포츠 놀이가 포함되어 있으므로 편안한 복장 필수\n\n2) 교육 일정 및 내용 \n\n① 1회차(16:30~17:30) 책 제목: \"아무도 없는, 텅빈 고요한\" \n\n② 2회차(18:00~19:00) 책제목: \"아름다운 밤을 알려줄게\" \n\n4. 주의사항\n▶프랑스어가 모국어가 아닌 초등 1~3학년 어린이만 참여할 수 있습니다. \n\n▶적정 연령이 아닌 경우 기관에서 교육을 취소할 수 있습니다. \n\n▶ 두 회차 모두 참여를 희망하는 분은 1회차 2회차를 각각 신청하셔야 합니다. \n\n▶참여가 어려운 경우 교육 이틀 전까지 교육을 취소하시어 대기 어린이에게 교육의 기회가 가도록 배려해 주세요. \n\n▶ 교육 당일 취소 및 무단결석은 향후 진행되는 서울백제어린이박물관 교육 및 행사 참여에 불이익이 있을 수 있습니다. \n\n▶교육의 임의 양도는 인정되지 않습니다. \n\n▶다른 참여자의 교육 참여를 방해하는 경우 교육 참여가 어려울 수 있습니다. \n\n▶서울백제어린이박물관은 한성백제박물관과 먼 곳에 있습니다. 위치 꼭 확인 부탁드립니다. \n\n▶ 교육 참여 시 초상권 활용에 동의한 것으로 간주하여 교육 중 촬영한 동영상과 사진은 누리집, SNS, 블로그, 홍보기사, 발간물 등에 활용될 수 있습니다."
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
        "receptionEndAt": "2026-12-31T00:00:00",
        "useStartAt": "2024-06-07T00:00:00",
        "useEndAt": "2026-12-31T00:00:00",
        "serviceUrl": "https://yeyak.seoul.go.kr/web/reservation/selectReservView.do?rsv_svc_id=S240607145943269835",
        "imageUrl": "https://yeyak.seoul.go.kr/web/common/file/FileDown.do?file_id=1717740460082DQZ2I7HIZ8LIOIUSZU1VP0RO7",
        "telephone": "02-2147-2110",
        "detailText": "1. 공공시설 예약서비스 이용시 필수 준수사항\n모든 서비스의 이용은 담당 기관의 규정에 따릅니다. 각 시설의 규정 및 허가조건을 반드시 준수하여야 합니다.\n각 관리기관의 시설물과 부대시설을 이용함에 있어 담당자들과 협의 후 사용합니다.\n각 관리기관의 사고 발생시 서울시청에서는 어떠한 책임도 지지않습니다.\n시설이용료 납부는 각 관리기관에서 규정에 준 합니다.\n본 사이트와 각 관리기관의 규정을 위반할시에는 시설이용 취소 및 시설이용 불허의 조치를 취할 수 있습니다.\n접수시간을 기준으로 브라우저에서 새로고침을 하면 변경된 정보를 볼 수 있습니다.\n2. 시설예약\n비회원일 경우에는 실명 확인을 통하여 사용하실 수 있으며 서울시 통합 회원에 가입 하시게 되면 서울시에서 제공하는 다양하고 많은 혜택을 받으실 수 있습니다.\n3. 상세내용\n\n송파문화관광 해설 ( 몽촌토성길 ) \n\n■ 운영코스 : 몽촌토성길 ( 거리 1.7km) \n\n- 만남 장소 : 세계 평화의 문 아래 평화의 성화 앞 \n\n- 주요 코스 : [ 방이맛골 ] &rarr; 평화의 문 &rarr; 곰말다리 &rarr; 망월봉 &rarr; 발굴 현장 ( 외부 관람 ) &rarr; 백제집자리전시관 \n\n- 소요 시간 : 2 시간 내외 \n\n※ 백제집자리전시관은 2027 년 7 월까지 임시 휴관으로 내부 관람은 불가하며 , 백제집자리전시관에 도착하여 해설을 마칩니다 . \n\n※ [ 방이맛골 ] 은 해설사의 안내 해설로 갈음합니다 . \n\n※ 코스 세부 일정은 사정에 따라 변경될 수 있습니다 . \n\n■ 운영일시 : 월요일 ~ 일요일 10 시 , 15 시 ( 해설 시간은 해설사와 협의 시 변경 가능 )\n\n※ 12월 7일(월)은 송파문화해설사 정기회의로 해설을 쉽니다. \n\n■ 예약 방법 : 일주일 전 온라인 예약 ( 서울시공공서비스예약 홈페이지 ) \n\n* 해설 10 인 미만 예약 시 다른 참가자와 함께 해설프로그램을 진행할 수 있으며 , 예약 없이 당일 현장 참여시 예약인원에 따라 참여가 불가할 수 있음 . \n\n* 해설 예약 확정 및 해설사 배정 시 문자메시지로 안내 \n\n■ 신청대상 : 제한 없음 ( 단 , 초등 6 학년까지 보호자 동반 필수 ) \n\n■ 신청인원 : 20 명 이내 \n\n■ 문의연락 : 송파구청 관광진흥과 ☎ 02-2147-2110 \n\n4. 주의사항\n※ 해설 7일 전까지 신청자가 2인 미만일 경우 해설이 취소될 수 있습니다. (취소될 경우 문자메시지로 안내)\n\n※ 해설프로그램 시작 시각보다 10 분 이상 늦게 도착 시 해설 참여 불가합니다 . 원활한 진행을 위해 시간 엄수 바랍니다 . \n\n※ 해설 진행 시 발생하는 안전사고에 대한 책임은 탐방객에게 있습니다 . \n\n※ 미세먼지경보와 호우경보 발령 시 해설프로그램 운영은 취소됩니다 . \n\n※ 사전취소 없이 당일 노쇼 시 향후 예약이 제한될 수 있습니다."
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
        "receptionEndAt": "2026-12-31T00:02:00",
        "useStartAt": "2024-06-07T00:00:00",
        "useEndAt": "2026-12-31T00:00:00",
        "serviceUrl": "https://yeyak.seoul.go.kr/web/reservation/selectReservView.do?rsv_svc_id=S240607152152531185",
        "imageUrl": "https://yeyak.seoul.go.kr/web/common/file/FileDown.do?file_id=1717742238665RFKPCSL37HD2PGISFH7R9QTBT",
        "telephone": "02-2147-2110",
        "detailText": "1. 공공시설 예약서비스 이용시 필수 준수사항\n모든 서비스의 이용은 담당 기관의 규정에 따릅니다. 각 시설의 규정 및 허가조건을 반드시 준수하여야 합니다.\n각 관리기관의 시설물과 부대시설을 이용함에 있어 담당자들과 협의 후 사용합니다.\n각 관리기관의 사고 발생시 서울시청에서는 어떠한 책임도 지지않습니다.\n시설이용료 납부는 각 관리기관에서 규정에 준 합니다.\n본 사이트와 각 관리기관의 규정을 위반할시에는 시설이용 취소 및 시설이용 불허의 조치를 취할 수 있습니다.\n접수시간을 기준으로 브라우저에서 새로고침을 하면 변경된 정보를 볼 수 있습니다.\n2. 시설예약\n비회원일 경우에는 실명 확인을 통하여 사용하실 수 있으며 서울시 통합 회원에 가입 하시게 되면 서울시에서 제공하는 다양하고 많은 혜택을 받으실 수 있습니다.\n3. 상세내용\n\n송파문화관광 해설 프로그램 ( 석촌동고분군길) \n\n■ 운영코스 : 석촌동고분군길 ( 거리 2km) \n\n- 만남 장소 : 잠실역 11 번 출구 앞 \n\n- 주요 코스 : 롯데월드몰 외부광장 &rarr; 서울 삼전도비 &rarr; The Sphere &rarr; 석촌호수 카페거리 &rarr; 왕명석 / 기마상 &rarr; 석촌동 고분군 &rarr; [ 송파책박물관 ] &rarr; [ 석촌시장 ] \n\n- 소요 시간 : 2 시간 내외 \n\n※ [ 송파책박물관 ], [ 석촌시장 ] 은 해설사의 안내 해설로 갈음합니다 . \n\n※ 코스 세부 일정은 사정에 따라 변경될 수 있습니다 . \n\n■ 운영일시 : 월요일 ~ 일요일 10 시 , 15 시 ( 해설 시간은 해설사와 협의 시 변경 가능 )\n\n※ 12월 7일(월)은 송파문화해설사 정기회의로 해설을 쉽니다. \n\n■ 예약 방법 : 일주일 전 온라인 예약 ( 서울시공공서비스예약 홈페이지 ) \n\n* 해설 10 인 미만 예약 시 다른 참가자와 함께 해설프로그램을 진행할 수 있으며 , 예약 없이 당일 현장 참여시 예약인원에 따라 참여가 불가할 수 있음 . \n\n* 해설 예약 확정 및 해설사 배정 시 문자메시지로 안내 \n\n■ 신청대상 : 제한 없음 ( 단 , 초등 6 학년까지 보호자 동반 필수 ) \n\n■ 신청인원 : 20 명 이내 \n\n■ 문의연락 : 송파구청 관광진흥과 ☎ 02-2147-2110 \n\n4. 주의사항\n※ 해설 7일 전까지 신청자가 2인 미만일 경우 해설이 취소될 수 있습니다. (취소될 경우 문자메시지로 안내)\n\n※ 해설프로그램 시작 시간보다 10 분 이상 늦게 도착 시 해설 참여 불가합니다 . 원활한 진행을 위해 시간 엄수 바랍니다 . \n\n※ 해설 진행 시 발생하는 안전사고에 대한 책임은 탐방객에게 있습니다 . \n\n※ 미세먼지경보와 호우경보 발령 시 해설프로그램 운영은 취소됩니다 . \n\n※ 사전취소 없이 당일 노쇼 시 향후 예약이 제한될 수 있습니다."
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
        "receptionEndAt": "2026-12-31T00:02:00",
        "useStartAt": "2024-06-07T00:00:00",
        "useEndAt": "2026-12-31T00:00:00",
        "serviceUrl": "https://yeyak.seoul.go.kr/web/reservation/selectReservView.do?rsv_svc_id=S240607144250707220",
        "imageUrl": "https://yeyak.seoul.go.kr/web/common/file/FileDown.do?file_id=1717739761181BC7P6ULR2ZSUU3849W9623RZI",
        "telephone": "02-2147-2110",
        "detailText": "1. 공공시설 예약서비스 이용시 필수 준수사항\n모든 서비스의 이용은 담당 기관의 규정에 따릅니다. 각 시설의 규정 및 허가조건을 반드시 준수하여야 합니다.\n각 관리기관의 시설물과 부대시설을 이용함에 있어 담당자들과 협의 후 사용합니다.\n각 관리기관의 사고 발생시 서울시청에서는 어떠한 책임도 지지않습니다.\n시설이용료 납부는 각 관리기관에서 규정에 준 합니다.\n본 사이트와 각 관리기관의 규정을 위반할시에는 시설이용 취소 및 시설이용 불허의 조치를 취할 수 있습니다.\n접수시간을 기준으로 브라우저에서 새로고침을 하면 변경된 정보를 볼 수 있습니다.\n2. 시설예약\n비회원일 경우에는 실명 확인을 통하여 사용하실 수 있으며 서울시 통합 회원에 가입 하시게 되면 서울시에서 제공하는 다양하고 많은 혜택을 받으실 수 있습니다.\n3. 상세내용\n\n송파문화관광 해설 ( 풍납동토성길 ) \n\n■ 운영코스 : 풍납동토성길 ( 거리 2.6km) \n\n- 만남 장소 : 풍납 근린공원 빨간 풍차 앞 ( 천호역 10 번 출구에서 직진 50m) \n\n- 주요 코스 : 풍납 근린공원 &rarr; 풍납시장 &rarr; 경당 역사공원 &rarr; 풍납 백제문화공원 &rarr; 풍납동토성 동성벽 &rarr; 백제 우물 &rarr; 동성벽공원 \n\n- 소요 시간 : 2 시간 내외 \n\n※ 코스 세부 일정은 사정에 따라 변경될 수 있습니다 . \n\n■ 운영일시 : 월요일 ~ 일요일 10 시 , 15 시 ( 해설 시간은 해설사와 협의 시 변경 가능 )\n\n※ 12월 7일(월)은 송파문화해설사 정기회의로 해설을 쉽니다. \n\n■ 예약 방법 : 일주일 전 온라인 예약 ( 서울시공공서비스예약 홈페이지 ) \n\n* 해설 10 인 미만 예약 시 다른 참가자와 함께 해설프로그램을 진행할 수 있으며 , 예약 없이 당일 현장 참여시 예약인원에 따라 참여가 불가할 수 있음 . \n\n* 해설 예약 확정 및 해설사 배정 시 문자메시지로 안내 \n\n■ 신청대상 : 제한 없음 ( 단 , 초등 6 학년까지 보호자 동반 필수 ) \n\n■ 신청인원 : 20 명 이내 \n\n■ 문의연락 : 송파구청 관광진흥과 ☎ 02-2147-2110 \n\n4. 주의사항\n※ 해설 7일 전까지 신청자가 2인 미만일 경우 해설이 취소될 수 있습니다. (취소될 경우 문자메시지로 안내) \n\n※ 해설프로그램 시작 시각보다 10 분 이상 늦게 도착 시 해설 참여 불가합니다 . 원활한 진행을 위해 시간 엄수 바랍니다 . \n\n※ 해설 진행 시 발생하는 안전사고에 대한 책임은 탐방객에게 있습니다 . \n\n※ 미세먼지경보와 호우경보 발령 시 해설프로그램 운영은 취소됩니다 . \n\n※ 사전취소 없이 당일 노쇼 시 향후 예약이 제한될 수 있습니다."
      },
      {
        "serviceId": "S240613105142565240",
        "title": "송파문화관광 해설(야간해설)",
        "originalCategory": "역사",
        "category": "historyCulture",
        "statusText": "예약마감",
        "paidType": "무료",
        "targetText": "제한없음(초등6학년까지 보호자 동반 필수)",
        "audienceTags": [
          "children",
          "family"
        ],
        "receptionStartAt": "2025-01-31T00:00:00",
        "receptionEndAt": "2026-12-31T00:00:00",
        "useStartAt": "2025-01-01T00:00:00",
        "useEndAt": "2026-12-31T00:00:00",
        "serviceUrl": "https://yeyak.seoul.go.kr/web/reservation/selectReservView.do?rsv_svc_id=S240613105142565240",
        "imageUrl": "https://yeyak.seoul.go.kr/web/common/file/FileDown.do?file_id=1718252959164IGEJ0WU0KG9AN69QPLD5H4EVS",
        "telephone": "02-2147-2110",
        "detailText": "1. 공공시설 예약서비스 이용시 필수 준수사항\n모든 서비스의 이용은 담당 기관의 규정에 따릅니다. 각 시설의 규정 및 허가조건을 반드시 준수하여야 합니다.\n각 관리기관의 시설물과 부대시설을 이용함에 있어 담당자들과 협의 후 사용합니다.\n각 관리기관의 사고 발생시 서울시청에서는 어떠한 책임도 지지않습니다.\n시설이용료 납부는 각 관리기관에서 규정에 준 합니다.\n본 사이트와 각 관리기관의 규정을 위반할시에는 시설이용 취소 및 시설이용 불허의 조치를 취할 수 있습니다.\n접수시간을 기준으로 브라우저에서 새로고침을 하면 변경된 정보를 볼 수 있습니다.\n2. 시설예약\n비회원일 경우에는 실명 확인을 통하여 사용하실 수 있으며 서울시 통합 회원에 가입 하시게 되면 서울시에서 제공하는 다양하고 많은 혜택을 받으실 수 있습니다.\n3. 상세내용\n\n송파문화관광 해설 (야간해설) \n\n■ 야간 해설 \n\n- 운영기간 : 2025 년 3 월 ~10 월 \n\n- 운영일시 : 금 &middot; 토요일 18시 \n\n* 일몰시간 단축으로 3 월 &middot;10 월은 17 시 운영\n\n* 한성백제박물관 토요일(야간) 미개관으로 한성백제박물관길은 금요일에만 운영 \n\n■ 운영코스 : 풍납동토성길 , 몽촌토성길 , 석촌동고분군길 ( 코스별 2 시간 내외 소요) \n\n❶ 풍납동토성길 ( 거리 2.6km) \n\n- 만남 장소 : 풍납 근린공원 빨간 풍차 앞 ( 천호역 10 번 출구에서 직진 50m) \n\n- 주요 코스 : 풍납 근린공원 &rarr; 풍납시장 &rarr; 경당 역사공원 &rarr; 풍납 백제문화공원 &rarr; 풍납동토성 동성벽 &rarr; 백제 우물 &rarr; 동성벽공원 \n\n❷ 몽촌토성길 ( 거리 1 .7km) \n\n- 만남 장소 : 세계 평화의 문 아래 평화의 성화 앞 \n\n- 주요 코스 : [ 방이맛골 ] &rarr; 평화의 문 &rarr; 곰말다리 &rarr; 망월봉 &rarr; 발굴 현장 ( 외부 관람 ) &rarr; 백제집자리전시관 \n\n❸ 석촌동고분군길 ( 거리 2km) \n\n- 만남 장소 : 잠실역 11 번 출구 앞 \n\n- 주요 코스 : 롯데월드몰 외부광장 &rarr; 삼전도비 &rarr; The Sphere &rarr; 석촌호수 카페거리 &rarr; 왕명석 / 기마상 &rarr; 석촌동 고분군 &rarr; [ 송파책박물관 ] &rarr; [ 석촌시장 ] \n\n※ 한성백제박물관길은 박물관 리뉴얼 공사가 완료되는 2027년 1월에 재개합니다. 공사 기간은 변동될 수 있으며 필요시 업데이트 됩니다.\n\n※ 백제집자리전시관은 2027 년 7 월까지 임시 휴관으로 내부 관람은 불가하며 , 백제집자리전시관에 도착하여 해설을 마칩니다 . \n\n※ [ 방이맛골 ], [ 송파책박물관 ], [ 석촌시장 ] 은 해설사의 안내 해설로 갈음합니다 . \n\n※ 코스 세부 일정은 사정에 따라 변경될 수 있습니다 . \n\n■ 예약 방법 : 일주일 전까지 온라인 예약 ( 서울시공공서비스예약 홈페이지 ) \n\n* 10 인 미만 예약 시 다른 참가자와 함께 해설프로그램을 진행할 수 있으며 , 예약 없이 당일 현장 참여시 예약인원에 따라 참여가 불가할 수 있음 . \n\n* 예약 확정 및 해설사 배정 시 문자메시지로 안내 . \n\n■ 신청대상 : 제한 없음 ( 단 , 초등 6 학년까지 보호자 동반 필수 ) \n\n■ 신청 인원 : 20 명 이내 ( 해설사 1 명당 참가자 최대 10 명까지 해설 가능 ) \n\n■ 문의 연락 : 송파구청 관광진흥과 ☎ 02-2147-2110 \n\n4. 주의사항\n※ 해설 7일 전까지 신청자가 3인 미만일 경우 해설이 취소될 수 있습니다. (취소될 경우 문자메시지로 안내)\n\n※ 해설프로그램 시작 시각보다 10분 이상 늦게…"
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
        "receptionEndAt": "2027-01-07T00:02:00",
        "useStartAt": "2026-09-01T00:00:00",
        "useEndAt": "2027-01-07T00:00:00",
        "serviceUrl": "https://yeyak.seoul.go.kr/web/reservation/selectReservView.do?rsv_svc_id=S260424135839671424",
        "imageUrl": "https://yeyak.seoul.go.kr/web/common/file/FileDown.do?file_id=1787189269220RXZUL21L2U3UEIW1V7CJNPRFU",
        "telephone": "02-2147-2110",
        "detailText": "1. 공공시설 예약서비스 이용시 필수 준수사항\n모든 서비스의 이용은 담당 기관의 규정에 따릅니다. 각 시설의 규정 및 허가조건을 반드시 준수하여야 합니다.\n각 관리기관의 시설물과 부대시설을 이용함에 있어 담당자들과 협의 후 사용합니다.\n각 관리기관의 사고 발생시 서울시청에서는 어떠한 책임도 지지않습니다.\n시설이용료 납부는 각 관리기관에서 규정에 준 합니다.\n본 사이트와 각 관리기관의 규정을 위반할시에는 시설이용 취소 및 시설이용 불허의 조치를 취할 수 있습니다.\n접수시간을 기준으로 브라우저에서 새로고침을 하면 변경된 정보를 볼 수 있습니다.\n2. 시설예약\n비회원일 경우에는 실명 확인을 통하여 사용하실 수 있으며 서울시 통합 회원에 가입 하시게 되면 서울시에서 제공하는 다양하고 많은 혜택을 받으실 수 있습니다.\n3. 상세내용\n\n송파문화관광 해설 ( 올림픽산책길) \n\n■ 운영코스: 올림픽산책길(거리 2km)\n\n- 만남 장소: 한성백제박물관 앞 \n\n- 주요 코스: 한성백제박물관 외관 &rarr; 대화조각상 &rarr; 김구묘역 &rarr; 정이품송장자목 &rarr; 88서울올림픽 조각상 &rarr; 엄지손가락 조각상 &rarr; 올림픽공원역 \n\n- 소요 시간: 2시간 내외\n\n※ 코스 세부 일정은 사정에 따라 변경될 수 있습니다.\n\n■ 운영일시: 월요일 ~ 일요일 10시, 15시 (해설 시간은 해설사와 협의 시 변경 가능)\n\n※ 12월 7일(월)은 송파문화해설사 정기회의로 해설을 쉽니다. \n\n■ 예약 방법: 일주일 전 온라인 예약 (서울시공공서비스예약 홈페이지)\n\n* 해설 10인 미만 예약 시 다른 참가자와 함께 해설프로그램을 진행할 수 있으며, 예약 없이 당일 현장 참여시 예약인원에 따라 참여가 불가할 수 있음.\n\n* 해설 예약 확정 및 해설사 배정 시 문자메시지로 안내\n\n■ 신청대상: 제한 없음 (단, 초등 6학년까지 보호자 동반 필수)\n\n■ 신청인원: 20명 이내\n\n■ 문의연락: 송파구청 관광진흥과 ☎02-2147-2110 \n\n4. 주의사항\n※ 해설 7일 전까지 신청자가 2인 미만일 경우 해설이 취소될 수 있습니다. (취소될 경우 문자메시지로 안내)\n\n※ 해설프로그램 시작 시각보다 10분 이상 늦게 도착 시 해설 참여 불가합니다. 원활한 진행을 위해 시간 엄수 바랍니다.\n\n※ 해설 진행 시 발생하는 안전사고에 대한 책임은 탐방객에게 있습니다.\n\n※ 미세먼지경보와 호우경보 발령 시 해설프로그램 운영은 취소됩니다.\n\n※ 사전취소 없이 당일 노쇼 시 향후 예약이 제한될 수 있습니다."
      }
    ]
  },
  {
    "id": "seoul-education-e0fa5325",
    "name": "잠실한강공원 사각사각플레이스",
    "fullPlaceName": "잠실한강공원 사각사각플레이스",
    "operationScope": "insideSeoul",
    "district": "송파구",
    "locationLabel": "서울 송파구",
    "primaryCategory": "craftMaking",
    "categoryNames": [
      "craftMaking"
    ],
    "originalCategoryNames": [
      "공예/취미"
    ],
    "longitude": 127.0820031875914,
    "latitude": 37.517682137569366,
    "imageUrl": "https://yeyak.seoul.go.kr/web/common/file/FileDown.do?file_id=179346543406645SZBCERP8OCTX3HL2KQZJULT",
    "officialUrl": "https://yeyak.seoul.go.kr/web/reservation/selectReservView.do?rsv_svc_id=S261101014918698920",
    "programCount": 2,
    "programs": [
      {
        "serviceId": "S261101014918698920",
        "title": "11월 전통공예체험 : 자개 소품 만들기 원데이클래스",
        "originalCategory": "공예/취미",
        "category": "craftMaking",
        "statusText": "접수중",
        "paidType": "유료",
        "targetText": "성인, 어린이, 청소년",
        "audienceTags": [
          "children",
          "teen",
          "adult"
        ],
        "receptionStartAt": "2026-11-29T19:00:00",
        "receptionEndAt": "2026-12-31T00:00:00",
        "useStartAt": "2026-11-01T00:00:00",
        "useEndAt": "2026-12-31T00:00:00",
        "serviceUrl": "https://yeyak.seoul.go.kr/web/reservation/selectReservView.do?rsv_svc_id=S261101014918698920",
        "imageUrl": "https://yeyak.seoul.go.kr/web/common/file/FileDown.do?file_id=179346543406645SZBCERP8OCTX3HL2KQZJULT",
        "telephone": "",
        "detailText": "1. 공공시설 예약서비스 이용시 필수 준수사항\n모든 서비스의 이용은 담당 기관의 규정에 따릅니다. 각 시설의 규정 및 허가조건을 반드시 준수하여야 합니다.\n각 관리기관의 시설물과 부대시설을 이용함에 있어 담당자들과 협의 후 사용합니다.\n각 관리기관의 사고 발생시 서울시청에서는 어떠한 책임도 지지않습니다.\n시설이용료 납부는 각 관리기관에서 규정에 준 합니다.\n본 사이트와 각 관리기관의 규정을 위반할시에는 시설이용 취소 및 시설이용 불허의 조치를 취할 수 있습니다.\n접수시간을 기준으로 브라우저에서 새로고침을 하면 변경된 정보를 볼 수 있습니다.\n2. 시설예약\n비회원일 경우에는 실명 확인을 통하여 사용하실 수 있으며 서울시 통합 회원에 가입 하시게 되면 서울시에서 제공하는 다양하고 많은 혜택을 받으실 수 있습니다.\n3. 상세내용\n\n4. 주의사항\n[예약 안내] \n\n재료 준비와 원활한 수업 진행을 위해\n\n선입금으로 운영됩니다.\n\n예약금 입금 확인 후 예약이 최종 확정 되오니\n\n신청 당일 체험비를 입금해주세요. \n\n입금시에는 이용자명으로 입금을 부탁드립니다. \n\n미입금 상태가 지속될 경우 예약이 취소되며,\n\n이후 클래스 이용이 제한될 수 있습니다.\n\n[취소 및 환불 안내] \n\n해당 체험은 이용일 2일 전까지 취소가 가능합니다.\n\n수강생분의 시간에 맞춰 미리 재료를 준비하기 때문에\n\n전날 및 당일 취소, 노쇼 등은 환불되지 않습니다.\n\n서로의 소중한 시간을 위해 신중한 예약 부탁드립니다.\n\n[사진 촬영 안내] \n\n홍보를 위해 수업 중 사진 촬영이 진행될 수 있습니다.\n\n촬영된 이미지는 SNS 및 홍보 자료로 활용됩니다.\n\n사진 촬영을 원하지 않는 경우 사전에 말씀해 주시면\n\n제외해드립니다.\n\n[재료 관련 안내] \n\n자개와 프레임 등은 수시로 변경됩니다. \n\n체험 시 제공되는 자개 조각은 당일 작품 완성을 위해 지급되는 재료입니다.\n\n체험판에 부착된 자개 외에 잔여 재료의 개인 소장 및 외부 반출은 불가합니다.\n\n지속적이고 퀄리티 높은 클래스 운영을 위해 반드시 지켜주시길 부탁드립니다!"
      },
      {
        "serviceId": "S261130124919268264",
        "title": "전통공예체험 : 미니어처 자개 소반 만들기",
        "originalCategory": "공예/취미",
        "category": "craftMaking",
        "statusText": "접수중",
        "paidType": "유료",
        "targetText": "성인, 어린이, 청소년",
        "audienceTags": [
          "all",
          "children",
          "teen",
          "adult"
        ],
        "receptionStartAt": "2026-11-30T00:00:00",
        "receptionEndAt": "2026-12-31T00:00:00",
        "useStartAt": "2026-11-30T00:00:00",
        "useEndAt": "2026-12-31T00:00:00",
        "serviceUrl": "https://yeyak.seoul.go.kr/web/reservation/selectReservView.do?rsv_svc_id=S261130124919268264",
        "imageUrl": "https://yeyak.seoul.go.kr/web/common/file/FileDown.do?file_id=1796011987239ZPIIF8ZY101Z4F4OTEYYYY2IQ",
        "telephone": "",
        "detailText": "1. 공공시설 예약서비스 이용시 필수 준수사항\n모든 서비스의 이용은 담당 기관의 규정에 따릅니다. 각 시설의 규정 및 허가조건을 반드시 준수하여야 합니다.\n각 관리기관의 시설물과 부대시설을 이용함에 있어 담당자들과 협의 후 사용합니다.\n각 관리기관의 사고 발생시 서울시청에서는 어떠한 책임도 지지않습니다.\n시설이용료 납부는 각 관리기관에서 규정에 준 합니다.\n본 사이트와 각 관리기관의 규정을 위반할시에는 시설이용 취소 및 시설이용 불허의 조치를 취할 수 있습니다.\n접수시간을 기준으로 브라우저에서 새로고침을 하면 변경된 정보를 볼 수 있습니다.\n2. 시설예약\n비회원일 경우에는 실명 확인을 통하여 사용하실 수 있으며 서울시 통합 회원에 가입 하시게 되면 서울시에서 제공하는 다양하고 많은 혜택을 받으실 수 있습니다.\n3. 상세내용\n\n잠실한강공원 사각사각플레이스\n\n\"미니어처 자개 소반 만들기\" 전통 공예 체험 \n\n- 체험 내용 - \n\n천연 자개를 활용하여 미니어처 소반을 만드는\n\n체험형 원데이클래스입니다.\n\n국가유산수리기능자와 함께 하는 특별한 클래스로\n\n책상이나 선반 위에 작은 한국의 멋을 더해보세요! \n\n< 중사이즈 이미지 참고 7.7cm 내외>\n\n- 체험 대상 - \n\n초보자를 대상으로 진행하는 체험형 프로그램입니다.\n\n누구나 쉽고 재밌게 자개 공예를 체험하실 수 있습니다.\n\n- 체험 비용 - \n\n소: 25,000 원 (재료비 포함)\n\n중: 30,000 원 (재료비 포함) \n\n예약금 입금 확인 후 최종 예약이 확정됩니다.\n\n(신청자명과 입금자명을 동일하게 기재해주세요)\n\n- 체험 시간 - \n\n코팅까지 1시간~1시간 30분 내외 소요\n\n개인 작업 속도에 따라 차이가 있습니다.\n\n✅ 확인 사항 ✅ \n\n해당 프로그램의 소반 사이즈는\n\n인테리어용 미니어처 오브제입니다.\n\n소사이즈: 5.5 cm 내외\n\n중사이즈: 7.7cm 내외\n\n- 자개의 구성 및 디자인은 변경될 수 있습니다.\n\n- 자개의 특성상 색상과 무늬는 모두 다르게 표현됩니다.\n\n- 완성작은 개인의 작업방식에 따라 달라질 수 있습니다.\n\n- 기본 체험 외에 작품을 추가로 더 제작을 원하실 경우\n\n현장 상황에 따라 추가비용 지불 후 제작이 가능합니다. \n\n🚩 장소 안내 🚩 \n\n서울 송파구 한가람로 65 잠실한강공원 내\n\n사각사각 플레이스\n\n(잠실새내역 도보 15분) \n\n📞 문의 전화 📞 \n\n*** \n\n4. 주의사항\n[완성품 사이즈 안내] \n\n해당 프로그램의 소반은 미니어처 오브제입니다.\n\n중: 약 5.5 cm 내외\n\n중: 약 7.7 cm 내외\n\n[예약 안내] \n\n원활한 수업 진행과 재료 준비를 위해 선입금으로 운영됩니다.\n\n예약금 입금 확인 후 예약이 최종 확정 됩니다.\n\n미입금 상태가 지속될 경우\n\n참여 의사가 없는 것으로 간주하여\n\n예약이 자동 취소될 수 있으며,\n\n반복 시 이후 클래스 이용이 제한될 수 있습니다.\n\n[취소 및 환불 안내] \n\n해당 체험은 이용일 2일 전까지 취소가 가능합니다.\n\n클래스 특성상 수강생분의 시간에 맞춰\n\n미리 모든 재료를 다듬고 준비하기 때문에\n\n전날/당일 취소, 노쇼 등은 예약금이 환불되지 않습니다.\n\n서로의 소중한 시간을 위해 신중한 예약 부탁드립니다.\n\n[사진 촬영 안내] \n\n체험 현장의 기록 및 홍보를 위해 수업 중 사진 촬영이 진행될 수 있습니다.\n\n촬영된 이미지는 추후 SNS 및 홍보 자료로 활용됩니다.\n\n사진 촬영을 원하지 않는 경우 사전에 말씀해 주시면 제외해드립니다.\n\n[재료 지참 불가 안내] \n\n체험 시 제공되는 자개 조각은 당일 작품 완성을 위해 지급되는 재료입니다.\n\n체험판에 부착된 자개 외에 잔여 재료의 개인 소장 및 외부 반출은 불가합니다.\n\n지속적이고…"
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
      "craftMaking",
      "scienceDigital"
    ],
    "originalCategoryNames": [
      "역사"
    ],
    "longitude": 127.12080002579839,
    "latitude": 37.51542719175843,
    "imageUrl": "https://yeyak.seoul.go.kr/web/common/file/FileDown.do?file_id=17926519834257UW1KU0VYW10W5RZX487RR9GH",
    "officialUrl": "https://yeyak.seoul.go.kr/web/reservation/selectReservView.do?rsv_svc_id=S260801130033084929",
    "programCount": 4,
    "programs": [
      {
        "serviceId": "S261109140548424901",
        "title": "[한성백제박물관] 특별전 연계 교육 <기록으로 보는 우리 가족 이야기>",
        "originalCategory": "역사",
        "category": "craftMaking",
        "statusText": "접수중",
        "paidType": "무료",
        "targetText": "가족(직계가족만 참여 가능)",
        "audienceTags": [
          "children",
          "family"
        ],
        "receptionStartAt": "2026-11-16T10:00:00",
        "receptionEndAt": "2026-12-10T10:00:00",
        "useStartAt": "2026-11-16T00:00:00",
        "useEndAt": "2026-12-11T00:00:00",
        "serviceUrl": "https://yeyak.seoul.go.kr/web/reservation/selectReservView.do?rsv_svc_id=S261109140548424901",
        "imageUrl": "https://yeyak.seoul.go.kr/web/common/file/FileDown.do?file_id=1794381463860TMHEBWB2SN8X6RW58V9SLLKBD",
        "telephone": "02-2152- 5836, 5853, 5837",
        "detailText": "1. 공공시설 예약서비스 이용시 필수 준수사항\n모든 서비스의 이용은 담당 기관의 규정에 따릅니다. 각 시설의 규정 및 허가조건을 반드시 준수하여야 합니다.\n각 관리기관의 시설물과 부대시설을 이용함에 있어 담당자들과 협의 후 사용합니다.\n각 관리기관의 사고 발생시 서울시청에서는 어떠한 책임도 지지않습니다.\n시설이용료 납부는 각 관리기관에서 규정에 준 합니다.\n본 사이트와 각 관리기관의 규정을 위반할시에는 시설이용 취소 및 시설이용 불허의 조치를 취할 수 있습니다.\n접수시간을 기준으로 브라우저에서 새로고침을 하면 변경된 정보를 볼 수 있습니다.\n2. 시설예약\n비회원일 경우에는 실명 확인을 통하여 사용하실 수 있으며 서울시 통합 회원에 가입 하시게 되면 서울시에서 제공하는 다양하고 많은 혜택을 받으실 수 있습니다.\n3. 상세내용\n한성백제박물관 재개관 특별 전 <삼국사기&middot;삼국유사, 백제를 기록하다> 연계 교육프로그램 \n\n기록으로 보는 우리 가족 이야기 \n\n한국 고대사의 국내 유일한 사료이자 국보로 지정된 '삼국사기' 와 '삼국유사' 를 쉽고 재미있게 알아갈 수 있는\n\n특별한 프로그램에 여러분을 초대합니다. \n\n이 프로그램은 초등학생 자녀 동반 가족 을 대상으로 평일 야간 에만 운영합니다.\n\n김부식으로 대표되는 T형 사관과 일연으로 대표되는 F형 사관이 되어 전시실을 탐구하고, \n\n가족이 협동하여 우리 가족만의 특별한 기록을 담은 새해 달력도 만들어 봐요! \n\n❚ 교육 개요 \n\n○ 운영기간 : 2026년 12월 1일(화)~12월 11일(금) \n\n○ 교육시간: 매주 화~금요일 오후 18 :30 ~ 20:30 (총 120분) \n\n※ 금요일은 1회차_15:30~17:30, 2회차_18:30~20:30, 1일 2회 운영 \n\n○ 교육장소: 한성백제박물관 지하2층 교육실1&middot;2 \n\n○ 교육대상: 초등학생 자녀 동반 가족\n\n○ 참가비용: 무료 \n\n❚ 교육 내용 및 순서 \n\n시간 \n순서 \n내용 \n장소 \n\n05 분 \n도입 \n․ 강사 소개 및 진행 순서 안내 \n교육실 \n\n20 분 \n시청각 교육 \n․ 백제의 역사를 기록한 책은 무엇이 있을까? \n\n․ 하나의 사건이 다르게 기록된 이유는 무엇일까? \n\n30 분 \n전시실 활동 \n․ 두 사관의 시선으로 전시실 탐색하기 \n기획전시실 \n\n60 분 \n체험 활동 \n․ 우리 가족만의 특별한 기록을 담은 새해 달력 만들기 \n교육실 \n\n05 분 \n마무리 \n․ 소감 나누기 및 만족도 설문 조사 \n\n※ 전 회차의 내용은 동일하며, 중복신청이 불가합니다. \n\n❚ 참가 신청 \n\n○ 신청방법: 서울시 공공서비스예약 로그인 후, 선착순 접수 \n\n○ 신청기간: 2026. 11. 16.(월) 10:00 ~ 정원 마감 시 \n\n○ 필수제출: 교육 1일 전 13:00까지 구글 폼을 통한 가족사진 2장 제출 ( https://forms.gle/MWZUoRv2jmHfcRbE9 ) \n\n○ 문의 : 02-2152-5837, 5853, 5836 교육홍보과 \n\n❚ 참고 사진 \n\n※ 위 이미지는 체험 활동의 이해를 돕기 위해 생성형 AI로 제작한 이미지입 니다. \n\n4. 주의사항\n\n○ 본 교육은 매회 동일한 내용이므로 날짜와 시간을 확인한 후 1회만 신청 하셔야 합니다. (금요일 1,2회차 교육 내용 동일) \n\n○ 본 교육은 초등학생과 1명 이상의 보호자 (직계가족만 가능)가 함께 참석해야 합니다. (미취학 자녀는 대표 교육생으로 등록 불가, 친구나 친척도 함께 참여 불가) \n\n○ 한 가족이 1개의 팀으로 신청해야 합니다. (분할 신청 불가/ 다른 사람에게 교육 양도 불가) \n\n○ 불가피하게 동반한 미취학 아동이 수업에 지장을 줄 경우, 원활한 교육 진행을 위해 수업에…"
      },
      {
        "serviceId": "S260801130033084929",
        "title": "[한성백제박물관] 초등 4~6학년 단체 대면 교육 <서울 쏙! 백제 콕!>(목ㆍ금)",
        "originalCategory": "역사",
        "category": "craftMaking",
        "statusText": "접수종료",
        "paidType": "무료",
        "targetText": "초등학생(4-6학년 학급(반별신청), 돌봄단체)",
        "audienceTags": [
          "children"
        ],
        "receptionStartAt": "2026-08-25T10:00:00",
        "receptionEndAt": "2026-12-03T00:00:00",
        "useStartAt": "2026-08-18T00:00:00",
        "useEndAt": "2026-12-11T00:00:00",
        "serviceUrl": "https://yeyak.seoul.go.kr/web/reservation/selectReservView.do?rsv_svc_id=S260801130033084929",
        "imageUrl": "https://yeyak.seoul.go.kr/web/common/file/FileDown.do?file_id=17926519834257UW1KU0VYW10W5RZX487RR9GH",
        "telephone": "02-2152-5838, 5839",
        "detailText": "1. 공공시설 예약서비스 이용시 필수 준수사항\n모든 서비스의 이용은 담당 기관의 규정에 따릅니다. 각 시설의 규정 및 허가조건을 반드시 준수하여야 합니다.\n각 관리기관의 시설물과 부대시설을 이용함에 있어 담당자들과 협의 후 사용합니다.\n각 관리기관의 사고 발생시 서울시청에서는 어떠한 책임도 지지않습니다.\n시설이용료 납부는 각 관리기관에서 규정에 준 합니다.\n본 사이트와 각 관리기관의 규정을 위반할시에는 시설이용 취소 및 시설이용 불허의 조치를 취할 수 있습니다.\n접수시간을 기준으로 브라우저에서 새로고침을 하면 변경된 정보를 볼 수 있습니다.\n2. 시설예약\n비회원일 경우에는 실명 확인을 통하여 사용하실 수 있으며 서울시 통합 회원에 가입 하시게 되면 서울시에서 제공하는 다양하고 많은 혜택을 받으실 수 있습니다.\n3. 상세내용\n한성백제박물관 2026년 하반기 역사체험교실(목 ㆍ 금) \n\n초등 4~6학년 학급 대면교육(현장교육) \n\n서울 쏙! 백제 콕! 서울 속으로 쏙! 백제를 콕콕 알아가는 시간 \n\n참여 학급 모집 \n\n한성백제박물관은 대면 현장 교 육 < 서울 쏙! 백제 콕! >을 아래와 같이 운영합니다 . \n\n본 교육은 초등학교 4~6학년 단체를 대상으로 한 박물관 교육입니다.\n\n서울에서 시작된 백제의 탄생과 성장을 박물관 유물을 통해 따라가며 백제 역사를 살펴보는 수업으로, 고대의 역사와 문화 체험에 관심 있는 선생님들의 많은 참여 부탁드립니다 . \n\n❚ 교육 개요 \n\n○ 교육이름: <서울 쏙! 백제 콕!> \n○ 교육내용 : 초등 사회 교과와 연계하여, 서울을 배경으로 고대국가 백제의 성장과 문화를 놀이와 함께 배우는 체험형 현장 교육 프로그램\n\n○ 교육방법: 박물관 현장 수업 \n\n○ 운영기간 : 2026년 9월 17일(목)~12월 11일(금) 매주 목 ㆍ 금요일\n\n※ 공휴일 및 박물관 행사 일정에 따라 일부 회차가 제외될 수 있습니다. (세부 일정은 신청 페이지 참고) \n\n○ 교육시간: 9:30 ~ 11:30 (총 120분) \n\n○ 교육대상: 초등 4-6 학년 학급 및 교육기관 단체(1일 1단체) \n\n○ 참가비용: 무료\n\n○ 교통편 : 33인승 박물관 버스 제공 \n\n○ 진행순서 \n\n시간 \n순서 \n내용 \n장소 \n\n15 분 \n시청각 수업 \n․ 강사 소개 및 진행 순서 안내 \n\n․ 백제의 건국과 성장 과정 \n\n- 서울이란 공간 중심으로 백제의 고대국가 발전 과정 이해 \n교육실 \n\n20 분 \n야외 활동 \n․ 옥상정원에서 몽촌토성 유적 관찰하고 미션 해결 \n옥상정원 \n\n50 분 \n게임식 참여 활동 \n․ 고대국가로서 백제를 완성하는 팀 게임 \n\n- 팀원이 협동하여 문제를 해결하며 단계별로 백제의 사회, 경제, 문화를 학습 \n교육실 \n\n35 분 \n만들기 활동 \n․ 박물관 소장유물을 디자인으로 나만의 텀블러 에코백 꾸미기 \n\n․ 교육 마무리 및 만족도 조사 \n\n❚ 참가 신청 \n\n○ 신청방법: 서울시 공공서비스예약 로그인 후, 선착순 접수 \n\n○ 신청기간: 2026. 8. 25.(화) 10:00 ~ 정원 마감 시 까지 \n\n○ 취소기간: 교육일 14일 전 \n\n○ 문의 : 02-2152-5838, 5839 교육홍보과 \n\n❚ 신청 후 , 교육 절차 \n\n① 카카오톡 접수 완료 문자 확인 \n\n② 담당자와 버스 탑승인원, 시간, 위치 협의 (유선 또는 이메일)\n\n③ 이름표 제작용 학생 명단 이메일 송부 \n\n④ 교육 당일 약속된 장소와 시간에 버스 탑승하여 안전하게 박물관 도착 \n\n⑤ 수업 후 학교로 안전하게 돌아가기 \n\n4. 주의사항\n다음 항목 모두 꼭 읽어주세요!!! \n\n① 박물관에 방문해서 수업을 받는 현장 수 업 (2시간) 입니다.\n\n② 날짜에 표시된 숫자는 신청수/모집수 이며, 초…"
      },
      {
        "serviceId": "S260806101937603574",
        "title": "[한성백제박물관] 초등 4~6학년 단체 비대면 교육 <서울 쏙! 백제 콕!>(목ㆍ금)",
        "originalCategory": "역사",
        "category": "scienceDigital",
        "statusText": "접수종료",
        "paidType": "무료",
        "targetText": "초등학생(4-6학년 학급(반별신청), 돌봄단체)",
        "audienceTags": [
          "children"
        ],
        "receptionStartAt": "2026-08-25T10:00:00",
        "receptionEndAt": "2026-12-03T00:00:00",
        "useStartAt": "2026-08-18T00:00:00",
        "useEndAt": "2026-12-11T00:00:00",
        "serviceUrl": "https://yeyak.seoul.go.kr/web/reservation/selectReservView.do?rsv_svc_id=S260806101937603574",
        "imageUrl": "https://yeyak.seoul.go.kr/web/common/file/FileDown.do?file_id=1792651020521055YKUS3GQ90SXSJYAUJ3XC35",
        "telephone": "02-2152-5838, 5839",
        "detailText": "1. 공공시설 예약서비스 이용시 필수 준수사항\n모든 서비스의 이용은 담당 기관의 규정에 따릅니다. 각 시설의 규정 및 허가조건을 반드시 준수하여야 합니다.\n각 관리기관의 시설물과 부대시설을 이용함에 있어 담당자들과 협의 후 사용합니다.\n각 관리기관의 사고 발생시 서울시청에서는 어떠한 책임도 지지않습니다.\n시설이용료 납부는 각 관리기관에서 규정에 준 합니다.\n본 사이트와 각 관리기관의 규정을 위반할시에는 시설이용 취소 및 시설이용 불허의 조치를 취할 수 있습니다.\n접수시간을 기준으로 브라우저에서 새로고침을 하면 변경된 정보를 볼 수 있습니다.\n2. 시설예약\n비회원일 경우에는 실명 확인을 통하여 사용하실 수 있으며 서울시 통합 회원에 가입 하시게 되면 서울시에서 제공하는 다양하고 많은 혜택을 받으실 수 있습니다.\n3. 상세내용\n한성백제박물관 2026년 하반기 역사체험교실(목 ㆍ 금) \n\n초등 4~6학년 학급 비 대면교육(원격교육) \n\n서울 쏙! 백제 콕! 서울 속으로 쏙! 백제를 콕콕 알아가는 시간 \n\n참여 학급 모집 \n\n한성백제박물관은 실시간 원격 교육 < 서울 쏙! 백제 콕! >을 아래와 같이 운영합니다 . \n\n본 교육은 전국의 초등학교 4~6학년 단체를 대상으로 한 박물관 교육입니다.\n\n서울에서 시작된 백제의 탄생과 성장을 박물관 유물을 통해 따라가며 백제 역사를 살펴보는 수업으로, 고대의 역사와 문화 체험에 관심 있는 선생님들의 많은 참여 부탁드립니다 . \n\n❚ 교육 개요 \n\n○ 교육이름: <서울 쏙! 백제 콕!> \n○ 교육내용 : 초등 사회 교과와 연계하여, 서울을 배경으로 한 고대국가 백제의 성장과 문화를 놀이를 통해 배우는 비대면 교육 프로그램\n\n○ 교육방법: 줌( ZOOM)을 통한 실시간 원 격수업 \n\n○ 운영기간 : 2026년 9월 10일(목)~12월 11일(금) 매주 목 ㆍ 금요일\n\n※ 10월 15일(목) ~ 10월 30일(금) 교육은 서울역사박물관 연계 공동 교육 <한성부터 서울까지>로 운영됩니다. \n\n한성부터 서울까지 교육 신청 폐이지 링크: 역사 | 교육강좌 | 서울특별시 공공서비스예약 \n\n※ 공휴일 및 박물관 행사 일정에 따라 일부 회차가 제외될 수 있습니다. (세부 일정은 신청 페이지 참고) \n\n○ 교육시간: 1회차 9:30~ 10:30, 2회차 10:30~11:30 (60분)\n\n※ 9:30~9:40/10:30~10:40은 비대면 장비 조정 및 입장 시간입니다. 9시 40분/10시 40분에 바로 시작 가능하도록 준비 부탁드립니다. \n\n○ 교육대상: 초등 4-6 학년 학급 및 교육기관 단체 \n\n○ 참가비용: 무료 \n\n○ 진행순서 \n\n시간 \n순서 \n내용 \n장소 \n\n15 분 \n시청각 학습 \n․ 강사 소개 및 교육 안내 ․ \n\n․ 백제의 수도였던 한성의 역사 문화 알아보기 \n각 학급 \n\n교실 \n\n40 분 \n게임식\n\n참여 활동 \n․ 신비한 유물도감 퀴즈, 미션\n\n- 유물 캐릭터 카드를 활용한 퀴즈를 풀며 왕도 한성의 구조와 박물관 소장유물 이해 \n\n․ 유물 캐릭터 카드 메모리 게임으로 학습 내용 정리 \n\n05 분 \n마무리 \n․ 교육 마무리 및 만족도 설문 조사 \n\n❚ 참가 신청 \n\n○ 신청방법: 서울시 공공서비스예약 로그인 후, 선착순 접수 \n\n○ 신청기간: 2026. 8. 25.(화) 10:00 ~ 정원 마감 시 까지 \n\n○ 취소기간: 교육일 14일 전(교구 발송 후 취소 불가) \n\n○ 문의 : 02-2152-5838, 5839 교육홍보과 \n\n❚ 신청 후 , 교육 절차 \n\n① 신청 시 작성한 학교 주소로 교재 발송 &rarr; 담임교사가 학생에게 개별 전달 \n\n② 수업 전, 접속 환경 점검 방법 및 줌(ZOOM) 회의실 정보 전달(이메일 안내)…"
      },
      {
        "serviceId": "S260806134535936093",
        "title": "[한성백제박물관] 하반기 장애인(지적, 정서, 지체) 단체 대면 교육 &amp;lt;옛날옛날, 빛나는 백제 이야기&amp;gt;",
        "originalCategory": "역사",
        "category": "craftMaking",
        "statusText": "접수종료",
        "paidType": "무료",
        "targetText": "장애인(지적, 정서, 지체)",
        "audienceTags": [
          "unspecified"
        ],
        "receptionStartAt": "2026-08-11T09:00:00",
        "receptionEndAt": "2026-12-11T18:00:00",
        "useStartAt": "2026-08-10T00:00:00",
        "useEndAt": "2026-12-18T00:00:00",
        "serviceUrl": "https://yeyak.seoul.go.kr/web/reservation/selectReservView.do?rsv_svc_id=S260806134535936093",
        "imageUrl": "https://yeyak.seoul.go.kr/web/common/file/FileDown.do?file_id=1792644084585Z84B8ZQ7GO3K0VK5LPC6J09SD",
        "telephone": "02-2152-5839, 5835",
        "detailText": "1. 공공시설 예약서비스 이용시 필수 준수사항\n모든 서비스의 이용은 담당 기관의 규정에 따릅니다. 각 시설의 규정 및 허가조건을 반드시 준수하여야 합니다.\n각 관리기관의 시설물과 부대시설을 이용함에 있어 담당자들과 협의 후 사용합니다.\n각 관리기관의 사고 발생시 서울시청에서는 어떠한 책임도 지지않습니다.\n시설이용료 납부는 각 관리기관에서 규정에 준 합니다.\n본 사이트와 각 관리기관의 규정을 위반할시에는 시설이용 취소 및 시설이용 불허의 조치를 취할 수 있습니다.\n접수시간을 기준으로 브라우저에서 새로고침을 하면 변경된 정보를 볼 수 있습니다.\n2. 시설예약\n비회원일 경우에는 실명 확인을 통하여 사용하실 수 있으며 서울시 통합 회원에 가입 하시게 되면 서울시에서 제공하는 다양하고 많은 혜택을 받으실 수 있습니다.\n3. 상세내용\n\n2026년 하반기 장애인(지적, 정서, 지체) 단체 교육 <옛날옛날, 빛나는 백제 이야기> \n\n옛날옛날 빛나는 백제 이야기 모집 안내 \n\n한성백제박물관에서 하반기 장애인(지적, 정서, 지체) 단체 교육 <옛날옛날, 빛나는 백제 이야기>를 운영합니다.\n\n본 교육은 박물관이라는 공간에 대해 배우고 백제의 역사와 문화를 접하는 수업입니다.\n\n특수학급과 관련 단체의 많은 관심 부탁드립니다. \n\n❚ 교육 개요 \n\nㅇ 교육주제: <옛날옛날, 빛나는 백제 이야기> \n\nㅇ 운영방법: 대면 수업 / 버스 제공 없음 \n\nㅇ 운영기간: 2026. 8. 25.(화)~12. 18.(금), 총 13회 운영 예정 \n\nㅇ 교육일시: 14:00~15:30( 사전 협의에 따라 조정 가능) \n\nㅇ 대 상: 특수학교(급) 재학생 또는 장애인 단체(지적, 정서, 지체) \n\nㅇ 참여인원: 회당 7~15명(교사 및 지원인력 제외) \n\n❚ 참가 신청 \n\nㅇ 신청기간: 2026. 8.11.(화) ~ 12. 11.(금) 까지 ※ 선착순 접수 \n\nㅇ 신청방법: 담당자와 교육 일정 협의 후 안내에 따라 참가신청서를 작성하여 담당자 이메일 ( ***@**.** )로 송부' \n\n전 회차 접수 마감되었습니다. \n\n❚ 교육내용 및 순서 \n\nㅇ 대면 교육(90분) \n\n※ 체험 난이도 및 참여 학생 장애 정도에 따라 교육 소요 시간 조정 가능 \n\n※ 체험활동은 칠지도 디폼블럭 만들기(난이도 상), 모형 칠지도 꾸미기(난이도 하) 중 택1 \n\n❚ 신청 후 교육 절차 \n\nㅇ교육시간 10분 전까지 한성백제박물관 로비 도착 후 교육 진행\n\n※ 문의: 한성백제박물관 교육홍보과 02-2152-5839, 5838 교육&middot;행사 > 교육신청 상세페이지 | 한성백제박물관 \n\n4. 주의사항\n※ 공공서비스예약으로 접수를 받지 않습니다! 유선 연락 및 이메일 신청서 제출이 필요한 교육입니다. \n\n※ 특수학교(급) 재학생 또는 장애인 단체 대상이며, 참가신청서를 작성하여 메일로 보내주셔야 합니다.\n\n※ 인원이 15명을 초과할 경우(교사 및 지원인력 제외) 미리 담당자에게 연락/협의 부탁드립니다."
      }
    ]
  },
  {
    "id": "seoul-education-44f941ef",
    "name": "양천도시농업공원 도시농업지원센터",
    "fullPlaceName": "양천도시농업공원 도시농업지원센터",
    "operationScope": "insideSeoul",
    "district": "양천구",
    "locationLabel": "서울 양천구",
    "primaryCategory": "urbanAgriculture",
    "categoryNames": [
      "urbanAgriculture"
    ],
    "originalCategoryNames": [
      "도시농업"
    ],
    "longitude": 126.82636,
    "latitude": 37.51296,
    "imageUrl": "https://yeyak.seoul.go.kr/web/common/file/FileDown.do?file_id=1796081658565146YO1HHRS4B86S9N52W21G6M",
    "officialUrl": "https://yeyak.seoul.go.kr/web/reservation/selectReservView.do?rsv_svc_id=S261201083234223229",
    "programCount": 1,
    "programs": [
      {
        "serviceId": "S261201083234223229",
        "title": "양천구반려식물클리닉(12월)",
        "originalCategory": "도시농업",
        "category": "urbanAgriculture",
        "statusText": "접수중",
        "paidType": "무료",
        "targetText": "제한없음(서울시민 누구나)",
        "audienceTags": [
          "all",
          "senior"
        ],
        "receptionStartAt": "2026-12-01T09:00:00",
        "receptionEndAt": "2026-12-30T12:01:00",
        "useStartAt": "2026-12-01T00:00:00",
        "useEndAt": "2026-12-30T00:00:00",
        "serviceUrl": "https://yeyak.seoul.go.kr/web/reservation/selectReservView.do?rsv_svc_id=S261201083234223229",
        "imageUrl": "https://yeyak.seoul.go.kr/web/common/file/FileDown.do?file_id=1796081658565146YO1HHRS4B86S9N52W21G6M",
        "telephone": "02-2065-9740",
        "detailText": "1. 공공시설 예약서비스 이용시 필수 준수사항\n모든 서비스의 이용은 담당 기관의 규정에 따릅니다. 각 시설의 규정 및 허가조건을 반드시 준수하여야 합니다.\n각 관리기관의 시설물과 부대시설을 이용함에 있어 담당자들과 협의 후 사용합니다.\n각 관리기관의 사고 발생시 서울시청에서는 어떠한 책임도 지지않습니다.\n시설이용료 납부는 각 관리기관에서 규정에 준 합니다.\n본 사이트와 각 관리기관의 규정을 위반할시에는 시설이용 취소 및 시설이용 불허의 조치를 취할 수 있습니다.\n접수시간을 기준으로 브라우저에서 새로고침을 하면 변경된 정보를 볼 수 있습니다.\n2. 시설예약\n비회원일 경우에는 실명 확인을 통하여 사용하실 수 있으며 서울시 통합 회원에 가입 하시게 되면 서울시에서 제공하는 다양하고 많은 혜택을 받으실 수 있습니다.\n3. 상세내용\n\n【운영개요】 \n\n​ ￭ 운영시간 : 화 ~ 금 13:30~16:00 토 10:00~16:00 \n\n￭ 운영장소 : 양천도시농업공원 ( 신월로 24) ☞ 양천도시농업공원 ( 지도 ) ( 구립어르신요양센터옆 언덕길 오른쪽 ) \n\n￭ 대 상 : 서울시민 누구나\n\n￭ 신청방법 : 서울시공공서비스 예약시스템에서 신청\n\n￭ 운영내용 : 반려식물 진단 , 처방 , 입원 , 상담 , 교육 \n\n【이용안내】 \n\n￭ 전화상담 : 반려식물에 대한 간단한 문제 해결 \n\n- 방법 : 양천도시농업공원 유선전화 상담 ( 02-2065-9740 ) \n\n- 내용 : 분갈이 및 병해충 진단 상담 , 반려식물 재배 및 관리법 안내 등 \n\n※ 전화로 해결이 어려울 시 예약접수 후 양천도시농업공원으로 방문바람 \n\n￭ 방문진료 : 방문 또는 입원치료가 필요한 병든 식물 \n\n- 방 법 : 서울시 공공서비스 예약시스템 사전 접수 \n\n- 시 간 : 화 ~ 금 13:30~16:00 토 10:00~16:00 (30 분 단위로 인터넷 예약 후 방문) \n\n- 내 용 : 접수 가능 화분 수는 1 인 3 개 이하 , \n\n신청 시 반려식물 치료동의서 작성 및 식물사진 첨부 ( 인터넷 ) 후 예약 시간에 방문 \n\n※ 치료 기재 사항 : \n\n1. 치료동의서 작성 후 파일첨부 \n\n( 식물명 , 증상 , 키우는 장소 , 물주는 횟수 , 특이사항 기재 ) \n\n2. 진료받으실 식물사진 첨부 \n\n￭ 입원치료 : 당일 치료가 어려운 병든 식물 \n\n- 대 상 : 정밀진단 후 입원 치료가 필요하다고 판단되는 식물 \n\n- 기 간 : 7 일부터 최대 3 개월까지 입원 치료 지원 \n\n※ 영상진료 및 정밀진단은 서울반려식물병원 ( 서울농업기술센터 ) 에 의뢰 \n\n- 치료 제외 대상 \n\n&bull; 고가식물 ( 시가 50 만원 이상 ) \n\n&bull; 시중에서 일반적으로 구입할 수 없는 희귀식물 \n\n&bull; 분재류 일체 및 수고 100cm 이상 수목류 \n\n&bull; 화분 지름 50cm 이상 대형화분 등 \n\n&bull; 실외에서 재배하는 식물류 \n\n화분 및 지주대 등 은 제공되지 않읍니다 \n\n【 신청자 사전 안내사항 】 \n\n￭ 진료 , 치료 , 교육은 사전 예약제로 운영됩니다 . \n\n￭ 예약한 시간 10 분 전에는 도착해주시기 바랍니다 . \n\n￭ 예약접수 후 전화로 통화하여 상담결과 해결이 어려운 경우 방문하여 진행합니다 . \n\n￭ 예약접수 시 반려식물 치료동의서가 등록되지 않았을 경우 센터에 오셔서 작성할 수 있습니다 . \n\n￭ 반려식물 치료 후 직접 챙겨 이동하실 경우 에코백 , 신문지 등을 지참하세요 ( 상황에 따라 예비 화분 준비 ) \n\n￭ 본인 과실로 파손 시 책임지지 않습니다 . \n\n￭ 방문이 어려우시면 사전 예약취소해주시기 바랍니다 . \n\n￭ 방문 시 발열 , 호흡기 증상 등 증상여부를 확인 후 방문해주시기 바랍…"
      }
    ]
  },
  {
    "id": "seoul-education-92f4ec3",
    "name": "대림운동장 축구장",
    "fullPlaceName": "대림운동장 축구장",
    "operationScope": "insideSeoul",
    "district": "영등포구",
    "locationLabel": "서울 영등포구",
    "primaryCategory": "natureEnvironment",
    "categoryNames": [
      "natureEnvironment"
    ],
    "originalCategoryNames": [
      "스포츠"
    ],
    "longitude": 126.89496412759152,
    "latitude": 37.49972014557952,
    "imageUrl": "https://yeyak.seoul.go.kr/web/common/file/FileDown.do?file_id=17858117575472H4MWZXBVZO2ILWGE0VXE2JJV",
    "officialUrl": "https://yeyak.seoul.go.kr/web/reservation/selectReservView.do?rsv_svc_id=S260722105038694973",
    "programCount": 9,
    "programs": [
      {
        "serviceId": "S260722135211104204",
        "title": "2026년 하반기 [영등포 축구&middot;풋살교실] 고등반(토, 일) 수강생 모집",
        "originalCategory": "스포츠",
        "category": "natureEnvironment",
        "statusText": "접수종료",
        "paidType": "유료",
        "targetText": "청소년(고등학교 1~3학년)",
        "audienceTags": [
          "teen",
          "family"
        ],
        "receptionStartAt": "2026-08-01T09:00:00",
        "receptionEndAt": "2026-09-06T23:59:00",
        "useStartAt": "2026-07-30T00:00:00",
        "useEndAt": "2026-12-27T00:00:00",
        "serviceUrl": "https://yeyak.seoul.go.kr/web/reservation/selectReservView.do?rsv_svc_id=S260722135211104204",
        "imageUrl": "https://yeyak.seoul.go.kr/web/common/file/FileDown.do?file_id=1785811280984HHM4B0BNK0LBN0XA3TW6VZLLN",
        "telephone": "02-2670-3138",
        "detailText": "1. 공공시설 예약서비스 이용시 필수 준수사항\n모든 서비스의 이용은 담당 기관의 규정에 따릅니다. 각 시설의 규정 및 허가조건을 반드시 준수하여야 합니다.\n각 관리기관의 시설물과 부대시설을 이용함에 있어 담당자들과 협의 후 사용합니다.\n각 관리기관의 사고 발생시 서울시청에서는 어떠한 책임도 지지않습니다.\n시설이용료 납부는 각 관리기관에서 규정에 준 합니다.\n본 사이트와 각 관리기관의 규정을 위반할시에는 시설이용 취소 및 시설이용 불허의 조치를 취할 수 있습니다.\n접수시간을 기준으로 브라우저에서 새로고침을 하면 변경된 정보를 볼 수 있습니다.\n2. 시설예약\n비회원일 경우에는 실명 확인을 통하여 사용하실 수 있으며 서울시 통합 회원에 가입 하시게 되면 서울시에서 제공하는 다양하고 많은 혜택을 받으실 수 있습니다.\n3. 상세내용\n하반기 영등포구 축구 및 풋살교실 \n\n○ 고등반 운영 내용\n\n- 기 간: (하반기) 2026. 09. 07.(월) ~ 12. 27.(일) , 4개월 \n\n- 일 시: (주 2회) 토, 일 17:00 ~ 19:00 \n\n- 대 상: 고등학교 1~3학년\n\n- 장 소: 운영상황에 따라 장소가 변경 될 수 있음 \n\n- 수 강 료: 하반기 30,000원(※ 월별 금액 아님) \n\n※ 면제대상: 기초생활보장 생계, 의료, 주거, 교육급여 수급가구 및 차상위계층*\n\n* 차상위계층: 차상위장애, 자활근로, 본인부담경감, 차상위계층 확인서 발급대상(구 우선돌봄 차상위), 법정 한부모보호가구\n\n- 장 소: 대림운동장 축구장\n\n- 신청 방법: 인터넷예약(서울시공공서비스예약 홈페이지), 선착순 모집\n\n※ 심사로 되어 있으나, 중복 신청 등을 확인 후 신청한 순서대로 승인처리, 승인 후 마이페이지에서 결제 가능 \n\n○ 대상 및 종목, 기간 등은 운영 상황에 따라 변동 가능 \n\n○ 문 의: 영등포구청 체육진흥과 생활체육팀 02-2670-3138 4. 주의사항\n○ 대상 및 종목, 기간 등은 운영 상황에 따라 변동 가능 \n\n○ 본인 혹은 본인 자녀만 신청 가능하며 서울 거주 인증 후 신청 가능\n\n○ 유니폼(티셔츠) 별도 제공 없음 \n\n○ (초)미세먼지, 오존, 황사, 우천 경보 시 미운영 / 폭염, 한파 주의 및 경보 시 미운영하며, 해당 수업에 대한 환불 별도 없음\n\n(수강료는 일괄 납부 및 노쇼 방지를 위한 최소 금액임) \n\n○ 공공서비스예약 상 '심사'이지만, '선착순' 접수이며, 중복 신청 등을 확인 후 승인처리, 승인처리후 마이페이지에서 결제 가능\n\n정원 초과로 마감될 경우, 여석 발생시 순차적으로 연락드립니다. \n\n○ 수강료 면제\n\n- 면제대상: 기초생활보장 생계, 의료, 주거, 교육급여 수급가구 및 차상위계층*\n\n* 차상위계층: 차상위장애, 자활근로, 본인부담경감, 차상위계층 확인서 발급대상(구 우선돌봄 차상위), 법정 한부모보호가구\n\n- 필요서류\n\n① 감면대상자의 신분확인증: 주민등록증, 운전면허증 등\n\n② 대상자의 해당증명서: 국민기초생활수급자 증명서 또는 차상위계층 증명서 등 그 밖의 증명할 수 있는 서류\n\n- 면제신청방법\n\n&middot; 수업 3일전까지 영등포구청 체육진흥과 방문하여 상기 필요서류 실물 제출 필수(※ 미제출 시 수강자격 박탈) \n\n○ 운영기간 중 신규 접수 및 환불 방법 \n\n구 분 \n시 기 \n내 용 \n\n수 납 \n개강 전 \n- 상반기 또는 하반기에 해당하는 금액 선납 \n\n개강 후 \n- 해당 반기에서 참가의사를 밝힌 월을 포함 한 나머지 개월에 해당하는 각각의 수강료를 합산하여 금액 책정 및 수납 \n\n예시 ) 2026. 10. 1. 축구교실 고등반 ( 주 1 회 수업 ) 참가 희망 시 , \n\n10월 수강료 7,500 원과 하 반기 (11~12…"
      },
      {
        "serviceId": "S260722111335690370",
        "title": "2026년 하반기 [영등포 축구&middot;풋살교실] 어린이반(초1~3학년, 월/수/금) 수강생 모집",
        "originalCategory": "스포츠",
        "category": "natureEnvironment",
        "statusText": "접수종료",
        "paidType": "유료",
        "targetText": "어린이(초등학교 1~3학년)",
        "audienceTags": [
          "children",
          "family"
        ],
        "receptionStartAt": "2026-08-01T09:00:00",
        "receptionEndAt": "2026-09-06T23:59:00",
        "useStartAt": "2026-07-30T00:00:00",
        "useEndAt": "2026-12-27T00:00:00",
        "serviceUrl": "https://yeyak.seoul.go.kr/web/reservation/selectReservView.do?rsv_svc_id=S260722111335690370",
        "imageUrl": "https://yeyak.seoul.go.kr/web/common/file/FileDown.do?file_id=1785811789334NU5QSOQ3CQC12N93UYGFGJ6EX",
        "telephone": "02-2670-3138",
        "detailText": "1. 공공시설 예약서비스 이용시 필수 준수사항\n모든 서비스의 이용은 담당 기관의 규정에 따릅니다. 각 시설의 규정 및 허가조건을 반드시 준수하여야 합니다.\n각 관리기관의 시설물과 부대시설을 이용함에 있어 담당자들과 협의 후 사용합니다.\n각 관리기관의 사고 발생시 서울시청에서는 어떠한 책임도 지지않습니다.\n시설이용료 납부는 각 관리기관에서 규정에 준 합니다.\n본 사이트와 각 관리기관의 규정을 위반할시에는 시설이용 취소 및 시설이용 불허의 조치를 취할 수 있습니다.\n접수시간을 기준으로 브라우저에서 새로고침을 하면 변경된 정보를 볼 수 있습니다.\n2. 시설예약\n비회원일 경우에는 실명 확인을 통하여 사용하실 수 있으며 서울시 통합 회원에 가입 하시게 되면 서울시에서 제공하는 다양하고 많은 혜택을 받으실 수 있습니다.\n3. 상세내용\n하반기 영등포구 축구 및 풋살교실 \n\n○ 어린이반 운영 내용\n\n- 기 간: (하반기) 2026. 09. 07.(월) ~ 12. 27.(일) , 4개월 \n\n- 일 시: (주 3회) 월/수/금 16:00 ~ 18:00 \n\n- 대 상: 나이 6~7세(2020. 1. 1. ~ 2021. 12. 31. 생일자) \n\n- 수 강 료: 하반기 40,000원(※ 월별 금액 아님) \n\n※ 면제대상: 기초생활보장 생계, 의료, 주거, 교육급여 수급가구 및 차상위계층*\n\n* 차상위계층: 차상위장애, 자활근로, 본인부담경감, 차상위계층 확인서 발급대상(구 우선돌봄 차상위), 법정 한부모보호가구\n\n- 장 소: 대림운동장 축구장\n\n- 신청 방법: 인터넷예약(서울시공공서비스예약 홈페이지), 선착순 모집\n\n※ 심사로 되어 있으나, 중복 신청 등을 확인 후 신청한 순서대로 승인처리, 승인 후 마이페이지에서 결제 가능 \n\n○ 대상 및 종목, 기간 등은 운영 상황에 따라 변동 가능 \n\n○ 문 의: 영등포구청 체육진흥과 생활체육팀 02-2670-3138 4. 주의사항\n○ 대상 및 종목, 기간 등은 운영 상황에 따라 변동 가능 \n\n○ 본인 혹은 본인 자녀만 신청 가능하며 서울 거주 인증 후 신청 가능\n\n○ 유니폼(티셔츠) 별도 제공 없음 \n\n○ (초)미세먼지, 오존, 황사, 우천 경보 시 미운영 / 폭염, 한파 주의 및 경보 시 미운영하며, 해당 수업에 대한 환불 별도 없음\n\n(수강료는 일괄 납부 및 노쇼 방지를 위한 최소 금액임) \n\n○ 공공서비스예약 상 '심사'이지만, '선착순' 접수이며, 중복 신청 등을 확인 후 승인처리, 승인처리후 마이페이지에서 결제 가능\n\n정원 초과로 마감될 경우, 여석 발생시 순차적으로 연락드립니다. \n\n○ 수강료 면제\n\n- 면제대상: 기초생활보장 생계, 의료, 주거, 교육급여 수급가구 및 차상위계층*\n\n* 차상위계층: 차상위장애, 자활근로, 본인부담경감, 차상위계층 확인서 발급대상(구 우선돌봄 차상위), 법정 한부모보호가구\n\n- 필요서류\n\n① 감면대상자의 신분확인증: 주민등록증, 운전면허증 등\n\n② 대상자의 해당증명서: 국민기초생활수급자 증명서 또는 차상위계층 증명서 등 그 밖의 증명할 수 있는 서류\n\n- 면제신청방법\n\n&middot; 수업 3일전까지 영등포구청 체육진흥과 방문하여 상기 필요서류 실물 제출 필수(※ 미제출 시 수강자격 박탈) \n\n○ 운영기간 중 신규 접수 및 환불 방법 \n\n구 분 \n시 기 \n내 용 \n\n수 납 \n개강 전 \n- 상반기 또는 하반기에 해당하는 금액 선납 \n\n개강 후 \n- 해당 반기에서 참가의사를 밝힌 월을 포함 한 나머지 개월에 해당하는 각각의 수강료를 합산하여 금액 책정 및 수납 \n\n예시 ) 2026. 10. 1. 축구교실 어린이반 ( 주 3 회 수업 ) 참가 희망 시 , \n\n10월 수강료 1만 원과 하 반기 (11~12 월…"
      },
      {
        "serviceId": "S260722135652144868",
        "title": "2026년 하반기 [영등포 축구&middot;풋살교실] 여성반(화, 목) 수강생 모집",
        "originalCategory": "스포츠",
        "category": "natureEnvironment",
        "statusText": "접수종료",
        "paidType": "유료",
        "targetText": "여성(55세 이하 여성)",
        "audienceTags": [
          "family"
        ],
        "receptionStartAt": "2026-08-01T09:00:00",
        "receptionEndAt": "2026-08-31T23:59:00",
        "useStartAt": "2026-07-30T00:00:00",
        "useEndAt": "2026-12-27T00:00:00",
        "serviceUrl": "https://yeyak.seoul.go.kr/web/reservation/selectReservView.do?rsv_svc_id=S260722135652144868",
        "imageUrl": "https://yeyak.seoul.go.kr/web/common/file/FileDown.do?file_id=17858115771775ILL9NY0MP4WZQBFPPXFBP0SW",
        "telephone": "02-2670-3138",
        "detailText": "1. 공공시설 예약서비스 이용시 필수 준수사항\n모든 서비스의 이용은 담당 기관의 규정에 따릅니다. 각 시설의 규정 및 허가조건을 반드시 준수하여야 합니다.\n각 관리기관의 시설물과 부대시설을 이용함에 있어 담당자들과 협의 후 사용합니다.\n각 관리기관의 사고 발생시 서울시청에서는 어떠한 책임도 지지않습니다.\n시설이용료 납부는 각 관리기관에서 규정에 준 합니다.\n본 사이트와 각 관리기관의 규정을 위반할시에는 시설이용 취소 및 시설이용 불허의 조치를 취할 수 있습니다.\n접수시간을 기준으로 브라우저에서 새로고침을 하면 변경된 정보를 볼 수 있습니다.\n2. 시설예약\n비회원일 경우에는 실명 확인을 통하여 사용하실 수 있으며 서울시 통합 회원에 가입 하시게 되면 서울시에서 제공하는 다양하고 많은 혜택을 받으실 수 있습니다.\n3. 상세내용\n하반기 영등포구 축구 및 풋살교실 \n\n○ 여성반 운영 내용\n\n- 기 간: (하반기) 2026. 09. 07.(월) ~ 12. 27.(일) , 4개월 \n\n- 일 시: (주 2회) 화, 목 19:30 ~ 21:30 \n\n- 대 상: 55세 이하 여성\n\n- 장 소: 운영상황에 따라 장소가 변경 될 수 있음 \n\n- 수 강 료: 하반기 30,000원(※ 월별 금액 아님) \n\n※ 면제대상: 기초생활보장 생계, 의료, 주거, 교육급여 수급가구 및 차상위계층*\n\n* 차상위계층: 차상위장애, 자활근로, 본인부담경감, 차상위계층 확인서 발급대상(구 우선돌봄 차상위), 법정 한부모보호가구\n\n- 장 소: 대림운동장 축구장\n\n- 신청 방법: 인터넷예약(서울시공공서비스예약 홈페이지), 선착순 모집\n\n※ 심사로 되어 있으나, 중복 신청 등을 확인 후 신청한 순서대로 승인처리, 승인 후 마이페이지에서 결제 가능 \n\n○ 대상 및 종목, 기간 등은 운영 상황에 따라 변동 가능 \n\n○ 문 의: 영등포구청 체육진흥과 생활체육팀 02-2670-3138 4. 주의사항\n○ 대상 및 종목, 기간 등은 운영 상황에 따라 변동 가능 \n\n○ 본인 혹은 본인 자녀만 신청 가능하며 서울 거주 인증 후 신청 가능\n\n○ 유니폼(티셔츠) 별도 제공 없음 \n\n○ (초)미세먼지, 오존, 황사, 우천 경보 시 미운영 / 폭염, 한파 주의 및 경보 시 미운영하며, 해당 수업에 대한 환불 별도 없음\n\n(수강료는 일괄 납부 및 노쇼 방지를 위한 최소 금액임) \n\n○ 공공서비스예약 상 '심사'이지만, '선착순' 접수이며, 중복 신청 등을 확인 후 승인처리, 승인처리후 마이페이지에서 결제 가능\n\n정원 초과로 마감될 경우, 여석 발생시 순차적으로 연락드립니다. \n\n○ 수강료 면제\n\n- 면제대상: 기초생활보장 생계, 의료, 주거, 교육급여 수급가구 및 차상위계층*\n\n* 차상위계층: 차상위장애, 자활근로, 본인부담경감, 차상위계층 확인서 발급대상(구 우선돌봄 차상위), 법정 한부모보호가구\n\n- 필요서류\n\n① 감면대상자의 신분확인증: 주민등록증, 운전면허증 등\n\n② 대상자의 해당증명서: 국민기초생활수급자 증명서 또는 차상위계층 증명서 등 그 밖의 증명할 수 있는 서류\n\n- 면제신청방법\n\n&middot; 수업 3일전까지 영등포구청 체육진흥과 방문하여 상기 필요서류 실물 제출 필수(※ 미제출 시 수강자격 박탈) \n\n○ 운영기간 중 신규 접수 및 환불 방법 \n\n구 분 \n시 기 \n내 용 \n\n수 납 \n개강 전 \n- 상반기 또는 하반기에 해당하는 금액 선납 \n\n개강 후 \n- 해당 반기에서 참가의사를 밝힌 월을 포함 한 나머지 개월에 해당하는 각각의 수강료를 합산하여 금액 책정 및 수납 \n\n예시 ) 2026. 10. 1. 축구교실 여성반 ( 주 1 회 수업 ) 참가 희망 시 , \n\n10월 수강료 7,500 원과 하 반기 (11~12 월…"
      },
      {
        "serviceId": "S260722105038694973",
        "title": "2026년 하반기 [영등포 축구&middot;풋살교실] 유아반(6~7세, 월/수/금) 수강생 모집",
        "originalCategory": "스포츠",
        "category": "natureEnvironment",
        "statusText": "접수종료",
        "paidType": "유료",
        "targetText": "유아(세는 나이 6~7세(2020. 1. 1. ~ 2021. 12. 31. 생일자))",
        "audienceTags": [
          "children",
          "family"
        ],
        "receptionStartAt": "2026-08-01T09:00:00",
        "receptionEndAt": "2026-08-31T23:59:00",
        "useStartAt": "2026-07-30T00:00:00",
        "useEndAt": "2026-12-27T00:00:00",
        "serviceUrl": "https://yeyak.seoul.go.kr/web/reservation/selectReservView.do?rsv_svc_id=S260722105038694973",
        "imageUrl": "https://yeyak.seoul.go.kr/web/common/file/FileDown.do?file_id=17858117575472H4MWZXBVZO2ILWGE0VXE2JJV",
        "telephone": "02-2670-3138",
        "detailText": "1. 공공시설 예약서비스 이용시 필수 준수사항\n모든 서비스의 이용은 담당 기관의 규정에 따릅니다. 각 시설의 규정 및 허가조건을 반드시 준수하여야 합니다.\n각 관리기관의 시설물과 부대시설을 이용함에 있어 담당자들과 협의 후 사용합니다.\n각 관리기관의 사고 발생시 서울시청에서는 어떠한 책임도 지지않습니다.\n시설이용료 납부는 각 관리기관에서 규정에 준 합니다.\n본 사이트와 각 관리기관의 규정을 위반할시에는 시설이용 취소 및 시설이용 불허의 조치를 취할 수 있습니다.\n접수시간을 기준으로 브라우저에서 새로고침을 하면 변경된 정보를 볼 수 있습니다.\n2. 시설예약\n비회원일 경우에는 실명 확인을 통하여 사용하실 수 있으며 서울시 통합 회원에 가입 하시게 되면 서울시에서 제공하는 다양하고 많은 혜택을 받으실 수 있습니다.\n3. 상세내용\n하반기 영등포구 축구 및 풋살교실 \n\n○ 유아반 운영 내용\n\n- 기 간: (하반기) 2026. 09. 07.(월) ~ 12. 27.(일) , 4개월 \n\n- 일 시: (주 3회) 월/수/금 16:00 ~ 18:00 \n\n- 대 상: 나이 6~7세(2020. 1. 1. ~ 2021. 12. 31. 생일자) \n\n- 수 강 료: 하반기 40,000원(※ 월별 금액 아님) \n\n※ 면제대상: 기초생활보장 생계, 의료, 주거, 교육급여 수급가구 및 차상위계층*\n\n* 차상위계층: 차상위장애, 자활근로, 본인부담경감, 차상위계층 확인서 발급대상(구 우선돌봄 차상위), 법정 한부모보호가구\n\n- 장 소: 대림운동장 축구장\n\n- 신청 방법: 인터넷예약(서울시공공서비스예약 홈페이지), 선착순 모집\n\n※ 심사로 되어 있으나, 중복 신청 등을 확인 후 신청한 순서대로 승인처리, 승인 후 마이페이지에서 결제 가능 \n\n○ 대상 및 종목, 기간 등은 운영 상황에 따라 변동 가능 \n\n○ 문 의: 영등포구청 체육진흥과 생활체육팀 02-2670-3138 4. 주의사항\n○ 대상 및 종목, 기간 등은 운영 상황에 따라 변동 가능 \n\n○ 본인 혹은 본인 자녀만 신청 가능하며 서울 거주 인증 후 신청 가능\n\n○ 유니폼(티셔츠) 별도 제공 없음 \n\n○ (초)미세먼지, 오존, 황사, 우천 경보 시 미운영 / 폭염, 한파 주의 및 경보 시 미운영하며, 해당 수업에 대한 환불 별도 없음\n\n(수강료는 일괄 납부 및 노쇼 방지를 위한 최소 금액임) \n\n○ 공공서비스예약 상 '심사'이지만, '선착순' 접수이며, 중복 신청 등을 확인 후 승인처리, 승인처리후 마이페이지에서 결제 가능\n\n정원 초과로 마감될 경우, 여석 발생시 순차적으로 연락드립니다. \n\n○ 수강료 면제\n\n- 면제대상: 기초생활보장 생계, 의료, 주거, 교육급여 수급가구 및 차상위계층*\n\n* 차상위계층: 차상위장애, 자활근로, 본인부담경감, 차상위계층 확인서 발급대상(구 우선돌봄 차상위), 법정 한부모보호가구\n\n- 필요서류\n\n① 감면대상자의 신분확인증: 주민등록증, 운전면허증 등\n\n② 대상자의 해당증명서: 국민기초생활수급자 증명서 또는 차상위계층 증명서 등 그 밖의 증명할 수 있는 서류\n\n- 면제신청방법\n\n&middot; 수업 3일전까지 영등포구청 체육진흥과 방문하여 상기 필요서류 실물 제출 필수(※ 미제출 시 수강자격 박탈) \n\n○ 운영기간 중 신규 접수 및 환불 방법 \n\n구 분 \n시 기 \n내 용 \n\n수 납 \n개강 전 \n- 상반기 또는 하반기에 해당하는 금액 선납 \n\n개강 후 \n- 해당 반기에서 참가의사를 밝힌 월을 포함 한 나머지 개월에 해당하는 각각의 수강료를 합산하여 금액 책정 및 수납 \n\n예시 ) 2026. 10. 1. 축구교실 유아반 ( 주 3 회 수업 ) 참가 희망 시 , \n\n10월 수강료 1만 원과 하 반기 (11~12 월 )…"
      },
      {
        "serviceId": "S260802073112310322",
        "title": "2026년 하반기 [영등포 축구&middot;풋살교실] 중등반(토, 일) 수강생 모집",
        "originalCategory": "스포츠",
        "category": "natureEnvironment",
        "statusText": "접수종료",
        "paidType": "유료",
        "targetText": "청소년(중학교 1~3학년)",
        "audienceTags": [
          "teen",
          "family"
        ],
        "receptionStartAt": "2026-08-02T07:00:00",
        "receptionEndAt": "2026-09-06T23:59:00",
        "useStartAt": "2026-08-01T00:00:00",
        "useEndAt": "2026-12-27T00:00:00",
        "serviceUrl": "https://yeyak.seoul.go.kr/web/reservation/selectReservView.do?rsv_svc_id=S260802073112310322",
        "imageUrl": "https://yeyak.seoul.go.kr/web/common/file/FileDown.do?file_id=1785811045627LM1BQDPNXZOOJY5TQDNPPY19U",
        "telephone": "02-2670-3138",
        "detailText": "1. 공공시설 예약서비스 이용시 필수 준수사항\n모든 서비스의 이용은 담당 기관의 규정에 따릅니다. 각 시설의 규정 및 허가조건을 반드시 준수하여야 합니다.\n각 관리기관의 시설물과 부대시설을 이용함에 있어 담당자들과 협의 후 사용합니다.\n각 관리기관의 사고 발생시 서울시청에서는 어떠한 책임도 지지않습니다.\n시설이용료 납부는 각 관리기관에서 규정에 준 합니다.\n본 사이트와 각 관리기관의 규정을 위반할시에는 시설이용 취소 및 시설이용 불허의 조치를 취할 수 있습니다.\n접수시간을 기준으로 브라우저에서 새로고침을 하면 변경된 정보를 볼 수 있습니다.\n2. 시설예약\n비회원일 경우에는 실명 확인을 통하여 사용하실 수 있으며 서울시 통합 회원에 가입 하시게 되면 서울시에서 제공하는 다양하고 많은 혜택을 받으실 수 있습니다.\n3. 상세내용\n하반기 영등포구 축구 및 풋살교실 \n\n○ 중등반 운영 내용\n\n- 기 간: (하반기) 2026. 09. 07.(월) ~ 12. 27.(일) , 4개월 \n\n- 일 시: (주 2회) 토, 일 15:00 ~ 17:00 \n\n- 대 상: 중학교 1~3학년\n\n- 장 소: 운영상황에 따라 장소가 변경 될 수 있음 \n\n- 수 강 료: 하반기 30,000원(※ 월별 금액 아님) \n\n※ 면제대상: 기초생활보장 생계, 의료, 주거, 교육급여 수급가구 및 차상위계층*\n\n* 차상위계층: 차상위장애, 자활근로, 본인부담경감, 차상위계층 확인서 발급대상(구 우선돌봄 차상위), 법정 한부모보호가구\n\n- 장 소: 당산중학교&포스축구아카데미\n\n- 신청 방법: 인터넷예약(서울시공공서비스예약 홈페이지), 선착순 모집\n\n※ 심사로 되어 있으나, 중복 신청 등을 확인 후 신청한 순서대로 승인처리, 승인 후 마이페이지에서 결제 가능 \n\n○ 대상 및 종목, 기간 등은 운영 상황에 따라 변동 가능 \n\n○ 문 의: 영등포구청 체육진흥과 생활체육팀 02-2670-3138 4. 주의사항\n○ 대상 및 종목, 기간 등은 운영 상황에 따라 변동 가능 \n\n○ 본인 혹은 본인 자녀만 신청 가능하며 서울 거주 인증 후 신청 가능\n\n○ 유니폼(티셔츠) 별도 제공 없음 \n\n○ (초)미세먼지, 오존, 황사, 우천 경보 시 미운영 / 폭염, 한파 주의 및 경보 시 미운영하며, 해당 수업에 대한 환불 별도 없음\n\n(수강료는 일괄 납부 및 노쇼 방지를 위한 최소 금액임) \n\n○ 공공서비스예약 상 '심사'이지만, '선착순' 접수이며, 중복 신청 등을 확인 후 승인처리, 승인처리후 마이페이지에서 결제 가능\n\n정원 초과로 마감될 경우, 여석 발생시 순차적으로 연락드립니다. \n\n○ 수강료 면제\n\n- 면제대상: 기초생활보장 생계, 의료, 주거, 교육급여 수급가구 및 차상위계층*\n\n* 차상위계층: 차상위장애, 자활근로, 본인부담경감, 차상위계층 확인서 발급대상(구 우선돌봄 차상위), 법정 한부모보호가구\n\n- 필요서류\n\n① 감면대상자의 신분확인증: 주민등록증, 운전면허증 등\n\n② 대상자의 해당증명서: 국민기초생활수급자 증명서 또는 차상위계층 증명서 등 그 밖의 증명할 수 있는 서류\n\n- 면제신청방법\n\n&middot; 수업 3일전까지 영등포구청 체육진흥과 방문하여 상기 필요서류 실물 제출 필수(※ 미제출 시 수강자격 박탈) \n\n○ 운영기간 중 신규 접수 및 환불 방법 \n\n구 분 \n시 기 \n내 용 \n\n수 납 \n개강 전 \n- 상반기 또는 하반기에 해당하는 금액 선납 \n\n개강 후 \n- 해당 반기에서 참가의사를 밝힌 월을 포함 한 나머지 개월에 해당하는 각각의 수강료를 합산하여 금액 책정 및 수납 \n\n예시 ) 2026. 10. 1. 축구교실 중등반 ( 주 1 회 수업 ) 참가 희망 시 , \n\n10월 수강료 7,500 원과 하 반기 (11…"
      },
      {
        "serviceId": "S260722112046804785",
        "title": "2026년 하반기 [영등포 축구&middot;풋살교실] 초등A반(초1~3학년, 토) 수강생 모집",
        "originalCategory": "스포츠",
        "category": "natureEnvironment",
        "statusText": "접수종료",
        "paidType": "유료",
        "targetText": "청소년(초등학교 1~3학년)",
        "audienceTags": [
          "children",
          "teen",
          "family"
        ],
        "receptionStartAt": "2026-08-01T09:00:00",
        "receptionEndAt": "2026-09-02T23:59:00",
        "useStartAt": "2026-07-30T00:00:00",
        "useEndAt": "2026-12-27T00:00:00",
        "serviceUrl": "https://yeyak.seoul.go.kr/web/reservation/selectReservView.do?rsv_svc_id=S260722112046804785",
        "imageUrl": "https://yeyak.seoul.go.kr/web/common/file/FileDown.do?file_id=1785811303209A1CLO07MH6Y6J7K6UJ0RQ1NJM",
        "telephone": "02-2670-3138",
        "detailText": "1. 공공시설 예약서비스 이용시 필수 준수사항\n모든 서비스의 이용은 담당 기관의 규정에 따릅니다. 각 시설의 규정 및 허가조건을 반드시 준수하여야 합니다.\n각 관리기관의 시설물과 부대시설을 이용함에 있어 담당자들과 협의 후 사용합니다.\n각 관리기관의 사고 발생시 서울시청에서는 어떠한 책임도 지지않습니다.\n시설이용료 납부는 각 관리기관에서 규정에 준 합니다.\n본 사이트와 각 관리기관의 규정을 위반할시에는 시설이용 취소 및 시설이용 불허의 조치를 취할 수 있습니다.\n접수시간을 기준으로 브라우저에서 새로고침을 하면 변경된 정보를 볼 수 있습니다.\n2. 시설예약\n비회원일 경우에는 실명 확인을 통하여 사용하실 수 있으며 서울시 통합 회원에 가입 하시게 되면 서울시에서 제공하는 다양하고 많은 혜택을 받으실 수 있습니다.\n3. 상세내용\n하반기 영등포구 축구 및 풋살교실 \n\n○ 초등A반 운영 내용\n\n- 기 간: (하반기) 2026. 09. 07.(월) ~ 12. 27.(일) , 4개월 \n\n- 일 시: (주 1회) 토 10:00 ~ 12:00 \n\n- 대 상: 초등학교 1~3학년 \n\n- 수 강 료: 하반기 20,000원(※ 월별 금액 아님) \n\n※ 면제대상: 기초생활보장 생계, 의료, 주거, 교육급여 수급가구 및 차상위계층*\n\n* 차상위계층: 차상위장애, 자활근로, 본인부담경감, 차상위계층 확인서 발급대상(구 우선돌봄 차상위), 법정 한부모보호가구\n\n- 장 소: 대림운동장 축구장\n\n- 신청 방법: 인터넷예약(서울시공공서비스예약 홈페이지), 선착순 모집\n\n※ 심사로 되어 있으나, 중복 신청 등을 확인 후 신청한 순서대로 승인처리, 승인 후 마이페이지에서 결제 가능 \n\n○ 대상 및 종목, 기간 등은 운영 상황에 따라 변동 가능 \n\n○ 문 의: 영등포구청 체육진흥과 생활체육팀 02-2670-3138 4. 주의사항\n○ 대상 및 종목, 기간 등은 운영 상황에 따라 변동 가능 \n\n○ 본인 혹은 본인 자녀만 신청 가능하며 서울 거주 인증 후 신청 가능\n\n○ 유니폼(티셔츠) 별도 제공 없음 \n\n○ (초)미세먼지, 오존, 황사, 우천 경보 시 미운영 / 폭염, 한파 주의 및 경보 시 미운영하며, 해당 수업에 대한 환불 별도 없음\n\n(수강료는 일괄 납부 및 노쇼 방지를 위한 최소 금액임) \n\n○ 공공서비스예약 상 '심사'이지만, '선착순' 접수이며, 중복 신청 등을 확인 후 승인처리, 승인처리후 마이페이지에서 결제 가능\n\n정원 초과로 마감될 경우, 여석 발생시 순차적으로 연락드립니다. \n\n○ 수강료 면제\n\n- 면제대상: 기초생활보장 생계, 의료, 주거, 교육급여 수급가구 및 차상위계층*\n\n* 차상위계층: 차상위장애, 자활근로, 본인부담경감, 차상위계층 확인서 발급대상(구 우선돌봄 차상위), 법정 한부모보호가구\n\n- 필요서류\n\n① 감면대상자의 신분확인증: 주민등록증, 운전면허증 등\n\n② 대상자의 해당증명서: 국민기초생활수급자 증명서 또는 차상위계층 증명서 등 그 밖의 증명할 수 있는 서류\n\n- 면제신청방법\n\n&middot; 수업 3일전까지 영등포구청 체육진흥과 방문하여 상기 필요서류 실물 제출 필수(※ 미제출 시 수강자격 박탈) \n\n○ 운영기간 중 신규 접수 및 환불 방법 \n\n구 분 \n시 기 \n내 용 \n\n수 납 \n개강 전 \n- 상반기 또는 하반기에 해당하는 금액 선납 \n\n개강 후 \n- 해당 반기에서 참가의사를 밝힌 월을 포함 한 나머지 개월에 해당하는 각각의 수강료를 합산하여 금액 책정 및 수납 \n\n예시 ) 2026. 10. 1. 축구교실 초등A반 ( 주 1 회 수업 ) 참가 희망 시 , \n\n10월 수강료 5,000 원과 하 반기 (11~12 월 ) 의 나머지 2 개월분의 수강료 1만원 을 합산한…"
      },
      {
        "serviceId": "S260722112912058361",
        "title": "2026년 하반기 [영등포 축구&middot;풋살교실] 초등B반(초4~6학년, 토) 수강생 모집",
        "originalCategory": "스포츠",
        "category": "natureEnvironment",
        "statusText": "접수종료",
        "paidType": "유료",
        "targetText": "청소년(초등학교 1~3학년)",
        "audienceTags": [
          "children",
          "teen",
          "family"
        ],
        "receptionStartAt": "2026-08-01T09:00:00",
        "receptionEndAt": "2026-08-31T23:59:00",
        "useStartAt": "2026-07-30T00:00:00",
        "useEndAt": "2026-12-27T00:00:00",
        "serviceUrl": "https://yeyak.seoul.go.kr/web/reservation/selectReservView.do?rsv_svc_id=S260722112912058361",
        "imageUrl": "https://yeyak.seoul.go.kr/web/common/file/FileDown.do?file_id=178581132707446CPIDAOA7YO1SRW88HX9K1U0",
        "telephone": "02-2670-3138",
        "detailText": "1. 공공시설 예약서비스 이용시 필수 준수사항\n모든 서비스의 이용은 담당 기관의 규정에 따릅니다. 각 시설의 규정 및 허가조건을 반드시 준수하여야 합니다.\n각 관리기관의 시설물과 부대시설을 이용함에 있어 담당자들과 협의 후 사용합니다.\n각 관리기관의 사고 발생시 서울시청에서는 어떠한 책임도 지지않습니다.\n시설이용료 납부는 각 관리기관에서 규정에 준 합니다.\n본 사이트와 각 관리기관의 규정을 위반할시에는 시설이용 취소 및 시설이용 불허의 조치를 취할 수 있습니다.\n접수시간을 기준으로 브라우저에서 새로고침을 하면 변경된 정보를 볼 수 있습니다.\n2. 시설예약\n비회원일 경우에는 실명 확인을 통하여 사용하실 수 있으며 서울시 통합 회원에 가입 하시게 되면 서울시에서 제공하는 다양하고 많은 혜택을 받으실 수 있습니다.\n3. 상세내용\n하반기 영등포구 축구 및 풋살교실 \n\n○ 초등B반 운영 내용\n\n- 기 간: (하반기) 2026. 09. 07.(월) ~ 12. 27.(일) , 4개월 \n\n- 일 시: (주 1회) 토 10:00 ~ 12:00 \n\n- 대 상: 초등학교 4~6학년 \n\n- 수 강 료: 하반기 20,000원(※ 월별 금액 아님) \n\n※ 면제대상: 기초생활보장 생계, 의료, 주거, 교육급여 수급가구 및 차상위계층*\n\n* 차상위계층: 차상위장애, 자활근로, 본인부담경감, 차상위계층 확인서 발급대상(구 우선돌봄 차상위), 법정 한부모보호가구\n\n- 장 소: 대림운동장 축구장\n\n- 신청 방법: 인터넷예약(서울시공공서비스예약 홈페이지), 선착순 모집\n\n※ 심사로 되어 있으나, 중복 신청 등을 확인 후 신청한 순서대로 승인처리, 승인 후 마이페이지에서 결제 가능 \n\n○ 대상 및 종목, 기간 등은 운영 상황에 따라 변동 가능 \n\n○ 문 의: 영등포구청 체육진흥과 생활체육팀 02-2670-3138 4. 주의사항\n○ 대상 및 종목, 기간 등은 운영 상황에 따라 변동 가능 \n\n○ 본인 혹은 본인 자녀만 신청 가능하며 서울 거주 인증 후 신청 가능\n\n○ 유니폼(티셔츠) 별도 제공 없음 \n\n○ (초)미세먼지, 오존, 황사, 우천 경보 시 미운영 / 폭염, 한파 주의 및 경보 시 미운영하며, 해당 수업에 대한 환불 별도 없음\n\n(수강료는 일괄 납부 및 노쇼 방지를 위한 최소 금액임) \n\n○ 공공서비스예약 상 '심사'이지만, '선착순' 접수이며, 중복 신청 등을 확인 후 승인처리, 승인처리후 마이페이지에서 결제 가능\n\n정원 초과로 마감될 경우, 여석 발생시 순차적으로 연락드립니다. \n\n○ 수강료 면제\n\n- 면제대상: 기초생활보장 생계, 의료, 주거, 교육급여 수급가구 및 차상위계층*\n\n* 차상위계층: 차상위장애, 자활근로, 본인부담경감, 차상위계층 확인서 발급대상(구 우선돌봄 차상위), 법정 한부모보호가구\n\n- 필요서류\n\n① 감면대상자의 신분확인증: 주민등록증, 운전면허증 등\n\n② 대상자의 해당증명서: 국민기초생활수급자 증명서 또는 차상위계층 증명서 등 그 밖의 증명할 수 있는 서류\n\n- 면제신청방법\n\n&middot; 수업 3일전까지 영등포구청 체육진흥과 방문하여 상기 필요서류 실물 제출 필수(※ 미제출 시 수강자격 박탈) \n\n○ 운영기간 중 신규 접수 및 환불 방법 \n\n구 분 \n시 기 \n내 용 \n\n수 납 \n개강 전 \n- 상반기 또는 하반기에 해당하는 금액 선납 \n\n개강 후 \n- 해당 반기에서 참가의사를 밝힌 월을 포함 한 나머지 개월에 해당하는 각각의 수강료를 합산하여 금액 책정 및 수납 \n\n예시 ) 2026. 10. 1. 축구교실 초등B반 ( 주 1 회 수업 ) 참가 희망 시 , \n\n10월 수강료 5,000 원과 하 반기 (11~12 월 ) 의 나머지 2 개월분의 수강료 1만원 을 합산한…"
      },
      {
        "serviceId": "S260722133122098774",
        "title": "2026년 하반기 [영등포 축구&middot;풋살교실] 초등C반(초1~3학년, 토) 수강생 모집",
        "originalCategory": "스포츠",
        "category": "natureEnvironment",
        "statusText": "접수종료",
        "paidType": "유료",
        "targetText": "청소년(초등학교 1~3학년)",
        "audienceTags": [
          "children",
          "teen",
          "family"
        ],
        "receptionStartAt": "2026-08-01T09:00:00",
        "receptionEndAt": "2026-08-31T23:59:00",
        "useStartAt": "2026-07-30T00:00:00",
        "useEndAt": "2026-12-31T00:00:00",
        "serviceUrl": "https://yeyak.seoul.go.kr/web/reservation/selectReservView.do?rsv_svc_id=S260722133122098774",
        "imageUrl": "https://yeyak.seoul.go.kr/web/common/file/FileDown.do?file_id=1785811347299BSNTPWUI9HZ7ECPNMX6SUMWR3",
        "telephone": "02-2670-3138",
        "detailText": "1. 공공시설 예약서비스 이용시 필수 준수사항\n모든 서비스의 이용은 담당 기관의 규정에 따릅니다. 각 시설의 규정 및 허가조건을 반드시 준수하여야 합니다.\n각 관리기관의 시설물과 부대시설을 이용함에 있어 담당자들과 협의 후 사용합니다.\n각 관리기관의 사고 발생시 서울시청에서는 어떠한 책임도 지지않습니다.\n시설이용료 납부는 각 관리기관에서 규정에 준 합니다.\n본 사이트와 각 관리기관의 규정을 위반할시에는 시설이용 취소 및 시설이용 불허의 조치를 취할 수 있습니다.\n접수시간을 기준으로 브라우저에서 새로고침을 하면 변경된 정보를 볼 수 있습니다.\n2. 시설예약\n비회원일 경우에는 실명 확인을 통하여 사용하실 수 있으며 서울시 통합 회원에 가입 하시게 되면 서울시에서 제공하는 다양하고 많은 혜택을 받으실 수 있습니다.\n3. 상세내용\n하반기 영등포구 축구 및 풋살교실 \n\n○ 초등A반 운영 내용\n\n- 기 간: (하반기) 2026. 09. 07.(월) ~ 12. 27.(일) , 4개월 \n\n- 일 시: (주 1회) 토 12:00 ~ 14:00 \n\n- 대 상: 초등학교 1~3학년 \n\n- 수 강 료: 하반기 20,000원(※ 월별 금액 아님) \n\n※ 면제대상: 기초생활보장 생계, 의료, 주거, 교육급여 수급가구 및 차상위계층*\n\n* 차상위계층: 차상위장애, 자활근로, 본인부담경감, 차상위계층 확인서 발급대상(구 우선돌봄 차상위), 법정 한부모보호가구\n\n- 장 소: 대림운동장 축구장\n\n- 신청 방법: 인터넷예약(서울시공공서비스예약 홈페이지), 선착순 모집\n\n※ 심사로 되어 있으나, 중복 신청 등을 확인 후 신청한 순서대로 승인처리, 승인 후 마이페이지에서 결제 가능 \n\n○ 대상 및 종목, 기간 등은 운영 상황에 따라 변동 가능 \n\n○ 문 의: 영등포구청 체육진흥과 생활체육팀 02-2670-3138 4. 주의사항\n○ 대상 및 종목, 기간 등은 운영 상황에 따라 변동 가능 \n\n○ 본인 혹은 본인 자녀만 신청 가능하며 서울 거주 인증 후 신청 가능\n\n○ 유니폼(티셔츠) 별도 제공 없음 \n\n○ (초)미세먼지, 오존, 황사, 우천 경보 시 미운영 / 폭염, 한파 주의 및 경보 시 미운영하며, 해당 수업에 대한 환불 별도 없음\n\n(수강료는 일괄 납부 및 노쇼 방지를 위한 최소 금액임) \n\n○ 공공서비스예약 상 '심사'이지만, '선착순' 접수이며, 중복 신청 등을 확인 후 승인처리, 승인처리후 마이페이지에서 결제 가능\n\n정원 초과로 마감될 경우, 여석 발생시 순차적으로 연락드립니다. \n\n○ 수강료 면제\n\n- 면제대상: 기초생활보장 생계, 의료, 주거, 교육급여 수급가구 및 차상위계층*\n\n* 차상위계층: 차상위장애, 자활근로, 본인부담경감, 차상위계층 확인서 발급대상(구 우선돌봄 차상위), 법정 한부모보호가구\n\n- 필요서류\n\n① 감면대상자의 신분확인증: 주민등록증, 운전면허증 등\n\n② 대상자의 해당증명서: 국민기초생활수급자 증명서 또는 차상위계층 증명서 등 그 밖의 증명할 수 있는 서류\n\n- 면제신청방법\n\n&middot; 수업 3일전까지 영등포구청 체육진흥과 방문하여 상기 필요서류 실물 제출 필수(※ 미제출 시 수강자격 박탈) \n\n○ 운영기간 중 신규 접수 및 환불 방법 \n\n구 분 \n시 기 \n내 용 \n\n수 납 \n개강 전 \n- 상반기 또는 하반기에 해당하는 금액 선납 \n\n개강 후 \n- 해당 반기에서 참가의사를 밝힌 월을 포함 한 나머지 개월에 해당하는 각각의 수강료를 합산하여 금액 책정 및 수납 \n\n예시 ) 2026. 10. 1. 축구교실 초등C반 ( 주 1 회 수업 ) 참가 희망 시 , \n\n10월 수강료 5,000 원과 하 반기 (11~12 월 ) 의 나머지 2 개월분의 수강료 1만원 을 합산한…"
      },
      {
        "serviceId": "S260722133809621691",
        "title": "2026년 하반기 [영등포 축구&middot;풋살교실] 초등D반(초4~6학년, 토) 수강생 모집",
        "originalCategory": "스포츠",
        "category": "natureEnvironment",
        "statusText": "접수종료",
        "paidType": "유료",
        "targetText": "청소년(초등학교 4~6학년)",
        "audienceTags": [
          "children",
          "teen",
          "family"
        ],
        "receptionStartAt": "2026-08-01T09:00:00",
        "receptionEndAt": "2026-09-06T23:59:00",
        "useStartAt": "2026-07-30T00:00:00",
        "useEndAt": "2026-12-27T00:00:00",
        "serviceUrl": "https://yeyak.seoul.go.kr/web/reservation/selectReservView.do?rsv_svc_id=S260722133809621691",
        "imageUrl": "https://yeyak.seoul.go.kr/web/common/file/FileDown.do?file_id=17858113728818GEWMFILXMGO39B3044Q5N9EI",
        "telephone": "02-2670-3138",
        "detailText": "1. 공공시설 예약서비스 이용시 필수 준수사항\n모든 서비스의 이용은 담당 기관의 규정에 따릅니다. 각 시설의 규정 및 허가조건을 반드시 준수하여야 합니다.\n각 관리기관의 시설물과 부대시설을 이용함에 있어 담당자들과 협의 후 사용합니다.\n각 관리기관의 사고 발생시 서울시청에서는 어떠한 책임도 지지않습니다.\n시설이용료 납부는 각 관리기관에서 규정에 준 합니다.\n본 사이트와 각 관리기관의 규정을 위반할시에는 시설이용 취소 및 시설이용 불허의 조치를 취할 수 있습니다.\n접수시간을 기준으로 브라우저에서 새로고침을 하면 변경된 정보를 볼 수 있습니다.\n2. 시설예약\n비회원일 경우에는 실명 확인을 통하여 사용하실 수 있으며 서울시 통합 회원에 가입 하시게 되면 서울시에서 제공하는 다양하고 많은 혜택을 받으실 수 있습니다.\n3. 상세내용\n하반기 영등포구 축구 및 풋살교실 \n\n○ 초등B반 운영 내용\n\n- 기 간: (하반기) 2026. 09. 07.(월) ~ 12. 27.(일) , 4개월 \n\n- 일 시: (주 1회) 토 12:00 ~ 14:00 \n\n- 대 상: 초등학교 4~6학년 \n\n- 수 강 료: 하반기 20,000원(※ 월별 금액 아님) \n\n※ 면제대상: 기초생활보장 생계, 의료, 주거, 교육급여 수급가구 및 차상위계층*\n\n* 차상위계층: 차상위장애, 자활근로, 본인부담경감, 차상위계층 확인서 발급대상(구 우선돌봄 차상위), 법정 한부모보호가구\n\n- 장 소: 대림운동장 축구장\n\n- 신청 방법: 인터넷예약(서울시공공서비스예약 홈페이지), 선착순 모집\n\n※ 심사로 되어 있으나, 중복 신청 등을 확인 후 신청한 순서대로 승인처리, 승인 후 마이페이지에서 결제 가능 \n\n○ 대상 및 종목, 기간 등은 운영 상황에 따라 변동 가능 \n\n○ 문 의: 영등포구청 체육진흥과 생활체육팀 02-2670-3138 4. 주의사항\n○ 대상 및 종목, 기간 등은 운영 상황에 따라 변동 가능 \n\n○ 본인 혹은 본인 자녀만 신청 가능하며 서울 거주 인증 후 신청 가능\n\n○ 유니폼(티셔츠) 별도 제공 없음 \n\n○ (초)미세먼지, 오존, 황사, 우천 경보 시 미운영 / 폭염, 한파 주의 및 경보 시 미운영하며, 해당 수업에 대한 환불 별도 없음\n\n(수강료는 일괄 납부 및 노쇼 방지를 위한 최소 금액임) \n\n○ 공공서비스예약 상 '심사'이지만, '선착순' 접수이며, 중복 신청 등을 확인 후 승인처리, 승인처리후 마이페이지에서 결제 가능\n\n정원 초과로 마감될 경우, 여석 발생시 순차적으로 연락드립니다. \n\n○ 수강료 면제\n\n- 면제대상: 기초생활보장 생계, 의료, 주거, 교육급여 수급가구 및 차상위계층*\n\n* 차상위계층: 차상위장애, 자활근로, 본인부담경감, 차상위계층 확인서 발급대상(구 우선돌봄 차상위), 법정 한부모보호가구\n\n- 필요서류\n\n① 감면대상자의 신분확인증: 주민등록증, 운전면허증 등\n\n② 대상자의 해당증명서: 국민기초생활수급자 증명서 또는 차상위계층 증명서 등 그 밖의 증명할 수 있는 서류\n\n- 면제신청방법\n\n&middot; 수업 3일전까지 영등포구청 체육진흥과 방문하여 상기 필요서류 실물 제출 필수(※ 미제출 시 수강자격 박탈) \n\n○ 운영기간 중 신규 접수 및 환불 방법 \n\n구 분 \n시 기 \n내 용 \n\n수 납 \n개강 전 \n- 상반기 또는 하반기에 해당하는 금액 선납 \n\n개강 후 \n- 해당 반기에서 참가의사를 밝힌 월을 포함 한 나머지 개월에 해당하는 각각의 수강료를 합산하여 금액 책정 및 수납 \n\n예시 ) 2026. 10. 1. 축구교실 초등D반 ( 주 1 회 수업 ) 참가 희망 시 , \n\n10월 수강료 5,000 원과 하 반기 (11~12 월 ) 의 나머지 2 개월분의 수강료 1만원 을 합산한…"
      }
    ]
  },
  {
    "id": "seoul-education-8d992bc2",
    "name": "대림유수지클린센터 요가장",
    "fullPlaceName": "대림유수지클린센터 요가장",
    "operationScope": "insideSeoul",
    "district": "영등포구",
    "locationLabel": "서울 영등포구",
    "primaryCategory": "natureEnvironment",
    "categoryNames": [
      "natureEnvironment"
    ],
    "originalCategoryNames": [
      "스포츠"
    ],
    "longitude": 126.89448509990125,
    "latitude": 37.50421234524328,
    "imageUrl": "https://yeyak.seoul.go.kr/web/common/file/FileDown.do?file_id=17852226438527R2SGTYPWNTIPRUVFOIVUV9PP",
    "officialUrl": "https://yeyak.seoul.go.kr/web/reservation/selectReservView.do?rsv_svc_id=S260728160743683141",
    "programCount": 3,
    "programs": [
      {
        "serviceId": "S260728160743683141",
        "title": "2026년 하반기 영등포구 라인댄스교실 왕초급반",
        "originalCategory": "스포츠",
        "category": "natureEnvironment",
        "statusText": "접수종료",
        "paidType": "유료",
        "targetText": "제한없음(영등포구민)",
        "audienceTags": [
          "unspecified"
        ],
        "receptionStartAt": "2026-08-13T09:00:00",
        "receptionEndAt": "2026-08-19T18:00:00",
        "useStartAt": "2026-08-13T00:00:00",
        "useEndAt": "2026-12-30T00:00:00",
        "serviceUrl": "https://yeyak.seoul.go.kr/web/reservation/selectReservView.do?rsv_svc_id=S260728160743683141",
        "imageUrl": "https://yeyak.seoul.go.kr/web/common/file/FileDown.do?file_id=17852226438527R2SGTYPWNTIPRUVFOIVUV9PP",
        "telephone": "02-2670-3139",
        "detailText": "1. 공공시설 예약서비스 이용시 필수 준수사항\n모든 서비스의 이용은 담당 기관의 규정에 따릅니다. 각 시설의 규정 및 허가조건을 반드시 준수하여야 합니다.\n각 관리기관의 시설물과 부대시설을 이용함에 있어 담당자들과 협의 후 사용합니다.\n각 관리기관의 사고 발생시 서울시청에서는 어떠한 책임도 지지않습니다.\n시설이용료 납부는 각 관리기관에서 규정에 준 합니다.\n본 사이트와 각 관리기관의 규정을 위반할시에는 시설이용 취소 및 시설이용 불허의 조치를 취할 수 있습니다.\n접수시간을 기준으로 브라우저에서 새로고침을 하면 변경된 정보를 볼 수 있습니다.\n2. 시설예약\n비회원일 경우에는 실명 확인을 통하여 사용하실 수 있으며 서울시 통합 회원에 가입 하시게 되면 서울시에서 제공하는 다양하고 많은 혜택을 받으실 수 있습니다.\n3. 상세내용\n\n2026년 하반기 영등포구 라인댄스교실 왕초급반 \n\n▷ 운영장소: 대림유수지 클린센터 요가장(도신로 1-16)\n\n▷ 운영기간: 2026. 9. 2.(수) ~ 12. 30.(수) ※ 운영기간 변동가능\n\n▷ 운영시간: 매주 수, 금 13:30 ~ 14:20 \n\n▷ 모집대상: 영등포구민(수강자 선정 후 주민등록 초본으로 주소지 확인)\n\n※ 기한 내 초본 미제출 혹은 기재하신 주소지와 다를 경우 수강 취소 가능\n\n▷ 신청기간: 2026. 8. 13.(목) 09:00 ~ 19(수) 18:00 \n\n▷ 신청방법: &lsquo;서울시공공서비스예약&rsquo; 홈페이지 온라인 신청 혹은 영등포구청 체육진흥과(본관 5층) 방문 신 청\n\n※ 방문 시 신분증 지참, 본인 직접 신청가능, 대리 신청 불가\n\n▷ 선정방법: 모집인원 초과 시 전산 추첨 실시 \n\n▷ 선정안내: 8. 21.(금) 문자 통보 예정 ※ 변동 가능\n\n★ 연락처 오기재로 연락 불능 시 수강 취소됩니다.\n\n▷ 수강료: 48,000원(1개월 12,000원) \n\n- 수강료 납부 방법은 모집결과 문자 개별 통보시 안내 예정입니다.\n\n- 수강료 면제 대상: 기초생활수급자, 차상위계층, 기초연금수급자 (증빙서류 제출 必)\n\n▷ 문 의: 영등포구청 체육진흥과 생활체육팀 02-2670-3139 \n4. 주의사항\n■ 신청 인원이 정원의 50% 미달 시, 폐강 혹은 운영 일정 변경\n\n■ 개강일, 본인 여부 확인을 위한 신분증 확인 및 영등포구 주소지 확인을 위한 주민등록초본 반별 강사에게 제출 \n\n■ 운영기간 중 접수 및 환불 방법 \n\n구 분 \n시 기 \n내 용 \n\n수 납 \n개강 전 \n금액 선납 \n\n개강 후 \n수강 의사를 밝힌 월을 포함 한 나머지 개월에 해당하는 수강료 합산하여 금액 책정 \n\n환 불 \n개강 전 \n전액 환불 \n\n개강 후 \n취소의사를 밝힌 월을 제외한 나머지 개월 수강료 환불 \n\n※ 취소 의사를 밝힌 월의 1/2이 지나지 않은 경우, 해당 월 수강료 50% 및 나머지 개월 수강료를 합산하여 금액 책정 \n\n※ 회당 정산이 아닌 월별 금액 정산"
      },
      {
        "serviceId": "S260728162001658717",
        "title": "2026년 하반기 영등포구 라인댄스교실 중급반",
        "originalCategory": "스포츠",
        "category": "natureEnvironment",
        "statusText": "접수종료",
        "paidType": "유료",
        "targetText": "제한없음(영등포구민)",
        "audienceTags": [
          "unspecified"
        ],
        "receptionStartAt": "2026-08-13T09:00:00",
        "receptionEndAt": "2026-08-19T18:00:00",
        "useStartAt": "2026-08-13T00:00:00",
        "useEndAt": "2026-12-30T00:00:00",
        "serviceUrl": "https://yeyak.seoul.go.kr/web/reservation/selectReservView.do?rsv_svc_id=S260728162001658717",
        "imageUrl": "https://yeyak.seoul.go.kr/web/common/file/FileDown.do?file_id=1785223240078Y761UFC00CLOWAL5HLJ2JDDIJ",
        "telephone": "02-2670-3139",
        "detailText": "1. 공공시설 예약서비스 이용시 필수 준수사항\n모든 서비스의 이용은 담당 기관의 규정에 따릅니다. 각 시설의 규정 및 허가조건을 반드시 준수하여야 합니다.\n각 관리기관의 시설물과 부대시설을 이용함에 있어 담당자들과 협의 후 사용합니다.\n각 관리기관의 사고 발생시 서울시청에서는 어떠한 책임도 지지않습니다.\n시설이용료 납부는 각 관리기관에서 규정에 준 합니다.\n본 사이트와 각 관리기관의 규정을 위반할시에는 시설이용 취소 및 시설이용 불허의 조치를 취할 수 있습니다.\n접수시간을 기준으로 브라우저에서 새로고침을 하면 변경된 정보를 볼 수 있습니다.\n2. 시설예약\n비회원일 경우에는 실명 확인을 통하여 사용하실 수 있으며 서울시 통합 회원에 가입 하시게 되면 서울시에서 제공하는 다양하고 많은 혜택을 받으실 수 있습니다.\n3. 상세내용\n\n2026년 하반기 영등포구 라인댄스교실 초중급반 \n\n▷ 운영장소: 대림유수지 클린센터 요가장(도신로 1-16)\n\n▷ 운영기간: 2026. 9. 2.(수) ~ 12. 30.(수) ※ 운영기간 변동가능\n\n▷ 운영시간: 매주 수, 금 15:30 ~ 16:20 \n\n▷ 모집대상: 영등포구민(수강자 선정 후 주민등록 초본으로 주소지 확인)\n\n※ 기한 내 초본 미제출 혹은 기재하신 주소지와 다를 경우 수강 취소 가능\n\n▷ 신청기간: 2026. 8. 13.(목) 09:00 ~ 19(수) 18:00 \n\n▷ 신청방법: &lsquo;서울시공공서비스예약&rsquo; 홈페이지 온라인 신청 혹은 영등포구청 체육진흥과(본관 5층) 방문 신 청\n\n※ 방문 시 신분증 지참, 본인 직접 신청가능, 대리 신청 불가\n\n▷ 선정방법: 모집인원 초과 시 전산 추첨 실시 \n\n▷ 선정안내: 8. 21.(금) 문자 통보 예정 ※ 변동 가능\n\n★ 연락처 오기재로 연락 불능 시 수강 취소됩니다.\n\n▷ 수강료: 48,000원(1개월 12,000원) \n\n- 수강료 납부 방법은 모집결과 문자 개별 통보시 안내 예정입니다.\n\n- 수강료 면제 대상: 기초생활수급자, 차상위계층, 기초연금수급자 (증빙서류 제출 必)\n\n▷ 문 의: 영등포구청 체육진흥과 생활체육팀 02-2670-3139 \n4. 주의사항\n■ 신청 인원이 정원의 50% 미달 시, 폐강 혹은 운영 일정 변경\n\n■ 개강일, 본인 여부 확인을 위한 신분증 확인 및 영등포구 주소지 확인을 위한 주민등록초본 반별 강사에게 제출 \n\n■ 운영기간 중 접수 및 환불 방법 \n\n구 분 \n시 기 \n내 용 \n\n수 납 \n개강 전 \n금액 선납 \n\n개강 후 \n수강 의사를 밝힌 월을 포함 한 나머지 개월에 해당하는 수강료 합산하여 금액 책정 \n\n환 불 \n개강 전 \n전액 환불 \n\n개강 후 \n취소의사를 밝힌 월을 제외한 나머지 개월 수강료 환불 \n\n※ 취소 의사를 밝힌 월의 1/2이 지나지 않은 경우, 해당 월 수강료 50% 및 나머지 개월 수강료를 합산하여 금액 책정 \n\n※ 회당 정산이 아닌 월별 금액 정산"
      },
      {
        "serviceId": "S260728161247396183",
        "title": "2026년 하반기 영등포구 라인댄스교실 초중급반",
        "originalCategory": "스포츠",
        "category": "natureEnvironment",
        "statusText": "접수종료",
        "paidType": "유료",
        "targetText": "제한없음(영등포구민)",
        "audienceTags": [
          "unspecified"
        ],
        "receptionStartAt": "2026-08-13T09:00:00",
        "receptionEndAt": "2026-08-19T18:00:00",
        "useStartAt": "2026-08-13T00:00:00",
        "useEndAt": "2026-12-30T00:00:00",
        "serviceUrl": "https://yeyak.seoul.go.kr/web/reservation/selectReservView.do?rsv_svc_id=S260728161247396183",
        "imageUrl": "https://yeyak.seoul.go.kr/web/common/file/FileDown.do?file_id=178522283458704CXQHRN29NJ55THLYLVIHTDC",
        "telephone": "02-2670-3139",
        "detailText": "1. 공공시설 예약서비스 이용시 필수 준수사항\n모든 서비스의 이용은 담당 기관의 규정에 따릅니다. 각 시설의 규정 및 허가조건을 반드시 준수하여야 합니다.\n각 관리기관의 시설물과 부대시설을 이용함에 있어 담당자들과 협의 후 사용합니다.\n각 관리기관의 사고 발생시 서울시청에서는 어떠한 책임도 지지않습니다.\n시설이용료 납부는 각 관리기관에서 규정에 준 합니다.\n본 사이트와 각 관리기관의 규정을 위반할시에는 시설이용 취소 및 시설이용 불허의 조치를 취할 수 있습니다.\n접수시간을 기준으로 브라우저에서 새로고침을 하면 변경된 정보를 볼 수 있습니다.\n2. 시설예약\n비회원일 경우에는 실명 확인을 통하여 사용하실 수 있으며 서울시 통합 회원에 가입 하시게 되면 서울시에서 제공하는 다양하고 많은 혜택을 받으실 수 있습니다.\n3. 상세내용\n\n2026년 하반기 영등포구 라인댄스교실 초중급반 \n\n▷ 운영장소: 대림유수지 클린센터 요가장(도신로 1-16)\n\n▷ 운영기간: 2026. 9. 2.(수) ~ 12. 30.(수) ※ 운영기간 변동가능\n\n▷ 운영시간: 매주 수, 금 14:30 ~ 15:20 \n\n▷ 모집대상: 영등포구민(수강자 선정 후 주민등록 초본으로 주소지 확인)\n\n※ 기한 내 초본 미제출 혹은 기재하신 주소지와 다를 경우 수강 취소 가능\n\n▷ 신청기간: 2026. 8. 13.(목) 09:00 ~ 19(수) 18:00 \n\n▷ 신청방법: &lsquo;서울시공공서비스예약&rsquo; 홈페이지 온라인 신청 혹은 영등포구청 체육진흥과(본관 5층) 방문 신 청\n\n※ 방문 시 신분증 지참, 본인 직접 신청가능, 대리 신청 불가\n\n▷ 선정방법: 모집인원 초과 시 전산 추첨 실시 \n\n▷ 선정안내: 8. 21.(금) 문자 통보 예정 ※ 변동 가능\n\n★ 연락처 오기재로 연락 불능 시 수강 취소됩니다.\n\n▷ 수강료: 48,000원(1개월 12,000원) \n\n- 수강료 납부 방법은 모집결과 문자 개별 통보시 안내 예정입니다.\n\n- 수강료 면제 대상: 기초생활수급자, 차상위계층, 기초연금수급자 (증빙서류 제출 必)\n\n▷ 문 의: 영등포구청 체육진흥과 생활체육팀 02-2670-3139 \n4. 주의사항\n■ 신청 인원이 정원의 50% 미달 시, 폐강 혹은 운영 일정 변경\n\n■ 개강일, 본인 여부 확인을 위한 신분증 확인 및 영등포구 주소지 확인을 위한 주민등록초본 반별 강사에게 제출 \n\n■ 운영기간 중 접수 및 환불 방법 \n\n구 분 \n시 기 \n내 용 \n\n수 납 \n개강 전 \n금액 선납 \n\n개강 후 \n수강 의사를 밝힌 월을 포함 한 나머지 개월에 해당하는 수강료 합산하여 금액 책정 \n\n환 불 \n개강 전 \n전액 환불 \n\n개강 후 \n취소의사를 밝힌 월을 제외한 나머지 개월 수강료 환불 \n\n※ 취소 의사를 밝힌 월의 1/2이 지나지 않은 경우, 해당 월 수강료 50% 및 나머지 개월 수강료를 합산하여 금액 책정 \n\n※ 회당 정산이 아닌 월별 금액 정산"
      }
    ]
  },
  {
    "id": "seoul-education-1f1deec2",
    "name": "밤섬생태체험관",
    "fullPlaceName": "밤섬생태체험관",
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
    "longitude": 126.9328638413941,
    "latitude": 37.527085611463,
    "imageUrl": "https://yeyak.seoul.go.kr/web/common/file/FileDown.do?file_id=SVC_IMG_FILE_215147",
    "officialUrl": "https://yeyak.seoul.go.kr/web/reservation/selectReservView.do?rsv_svc_id=S181203132442183927",
    "programCount": 1,
    "programs": [
      {
        "serviceId": "S181203132442183927",
        "title": "밤섬생태체험관 한강겨울철새학교",
        "originalCategory": "자연/과학",
        "category": "natureEnvironment",
        "statusText": "접수중",
        "paidType": "무료",
        "targetText": "제한없음",
        "audienceTags": [
          "children",
          "family"
        ],
        "receptionStartAt": "2018-12-03T00:00:00",
        "receptionEndAt": "2026-12-31T00:00:00",
        "useStartAt": "2018-12-03T00:00:00",
        "useEndAt": "2026-12-31T00:00:00",
        "serviceUrl": "https://yeyak.seoul.go.kr/web/reservation/selectReservView.do?rsv_svc_id=S181203132442183927",
        "imageUrl": "https://yeyak.seoul.go.kr/web/common/file/FileDown.do?file_id=SVC_IMG_FILE_215147",
        "telephone": "02-3780-0849",
        "detailText": "1. 공공시설 예약서비스 이용시 필수 준수사항\n모든 서비스의 이용은 담당 기관의 규정에 따릅니다. 각 시설의 규정 및 허가조건을 반드시 준수하여야 합니다.\n각 관리기관의 시설물과 부대시설을 이용함에 있어 담당자들과 협의 후 사용합니다.\n각 관리기관의 사고 발생시 서울시청에서는 어떠한 책임도 지지않습니다.\n시설이용료 납부는 각 관리기관에서 규정에 준 합니다.\n본 사이트와 각 관리기관의 규정을 위반할시에는 시설이용 취소 및 시설이용 불허의 조치를 취할 수 있습니다.\n접수시간을 기준으로 브라우저에서 새로고침을 하면 변경된 정보를 볼 수 있습니다.\n2. 시설예약\n비회원일 경우에는 실명 확인을 통하여 사용하실 수 있으며 서울시 통합 회원에 가입 하시게 되면 서울시에서 제공하는 다양하고 많은 혜택을 받으실 수 있습니다.\n3. 상세내용\n활동명 : 밤섬생태체험관 한강겨울철새학교 \n\n활동내용\n\n- 우리나라에 찾아오는 겨울철새 알아보기\n\n- 망원경 , 쌍안경으로 겨울철새 관찰하기\n\n-관찰 후 기록장 작성 등 \n\n활동대상 \n\n-6세이상 참여가능 \n\n-어린이는 보호자와 동반하여 참여하셔야 합니다. \n\n12월 활동시간\n\n-12월 13일(일) 13:00~14:00\n\n-12월 13일(일) 15:00~16:00\n\n-12월 21일(월) 13:00~14:00\n\n-12월 21일(월) 15:00~16:00\n\n활동장소 : 마포대교 위 밤섬생태체험관(구. 한강공원 해넘이전망대)\n\n오시는 길 : 5호선 여의나루역 2번출구. 여의도공원 버스정류장에서 마포대교위 밤섬생태체험관(한강공원 해넘이전망대)으로 걸어오셔야(도보15분) 합니다\n\n# 주차장 : 여의도한강공원 2주차장\n\n# 화장실안내 :여의도한강공원 물빛광장 개방형화장실을 이용해주시기 바랍니다(도보5분) \n\n참고사항\n\n1. 접수시 참여가족수를 모두 신청해 주시기 바랍니다. 가족단위로 진행합니다.\n\n2. 프로그램 시간을 지켜주시기 바랍니다.\n\n3. 예약인원이 5명이하일 경우 프로그램이 취소될 수 있습니다\n\n4. 기상 및 현장상황에 따라 프로그램이 변동될 수 있습니다\n\n5. 프로그램은 어린이대상만 진행이 되며, 유아는 보호자와 동반하여 참여해야 합니다.\n\n4. 주의사항"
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
    "primaryCategory": "scienceDigital",
    "categoryNames": [
      "cookingFood",
      "natureEnvironment",
      "scienceDigital"
    ],
    "originalCategoryNames": [
      "기타",
      "청년정보"
    ],
    "longitude": null,
    "latitude": null,
    "imageUrl": "https://yeyak.seoul.go.kr/web/common/file/FileDown.do?file_id=1782438339762XMQU0NX9VU0T3UC02PZKB7DPG",
    "officialUrl": "https://yeyak.seoul.go.kr/web/reservation/selectReservView.do?rsv_svc_id=S260626104437983225",
    "programCount": 5,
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
        "serviceId": "S260714110129892535",
        "title": "서울시 노동자복지관 무료 야간 노무,법률상담",
        "originalCategory": "기타",
        "category": "cookingFood",
        "statusText": "접수중",
        "paidType": "무료",
        "targetText": "제한없음",
        "audienceTags": [
          "all",
          "teen"
        ],
        "receptionStartAt": "2026-07-14T00:00:00",
        "receptionEndAt": "2026-12-28T00:00:00",
        "useStartAt": "2026-07-14T00:00:00",
        "useEndAt": "2026-12-28T00:00:00",
        "serviceUrl": "https://yeyak.seoul.go.kr/web/reservation/selectReservView.do?rsv_svc_id=S260714110129892535",
        "imageUrl": "https://yeyak.seoul.go.kr/web/common/file/FileDown.do?file_id=1783995458060Y86KXNXGGL1J20W51FVYN6FZF",
        "telephone": "02-2636-5616",
        "detailText": "1. 공공시설 예약서비스 이용시 필수 준수사항\n모든 서비스의 이용은 담당 기관의 규정에 따릅니다. 각 시설의 규정 및 허가조건을 반드시 준수하여야 합니다.\n각 관리기관의 시설물과 부대시설을 이용함에 있어 담당자들과 협의 후 사용합니다.\n각 관리기관의 사고 발생시 서울시청에서는 어떠한 책임도 지지않습니다.\n시설이용료 납부는 각 관리기관에서 규정에 준 합니다.\n본 사이트와 각 관리기관의 규정을 위반할시에는 시설이용 취소 및 시설이용 불허의 조치를 취할 수 있습니다.\n접수시간을 기준으로 브라우저에서 새로고침을 하면 변경된 정보를 볼 수 있습니다.\n2. 시설예약\n비회원일 경우에는 실명 확인을 통하여 사용하실 수 있으며 서울시 통합 회원에 가입 하시게 되면 서울시에서 제공하는 다양하고 많은 혜택을 받으실 수 있습니다.\n3. 상세내용\n\n노동자들의 소중한 권익을 보호하고, 법적 어려움을 함께 해결하는 \n\n서울시 노동자복지관 노동법률 지원센터 \n\n일터에서 겪는 고민을 공정하고 전문적인 시각에서 지원해 드립니다.\n\n부당징계, 임금 체불, 권고사직 압박 등 다양한 노동 권익 침해 로 힘든 시간을 보내고 계신다면\n\n부담 없이 신청하셔서 전문 노무사 &bull; 변호사의 1:1 맞춤 상담 을 통해 해결의 실마리와 든든한 에너지를 가득 충전해 보세요. \n\n- \n\n01. 공간 및 서비스 정보 \n\n&bull; 위치 : 서울시 노동자복지관 2층 노동법률지원센터 (서울시 영등포구 국회대로44길 10) \n\n&bull; 이용 대상 : 법적 도움이 필요한 노동자 및 취약계층 근로자, 서울시민 누구나 무료 이용 \n\n&bull; 상담 서비스 \n\n⚖️전문 법률 및 노무 상담 : 부당징계, 임금 체불, 퇴직금 미지급 등 노동법 전반에 걸친 전문 상담 제공 \n🛡️ 권익 침해 법적 대응 : 부당 해고 및 권고사직 압박에 대한 정확한 법적 해석과 판단 지원 \n🏥 산업재해(산재) 법률 지원 : 까다로운 산재 신청 방법 및 법적 권리 구제 절차 안내 \n🤝 직장 내 괴롭힘&middot;인권 침해 상담 : 폭언, 괴롭힘 등으로 고통받는 근로자를 위한 공정한 전문 솔루션 제공 \n🚀 무료 법률구제 연계 : 단순 상담으로 해결하기 어려운 중대 사안은 서울시 노동권익센터와 연계하여 전문적인 법률구제 절차까지 전폭 지원 \n\n&bull; 상담 원칙 : 1:1 심층 법률상담 내용은 관련 법령에 의거하여 철저히 비밀이 보장 되므로 안심하고 이용하셔도 됩니다. \n\n02. 이용 안내 \n\n- 무료 노무상담 : 평일 10:00 ~ 17:00 (휴게시간 12:00~13:00) \n\n- 무료 법률상담 : 매월 2, 4주차 목요일 09:30 ~ 17:30 (휴게시간 12:00~13:00) \n\n- 무료 야간 노무상담 : 매주 월요일 18:00 ~ 21:00 (7월 20일부터 12월 28일까지 진행)\n\n*상담 일정은 기관, 상담사 사정에 따라 변경될 수 있으니 방문 전 미리 전화로 일정을 재확인해 주시기 바랍니다. \n\n&bull; 상담 방식 : \n\n대면 상담 (심도 있는 1:1 상담을 위해 사전 예약 후 방문 권장 ) \n온라인 상담 게시판 ( 공식 홈페이지 [상담신청 - 법률상담] 메뉴 활용) \n\n※ 가급적이면 게시판 상담보다는 전화상담(T. 02-2636-5616)또는 방문 상담을 활용해주시기를 권장합니다 . \n\n※ 사전 예약 후 방문하시면 대기 시간 없이 원활한 상담이 가능합니다. \n\n&bull; 접수 및 문의번호 : 📞 02-2636-5616 (부재중 일시 ***)\n\n03. 이용수칙 및 준비사항 \n\n&bull; 권장 사항 : 더욱 구체적인 법률 검토를 원하실 경우 근로계약서, 급여명세서 등 사건과 관련된 구체적인 사실관계 증빙 자료를…"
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
      },
      {
        "serviceId": "S261105172434508467",
        "title": "중장년 재취업 리부팅 (2차) (무료)",
        "originalCategory": "기타",
        "category": "scienceDigital",
        "statusText": "접수종료",
        "paidType": "무료",
        "targetText": "제한없음",
        "audienceTags": [
          "adult"
        ],
        "receptionStartAt": "2026-11-12T00:00:00",
        "receptionEndAt": "2026-11-30T23:59:00",
        "useStartAt": "2026-11-12T00:00:00",
        "useEndAt": "2026-12-10T00:00:00",
        "serviceUrl": "https://yeyak.seoul.go.kr/web/reservation/selectReservView.do?rsv_svc_id=S261105172434508467",
        "imageUrl": "https://yeyak.seoul.go.kr/web/common/file/FileDown.do?file_id=1795587051101DZEB5Z1Q3JVGQFB0M57HYZM3L",
        "telephone": "02-2038-2782",
        "detailText": "1. 공공시설 예약서비스 이용시 필수 준수사항\n모든 서비스의 이용은 담당 기관의 규정에 따릅니다. 각 시설의 규정 및 허가조건을 반드시 준수하여야 합니다.\n각 관리기관의 시설물과 부대시설을 이용함에 있어 담당자들과 협의 후 사용합니다.\n각 관리기관의 사고 발생시 서울시청에서는 어떠한 책임도 지지않습니다.\n시설이용료 납부는 각 관리기관에서 규정에 준 합니다.\n본 사이트와 각 관리기관의 규정을 위반할시에는 시설이용 취소 및 시설이용 불허의 조치를 취할 수 있습니다.\n접수시간을 기준으로 브라우저에서 새로고침을 하면 변경된 정보를 볼 수 있습니다.\n2. 시설예약\n비회원일 경우에는 실명 확인을 통하여 사용하실 수 있으며 서울시 통합 회원에 가입 하시게 되면 서울시에서 제공하는 다양하고 많은 혜택을 받으실 수 있습니다.\n3. 상세내용\n\n🌱 서울시 노동자복지관과 함께하는 중장년 재취업 리부팅 교육 (2차) 안내 🌱 \n\n새로운 도약과 인생 2막을 준비하는 중장년 구직자 여러분을 초대합니다~ \n\n본 프로그램은 인생 주기 균형 설계를 돕기 위해 서울시 노동자복지관에서 진행하는 맞춤형 경력 개발 교육입니다.\n\n흥미 탐색부터 경력 재설계, 취업 실전 전략과 최신 트렌드인 AI 활용 역량 강화까지! 재취업을 위한 핵심 코스를 한 곳에서 만나 보세요. ✨\n\n지금 바로 신청하시고, 든든한 인생 2막을 리부팅!💼🔥 👍 \n\n🚀 지금 바로 신청하기 \n\n&bull; 실시간 일정 확인 및 접수: 사전 신청 필수 \n\n👉 서울시 노동자복지관 홈페이지 - [프로그램 신청하기] \n\nhttps://www.seoulworker.org/sub_program/application.php#docScroll \n\n&bull; 문의 전화 \n\n📞 02-2038-2782 \n\n🙋 01. 모집 대상 : 새로운 도약을 희망하는 중장년 구직자 15명 \n\n&bull; 1순위 : 플랫폼 이동노동자, 프리랜서 및 특수고용형태 근로자, 저임금 현장 서비스직 및 감정노동자 \n\n&bull; 2순위 : 재취업준비자, 은퇴자, 주부, 기타 비노동자 등 \n\n&bull; 3순위 : 직장인 \n\n&bull; 참여자 결정 : 모집 중 개별 통보 \n\n⏰ 02. 교육 일정 및 장소 \n\n&bull; 일정\n\n- 2026. 11. 12. (목) ~ 11. 30. (월) / 매주 화, 목 19:00~21:00 \n\n- 총 4회차 \n\n&bull; 장소 : 서울특별시 영등포구 국회대로 44길 10 (영등포동7가), 서울시 노동자복지관 제2강의실 \n\n📝 03. 교육 내용 \n\n&bull; 흥미 탐색 및 직무 전문성 파악, 경력 재설계, 취업 실전 전략, AI 활용 역량 강화 등 \n\n&bull; 1~2차시 : 흥미 탐색과 재능 찾기, 직무 전문성 파악 (실습) \n\n&bull; 3차시 : 지금 할 수 있는 일과 새롭게 시도할 수 있는 일, 장시간 준비가 필요한 일 찾기 (이론/실습) \n\n&bull; 4차시 : 일/ 활동 정보 탐색방법 (이론/실습), 정부 고용지원정책 및 기관 소개, 최근 고용시장 트렌드 (중장년과 AI 리터러시) \n\n&bull; 자세한 내용의 강의계획서는 첨부파일에서도 다운 가능 \n\n💰 04. 수강 혜택 \n\n&bull; 수강료 전액 무료 \n\n&bull; 교재(워크북) 제공 \n\n📢 05. 접수 기간 \n\n&bull; 2026. 11. 12. (목) ~ 11. 30. (월) \n\n&bull; 2026. 11. 12. (목) 00:00 모집 시작 (자정) \n\n\" 서울시 노동자 복지관은 노동자 여러분의 든든한 버팀목이 되겠습니다! 언제든 편하게 방문해 주세요 :) \" \n\n4. 주의사항\n\n⚠️ 신청 전 꼭 확인해 주세요! ⚠️ \n\n1️⃣ 홈페이지 예…"
      },
      {
        "serviceId": "S261118171030308960",
        "title": "청년들을 위한 취업특강",
        "originalCategory": "청년정보",
        "category": "scienceDigital",
        "statusText": "접수종료",
        "paidType": "무료",
        "targetText": "청년",
        "audienceTags": [
          "youth"
        ],
        "receptionStartAt": "2026-11-20T00:00:00",
        "receptionEndAt": "2026-12-01T23:59:00",
        "useStartAt": "2026-11-20T00:00:00",
        "useEndAt": "2026-12-08T00:00:00",
        "serviceUrl": "https://yeyak.seoul.go.kr/web/reservation/selectReservView.do?rsv_svc_id=S261118171030308960",
        "imageUrl": "https://yeyak.seoul.go.kr/web/common/file/FileDown.do?file_id=1794989429127U5BMNHKF0FFTEF3OKBQ0ZL0CB",
        "telephone": "02-2038-2603",
        "detailText": "1. 공공시설 예약서비스 이용시 필수 준수사항\n모든 서비스의 이용은 담당 기관의 규정에 따릅니다. 각 시설의 규정 및 허가조건을 반드시 준수하여야 합니다.\n각 관리기관의 시설물과 부대시설을 이용함에 있어 담당자들과 협의 후 사용합니다.\n각 관리기관의 사고 발생시 서울시청에서는 어떠한 책임도 지지않습니다.\n시설이용료 납부는 각 관리기관에서 규정에 준 합니다.\n본 사이트와 각 관리기관의 규정을 위반할시에는 시설이용 취소 및 시설이용 불허의 조치를 취할 수 있습니다.\n접수시간을 기준으로 브라우저에서 새로고침을 하면 변경된 정보를 볼 수 있습니다.\n2. 시설예약\n비회원일 경우에는 실명 확인을 통하여 사용하실 수 있으며 서울시 통합 회원에 가입 하시게 되면 서울시에서 제공하는 다양하고 많은 혜택을 받으실 수 있습니다.\n3. 상세내용\n\n청년들을 위한 취업특강 \n\n교육 내용 \n\n본 프로그램은 취업 관련으로 경력직 선호 및 높은 스펙으로 인해 구직이 어려운 청년들 대상으로 이를 보완 하고자 취업역량 강화 및 구직 방향성 확보를 위한 프로그램 입니다. \n\n모집 일정 \n\n2026. 11. 20 (금) ~ 12. 02 (수) / 11. 20 (금) 00:00 모집 시작 \n\n프로그램 일정 \n\n2026. 12. 07 (월) ~ 12. 08 (화) / 월, 화 13:00~15:00 \n12월 7일 : 면접특강 (스피치 교육) \n12월 8일 : AI 활용 자기소개서 작성 (쳇GPT, 제미나이 어플 설치 필요) \n\n장소 \n\n서울특별시 영등포구 국회대로 44길 10 (영등포동7가), 서울시 노동자복지관 \n5층 소강당 : 12월 7일 면접특강 (스피치 교육) \n1층 제1강의실 : 12월 8일 AI 활용 자기소개서 작성 \n\n참여 대상 \n\n구직 청년 만 18세 ~ 만 39세 \n1순위 : 구직활동 청년 \n2순위 : 재취업준비자, 은퇴자, 주부, 기타 비노동자 등 \n참여자 결정 : 모집 중 개별 통보 \n\n수강료 \n\n수강료 무료 \n노트 및 필기도구 (개인 지참) \n\n참여 방법 \n\n서울시노동자복지관 홈페이지 프로그램 신청 \n프로그램 인원 선발 시 결과 문자 통보 \n\n문의 \n\n02-2038-2603 \n\n4. 주의사항\n※본 프로그램은 서울시 노동자복지관에서 프로그램 신청이 가능합니다.\n\n※12월 7일(면접특강), 12월 8일(AI 활용 자기소개서 특강) 총 2개 프로그램 입니다."
      }
    ]
  },
  {
    "id": "seoul-education-6f35b318",
    "name": "서울청년센터 영등포",
    "fullPlaceName": "서울청년센터 영등포",
    "operationScope": "insideSeoul",
    "district": "영등포구",
    "locationLabel": "서울 영등포구",
    "primaryCategory": "cookingFood",
    "categoryNames": [
      "cookingFood",
      "natureEnvironment"
    ],
    "originalCategoryNames": [
      "청년정보"
    ],
    "longitude": 126.89513,
    "latitude": 37.52206,
    "imageUrl": "https://yeyak.seoul.go.kr/web/common/file/FileDown.do?file_id=17956084339390UZD7J8TMO34ZV1JYH97WXF7O",
    "officialUrl": "https://yeyak.seoul.go.kr/web/reservation/selectReservView.do?rsv_svc_id=S261125210515076500",
    "programCount": 2,
    "programs": [
      {
        "serviceId": "S261204153747995611",
        "title": "[서울청년센터 영등포] 연말정산 완전정복 특강",
        "originalCategory": "청년정보",
        "category": "natureEnvironment",
        "statusText": "접수중",
        "paidType": "무료",
        "targetText": "청년",
        "audienceTags": [
          "all",
          "youth"
        ],
        "receptionStartAt": "2026-12-04T00:00:00",
        "receptionEndAt": "2026-12-11T23:59:00",
        "useStartAt": "2026-12-04T00:00:00",
        "useEndAt": "2026-12-16T00:00:00",
        "serviceUrl": "https://yeyak.seoul.go.kr/web/reservation/selectReservView.do?rsv_svc_id=S261204153747995611",
        "imageUrl": "https://yeyak.seoul.go.kr/web/common/file/FileDown.do?file_id=1796366519479M88ATEU7U6X32AVSK1UVRJDAZ",
        "telephone": "02-2069-0254",
        "detailText": "1. 공공시설 예약서비스 이용시 필수 준수사항\n모든 서비스의 이용은 담당 기관의 규정에 따릅니다. 각 시설의 규정 및 허가조건을 반드시 준수하여야 합니다.\n각 관리기관의 시설물과 부대시설을 이용함에 있어 담당자들과 협의 후 사용합니다.\n각 관리기관의 사고 발생시 서울시청에서는 어떠한 책임도 지지않습니다.\n시설이용료 납부는 각 관리기관에서 규정에 준 합니다.\n본 사이트와 각 관리기관의 규정을 위반할시에는 시설이용 취소 및 시설이용 불허의 조치를 취할 수 있습니다.\n접수시간을 기준으로 브라우저에서 새로고침을 하면 변경된 정보를 볼 수 있습니다.\n2. 시설예약\n비회원일 경우에는 실명 확인을 통하여 사용하실 수 있으며 서울시 통합 회원에 가입 하시게 되면 서울시에서 제공하는 다양하고 많은 혜택을 받으실 수 있습니다.\n3. 상세내용\n\n[연말정산 완전정복 모집] \n\n- 영등포 청년세무사가 알려주는 연말정산 이야기 - \n\n안녕하세요~~서울청년센터 영등포 써니 매니저입니다. \n\n&ldquo;2026 연말정산을 준비하는 청년들을 위해\n\n영등포구 거주 청년세무사와 함께하는 실전 강의를 마련했습니다.&rdquo;\n\n챙길 수 있는 건 챙기고, 버릴 건 버리는 법.\n\n현장에서 일하는 청년세무사가 직접 알려드립니다. \n\n💸신청 대상 \n\n연말정산&middot;절세&middot;재무관리 등\n\n&lsquo;돈을 더 잘 벌고, 더 잘 챙기고 싶은 청년&rsquo; 누구나\n\n*공고일 기준 19~39세\n\n(의무복무 제대군인의 경우, 복무기간 고려하여 최대 3년 이내 연령 상한 연장 적용)\n\n*우대사항 : 영등포 거주 청년 \n\n💸 진행일시 \n\n2026년 12월 16일 수요일 19시~21시 \n\n💸 진행장소 \n\n서울청년센터 영등포 배움포랑 1 \n\n서울시 영등포구 당산로83 한화포레나 당산 2층 \n\n💸 모집기간 \n\n12월 4일(금) ~ 12월 11일(금) \n\n💸 모집 발표 \n\n12월 14일(월) 18시 이전 02-2069-0254 번호로 문자 개별 안내 \n\n* 참여자 발표일에 선발 완료된 분에게만 02-2069-0254 번호로 선정문자 발송 및 개별 연락 \n\n💸 모집 인원 \n\n20명 \n\n* 우대: 영등포 거주 청년, 프로그램 신규참여자, 신청서 성실기입자 등\n\n3 배수 이상 신청시 조기 마감! \n\n💸 문의사항 \n\n서울청년센터 영등포 써니 매니저 / 02-2069-0254 \n\n❗ 프로그램 세부 내용은 운영 환경에 따라 일부 조정될 수 있습니다. \n\n❗ 프로그램 신청 후 불참 시, 타 프로그램 참여에 제한이 생길 수 있습니다. (당일 취소 건 포함) \n\n4. 주의사항\n\n❗ 프로그램 신청 후 불참 시 , 타 프로그램 참여에 제한이 생길 수 있습니다 . ( 당일 취소 건 포함 ) \n\n1. 선정 완료시 프로그램 ( 대면 ) 참여 필수 \n\n2. 노쇼발생 시 추후 영등포 프로그램 참여 제한 \n\n3. 프로그램 신청 후 불참 시 , \n\n타 프로그램 참여에 제한이 생길 수 있습니다 . \n\n( 당일 취소 건 포함 )"
      },
      {
        "serviceId": "S261125210515076500",
        "title": "12월 6일 영등포티톡 <청년반점 : 아삭 숙주짜장면>",
        "originalCategory": "청년정보",
        "category": "cookingFood",
        "statusText": "접수종료",
        "paidType": "무료",
        "targetText": "청년",
        "audienceTags": [
          "youth"
        ],
        "receptionStartAt": "2026-11-25T00:00:00",
        "receptionEndAt": "2026-12-04T00:00:00",
        "useStartAt": "2026-11-25T00:00:00",
        "useEndAt": "2026-12-06T00:00:00",
        "serviceUrl": "https://yeyak.seoul.go.kr/web/reservation/selectReservView.do?rsv_svc_id=S261125210515076500",
        "imageUrl": "https://yeyak.seoul.go.kr/web/common/file/FileDown.do?file_id=17956084339390UZD7J8TMO34ZV1JYH97WXF7O",
        "telephone": "02-2069-0249 / 02-2069-0246",
        "detailText": "1. 공공시설 예약서비스 이용시 필수 준수사항\n모든 서비스의 이용은 담당 기관의 규정에 따릅니다. 각 시설의 규정 및 허가조건을 반드시 준수하여야 합니다.\n각 관리기관의 시설물과 부대시설을 이용함에 있어 담당자들과 협의 후 사용합니다.\n각 관리기관의 사고 발생시 서울시청에서는 어떠한 책임도 지지않습니다.\n시설이용료 납부는 각 관리기관에서 규정에 준 합니다.\n본 사이트와 각 관리기관의 규정을 위반할시에는 시설이용 취소 및 시설이용 불허의 조치를 취할 수 있습니다.\n접수시간을 기준으로 브라우저에서 새로고침을 하면 변경된 정보를 볼 수 있습니다.\n2. 시설예약\n비회원일 경우에는 실명 확인을 통하여 사용하실 수 있으며 서울시 통합 회원에 가입 하시게 되면 서울시에서 제공하는 다양하고 많은 혜택을 받으실 수 있습니다.\n3. 상세내용\n\n🍜 영등포 티톡 <청년반점> OPEN! 🐯\n\n이번 청년반점의 메뉴는 바로바로~\n\n아삭한 숙주가 듬뿍 올라간 숙주 짜파게티! 🍜\n\n함께 요리하고 맛있게 먹으면서 청년정책 이야기도 나눠봐요. 💬\n\n맛있는 한 끼와 새로운 만남이 기다리는 청년반점!\n\n이번에도 함께해요. ❤️\n\n📌 모집 안내 \n\n모집기간 11. 25.(수) ~ 12. 3.(목) 14:00까지\n\n선정발표 12. 3.(목) 14:00\n\n진행일시 12. 6.(일) 오전 11:00\n\n장소 서울청년센터 영등포\n\n※ 선정자 개별 연락\n\n🍜 숙주 짜파게티 먹으러 청년반점으로 오세요!\n\n#서울청년센터영등포 #영등포티톡 #청년반점 #숙주짜파게티 #청년모임 #청년정책 #영등포청년\n\n📌 문의 \n\n02-2069-0249 \n\n4. 주의사항\n\n* 당일 노쇼발생 시 추후 청년센터 영등포 프로그램 참여 제한 !!!!!! \n\n* 예약시 신청자와 이용자의 정보가 다를 경우 선정이 불가하오니 반드시 본인 계정으로 예약바랍니다. \n\n* 신청자 정보 > 휴대폰 SMS 수신거부 체크 시 안내 문자 수신이 불가할 수 있으니 이 점 유의해주세요.\n\n운영 시간: 10시 - 22시 / 토요일 10시 - 17시 (공휴일, 일요일 휴무)\n\n문의: 02-2069-0249 마리매니저 \n\n<필독>선정결과 확인 방법 \n\n* 신청(예약) 완료시: 카카오톡(서울톡을 통해 \"심사중\" 메세지 발송됨\n\n* 선정 완료시(최종확정): 개별 문자를 통해 최종선정 메세지 발송됨---> 선정자에 한해 메세지 발송됨 \n* 대기자 연락 시 연락이 되지 않으면 바로 다음 대기자에게 순번이 넘어가오니 이 점 양해 부탁드립니다."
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
    "imageUrl": "https://yeyak.seoul.go.kr/web/common/file/FileDown.do?file_id=17957415553945BZN3528EB9REF1AYOLSJY4ZW",
    "officialUrl": "https://yeyak.seoul.go.kr/web/reservation/selectReservView.do?rsv_svc_id=S261127094256947273",
    "programCount": 1,
    "programs": [
      {
        "serviceId": "S261127094256947273",
        "title": "[강서습지] 한강공원의 새(양화한강공원)",
        "originalCategory": "자연/과학",
        "category": "natureEnvironment",
        "statusText": "접수중",
        "paidType": "무료",
        "targetText": "가족(초등이상 포함 가족)",
        "audienceTags": [
          "children",
          "family"
        ],
        "receptionStartAt": "2026-11-27T00:00:00",
        "receptionEndAt": "2026-12-31T00:00:00",
        "useStartAt": "2026-11-27T00:00:00",
        "useEndAt": "2026-12-31T00:00:00",
        "serviceUrl": "https://yeyak.seoul.go.kr/web/reservation/selectReservView.do?rsv_svc_id=S261127094256947273",
        "imageUrl": "https://yeyak.seoul.go.kr/web/common/file/FileDown.do?file_id=17957415553945BZN3528EB9REF1AYOLSJY4ZW",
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
    "imageUrl": "https://yeyak.seoul.go.kr/web/common/file/FileDown.do?file_id=17944676223110INMNOIX99CZ5YG3LOJG2U3F5",
    "officialUrl": "https://yeyak.seoul.go.kr/web/reservation/selectReservView.do?rsv_svc_id=S261112161343119940",
    "programCount": 1,
    "programs": [
      {
        "serviceId": "S261112161343119940",
        "title": "샛강생태세미나(도심속 생태계)",
        "originalCategory": "자연/과학",
        "category": "craftMaking",
        "statusText": "예약마감",
        "paidType": "무료",
        "targetText": "성인( 생태 정원 환경에 관심있는 시민,전문가,성인)",
        "audienceTags": [
          "adult"
        ],
        "receptionStartAt": "2026-11-12T00:00:00",
        "receptionEndAt": "2026-12-16T00:00:00",
        "useStartAt": "2026-11-12T00:00:00",
        "useEndAt": "2026-12-16T00:00:00",
        "serviceUrl": "https://yeyak.seoul.go.kr/web/reservation/selectReservView.do?rsv_svc_id=S261112161343119940",
        "imageUrl": "https://yeyak.seoul.go.kr/web/common/file/FileDown.do?file_id=17944676223110INMNOIX99CZ5YG3LOJG2U3F5",
        "telephone": "02-784-0545",
        "detailText": "1. 공공시설 예약서비스 이용시 필수 준수사항\n모든 서비스의 이용은 담당 기관의 규정에 따릅니다. 각 시설의 규정 및 허가조건을 반드시 준수하여야 합니다.\n각 관리기관의 시설물과 부대시설을 이용함에 있어 담당자들과 협의 후 사용합니다.\n각 관리기관의 사고 발생시 서울시청에서는 어떠한 책임도 지지않습니다.\n시설이용료 납부는 각 관리기관에서 규정에 준 합니다.\n본 사이트와 각 관리기관의 규정을 위반할시에는 시설이용 취소 및 시설이용 불허의 조치를 취할 수 있습니다.\n접수시간을 기준으로 브라우저에서 새로고침을 하면 변경된 정보를 볼 수 있습니다.\n2. 시설예약\n비회원일 경우에는 실명 확인을 통하여 사용하실 수 있으며 서울시 통합 회원에 가입 하시게 되면 서울시에서 제공하는 다양하고 많은 혜택을 받으실 수 있습니다.\n3. 상세내용\n여의도샛강생태공원 심화 생태교육 프로그램 샛강생태세미나\n\n생태공원의 식물, 동물, 습지부터 정원 관리와 생태 치유까지, 도심 속 자연을 깊이 있게 이해하고 직접 실습하며 배우는 전문 생태 세미나입니다.\n\n(※ 세미나 주제는 회차 및 당일 현장 상황에 따라 변경될 수 있습니다.)\n\n※프로그램 주요 내용 (분야별 교육 주제)\n\n매월 선정된 주제에 따라 아래 과정 중 해당 회차에 맞는 강의 및 활동이 진행됩니다.\n\n●생태,정원 전문 강의(식물, 수목, 조류, 곤충, 습지 등)\n\n●현장 탐방 및 실습, 체험 (생물 모니터링, 수목 관리, 생태 치유 등)\n\n※ 운영 및 신청 안내\n\n만나는 장소 : 여의샛강생태체험관 1층 입구 (또는 세미나실)\n\n참여 대상 : 생태&middot;정원&middot;환경에 관심 있는 시민, 전문가, 성인 (※ 회차별 세부 대상 상이)\n\n신청 방법 : 서울특별시공공서비스예약 및 현장 접수진행\n\n일시 : 12.2 / 12.16 13:00~17:00 (※ 회차별 일정 확인 필수)\n\n준 비 물 : 필기도구, 편안하고 활동적인 복장, 모자, 개인 물병\n\n참가 비용 : 무료\n\n문 의 처 : 여의샛강생태체험관 / 사단법인 이음숲 02-784-0545 (***)\n\n(※ 일과 중에만 문의가 가능합니다. 09:00~18:00)\n\n[여의샛강생태체험관 이용안내]\n\n여의샛강생태체험관은 설&middot;추석 명절, 근로자의 날에는 휴관합니다.\n\n여의샛강생태체험관은 오전 9시~오후 6시까지 운영합니다. 4. 주의사항\n예약자 안내사항 \n\n1. 예약 취소는 1 일 전까지 마이페이지를 통해 취소해 주세요 . \n\n2. 무단 미참석 ( 노쇼 ) 은 타인의 체험 기회를 뺏습니다 . \n\n3. 예약한 시간에 도착해 주세요 . \n\n4. 프로그램 참여 시 개인정보 동의서에 꼭 서명해 주세요 . \n\n5. 프로그램 참여 시 전문 해설가의 안내에 반드시 따라 주셔야 합니다 . \n\n6. 프로그램 이용 시 발생하는 안전사고 책임은 본인에게 있습니다 . \n\n7. 참석을 못할 경우 사전에 꼭 연락을 주세요 . (***) \n\n8. 개인 식수가 필요한 경우 따로 준비해 주세요 . \n\n9. 주차장은 주차 요금이 발생합니다 . 대중교통 이용 시 아래 참고 바랍니다 \n\n10. 주차비 지원은 되지 않습니다 . \n\n11. 기상 여건 및 현장 상황에 따라 프로그램이 변경될 수 있습니다 \n\n12. 별도 취소 안내가 없으면 우천 시에도 프로그램이 진행됩니다 \n\n( 기상 및 운영기관 사정으로 프로그램 취소시 사전 안내해 드립니다 .) \n\n13. 프로그램 진행 시 활동 내용 사진을 촬영할 수 있으며 사진은 보고서 작성 또는 홍보용 자료로 이용될 수 있습니다 . ( 개인 정보 이용 동의서에 서명 ) \n\n여의샛강생태체험관 ( 주차장 없음 ) \n\n서울시 영등포구 여의동로 48 (02-784-0545/***)…"
      }
    ]
  },
  {
    "id": "seoul-education-c99fa4ab",
    "name": "서울청년센터 은평",
    "fullPlaceName": "서울청년센터 은평",
    "operationScope": "insideSeoul",
    "district": "은평구",
    "locationLabel": "서울 은평구",
    "primaryCategory": "natureEnvironment",
    "categoryNames": [
      "natureEnvironment"
    ],
    "originalCategoryNames": [
      "청년정보"
    ],
    "longitude": 126.92856268280146,
    "latitude": 37.6106140784361,
    "imageUrl": "https://yeyak.seoul.go.kr/web/common/file/FileDown.do?file_id=17960012843964TG31XCOHUD5ELXLMYC1BMHRQ",
    "officialUrl": "https://yeyak.seoul.go.kr/web/reservation/selectReservView.do?rsv_svc_id=S261130092938380491",
    "programCount": 1,
    "programs": [
      {
        "serviceId": "S261130092938380491",
        "title": "서울청년센터 은평 12월 티톡 &amp;amp;lt;소소한 연말, 마음나눔 티톡&amp;amp;gt;참여자 모집",
        "originalCategory": "청년정보",
        "category": "natureEnvironment",
        "statusText": "접수중",
        "paidType": "무료",
        "targetText": "청년(19~39세)",
        "audienceTags": [
          "youth"
        ],
        "receptionStartAt": "2026-11-30T00:00:00",
        "receptionEndAt": "2026-12-10T13:00:00",
        "useStartAt": "2026-11-30T00:00:00",
        "useEndAt": "2026-12-15T00:00:00",
        "serviceUrl": "https://yeyak.seoul.go.kr/web/reservation/selectReservView.do?rsv_svc_id=S261130092938380491",
        "imageUrl": "https://yeyak.seoul.go.kr/web/common/file/FileDown.do?file_id=17960012843964TG31XCOHUD5ELXLMYC1BMHRQ",
        "telephone": "02-351-3503",
        "detailText": "1. 공공시설 예약서비스 이용시 필수 준수사항\n모든 서비스의 이용은 담당 기관의 규정에 따릅니다. 각 시설의 규정 및 허가조건을 반드시 준수하여야 합니다.\n각 관리기관의 시설물과 부대시설을 이용함에 있어 담당자들과 협의 후 사용합니다.\n각 관리기관의 사고 발생시 서울시청에서는 어떠한 책임도 지지않습니다.\n시설이용료 납부는 각 관리기관에서 규정에 준 합니다.\n본 사이트와 각 관리기관의 규정을 위반할시에는 시설이용 취소 및 시설이용 불허의 조치를 취할 수 있습니다.\n접수시간을 기준으로 브라우저에서 새로고침을 하면 변경된 정보를 볼 수 있습니다.\n2. 시설예약\n비회원일 경우에는 실명 확인을 통하여 사용하실 수 있으며 서울시 통합 회원에 가입 하시게 되면 서울시에서 제공하는 다양하고 많은 혜택을 받으실 수 있습니다.\n3. 상세내용\n\n** 프로그램 진행 시간은 아래 안내문에 기재된 시간을 기준으로 확인해 주세요. \n\n상단 접수 회차 선택 시간은 실제 프로그램 진행 시간이 아닌 접수 회차 선택을 위한 시간입니다. \n\n아래 포스터와 안내 내용을 꼼꼼히 확인해주세요.** \n\n서울청년센터 은평 12월 티톡\n\n<소소한 연말, 마음나눔 티톡 > 참여자를 모집합니다!✨ \n\n2026년의 나를 돌아보고, 서로의 마음을 나누며 2027년을 함께 준비해요! ☃️ \n\n안녕하세요! 서울청년센터 은평입니다. 😊\n\n2026년도 어느덧 마지막 달을 앞두고 있는데요!\n\n올 한 해 열심히 달려온 청년들을 위해 서울청년센터 은평에서 잠시 쉬어가며 자신의 마음을 돌아보고, 서로의 이야기를 나눌 수 있는 시간을 준비했습니다. \n\n이번 12월 티톡에서는 「100가지 내 마음 알아보기」 감정노트를 활용해 올 한 해 경험한 감정과 소중한 기억을 돌아보고, \n\n나의 이야기를 기록하며 다른 청년들과 따뜻한 공감의 시간과, 2027 달라지는 청년정책을 미리 알아보는 시간을 가져보려고 해요. 💙 \n\n여기에 참여하시는 청년분들을 위한 특별한 선물! 🎁\n\n바로 서울청년센터 은평에서만 만나볼 수 있는 특별한 굿즈! ✨\n\n「청년의 은평시점 2.0」 프로그램에 참여한 청년들이 직접 카메라에 담은 은평 곳곳의 풍경으로 제작한 '2027년 달력' 을 선물로 드립니다. \n\n청년들의 시선으로 담아낸 은평의 아름다운 순간들과 함께, 다가오는 2027년에도 여러분의 일상이 따뜻하고 의미 있는 순간들로 채워지길 바랍니다. 🌱\n\n한 해의 끝에서 나에게 작은 응원을 건네고 싶은 청년이라면, 이번 티톡에 함께해 주세요! 💙 \n\n💬 티톡이란? \n\n청년지원매니저가 준비한 주제로 \n\n청년들이 모여 이야기하고 활동하며\n\n청년정책을 자연스럽게 알아가는 프로그램입니다! \n\n☃️ 이번 티톡에서는? \n-감정노트를 활용한 2026 감정 나누기 감정과 경험을 기록하고 이야기를 나누는 참여자 네트워킹\n\n-2027년 달라지는 청년정책 및 서울청년센터 은평 주요 사업 안내\n\n-청은시 2027 달력 전달 \n\n📖 100가지 내 마음 알아보기 감정노트 \n\n\"올해의 나는 어떤 사람이었을까요?\"\n\n\"기억에 남는 순간부터 나의 장점과 단점, 올해의 감정까지!\"\n\n다양한 질문을 통해 나의 마음을 솔직하게 기록하고, 서로의 이야기에 귀 기울여 봐요.\n\n새로운 한 해에도 꾸준히 나의 마음을 들여다볼 수 있도록 「100가지 내 마음 알아보기」 감정노트를 선물로 드립니다! 🎁 \n\n✨2027 달라지는 청년 정책 \n\n진로&middot;취업, 주거, 생활&middot;복지, 문화, 결혼 등 다양한 분야에서 새롭게 시행되거나 확대&middot;강화되는 청년정책을 살펴보고, 나의 상황과 관심사에 맞는 지원사업을 미리 알아보는 시간!\n\n📅서울청년센터 은평 <청년의 은평시점 2.0> 2…"
      }
    ]
  },
  {
    "id": "seoul-education-1de7c44b",
    "name": "은평구 향림도시농업체험원",
    "fullPlaceName": "은평구 향림도시농업체험원",
    "operationScope": "insideSeoul",
    "district": "은평구",
    "locationLabel": "서울 은평구",
    "primaryCategory": "urbanAgriculture",
    "categoryNames": [
      "urbanAgriculture"
    ],
    "originalCategoryNames": [
      "도시농업"
    ],
    "longitude": 126.9268,
    "latitude": 37.62802,
    "imageUrl": "https://yeyak.seoul.go.kr/web/common/file/FileDown.do?file_id=1790138853913JMTV99KV28MB21MEAQUX6PMCN",
    "officialUrl": "https://yeyak.seoul.go.kr/web/reservation/selectReservView.do?rsv_svc_id=S260923134546425679",
    "programCount": 1,
    "programs": [
      {
        "serviceId": "S260923134546425679",
        "title": "은평구 반려식물클리닉(10~12월)",
        "originalCategory": "도시농업",
        "category": "urbanAgriculture",
        "statusText": "접수중",
        "paidType": "무료",
        "targetText": "제한없음(서울시민 누구나)",
        "audienceTags": [
          "all"
        ],
        "receptionStartAt": "2026-09-28T00:01:00",
        "receptionEndAt": "2026-12-31T00:02:00",
        "useStartAt": "2026-09-28T00:00:00",
        "useEndAt": "2026-12-31T00:00:00",
        "serviceUrl": "https://yeyak.seoul.go.kr/web/reservation/selectReservView.do?rsv_svc_id=S260923134546425679",
        "imageUrl": "https://yeyak.seoul.go.kr/web/common/file/FileDown.do?file_id=1790138853913JMTV99KV28MB21MEAQUX6PMCN",
        "telephone": "02-382-8001, 02-351-8032",
        "detailText": "1. 공공시설 예약서비스 이용시 필수 준수사항\n모든 서비스의 이용은 담당 기관의 규정에 따릅니다. 각 시설의 규정 및 허가조건을 반드시 준수하여야 합니다.\n각 관리기관의 시설물과 부대시설을 이용함에 있어 담당자들과 협의 후 사용합니다.\n각 관리기관의 사고 발생시 서울시청에서는 어떠한 책임도 지지않습니다.\n시설이용료 납부는 각 관리기관에서 규정에 준 합니다.\n본 사이트와 각 관리기관의 규정을 위반할시에는 시설이용 취소 및 시설이용 불허의 조치를 취할 수 있습니다.\n접수시간을 기준으로 브라우저에서 새로고침을 하면 변경된 정보를 볼 수 있습니다.\n2. 시설예약\n비회원일 경우에는 실명 확인을 통하여 사용하실 수 있으며 서울시 통합 회원에 가입 하시게 되면 서울시에서 제공하는 다양하고 많은 혜택을 받으실 수 있습니다.\n3. 상세내용\n\n■ 운영개요 \n\n□ 운영시간 : 평일 (화,수,목,금) 10:00~16:00 (월 휴무, 점심시간 11:30~12:30 제외 ),\n\n(토) 10:00~11:30 \n\n□ 운영장소 : 향림도시농업체험원 (은평구 연서로43길 16-15)\n\n○ 반려식물 접수처 : 향림도시농업체험원 내 관리사무소\n\n□ 대 상 : 서울시민 누구나\n\n□ 신청방법 : 서울시공공서비스 예약시스템 (https://yeyak.seoul.go.kr/) 에서 신청\n\n□ 운영내용 : 반려식물 진단 , 처방 , 입원 , 상담 , 교육 등\n\n■ 이용안내 \n\n□ 전화상담 : 반려식물에 대한 간단한 문제 해결\n\n○ 방법 : 향림도시농업체험원 내 관리사무소 유선전화 상담( ☎02-382-8001) \n\n○ 내용 : 가정에서 식물을 키울 때 발생되는 궁금증이나 , 간단한 진료상담\n\n※ 전화로 해결이 어려울시 향림도시농업체험원으로 방문 바람\n\n□ 방문진료 : 방문 또는 입원치료가 필요한 병든 식물\n\n○ 방법 : 서울시 공공서비스 예약시스템(https://yeyak.seoul.go.kr/) 사전접수\n\n○ 시간 : (화,목,목,금) 10:00~16:00, (토) 10:00~11:30 중 인터넷 예약후 방문\n\n점심시간 11:30~12:30(토요일은 점심시간 없음)\n\n○ 내용 : 접수가능 화분수는 1인 3개 이하\n\n□ 교육 및 진료서비스 : 반려식물에 관한 궁금증을 해결하고 가져온 식물을 진단 및 처방 \n\n○ 방법 : 서울시 공공서비스 예약시스템(https://yeyak.seoul.go.kr/) 사전접수 및 현장접수 가능\n\n○ 시간 : 평일(수) 14:00~16:00 15명 한정\n\n○ 내용 : 접수가능 화분수는 1인 3개 이하 \n\n□ 입원치료서비스 : 당일 치료가 어려운 병든 식물\n\n○ 대상 : 정밀진단 후 입원치료가 필요하다고 판단되는 식물\n\n○ 기간 : 7일부터 최대 2주까지 입원치료 지원\n\n○ 입원치료 제외대상\n\n&middot; 고가식물(시가 50만원 이상) 및 시중에서 일반적으로 구입할 수 없는 희귀식물\n\n&middot; 분재류 일체 및 수고 100cm이상 수목류 및 화분지름 50cm이상 대형화분 등\n\n&middot; 실외에서 재배하는 식물류 4. 주의사항\n□ 진료, 치료, 교육은 사전 예약제로 운영됩니다.\n\n□ 예약한 시간 10분 전에는 도착해 주시기 바랍니다.\n\n□ 방문이 어려우시면 사전 예약취소 해주시기 바랍니다.\n\n□ 방문 시 발열, 호흡기 증상 등 증상여부를 확인 후 방문해주시기 바랍니다. \n\n□ 차량 방문 불가합니다.(장애인 차량 제외)"
      }
    ]
  },
  {
    "id": "seoul-education-8f239790",
    "name": "종로구 반려식물클리닉 센터",
    "fullPlaceName": "종로구 반려식물클리닉 센터",
    "operationScope": "insideSeoul",
    "district": "종로구",
    "locationLabel": "서울 종로구",
    "primaryCategory": "urbanAgriculture",
    "categoryNames": [
      "urbanAgriculture"
    ],
    "originalCategoryNames": [
      "도시농업"
    ],
    "longitude": 126.96166,
    "latitude": 37.57749,
    "imageUrl": "https://yeyak.seoul.go.kr/web/common/file/FileDown.do?file_id=17725974417807UGP2D3JWAU9P073QQ36AU2PJ",
    "officialUrl": "https://yeyak.seoul.go.kr/web/reservation/selectReservView.do?rsv_svc_id=S260304130746999535",
    "programCount": 2,
    "programs": [
      {
        "serviceId": "S260304130746999535",
        "title": "종로구 반려식물클리닉 방문예약",
        "originalCategory": "도시농업",
        "category": "urbanAgriculture",
        "statusText": "접수중",
        "paidType": "무료",
        "targetText": "제한없음",
        "audienceTags": [
          "all"
        ],
        "receptionStartAt": "2026-03-04T00:01:00",
        "receptionEndAt": "2026-12-31T23:55:00",
        "useStartAt": "2026-03-04T00:00:00",
        "useEndAt": "2026-12-31T00:00:00",
        "serviceUrl": "https://yeyak.seoul.go.kr/web/reservation/selectReservView.do?rsv_svc_id=S260304130746999535",
        "imageUrl": "https://yeyak.seoul.go.kr/web/common/file/FileDown.do?file_id=17725974417807UGP2D3JWAU9P073QQ36AU2PJ",
        "telephone": "02-732-2874",
        "detailText": "1. 공공시설 예약서비스 이용시 필수 준수사항\n모든 서비스의 이용은 담당 기관의 규정에 따릅니다. 각 시설의 규정 및 허가조건을 반드시 준수하여야 합니다.\n각 관리기관의 시설물과 부대시설을 이용함에 있어 담당자들과 협의 후 사용합니다.\n각 관리기관의 사고 발생시 서울시청에서는 어떠한 책임도 지지않습니다.\n시설이용료 납부는 각 관리기관에서 규정에 준 합니다.\n본 사이트와 각 관리기관의 규정을 위반할시에는 시설이용 취소 및 시설이용 불허의 조치를 취할 수 있습니다.\n접수시간을 기준으로 브라우저에서 새로고침을 하면 변경된 정보를 볼 수 있습니다.\n2. 시설예약\n비회원일 경우에는 실명 확인을 통하여 사용하실 수 있으며 서울시 통합 회원에 가입 하시게 되면 서울시에서 제공하는 다양하고 많은 혜택을 받으실 수 있습니다.\n3. 상세내용\n< 종로구 반려식물 클리닉 센터 운영 및 방문 예약 안내 > \n- 운영일시 : 2026. 3. ~ 12. 09:00 ~ 16:00 \n\n- 장 소 : 종로구 통일로 18 나길 19-1 \n\n- 대 상 : 종로구민 및 서울시민 누구나 \n\n- 운영내용 : 반려식물 생리장해 , 병해충 등 진단 , 처방 , 치료 , 분갈이 등 \n\n- 운영방법 \n\n&middot; 방문 상담 : 서울시공공서비스예약 사이트에서 예약 후 방문 \n\n( 당일 예약은 전화로 문의하시기 바랍니다 ) \n\n&middot; 전화 상담 : 02-732-2874( 점심시간 12:00~13:00 제외 ) \n\n- 문 의 : 02-732-2874 \n\n- 오시는 길 \n\n&middot;3 호선 독립문역 3 번 출구 , 5 호선 서대문역 3 번 출구 -> 종로 05 마을버스 승차 -> 무악현대아파트 후문 하차 후 도보 3 분 \n\n4. 주의사항\n※ 주의사항 \n\n- 분쟁 예방을 위해 50 만원 이상 고가의 식물이나 분경 50cm 이상 화분의 식문은 지양 \n\n- 입원 치료는 서울반려식물병원 ( 市 농업기술센터 ) 에 의뢰 영상진단 후 정례 ( 화 , 금 ) 이송 처리"
      },
      {
        "serviceId": "S261104142432990641",
        "title": "종로구 크리스마스를 위한 식물스타일링",
        "originalCategory": "도시농업",
        "category": "urbanAgriculture",
        "statusText": "예약마감",
        "paidType": "무료",
        "targetText": "성인",
        "audienceTags": [
          "adult"
        ],
        "receptionStartAt": "2026-11-17T09:30:00",
        "receptionEndAt": "2026-12-10T09:30:00",
        "useStartAt": "2026-11-04T00:00:00",
        "useEndAt": "2026-12-10T00:00:00",
        "serviceUrl": "https://yeyak.seoul.go.kr/web/reservation/selectReservView.do?rsv_svc_id=S261104142432990641",
        "imageUrl": "https://yeyak.seoul.go.kr/web/common/file/FileDown.do?file_id=1793770841162LUD2ES9DPIGPWHX9XXJ3YPMBU",
        "telephone": "02-732-2874",
        "detailText": "1. 공공시설 예약서비스 이용시 필수 준수사항\n모든 서비스의 이용은 담당 기관의 규정에 따릅니다. 각 시설의 규정 및 허가조건을 반드시 준수하여야 합니다.\n각 관리기관의 시설물과 부대시설을 이용함에 있어 담당자들과 협의 후 사용합니다.\n각 관리기관의 사고 발생시 서울시청에서는 어떠한 책임도 지지않습니다.\n시설이용료 납부는 각 관리기관에서 규정에 준 합니다.\n본 사이트와 각 관리기관의 규정을 위반할시에는 시설이용 취소 및 시설이용 불허의 조치를 취할 수 있습니다.\n접수시간을 기준으로 브라우저에서 새로고침을 하면 변경된 정보를 볼 수 있습니다.\n2. 시설예약\n비회원일 경우에는 실명 확인을 통하여 사용하실 수 있으며 서울시 통합 회원에 가입 하시게 되면 서울시에서 제공하는 다양하고 많은 혜택을 받으실 수 있습니다.\n3. 상세내용\n\n크리스마스를 위한 식물 스타일링 \n\n반려식물을 활용하여 공간을 연출하는 방법을 배운다. \n\n► 1인당 한 개의 프로그램에 참여할수 있습니다. \n\n□ 일 정 : 12 월2 일 ~12 월10 일 (수요일 또는 목요일 13:00~15:00) \n\n□ 인 원 : 18 명 ( 선착순 마감 ) \n\n□ 강의내용 : 프로그램은 이론과 실습으로 이루어집니다. \n\n회차 \n날짜 \n내용 \n\n1 \n12 월 2 일 ( 수 ) \n벽장식 &ndash; 행운을 부르는 갈란드 \n\n2 \n12 월 3 일 ( 목 ) \n테이블장식 &ndash; 귀욤귀욤 미니트리 \n\n3 \n12 월 9 일 ( 수 ) \n공간장식 &ndash; 크리스마스무드 꽃다발 \n\n4 \n12 월 10 일 ( 목 ) \n파티장식 &ndash; 크리스마스 파티를 위한 센터피스 \n\n□ 위치: 종로구 통일로18나길 19-1 종로구반려식물클리닉센터\n\n지하철 3호선 독립문역 3번출구, 5호선 서대문역 3번출구에서 마을버스 종로05번 승차 \n\n--> 무악현대아파트 후문 하차\n\n-->아파트 담을 따라 도보로 3분\n\n4. 주의사항\n\n< 예약자 주의사항 > \n\n1. 수강은 예약자 본인만 가능합니다 . \n\n2. 주차공간이 없으니 대중교통을 이용하시기 바랍니다 . \n\n3. 프로그램에 참석하지 못하는 경우 재료만 지급하는 것은 불가합니다 ."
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
        "statusText": "안내중",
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
        "statusText": "안내중",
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
        "statusText": "안내중",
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
        "statusText": "안내중",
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
        "statusText": "안내중",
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
    "id": "seoul-education-6b6aa52d",
    "name": "중랑구 환경교육센터",
    "fullPlaceName": "중랑구 환경교육센터",
    "operationScope": "insideSeoul",
    "district": "중랑구",
    "locationLabel": "서울 중랑구",
    "primaryCategory": "natureEnvironment",
    "categoryNames": [
      "natureEnvironment"
    ],
    "originalCategoryNames": [
      "자연/과학"
    ],
    "longitude": 127.10055,
    "latitude": 37.61351,
    "imageUrl": "https://yeyak.seoul.go.kr/web/common/file/FileDown.do?file_id=1796365257047ZMC6MWKCHE1HFEX09UJOBR0TZ",
    "officialUrl": "https://yeyak.seoul.go.kr/web/reservation/selectReservView.do?rsv_svc_id=S261204151741064792",
    "programCount": 6,
    "programs": [
      {
        "serviceId": "S261204153616182584",
        "title": "중랑구 환경교육센터 '겨울 한정! 새들의 급식실'",
        "originalCategory": "자연/과학",
        "category": "natureEnvironment",
        "statusText": "접수중",
        "paidType": "무료",
        "targetText": "초등학생(초등 1~2학년)",
        "audienceTags": [
          "children"
        ],
        "receptionStartAt": "2026-12-04T00:00:00",
        "receptionEndAt": "2026-12-10T17:00:00",
        "useStartAt": "2026-12-04T00:00:00",
        "useEndAt": "2026-12-12T00:00:00",
        "serviceUrl": "https://yeyak.seoul.go.kr/web/reservation/selectReservView.do?rsv_svc_id=S261204153616182584",
        "imageUrl": "https://yeyak.seoul.go.kr/web/common/file/FileDown.do?file_id=1796366340573QYHEUXKSEMFGNLSTOQFGNN59L",
        "telephone": "02-3423-2981",
        "detailText": "1. 공공시설 예약서비스 이용시 필수 준수사항\n모든 서비스의 이용은 담당 기관의 규정에 따릅니다. 각 시설의 규정 및 허가조건을 반드시 준수하여야 합니다.\n각 관리기관의 시설물과 부대시설을 이용함에 있어 담당자들과 협의 후 사용합니다.\n각 관리기관의 사고 발생시 서울시청에서는 어떠한 책임도 지지않습니다.\n시설이용료 납부는 각 관리기관에서 규정에 준 합니다.\n본 사이트와 각 관리기관의 규정을 위반할시에는 시설이용 취소 및 시설이용 불허의 조치를 취할 수 있습니다.\n접수시간을 기준으로 브라우저에서 새로고침을 하면 변경된 정보를 볼 수 있습니다.\n2. 시설예약\n비회원일 경우에는 실명 확인을 통하여 사용하실 수 있으며 서울시 통합 회원에 가입 하시게 되면 서울시에서 제공하는 다양하고 많은 혜택을 받으실 수 있습니다.\n3. 상세내용\n예약사이트 바로가기--> https://www.jungnang.go.kr/ecoEdu/app/ecoEdu/select.do?programId=ecoEdu&ecoEduId=1790&menuNo=360012 \n\n4. 주의사항"
      },
      {
        "serviceId": "S261204154455153068",
        "title": "중랑구 환경교육센터 '보드게임으로 배우는 환경: 탄소중립'",
        "originalCategory": "자연/과학",
        "category": "natureEnvironment",
        "statusText": "접수중",
        "paidType": "무료",
        "targetText": "가족(초등 1~2학년 가족)",
        "audienceTags": [
          "children",
          "family"
        ],
        "receptionStartAt": "2026-12-05T00:00:00",
        "receptionEndAt": "2026-12-10T17:00:00",
        "useStartAt": "2026-12-05T00:00:00",
        "useEndAt": "2026-12-12T00:00:00",
        "serviceUrl": "https://yeyak.seoul.go.kr/web/reservation/selectReservView.do?rsv_svc_id=S261204154455153068",
        "imageUrl": "https://yeyak.seoul.go.kr/web/common/file/FileDown.do?file_id=1796428413885PUS81HSCU8Y2QVP01GGLEH3OI",
        "telephone": "02-3423-2981",
        "detailText": "1. 공공시설 예약서비스 이용시 필수 준수사항\n모든 서비스의 이용은 담당 기관의 규정에 따릅니다. 각 시설의 규정 및 허가조건을 반드시 준수하여야 합니다.\n각 관리기관의 시설물과 부대시설을 이용함에 있어 담당자들과 협의 후 사용합니다.\n각 관리기관의 사고 발생시 서울시청에서는 어떠한 책임도 지지않습니다.\n시설이용료 납부는 각 관리기관에서 규정에 준 합니다.\n본 사이트와 각 관리기관의 규정을 위반할시에는 시설이용 취소 및 시설이용 불허의 조치를 취할 수 있습니다.\n접수시간을 기준으로 브라우저에서 새로고침을 하면 변경된 정보를 볼 수 있습니다.\n2. 시설예약\n비회원일 경우에는 실명 확인을 통하여 사용하실 수 있으며 서울시 통합 회원에 가입 하시게 되면 서울시에서 제공하는 다양하고 많은 혜택을 받으실 수 있습니다.\n3. 상세내용\n예약사이트 바로가기--> https://www.jungnang.go.kr/ecoEdu/app/ecoEdu/select.do?programId=ecoEdu&ecoEduId=1792&menuNo=360012 \n\n4. 주의사항"
      },
      {
        "serviceId": "S261204151741064792",
        "title": "중랑구 환경교육센터 '시작이 반, 당신을 위한 제로웨이스트 라이프'",
        "originalCategory": "자연/과학",
        "category": "natureEnvironment",
        "statusText": "접수중",
        "paidType": "무료",
        "targetText": "성인",
        "audienceTags": [
          "adult"
        ],
        "receptionStartAt": "2026-12-04T00:00:00",
        "receptionEndAt": "2026-12-08T17:00:00",
        "useStartAt": "2026-12-04T00:00:00",
        "useEndAt": "2026-12-10T00:00:00",
        "serviceUrl": "https://yeyak.seoul.go.kr/web/reservation/selectReservView.do?rsv_svc_id=S261204151741064792",
        "imageUrl": "https://yeyak.seoul.go.kr/web/common/file/FileDown.do?file_id=1796365257047ZMC6MWKCHE1HFEX09UJOBR0TZ",
        "telephone": "02-3423-2981",
        "detailText": "1. 공공시설 예약서비스 이용시 필수 준수사항\n모든 서비스의 이용은 담당 기관의 규정에 따릅니다. 각 시설의 규정 및 허가조건을 반드시 준수하여야 합니다.\n각 관리기관의 시설물과 부대시설을 이용함에 있어 담당자들과 협의 후 사용합니다.\n각 관리기관의 사고 발생시 서울시청에서는 어떠한 책임도 지지않습니다.\n시설이용료 납부는 각 관리기관에서 규정에 준 합니다.\n본 사이트와 각 관리기관의 규정을 위반할시에는 시설이용 취소 및 시설이용 불허의 조치를 취할 수 있습니다.\n접수시간을 기준으로 브라우저에서 새로고침을 하면 변경된 정보를 볼 수 있습니다.\n2. 시설예약\n비회원일 경우에는 실명 확인을 통하여 사용하실 수 있으며 서울시 통합 회원에 가입 하시게 되면 서울시에서 제공하는 다양하고 많은 혜택을 받으실 수 있습니다.\n3. 상세내용\n예약사이트 바로가기--> https://www.jungnang.go.kr/ecoEdu/app/ecoEdu/select.do?programId=ecoEdu&ecoEduId=1787&menuNo=360012 \n\n4. 주의사항"
      },
      {
        "serviceId": "S261205141428349058",
        "title": "중랑구 환경교육센터 '어둠이 주는 선물'",
        "originalCategory": "자연/과학",
        "category": "natureEnvironment",
        "statusText": "접수중",
        "paidType": "무료",
        "targetText": "초등학생(초3~4)",
        "audienceTags": [
          "children"
        ],
        "receptionStartAt": "2026-12-05T00:00:00",
        "receptionEndAt": "2026-12-17T17:00:00",
        "useStartAt": "2026-12-05T00:00:00",
        "useEndAt": "2026-12-19T00:00:00",
        "serviceUrl": "https://yeyak.seoul.go.kr/web/reservation/selectReservView.do?rsv_svc_id=S261205141428349058",
        "imageUrl": "https://yeyak.seoul.go.kr/web/common/file/FileDown.do?file_id=17964477991360VQMO1EHHZ9051N3PD2NYKK9Z",
        "telephone": "02-3423-2981",
        "detailText": "1. 공공시설 예약서비스 이용시 필수 준수사항\n모든 서비스의 이용은 담당 기관의 규정에 따릅니다. 각 시설의 규정 및 허가조건을 반드시 준수하여야 합니다.\n각 관리기관의 시설물과 부대시설을 이용함에 있어 담당자들과 협의 후 사용합니다.\n각 관리기관의 사고 발생시 서울시청에서는 어떠한 책임도 지지않습니다.\n시설이용료 납부는 각 관리기관에서 규정에 준 합니다.\n본 사이트와 각 관리기관의 규정을 위반할시에는 시설이용 취소 및 시설이용 불허의 조치를 취할 수 있습니다.\n접수시간을 기준으로 브라우저에서 새로고침을 하면 변경된 정보를 볼 수 있습니다.\n2. 시설예약\n비회원일 경우에는 실명 확인을 통하여 사용하실 수 있으며 서울시 통합 회원에 가입 하시게 되면 서울시에서 제공하는 다양하고 많은 혜택을 받으실 수 있습니다.\n3. 상세내용\n예약사이트 바로가기--> https://www.jungnang.go.kr/ecoEdu/app/ecoEdu/select.do?programId=ecoEdu&ecoEduId=1798&menuNo=360012 \n\n4. 주의사항"
      },
      {
        "serviceId": "S261205094007570681",
        "title": "중랑구 환경교육센터 '자연과 사람을 잇는 환경교육자의 길'",
        "originalCategory": "자연/과학",
        "category": "natureEnvironment",
        "statusText": "접수중",
        "paidType": "무료",
        "targetText": "제한없음(중학생이상 누구나)",
        "audienceTags": [
          "all",
          "teen"
        ],
        "receptionStartAt": "2026-12-05T00:00:00",
        "receptionEndAt": "2026-12-17T17:00:00",
        "useStartAt": "2026-12-05T00:00:00",
        "useEndAt": "2026-12-19T00:00:00",
        "serviceUrl": "https://yeyak.seoul.go.kr/web/reservation/selectReservView.do?rsv_svc_id=S261205094007570681",
        "imageUrl": "https://yeyak.seoul.go.kr/web/common/file/FileDown.do?file_id=1796431313403S3WWWPUA4N3QTKJ8F6J9YL078",
        "telephone": "02-3423-2981",
        "detailText": "1. 공공시설 예약서비스 이용시 필수 준수사항\n모든 서비스의 이용은 담당 기관의 규정에 따릅니다. 각 시설의 규정 및 허가조건을 반드시 준수하여야 합니다.\n각 관리기관의 시설물과 부대시설을 이용함에 있어 담당자들과 협의 후 사용합니다.\n각 관리기관의 사고 발생시 서울시청에서는 어떠한 책임도 지지않습니다.\n시설이용료 납부는 각 관리기관에서 규정에 준 합니다.\n본 사이트와 각 관리기관의 규정을 위반할시에는 시설이용 취소 및 시설이용 불허의 조치를 취할 수 있습니다.\n접수시간을 기준으로 브라우저에서 새로고침을 하면 변경된 정보를 볼 수 있습니다.\n2. 시설예약\n비회원일 경우에는 실명 확인을 통하여 사용하실 수 있으며 서울시 통합 회원에 가입 하시게 되면 서울시에서 제공하는 다양하고 많은 혜택을 받으실 수 있습니다.\n3. 상세내용\n예약사이트 바로가기--> https://www.jungnang.go.kr/ecoEdu/app/ecoEdu/select.do?programId=ecoEdu&ecoEduId=1797&menuNo=360012\n\n4. 주의사항"
      },
      {
        "serviceId": "S261204152733550681",
        "title": "중랑구 환경교육센터 '초등 생태 교실,나무열매'",
        "originalCategory": "자연/과학",
        "category": "natureEnvironment",
        "statusText": "접수중",
        "paidType": "무료",
        "targetText": "초등학생(초등3~4학년)",
        "audienceTags": [
          "children"
        ],
        "receptionStartAt": "2026-12-04T00:00:00",
        "receptionEndAt": "2026-12-10T17:00:00",
        "useStartAt": "2026-12-04T00:00:00",
        "useEndAt": "2026-12-12T00:00:00",
        "serviceUrl": "https://yeyak.seoul.go.kr/web/reservation/selectReservView.do?rsv_svc_id=S261204152733550681",
        "imageUrl": "https://yeyak.seoul.go.kr/web/common/file/FileDown.do?file_id=1796365789760JR4ZNHEY2T17OFNQ4QV1Y7L8H",
        "telephone": "02-3423-2981",
        "detailText": "1. 공공시설 예약서비스 이용시 필수 준수사항\n모든 서비스의 이용은 담당 기관의 규정에 따릅니다. 각 시설의 규정 및 허가조건을 반드시 준수하여야 합니다.\n각 관리기관의 시설물과 부대시설을 이용함에 있어 담당자들과 협의 후 사용합니다.\n각 관리기관의 사고 발생시 서울시청에서는 어떠한 책임도 지지않습니다.\n시설이용료 납부는 각 관리기관에서 규정에 준 합니다.\n본 사이트와 각 관리기관의 규정을 위반할시에는 시설이용 취소 및 시설이용 불허의 조치를 취할 수 있습니다.\n접수시간을 기준으로 브라우저에서 새로고침을 하면 변경된 정보를 볼 수 있습니다.\n2. 시설예약\n비회원일 경우에는 실명 확인을 통하여 사용하실 수 있으며 서울시 통합 회원에 가입 하시게 되면 서울시에서 제공하는 다양하고 많은 혜택을 받으실 수 있습니다.\n3. 상세내용\n예약사이트 바로가기--> https://www.jungnang.go.kr/ecoEdu/app/ecoEdu/select.do?programId=ecoEdu&ecoEduId=1789&menuNo=360012 \n\n4. 주의사항"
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
        "statusText": "접수중",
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
