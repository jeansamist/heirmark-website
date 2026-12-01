import Image from "next/image";
import Link from "next/link";
import type {JournalStory,JournalInline,JournalFigure} from "@/data/journal-types";
import {journalDate,journalLink} from "@/data/journal-rules";
import {publications} from "@/data/publications";
export function StoryCard({story,featured=false}:{story:JournalStory;featured?:boolean}){return <article className={`jr-card ${featured?"jr-featured":""} ${!story.image?"jr-text-card":""} ${story.imageHeight&&story.imageWidth&&story.imageHeight>story.imageWidth?"jr-portrait-card":""}`} data-jr-reveal><Link href={`/journal/${story.slug}`} aria-label={`${story.title} — Read the story`}>
 {story.image&&<div className="jr-photo"><Image src={story.image} alt={story.imageAlt} fill sizes={featured?"(max-width:768px) 90vw, 600px":"(max-width:600px) 90vw, (max-width:1000px) 45vw, 380px"} priority={featured}/></div>}
 <div className="jr-card-copy"><p className="jr-meta">{story.category}{story.publishedAt&&<> · <time dateTime={story.publishedAt}>{journalDate(story.publishedAt)}</time></>}</p><h2>{story.title}</h2><p>{story.summary}</p>{story.author&&<p className="jr-card-author">{story.author}</p>}<span className="jr-action">Read the story <span aria-hidden="true">→</span></span></div></Link></article>}
function Inline({content}:{content:JournalInline[]}){return <>{content.map((part,i)=>{if(typeof part==="string")return part;const href=journalLink(part.href);const text=part.emphasis?<em>{part.text}</em>:part.text;return href?<Link key={i} href={href}>{text}</Link>:<span key={i}>{text}</span>})}</>}
function StoryFigure({figure,priority=false}:{figure:JournalFigure;priority?:boolean}){return <figure className="jr-event-figure"><Image src={figure.src} alt={figure.alt} width={figure.width} height={figure.height} sizes="(max-width:600px) calc(100vw - 40px), 480px" priority={priority}/><figcaption>{figure.caption}{figure.credit&&<span>{figure.credit}</span>}</figcaption></figure>;}
export function ArticleContent({story}:{story:JournalStory}){
 const related=story.relatedLinks?.filter(link=>journalLink(link.href,true));
 const book=story.relatedReading&&publications.find(p=>p.id===story.relatedReading?.publicationId);
 return <article className="jr-article jr-container">
 <Link className="jr-back" href="/journal">Back to Journal</Link>
 <header data-jr-reveal><p className="jr-eyebrow">{story.category}</p><h1>{story.title}</h1>{story.deck&&<p className="jr-deck">{story.deck}</p>}</header>
 {story.image&&story.imageWidth&&story.imageHeight?<StoryFigure priority figure={{type:"figure",src:story.image,alt:story.imageAlt,width:story.imageWidth,height:story.imageHeight,caption:story.imageCaption??"",credit:story.imageCredit}}/>:story.image&&<div className="jr-photo jr-article-photo" data-jr-reveal><Image src={story.image} alt={story.imageAlt} fill sizes="(max-width:800px) 90vw, 780px" priority/></div>}
 <p className="jr-byline">{story.author}{story.authorRole&&<span>{story.authorRole}</span>}{story.publishedAt&&<time dateTime={story.publishedAt}>{journalDate(story.publishedAt)}</time>}</p>
 <div className="jr-body">{story.body.map((block,i)=>block.type==="figure"?<StoryFigure key={i} figure={block}/>:block.type==="paragraph"?<p className={block.emphasis?"jr-emphasis":undefined} key={i}><Inline content={block.content}/></p>:block.type==="heading"?<h2 key={i}>{block.text}</h2>:block.ordered?<ol key={i}>{block.items.map((item,j)=><li key={j}><Inline content={item}/></li>)}</ol>:<ul key={i}>{block.items.map((item,j)=><li key={j}><Inline content={item}/></li>)}</ul>)}</div>
 {book&&story.relatedReading&&<aside className="jr-reading" aria-label="Related reading"><Image loading="eager" src={book.cover.src} alt={book.cover.alt} width={book.cover.width} height={book.cover.height} sizes="(max-width:600px) 200px, 220px"/><div><p className="jr-eyebrow">Related reading</p><h2>{book.title}</h2><p>{story.relatedReading.description}</p><Link href={book.detailUrl??`/books/${book.slug}`}>Explore the book <span aria-hidden="true">→</span></Link></div></aside>}
 {!!related?.length&&<nav className="jr-related" aria-label="Related links">{related.map(link=><Link key={link.href} href={link.href}>{link.label}<span aria-hidden="true"> →</span></Link>)}</nav>}
 <Link className="jr-back jr-back-end" href="/journal">Back to Journal</Link>
 </article>;
}
