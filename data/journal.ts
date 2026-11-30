import "server-only";
import type {JournalStory} from "./journal-types";
import {selectPublishedStories} from "./journal-rules";
// Add approved content here. Drafts never leave this server-only module.
import { caregiversStory } from "./caregivers-story";
export const journalStories:JournalStory[]=[caregiversStory];
// Explicit local preview only. Never enabled on Vercel, even with the flag set.
export function journalPreviewEnabled(){return process.env.HEIRMARK_JOURNAL_PREVIEW === "1" && !process.env.VERCEL;}
export function visibleStories(){return journalPreviewEnabled()?journalStories:publishedStories();}
export function visibleStory(slug:string){return visibleStories().find(story=>story.slug===slug);}
export function publishedStories(now=new Date()){return selectPublishedStories(journalStories,now)}
export function publishedStory(slug:string){return publishedStories().find(story=>story.slug===slug)}
