import type { Project } from "../types";

export const projects: Project[] = [
  {
    index: "01",
    title: "Savora",
    tag: "In Progress",
    tagType: "default",
    description:
      "Restoran sifariş və mətbəx idarəetmə sistemi. PostgreSQL backend, Node.js/Express/TypeScript API və Angular 19 müştəri interfeysi ilə qurulan ən texniki cəhətdən mürəkkəb layihəm.",
    stack: ["Angular 19", "Node.js", "PostgreSQL", "AOS"],
  },
  {
    index: "02",
    title: "Book & Store",
    tag: "React",
    tagType: "default",
    description:
      "Tam funksionallı onlayn kitab mağazası: auth, səbət, wishlist, sifariş və çatdırılma tarixi seçimi ilə checkout. Open Library API inteqrasiyası ilə.",
    stack: ["React", "TypeScript", "Open Library API"],
  },
  {
    index: "03",
    title: "Auralar",
    tag: "Angular",
    tagType: "default",
    description:
      "Şəxsi planlaşdırıcı tətbiq — tünd glassmorphism dizayn və localStorage ilə davamlı saxlama.",
    stack: ["Angular 19", "Signals", "localStorage"],
  },
  {
    index: "04",
    title: "Voya",
    tag: "Angular",
    tagType: "default",
    description:
      "Səyahət planlaşdırma və otel/bilet rezervasiya platforması, dinamik marşrut interfeysi ilə.",
    stack: ["Angular 19", "Standalone Components"],
  },
  {
    index: "05",
    title: "Wavo",
    tag: "Angular",
    tagType: "default",
    description:
      "Musiqi axını platforması üçün UI — pleylist, player kontrolları və vizual dinamik interfeys.",
    stack: ["Angular 19", "RxJS"],
  },
  {
    index: "06",
    title: "Anbar İdarəetmə Sistemi",
    tag: "İş",
    tagType: "work",
    description:
      "Bir Pəncərə üçün qurulan CRUD tətbiqi — cascading dropdown-lar, FormArray və real workflow ilə anbar sifarişlərinin idarə edilməsi.",
    stack: ["Angular", "FormArray", "REST API"],
  },
];
