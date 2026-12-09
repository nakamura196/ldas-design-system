// The page frame shared by Header, Footer, PageContainer and Band, so their edges line up.
// Kept out of PageContainer.tsx ("use client") so server components can import the string itself.
export const PAGE_FRAME = "container mx-auto px-4";
