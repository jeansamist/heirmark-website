export type JournalInline = string | { text:string; href:string; emphasis?:boolean };
export type JournalFigure = {type:"figure";src:string;alt:string;width:number;height:number;caption:string;credit?:string};
export type JournalBlock =
 | JournalFigure
 | {type:"paragraph";content:JournalInline[];emphasis?:boolean}
 | {type:"heading";text:string}
 | {type:"list";ordered?:boolean;items:JournalInline[][]};
export type JournalStory = {
 id:string;slug:string;title:string;category:string;summary:string;publishedAt:string;
 image:string;imageAlt:string;body:JournalBlock[];status:"draft"|"published";
 imageWidth?:number;imageHeight?:number;imageCaption?:string;imageCredit?:string;authorId?:"muria-nisbett";
 deck?:string;metaDescription?:string;authorRole?:string;
 relatedReading?:{publicationId:string;description:string};
 author?:string;featured?:boolean;relatedLinks?:{label:string;href:string}[];
 announcement?:{headline:string;mobileHeadline?:string;order:number;approved:boolean};
};
