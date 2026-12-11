// 수록 작품 13편. 표지 URL 은 easybook-api/scripts/seed/books.json 의 cover_url 을 그대로 옮겼다.
// 이미지는 저장소에 복사하지 않고 카카오 CDN 링크로만 쓴다.
export type Book = {
  title: string;
  author: string;
  coverUrl: string;
};

const cover = (id: string) =>
  `https://search1.kakaocdn.net/thumb/R500x0.q85/?fname=http%3A%2F%2Ft1.daumcdn.net%2Flbook%2Fimage%2F${id}`;

export const BOOKS: readonly Book[] = [
  { title: "서시", author: "윤동주", coverUrl: cover("7136344%3Ftimestamp%3D20260123151421") },
  { title: "진달래꽃", author: "김소월", coverUrl: cover("1592254%3Ftimestamp%3D20211208145438") },
  { title: "청포도", author: "이육사", coverUrl: cover("7138141%3Ftimestamp%3D20260213121932") },
  { title: "모란이 피기까지는", author: "김영랑", coverUrl: cover("971889%3Ftimestamp%3D20211024161925") },
  {
    title: "빼앗긴 들에도 봄은 오는가",
    author: "이상화",
    coverUrl: cover("1484565%3Ftimestamp%3D20260508110925"),
  },
  { title: "동백꽃", author: "김유정", coverUrl: cover("550110%3Ftimestamp%3D20220925172904") },
  { title: "B사감과 러브레터", author: "현진건", coverUrl: cover("7343328%3Ftimestamp%3D20261030121724") },
  { title: "봄·봄", author: "김유정", coverUrl: cover("1638269%3Ftimestamp%3D20241119114519") },
  { title: "날개", author: "이상", coverUrl: cover("1417390%3Ftimestamp%3D20221011181548") },
  { title: "메밀꽃 필 무렵", author: "이효석", coverUrl: cover("1025697%3Ftimestamp%3D20220607161025") },
  { title: "조선혁명선언", author: "신채호", coverUrl: cover("362320%3Ftimestamp%3D20240907112354") },
  { title: "레디메이드 인생", author: "채만식", coverUrl: cover("497473%3Ftimestamp%3D20261107110836") },
  { title: "나의 소원", author: "김구", coverUrl: cover("5241150") },
];
