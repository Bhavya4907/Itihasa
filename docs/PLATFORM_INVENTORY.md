# Platform inventory

Generated from the application source with `npm run audit:platform`. Each control is listed at its declaration. Repeated cards share a declaration. This is a source inventory; release tests exercise selected workflows.

## Routes

| Path | Entry point | Operations |
|---|---|---|
| `/about` | [page.tsx](../src/app/about/page.tsx) | Read |
| `/admin` | [page.tsx](../src/app/admin/page.tsx) | Read |
| `/api/admin/entities` | [route.ts](../src/app/api/admin/entities/route.ts) | GET, POST, PATCH, DELETE |
| `/api/admin/fetch-external` | [route.ts](../src/app/api/admin/fetch-external/route.ts) | GET, POST |
| `/api/admin/ingest` | [route.ts](../src/app/api/admin/ingest/route.ts) | POST |
| `/api/admin/review` | [route.ts](../src/app/api/admin/review/route.ts) | POST |
| `/api/archive/[slug]/tei` | [route.ts](../src/app/api/archive/[slug]/tei/route.ts) | GET |
| `/api/atlas/geojson` | [route.ts](../src/app/api/atlas/geojson/route.ts) | GET |
| `/api/atlas/nearby` | [route.ts](../src/app/api/atlas/nearby/route.ts) | GET |
| `/api/contributions` | [route.ts](../src/app/api/contributions/route.ts) | GET, POST |
| `/api/discussions` | [route.ts](../src/app/api/discussions/route.ts) | GET, POST |
| `/api/discussions/[id]` | [route.ts](../src/app/api/discussions/[id]/route.ts) | GET, POST, PATCH |
| `/api/entities` | [route.ts](../src/app/api/entities/route.ts) | GET |
| `/api/export` | [route.ts](../src/app/api/export/route.ts) | GET |
| `/api/iiif/[slug]/manifest.json` | [route.ts](../src/app/api/iiif/[slug]/manifest.json/route.ts) | GET |
| `/api/search` | [route.ts](../src/app/api/search/route.ts) | GET |
| `/api/workspace/bookmarks` | [route.ts](../src/app/api/workspace/bookmarks/route.ts) | GET, POST, DELETE |
| `/archive` | [page.tsx](../src/app/archive/page.tsx) | Read |
| `/archive/[slug]` | [page.tsx](../src/app/archive/[slug]/page.tsx) | Read |
| `/atlas` | [page.tsx](../src/app/atlas/page.tsx) | Read |
| `/changelog` | [page.tsx](../src/app/changelog/page.tsx) | Read |
| `/civilizations` | [page.tsx](../src/app/civilizations/page.tsx) | Read |
| `/collections` | [page.tsx](../src/app/collections/page.tsx) | Read |
| `/collections/[slug]` | [page.tsx](../src/app/collections/[slug]/page.tsx) | Read |
| `/contribute` | [page.tsx](../src/app/contribute/page.tsx) | Read |
| `/culture` | [page.tsx](../src/app/culture/page.tsx) | Read |
| `/culture/[slug]` | [page.tsx](../src/app/culture/[slug]/page.tsx) | Read |
| `/debates` | [page.tsx](../src/app/debates/page.tsx) | Read |
| `/debates/[slug]` | [page.tsx](../src/app/debates/[slug]/page.tsx) | Read |
| `/discussions` | [page.tsx](../src/app/discussions/page.tsx) | Read |
| `/discussions/[id]` | [page.tsx](../src/app/discussions/[id]/page.tsx) | Read |
| `/dynasties` | [page.tsx](../src/app/dynasties/page.tsx) | Read |
| `/education` | [page.tsx](../src/app/education/page.tsx) | Read |
| `/encyclopedia` | [page.tsx](../src/app/encyclopedia/page.tsx) | Read |
| `/encyclopedia/[slug]` | [page.tsx](../src/app/encyclopedia/[slug]/page.tsx) | Read |
| `/events` | [page.tsx](../src/app/events/page.tsx) | Read |
| `/exhibitions` | [page.tsx](../src/app/exhibitions/page.tsx) | Read |
| `/exhibitions/[slug]` | [page.tsx](../src/app/exhibitions/[slug]/page.tsx) | Read |
| `/explore` | [page.tsx](../src/app/explore/page.tsx) | Read |
| `/id/[permanentId]` | [route.ts](../src/app/id/[permanentId]/route.ts) | GET |
| `/museum` | [page.tsx](../src/app/museum/page.tsx) | Read |
| `/museum/[slug]` | [page.tsx](../src/app/museum/[slug]/page.tsx) | Read |
| `/` | [page.tsx](../src/app/page.tsx) | Read |
| `/people` | [page.tsx](../src/app/people/page.tsx) | Read |
| `/places` | [page.tsx](../src/app/places/page.tsx) | Read |
| `/research` | [page.tsx](../src/app/research/page.tsx) | Read |
| `/roadmap` | [page.tsx](../src/app/roadmap/page.tsx) | Read |
| `/robots.txt` | [robots.ts](../src/app/robots.ts) | Read |
| `/search` | [page.tsx](../src/app/search/page.tsx) | Read |
| `/sitemap.xml` | [sitemap.ts](../src/app/sitemap.ts) | Read |
| `/stories` | [page.tsx](../src/app/stories/page.tsx) | Read |
| `/stories/[slug]` | [page.tsx](../src/app/stories/[slug]/page.tsx) | Read |
| `/timeline` | [page.tsx](../src/app/timeline/page.tsx) | Read |
| `/world` | [page.tsx](../src/app/world/page.tsx) | Read |
| `/world/[slug]` | [page.tsx](../src/app/world/[slug]/page.tsx) | Read |

## Repository operations

- `getActiveDataMode`
- `getAllEntities`
- `getEntityBySlug`
- `getEntityByPermanentId`
- `getSourcesMap`
- `getStaticCatalogData`
- `getWorkspaceState`
- `reviewContribution`
- `createEntityByAdmin`
- `updateEntityByAdmin`
- `getDiscussionThreads`
- `getDiscussionThreadById`
- `createDiscussionThread`
- `addDiscussionReply`
- `upvoteDiscussionItem`
- `moderateDiscussionThread`

## Interactive controls and links

- src/app/about/page.tsx:141 · Link · Open Ingestion &amp; Editorial Desk → / "/admin"
- src/app/about/page.tsx:145 · Link · Download Full JSON Export / "/api/export?format=json"
- src/app/archive/page.tsx:70 · Link · All Primary Records ( ) / "/archive"
- src/app/archive/page.tsx:83 · Link · ( ) / {`/archive?kind=${t}`}
- src/app/archive/page.tsx:120 · Link · {`/archive/${doc.slug}`}
- src/app/archive/page.tsx:132 · Link · Open Multi-Script Reader → / {`/archive/${doc.slug}`}
- src/app/archive/page.tsx:138 · a · TEI-XML P5 / {`/api/archive/${doc.slug}/tei`}
- src/app/archive/[slug]/page.tsx:95 · a · Download TEI-XML / {`/api/archive/${doc.slug}/tei`}
- src/app/archive/[slug]/page.tsx:113 · a · Read the translated passage / "#translation"
- src/app/archive/[slug]/page.tsx:114 · a · Compare the editorial interpretation / "#commentary"
- src/app/archive/[slug]/page.tsx:115 · Link · Explore the atlas in 256 BCE / "/atlas?year=-256"
- src/app/archive/[slug]/page.tsx:116 · Link · Compare the chronology / "/timeline"
- src/app/archive/[slug]/page.tsx:117 · a · Cite the evidence / "#references"
- src/app/archive/[slug]/page.tsx:179 · Link · View Related Entities &amp; Revision History → / {`/encyclopedia/${doc.slug}`}
- src/app/atlas/page.tsx:49 · summary · How to read the map and its sources
- src/app/changelog/page.tsx:62 · Link · Search Illustrated Records → / "/search?hasMedia=true"
- src/app/changelog/page.tsx:63 · Link · Inspect 204 Graph Connections → / "/research"
- src/app/changelog/page.tsx:64 · Link · Read Isdhoo Loamaafaanu → / "/archive/isdhoo-loamaafaanu"
- src/app/changelog/page.tsx:93 · Link · Browse Digital Museum → / "/museum"
- src/app/changelog/page.tsx:94 · Link · Inspect Source-Checked Entries → / "/encyclopedia?tier=source_checked"
- src/app/changelog/page.tsx:95 · Link · Locate Pataliputra on Atlas → / "/atlas?place=pataliputra&year=-256"
- src/app/changelog/page.tsx:113 · Link · Inspect Shiva as Lord of Dance → / "/museum/met-nataraja"
- src/app/changelog/page.tsx:114 · Link · Read Rock Edict XIII → / "/archive/ashoka-major-rock-edict-xiii"
- src/app/changelog/page.tsx:120 · Link · Read the Development Roadmap → / "/roadmap"
- src/app/changelog/page.tsx:123 · Link · Editorial Policy &amp; Verification Tiers / "/about"
- src/app/collections/page.tsx:36 · Link · {`/collections/${col.slug}`}
- src/app/collections/page.tsx:46 · Link · Open Collection → / {`/collections/${col.slug}`}
- src/app/culture/page.tsx:27 · Link · {`/culture/${topic.slug}`}
- src/app/culture/[slug]/page.tsx:77 · Link · Universal Search / "/search"
- src/app/debates/page.tsx:34 · Link · {`/debates/${deb.slug}`}
- src/app/debates/page.tsx:47 · Link · Examine Competing Interpretations → / {`/debates/${deb.slug}`}
- src/app/debates/[slug]/page.tsx:131 · Link · Return to Research &amp; Knowledge Graph → / "/research"
- src/app/encyclopedia/page.tsx:67 · Link · All Published ( ) / "/encyclopedia"
- src/app/encyclopedia/page.tsx:77 · Link · Source-checked ( ) / "/encyclopedia?tier=source_checked"
- src/app/encyclopedia/page.tsx:87 · Link · Editorial Synthesis ( ) / "/encyclopedia?tier=synthesis"
- src/app/encyclopedia/page.tsx:97 · Link · Independently Reviewed ( ) / "/encyclopedia?tier=reviewed"
- src/app/encyclopedia/page.tsx:111 · Link · ( ) / {`/search?type=${t}`}
- src/app/encyclopedia/[slug]/page.tsx:89 · Link · Permanent ID: / {`/id/${entity.permanentId}`}
- src/app/encyclopedia/[slug]/page.tsx:106 · a · Reviewed by · / {entity.independentReview.reportUrl}
- src/app/encyclopedia/[slug]/page.tsx:216 · Link · {`/search?region=${r}`}
- src/app/encyclopedia/[slug]/page.tsx:231 · Link · Locate on Interactive Atlas → / {`/atlas?year=${entity.date.startYear ?? -256}&place=${entity.slug}`}
- src/app/encyclopedia/[slug]/page.tsx:240 · a · {entity.placeDetails.coordinateSource.url}
- src/app/encyclopedia/[slug]/page.tsx:403 · Link · Permanent Link / {`/id/${entity.permanentId}`}
- src/app/encyclopedia/[slug]/page.tsx:410 · Link · Open in Digital Museum / {`/museum/${entity.slug}`}
- src/app/encyclopedia/[slug]/page.tsx:418 · Link · Open Source Edition / {`/archive/${entity.slug}`}
- src/app/encyclopedia/[slug]/page.tsx:426 · Link · Suggest Correction / "/contribute"
- src/app/encyclopedia/[slug]/page.tsx:435 · summary · Cataloging &amp; Archival Standards Metadata
- src/app/error.tsx:25 · button · Retry Request / {reset}
- src/app/error.tsx:32 · Link · Return Home / "/"
- src/app/exhibitions/page.tsx:32 · Link · {`/exhibitions/${exh.slug}`}
- src/app/exhibitions/page.tsx:38 · Link · Enter Exhibition → / {`/exhibitions/${exh.slug}`}
- src/app/exhibitions/[slug]/page.tsx:84 · Link · Inspect → / {`/museum/${obj.slug}`}
- src/app/exhibitions/[slug]/page.tsx:92 · Link · Site Context: / {`/encyclopedia/${place.slug}`}
- src/app/explore/page.tsx:39 · Link · {card.href}
- src/app/explore/page.tsx:56 · Link · {`/search?era=${era.key}`}
- src/app/explore/page.tsx:74 · Link · {`/search?region=${k}`}
- src/app/layout.tsx:90 · a · Skip to main historical content / "#main-content"
- src/app/museum/page.tsx:71 · Link · All Categories ( ) / "/museum"
- src/app/museum/page.tsx:84 · Link · ( ) / {`/museum?category=${cat}`}
- src/app/museum/page.tsx:133 · Link · {`/museum/${obj.slug}`}
- src/app/museum/page.tsx:149 · Link · Zoom &amp; Provenance → / {`/museum/${obj.slug}`}
- src/app/museum/[slug]/page.tsx:81 · a · Collection record / {sourcesMap.get(obj.sourceCheck.sourceId)?.uri}
- src/app/museum/[slug]/page.tsx:154 · Link · {`/encyclopedia/${details.discoveryPlaceSlug}`}
- src/app/museum/[slug]/page.tsx:177 · a · IIIF Image Manifest / {`/api/iiif/${obj.slug}/manifest.json`}
- src/app/museum/[slug]/page.tsx:183 · Link · Historical Context &amp; Citations / {`/encyclopedia/${obj.slug}`}
- src/app/museum/[slug]/page.tsx:189 · Link · Curated Exhibitions / "/exhibitions"
- src/app/not-found.tsx:17 · Link · Search Archive / "/search"
- src/app/not-found.tsx:23 · Link · Encyclopedia Index / "/encyclopedia"
- src/app/page.tsx:77 · Link · Investigate Ashoka’s Rock Edict XIII → / "/archive/ashoka-major-rock-edict-xiii"
- src/app/page.tsx:80 · form · "Homepage universal historical search" / "/search"
- src/app/page.tsx:89 · input · "Search ITIHASA records" / "q" / "Try a person, place or inscription"
- src/app/page.tsx:97 · button · Search the collection
- src/app/page.tsx:109 · Link · {`/search?q=${encodeURIComponent(term)}`}
- src/app/page.tsx:122 · Link · "Explore Shiva as Lord of Dance" / "/museum/met-nataraja"
- src/app/page.tsx:123 · Link · Shiva as Lord of Dance / "/museum/met-nataraja"
- src/app/page.tsx:123 · a · The Met · 1987.80.1 · Public domain / "https://www.metmuseum.org/art/collection/search/39328"
- src/app/page.tsx:151 · Link · Interactive Atlas / "/atlas"
- src/app/page.tsx:157 · Link · Knowledge Graph / "/research"
- src/app/page.tsx:177 · Link · Explore All Objects → / "/museum"
- src/app/page.tsx:183 · Link · {`/museum/${o.slug}`}
- src/app/page.tsx:222 · Link · Full Chronology → / "/timeline"
- src/app/page.tsx:228 · Link · {`/search?era=${era.key}`}
- src/app/page.tsx:248 · Link · Places Gazetteer → / "/places"
- src/app/page.tsx:257 · Link · {`/search?region=${key}`}
- src/app/page.tsx:298 · Link · Examine Plate &amp; Provenance → / {`/museum/${objectOfTheDay.slug}`}
- src/app/page.tsx:331 · Link · Read Primary Evidence &amp; Sources → / {`/encyclopedia/${eventOfTheDay.slug}`}
- src/app/page.tsx:400 · Link · Explore Interactive Historical Atlas → / "/atlas"
- src/app/page.tsx:415 · Link · View All Polities → / "/civilizations"
- src/app/page.tsx:432 · Link · People &amp; Biographies → / "/people"
- src/app/page.tsx:450 · Link · Archaeology → / "/places"
- src/app/page.tsx:466 · Link · All Stories → / "/stories"
- src/app/page.tsx:482 · Link · {art.articleType === "debate" ? `/debates/${art.slug}` : `/stories/${art.slug}`}
- src/app/page.tsx:501 · Link · Enter Museum ( ) → / "/museum"
- src/app/page.tsx:515 · Link · Open Archive → / "/archive"
- src/app/page.tsx:529 · Link · {`/archive/${doc.slug}`}
- src/app/page.tsx:546 · Link · All 24 Thematic Sections → / "/culture"
- src/app/page.tsx:552 · Link · {`/culture/${topic.slug}`}
- src/app/page.tsx:579 · Link · {resolveEntityHref(rec)}
- src/app/page.tsx:611 · Link · Historical Debates / "/debates"
- src/app/page.tsx:617 · Link · Knowledge Graph / "/research"
- src/app/page.tsx:623 · Link · Learning Paths / "/education"
- src/app/places/page.tsx:28 · Link · Explore on Atlas → / "/atlas"
- src/app/research/page.tsx:90 · Link · Inspect Historiographical Debates → / "/debates"
- src/app/roadmap/page.tsx:122 · Link · View Recent Releases in Changelog → / "/changelog"
- src/app/roadmap/page.tsx:125 · Link · Read Editorial Policy / "/about"
- src/app/stories/page.tsx:34 · Link · {`/stories/${story.slug}`}
- src/app/stories/page.tsx:42 · Link · Read Visual Essay → / {`/stories/${story.slug}`}
- src/app/stories/page.tsx:62 · Link · Browse Exhibitions → / "/exhibitions"
- src/app/stories/[slug]/page.tsx:100 · Link · Open Atlas at → / {`/atlas?year=${section.mapFocus.year}`}
- src/app/stories/[slug]/page.tsx:142 · Link · ( ) / {`/encyclopedia/${ent.slug}`}
- src/app/world/page.tsx:33 · Link · {`/world/${item.slug}`}
- src/app/world/page.tsx:41 · Link · Inspect Network Dossier → / {`/world/${item.slug}`}
- src/app/world/page.tsx:56 · Link · Open Interactive Timeline Comparison → / "/timeline"
- src/app/world/[slug]/page.tsx:64 · Link · View Trade &amp; Maritime Routes on Atlas / "/atlas"
- src/app/world/[slug]/page.tsx:70 · Link · Compare Chronologies / "/timeline"
- src/components/discussions/DiscussionsHubClient.tsx:125 · input · "Search scholarly discussions" / "Search discussion topics, citations, or entities..." / {(e) => setSearchQ(e.target.value)}
- src/components/discussions/DiscussionsHubClient.tsx:136 · select · "Filter by category" / {(e) => setCategoryFilter(e.target.value as DiscussionCategory | "all")}
- src/components/discussions/DiscussionsHubClient.tsx:150 · select · "Filter by status" / {(e) => setStatusFilter(e.target.value as DiscussionStatus | "all")}
- src/components/discussions/DiscussionsHubClient.tsx:162 · button · {() => setComposerOpen((o) => !o)}
- src/components/discussions/DiscussionsHubClient.tsx:173 · form · {handleCreate}
- src/components/discussions/DiscussionsHubClient.tsx:180 · input · "e.g. Priya Nair" / {(e) => setAuthorName(e.target.value)}
- src/components/discussions/DiscussionsHubClient.tsx:191 · select · {(e) => setAuthorRole(e.target.value as DiscussionThread["authorRole"])}
- src/components/discussions/DiscussionsHubClient.tsx:203 · select · {(e) => setCategory(e.target.value as DiscussionCategory)}
- src/components/discussions/DiscussionsHubClient.tsx:220 · input · "Clear historical question or seminar topic" / {(e) => setTitle(e.target.value)}
- src/components/discussions/DiscussionsHubClient.tsx:231 · select · {(e) => setTargetSlug(e.target.value)}
- src/components/discussions/DiscussionsHubClient.tsx:248 · textarea · "Describe primary sources, chronological questions, or competing interpretations..." / {(e) => setBody(e.target.value)}
- src/components/discussions/DiscussionsHubClient.tsx:260 · input · "Author, Work, Publisher, Year, Page" / {(e) => setCitationRef(e.target.value)}
- src/components/discussions/DiscussionsHubClient.tsx:271 · button · 
- src/components/discussions/DiscussionsHubClient.tsx:315 · button · {() => handleUpvote(thread.id)}
- src/components/discussions/DiscussionsHubClient.tsx:329 · Link · {`/discussions/${thread.id}`}
- src/components/discussions/DiscussionsHubClient.tsx:343 · Link · Open Seminar Thread → / {`/discussions/${thread.id}`}
- src/components/discussions/EntityDiscussionPanel.tsx:162 · button · {() => setComposerOpen((o) => !o)}
- src/components/discussions/EntityDiscussionPanel.tsx:169 · Link · All Forum Seminars → / "/discussions"
- src/components/discussions/EntityDiscussionPanel.tsx:179 · form · {handleCreateThread}
- src/components/discussions/EntityDiscussionPanel.tsx:189 · input · "e.g. Dr. Aditi Rao" / {(e) => setAuthorName(e.target.value)}
- src/components/discussions/EntityDiscussionPanel.tsx:200 · select · {(e) => setCategory(e.target.value as DiscussionCategory)}
- src/components/discussions/EntityDiscussionPanel.tsx:216 · input · "e.g. Stratigraphic dating of early layers or inscription line translation..." / {(e) => setTitle(e.target.value)}
- src/components/discussions/EntityDiscussionPanel.tsx:228 · textarea · "State evidence clearly and separate verifiable facts from interpretation..." / {(e) => setBody(e.target.value)}
- src/components/discussions/EntityDiscussionPanel.tsx:240 · input · "Author, Work, Year, Page/Inscription Ref" / {(e) => setCitationRef(e.target.value)}
- src/components/discussions/EntityDiscussionPanel.tsx:251 · button · 
- src/components/discussions/EntityDiscussionPanel.tsx:289 · button · {() => handleUpvote(thread.id)}
- src/components/discussions/EntityDiscussionPanel.tsx:296 · Link · Permalink / {`/discussions/${thread.id}`}
- src/components/discussions/EntityDiscussionPanel.tsx:306 · Link · {`/discussions/${thread.id}`}
- src/components/discussions/EntityDiscussionPanel.tsx:322 · button · {() => setActiveReplyThreadId(expanded ? null : thread.id)}
- src/components/discussions/EntityDiscussionPanel.tsx:355 · button · {() => handleUpvote(thread.id, rep.id)}
- src/components/discussions/EntityDiscussionPanel.tsx:377 · input · "Your name *" / {(e) => setReplyAuthor(e.target.value)}
- src/components/discussions/EntityDiscussionPanel.tsx:384 · select · {(e) => setReplyStance(e.target.value as ReplyStance)}
- src/components/discussions/EntityDiscussionPanel.tsx:396 · textarea · "Write a cited response or clarifying question..." / {(e) => setReplyBody(e.target.value)}
- src/components/discussions/EntityDiscussionPanel.tsx:403 · input · "Optional source citation (Author, Work, Page)" / {(e) => setReplyCitation(e.target.value)}
- src/components/discussions/EntityDiscussionPanel.tsx:411 · button · Post Reply / {() => handlePostReply(thread.id)}
- src/components/discussions/ThreadDetailClient.tsx:116 · button · Endorse ( ) / {() => handleUpvote()}
- src/components/discussions/ThreadDetailClient.tsx:123 · button · {() => handleModerate({ action: thread.isPinned ? "unpin" : "pin" }) }
- src/components/discussions/ThreadDetailClient.tsx:132 · button · {() => handleModerate({ action: "set_status", status: thread.status === "resolved" ? "open" : "resol
- src/components/discussions/ThreadDetailClient.tsx:155 · Link · { thread.targetType === "debate" ? `/debates/${thread.targetSlug}` : `/encyclopedia/${thread.targetS
- src/components/discussions/ThreadDetailClient.tsx:212 · button · {() => handleUpvote(rep.id)}
- src/components/discussions/ThreadDetailClient.tsx:219 · button · Reply / {() => setParentReplyId(rep.id)}
- src/components/discussions/ThreadDetailClient.tsx:227 · button · {() => handleModerate({ action: "verify_reply", replyId: rep.id }) }
- src/components/discussions/ThreadDetailClient.tsx:253 · form · {handleReplySubmit}
- src/components/discussions/ThreadDetailClient.tsx:259 · button · Clear parent reply link / {() => setParentReplyId(null)}
- src/components/discussions/ThreadDetailClient.tsx:272 · input · "e.g. Dr. Ramesh Iyer" / {(e) => setAuthorName(e.target.value)}
- src/components/discussions/ThreadDetailClient.tsx:283 · select · {(e) => setAuthorRole(e.target.value as "reader" | "contributor" | "historian") }
- src/components/discussions/ThreadDetailClient.tsx:297 · select · {(e) => setStance(e.target.value as ReplyStance)}
- src/components/discussions/ThreadDetailClient.tsx:313 · textarea · "Provide primary sources, chronological analysis, or textual comparison..." / {(e) => setBody(e.target.value)}
- src/components/discussions/ThreadDetailClient.tsx:325 · input · "Author, Work, Year, Page/Inscription number" / {(e) => setCitationRef(e.target.value)}
- src/components/discussions/ThreadDetailClient.tsx:336 · button · 
- src/components/explorers/AdminDashboardClient.tsx:351 · a · Export JSON / "/api/export?format=json"
- src/components/explorers/AdminDashboardClient.tsx:357 · a · Export CSV / "/api/export?format=csv"
- src/components/explorers/AdminDashboardClient.tsx:363 · a · Export GeoJSON / "/api/export?format=geojson"
- src/components/explorers/AdminDashboardClient.tsx:374 · form · {handleCreateEntity}
- src/components/explorers/AdminDashboardClient.tsx:385 · input · "e.g. Malik Ambar" / {(e) => setNewName(e.target.value)}
- src/components/explorers/AdminDashboardClient.tsx:396 · input · "e.g. ملک عنبر" / {(e) => setNewNative(e.target.value)}
- src/components/explorers/AdminDashboardClient.tsx:409 · select · {(e) => setNewType(e.target.value)}
- src/components/explorers/AdminDashboardClient.tsx:425 · select · {(e) => setNewEra(e.target.value)}
- src/components/explorers/AdminDashboardClient.tsx:439 · select · {(e) => setNewRegion(e.target.value)}
- src/components/explorers/AdminDashboardClient.tsx:460 · input · "e.g. 1548" / {(e) => setNewStartYear(e.target.value)}
- src/components/explorers/AdminDashboardClient.tsx:470 · input · "e.g. 1626" / {(e) => setNewEndYear(e.target.value)}
- src/components/explorers/AdminDashboardClient.tsx:480 · input · "1548 – 1626 CE" / {(e) => setNewDisplayDate(e.target.value)}
- src/components/explorers/AdminDashboardClient.tsx:493 · input · "Concise 1-sentence encyclopedic summary..." / {(e) => setNewSummary(e.target.value)}
- src/components/explorers/AdminDashboardClient.tsx:505 · textarea · "Full overview paragraph(s)..." / {(e) => setNewOverview(e.target.value)}
- src/components/explorers/AdminDashboardClient.tsx:517 · input · "Author, Title, Publisher, Year, Pages" / {(e) => setNewCitation(e.target.value)}
- src/components/explorers/AdminDashboardClient.tsx:527 · button · Create &amp; Publish Record
- src/components/explorers/AdminDashboardClient.tsx:551 · form · {handleSearchExternal}
- src/components/explorers/AdminDashboardClient.tsx:552 · input · "Search Wikidata (e.g. Hampi, Konark, Razia Sultana, Lothal)..." / {(e) => setExternalQ(e.target.value)}
- src/components/explorers/AdminDashboardClient.tsx:559 · button · 
- src/components/explorers/AdminDashboardClient.tsx:585 · button · Import Draft / {() => handleImportExternalCandidate(cand)}
- src/components/explorers/AdminDashboardClient.tsx:600 · form · {handlePatchEntity}
- src/components/explorers/AdminDashboardClient.tsx:606 · select · {(e) => handleSelectEntity(e.target.value)}
- src/components/explorers/AdminDashboardClient.tsx:621 · textarea · {(e) => setEditSummary(e.target.value)}
- src/components/explorers/AdminDashboardClient.tsx:632 · select · {(e) => setEditStatus(e.target.value as VerificationStage)}
- src/components/explorers/AdminDashboardClient.tsx:646 · input · {(e) => setRevisionNote(e.target.value)}
- src/components/explorers/AdminDashboardClient.tsx:657 · button · Commit Revision
- src/components/explorers/AdminDashboardClient.tsx:663 · button · Delete / {handleDeleteEntity}
- src/components/explorers/AdminDashboardClient.tsx:672 · Link · View Public Record → / {`/encyclopedia/${selectedEntity.slug}`}
- src/components/explorers/AdminDashboardClient.tsx:694 · button · {() => { setIngestFormat(fmt); setIngestPayload(SAMPLE_INGEST_TEMPLATES[fmt]); setIngestReport(null)
- src/components/explorers/AdminDashboardClient.tsx:714 · textarea · "Structured dataset ingestion payload" / {(e) => setIngestPayload(e.target.value)}
- src/components/explorers/AdminDashboardClient.tsx:723 · button · Validate Schema Only / {() => handleIngest(false)}
- src/components/explorers/AdminDashboardClient.tsx:730 · button · Import to Source Verification / {() => handleIngest(true)}
- src/components/explorers/AdminDashboardClient.tsx:768 · button · Advance to Review / {() => handleReviewDecision(c.id, "advance_to_review")}
- src/components/explorers/AdminDashboardClient.tsx:775 · button · Approve / {() => handleReviewDecision(c.id, "approve")}
- src/components/explorers/AdminDashboardClient.tsx:782 · button · Request Revision / {() => handleReviewDecision(c.id, "request_changes")}
- src/components/explorers/ContributeClient.tsx:78 · form · {handleSubmit}
- src/components/explorers/ContributeClient.tsx:94 · input · "e.g. Dr. Meera Sen" / {(e) => setContributorName(e.target.value)}
- src/components/explorers/ContributeClient.tsx:106 · select · {(e) => setContributionType(e.target.value as ContributionSubmission["contributionType"]) }
- src/components/explorers/ContributeClient.tsx:124 · select · {(e) => setTargetEntitySlug(e.target.value)}
- src/components/explorers/ContributeClient.tsx:140 · input · "Concise summary of proposed addition or correction" / {(e) => setTitle(e.target.value)}
- src/components/explorers/ContributeClient.tsx:153 · input · "e.g. -250 or 1674" / {(e) => setStartYearInput(e.target.value)}
- src/components/explorers/ContributeClient.tsx:163 · input · "e.g. -185 or 1818" / {(e) => setEndYearInput(e.target.value)}
- src/components/explorers/ContributeClient.tsx:175 · textarea · "Provide verifiable evidence, distinguish primary facts from interpretation, and note uncertainties. / {(e) => setSummary(e.target.value)}
- src/components/explorers/ContributeClient.tsx:187 · textarea · "Author, Title, Publisher/Repository, Year, Page/Inscription number..." / {(e) => setSourceJustification(e.target.value)}
- src/components/explorers/ContributeClient.tsx:208 · button · 
- src/components/explorers/ContributeClient.tsx:225 · a · /admin / "/admin"
- src/components/explorers/DeepZoomPlateViewer.tsx:77 · button · "Zoom in plate" / {() => osdRef.current?.viewport.zoomBy(1.35)}
- src/components/explorers/DeepZoomPlateViewer.tsx:85 · button · "Zoom out plate" / {() => osdRef.current?.viewport.zoomBy(0.75)}
- src/components/explorers/DeepZoomPlateViewer.tsx:93 · button · "Reset zoom" / {() => osdRef.current?.viewport.goHome()}
- src/components/explorers/DeepZoomPlateViewer.tsx:101 · button · "Rotate plate 90 degrees" / {() => { const cur = osdRef.current?.viewport.getRotation() ?? 0; osdRef.current?.viewport.setRotati
- src/components/explorers/DeepZoomPlateViewer.tsx:113 · a · IIIF v3 Manifest / {iiifManifestUrl}
- src/components/explorers/DynastySuccessionDiagram.tsx:76 · Link · {`/encyclopedia/${seq.slug}`}
- src/components/explorers/DynastySuccessionDiagram.tsx:96 · Link · {`/encyclopedia/${node.slug}`}
- src/components/explorers/EducationInteractiveClient.tsx:55 · button · {() => { setActiveSlug(mod.slug); setRevealedExercise(false); }}
- src/components/explorers/EducationInteractiveClient.tsx:88 · button · Download Study Packet (.txt) / {downloadLearningPacket}
- src/components/explorers/EducationInteractiveClient.tsx:99 · Link · Prerequisite Record: / {`/encyclopedia/${slug}`}
- src/components/explorers/EducationInteractiveClient.tsx:121 · Link · Inspect Primary Document → / {`/archive/${active.sourceExercise.documentSlug}`}
- src/components/explorers/EducationInteractiveClient.tsx:136 · textarea · "Draft your source-based interpretation here before comparing with the editorial commentary..." / {(e) => setStudentResponse(e.target.value)}
- src/components/explorers/EducationInteractiveClient.tsx:144 · button · {() => setRevealedExercise((r) => !r)}
- src/components/explorers/EducationInteractiveClient.tsx:180 · button · {() => setSelectedAnswers((prev) => ({ ...prev, [q.id]: oIdx })) }
- src/components/explorers/EducationInteractiveClient.tsx:230 · button · {() => setFlippedCard((prev) => ({ ...prev, [card.term]: !prev[card.term] })) }
- src/components/explorers/FilteredDirectoryPage.tsx:43 · Link · Encyclopedia Index / "/encyclopedia"
- src/components/explorers/HistoricalAtlasClient.tsx:594 · input · "Historical Atlas Time Slider" / {(e) => handleYearStep(Number.parseInt(e.target.value, 10))}
- src/components/explorers/HistoricalAtlasClient.tsx:607 · button · {() => setSelectedYear(preset.year)}
- src/components/explorers/HistoricalAtlasClient.tsx:626 · input · "Filter places on atlas" / "Filter site or ancient name..." / {(e) => setSearchQuery(e.target.value)}
- src/components/explorers/HistoricalAtlasClient.tsx:636 · button · Compare Period / {() => setCompareMode((c) => !c)}
- src/components/explorers/HistoricalAtlasClient.tsx:649 · button · {toggleFullscreen}
- src/components/explorers/HistoricalAtlasClient.tsx:666 · button · {() => mapRef.current?.flyTo({ center: cam.center, zoom: cam.zoom })}
- src/components/explorers/HistoricalAtlasClient.tsx:682 · input · "Comparison Period Year Slider" / {(e) => { const v = Number.parseInt(e.target.value, 10); setCompareYear(v === 0 ? 1 : v); }}
- src/components/explorers/HistoricalAtlasClient.tsx:806 · input · {() => setLayers((prev) => ({ ...prev, [key]: !prev[key] }))}
- src/components/explorers/HistoricalAtlasClient.tsx:815 · input · {() => setUseExternalBasemap((v) => !v)}
- src/components/explorers/HistoricalAtlasClient.tsx:869 · a · {selectedFeature.coordinateSource.url}
- src/components/explorers/HistoricalAtlasClient.tsx:878 · Link · Open Full Encyclopedia Record / {`/encyclopedia/${selectedFeature.slug}`}
- src/components/explorers/HistoricalAtlasClient.tsx:905 · button · {() => setSelectedFeature({ kind: "territory", title: t.name, subtitle: `${formatHistoricalYear(t.st
- src/components/explorers/HistoricalAtlasClient.tsx:937 · button · {() => { setSelectedFeature({ kind: "place", title: p.canonicalName, subtitle: `${p.placeDetails!.pl
- src/components/explorers/HistoricalAtlasClient.tsx:984 · a · Download Active GeoJSON / {`/api/atlas/geojson?year=${selectedYear}`}
- src/components/explorers/HistoricalAtlasClient.tsx:1011 · a · {p.placeDetails!.coordinateSource.url}
- src/components/explorers/HistoricalAtlasClient.tsx:1015 · Link · Inspect / {`/encyclopedia/${p.slug}`}
- src/components/explorers/HomepageInteractivePreview.tsx:23 · Link · Explore Full Chronology → / "/timeline"
- src/components/explorers/HomepageInteractivePreview.tsx:35 · button · {() => setActiveEra(era.key)}
- src/components/explorers/HomepageInteractivePreview.tsx:58 · Link · {`/encyclopedia/${item.slug}`}
- src/components/explorers/KnowledgeGraphClient.tsx:174 · select · {(e) => setSelectedRoot(e.target.value)}
- src/components/explorers/KnowledgeGraphClient.tsx:211 · Link · Open Encyclopedia Page / {`/encyclopedia/${selectedNode.slug}`}
- src/components/explorers/MasterTimelineClient.tsx:211 · select · {(e) => { const key = e.target.value; setSelectedEra(key); if (key === "all") { setWindowRange([-330
- src/components/explorers/MasterTimelineClient.tsx:240 · select · {(e) => setSelectedRegion(e.target.value as SubcontinentRegion | "all")}
- src/components/explorers/MasterTimelineClient.tsx:258 · select · {(e) => setSelectedTrack(e.target.value as TimelineTrack | "all")}
- src/components/explorers/MasterTimelineClient.tsx:274 · input · {() => setShowGlobalComparison((v) => !v)}
- src/components/explorers/MasterTimelineClient.tsx:292 · button · {() => setWindowRange(btn.range)}
- src/components/explorers/MasterTimelineClient.tsx:334 · Link · Read Encyclopedia Entry / {`/encyclopedia/${activeEntity.slug}`}
- src/components/explorers/MasterTimelineClient.tsx:365 · Link · Compare Subcontinental Record → / {`/encyclopedia/${g.subcontinentLink}`}
- src/components/explorers/MasterTimelineClient.tsx:400 · Link · {`/encyclopedia/${e.slug}`}
- src/components/explorers/SearchExplorerClient.tsx:188 · form · {(e) => { e.preventDefault(); runSearch(false); }}
- src/components/explorers/SearchExplorerClient.tsx:198 · input · "Universal search query" / "Search name, alternate spelling (e.g. Asoka, Palibothra), dynasty, place, script..." / {(e) => setQuery(e.target.value)}
- src/components/explorers/SearchExplorerClient.tsx:207 · button · 
- src/components/explorers/SearchExplorerClient.tsx:214 · button · Save Search / {() => runSearch(true)}
- src/components/explorers/SearchExplorerClient.tsx:230 · select · {(e) => { setEntityType(e.target.value); runSearch(false, { entityType: e.target.value }); }}
- src/components/explorers/SearchExplorerClient.tsx:257 · select · {(e) => { setEraKey(e.target.value); runSearch(false, { eraKey: e.target.value }); }}
- src/components/explorers/SearchExplorerClient.tsx:275 · select · {(e) => { setRegion(e.target.value); runSearch(false, { region: e.target.value }); }}
- src/components/explorers/SearchExplorerClient.tsx:293 · input · "e.g. -256 or 1010" / {(e) => setYearInput(e.target.value)}
- src/components/explorers/SearchExplorerClient.tsx:306 · input · "e.g. Astronomy" / {(e) => setTopicInput(e.target.value)}
- src/components/explorers/SearchExplorerClient.tsx:319 · input · "e.g. Tamil or Pali" / {(e) => setLanguageInput(e.target.value)}
- src/components/explorers/SearchExplorerClient.tsx:332 · input · {(e) => { const val = e.target.checked; setHasMediaOnly(val); runSearch(false, { hasMedia: val }); }
- src/components/explorers/SearchExplorerClient.tsx:348 · select · {(e) => { const tier = e.target.value; setVerificationTier(tier); runSearch(false, { tier }); }}
- src/components/explorers/SearchExplorerClient.tsx:364 · button · Surprise Historical Record / {openSurpriseRecord}
- src/components/explorers/SearchExplorerClient.tsx:380 · button · Clear all filters / {resetAllFilters}
- src/components/explorers/SearchExplorerClient.tsx:407 · button · ( ) / {() => { setEntityType(typeKey); runSearch(false, { entityType: typeKey, eraKey, region }); }}
- src/components/explorers/SearchExplorerClient.tsx:442 · Link · {resolveHitHref(hit)}
- src/components/explorers/SearchExplorerClient.tsx:457 · Link · {resolveHitHref(hit)}
- src/components/explorers/SearchExplorerClient.tsx:478 · Link · Open Record → / {resolveHitHref(hit)}
- src/components/explorers/WorkspaceClient.tsx:61 · Link · {`/encyclopedia/${bm.targetSlug}`}
- src/components/explorers/WorkspaceClient.tsx:74 · button · {`Remove bookmark ${bm.targetTitle}`} / {() => handleDeleteBookmark(bm.id)}
- src/components/explorers/WorkspaceClient.tsx:96 · Link · {`/search?q=${encodeURIComponent(ss.query)}`}
- src/components/explorers/WorkspaceClient.tsx:119 · Link · {`/encyclopedia/${h.slug}`}
- src/components/layout/SiteFooter.tsx:39 · Link · Historical Atlas / "/atlas"
- src/components/layout/SiteFooter.tsx:40 · Link · Master Timeline / "/timeline"
- src/components/layout/SiteFooter.tsx:41 · Link · Encyclopedia / "/encyclopedia"
- src/components/layout/SiteFooter.tsx:42 · Link · Digital Museum / "/museum"
- src/components/layout/SiteFooter.tsx:43 · Link · Primary Archive / "/archive"
- src/components/layout/SiteFooter.tsx:52 · Link · Knowledge Graph / "/research"
- src/components/layout/SiteFooter.tsx:53 · Link · Historiography / "/debates"
- src/components/layout/SiteFooter.tsx:54 · Link · India &amp; the World / "/world"
- src/components/layout/SiteFooter.tsx:55 · Link · Culture &amp; Society / "/culture"
- src/components/layout/SiteFooter.tsx:56 · Link · Education / "/education"
- src/components/layout/SiteFooter.tsx:65 · Link · Contribute &amp; Citations / "/contribute"
- src/components/layout/SiteFooter.tsx:66 · Link · Editorial &amp; Ingestion Desk / "/admin"
- src/components/layout/SiteFooter.tsx:67 · Link · Project changelog / "/changelog"
- src/components/layout/SiteFooter.tsx:68 · Link · Development roadmap / "/roadmap"
- src/components/layout/SiteFooter.tsx:69 · Link · Editorial Policy &amp; Credits / "/about"
- src/components/layout/SiteFooter.tsx:70 · Link · Open Dataset Export (JSON) / "/api/export?format=json"
- src/components/layout/SiteFooter.tsx:71 · Link · XML Sitemap / "/sitemap.xml"
- src/components/layout/SiteHeader.tsx:86 · Link · "/"
- src/components/layout/SiteHeader.tsx:98 · form · "Global historical search" / {handleSearchSubmit}
- src/components/layout/SiteHeader.tsx:109 · input · "Search historical records" / "Search rulers, sites, years (e.g. 261 BCE), scripts..." / {(e) => { const val = e.target.value; setSearchValue(val); if (val.trim().length < 2) { setSuggestio
- src/components/layout/SiteHeader.tsx:132 · button · Find
- src/components/layout/SiteHeader.tsx:146 · button · 
- src/components/layout/SiteHeader.tsx:164 · button · See all results for &ldquo; &rdquo; →
- src/components/layout/SiteHeader.tsx:185 · select · "Preferred reading language" / {(e) => setLocale(e.target.value)}
- src/components/layout/SiteHeader.tsx:199 · button · {theme === "light" ? "Switch to dark reading mode" : "Switch to light archival mode"} / {toggleTheme}
- src/components/layout/SiteHeader.tsx:210 · Link · "Personal research workspace and bookmarks" / "/collections#workspace"
- src/components/layout/SiteHeader.tsx:221 · Link · "/admin"
- src/components/layout/SiteHeader.tsx:230 · button · "Toggle navigation menu" / {() => setMobileOpen((prev) => !prev)}
- src/components/layout/SiteHeader.tsx:253 · Link · {item.href}
- src/components/layout/SiteHeader.tsx:284 · Link · {item.href}
- src/components/layout/SiteHeader.tsx:302 · form · {handleSearchSubmit}
- src/components/layout/SiteHeader.tsx:303 · input · "Mobile historical search" / "Search historical entities..." / {(e) => setSearchValue(e.target.value)}
- src/components/layout/SiteHeader.tsx:311 · button · Search
- src/components/layout/SiteHeader.tsx:325 · Link · {item.href} / {() => setMobileOpen(false)}
- src/components/layout/SiteHeader.tsx:342 · Link · {item.href} / {() => setMobileOpen(false)}
- src/components/layout/SiteHeader.tsx:353 · Link · Editorial Dashboard / "/admin" / {() => setMobileOpen(false)}
- src/components/ui/BookmarkButton.tsx:49 · button · {() => (saved ? setNoteOpen((o) => !o) : setNoteOpen((o) => !o))}
- src/components/ui/BookmarkButton.tsx:70 · input · {(e) => setFolderName(e.target.value)}
- src/components/ui/BookmarkButton.tsx:79 · textarea · "Record citation check or comparison note..." / {(e) => setNote(e.target.value)}
- src/components/ui/BookmarkButton.tsx:88 · button · Cancel / {() => setNoteOpen(false)}
- src/components/ui/BookmarkButton.tsx:95 · button · {handleSave}
- src/components/ui/Breadcrumbs.tsx:13 · Link · Home / "/"
- src/components/ui/Breadcrumbs.tsx:21 · Link · {item.href}
- src/components/ui/EntityCard.tsx:32 · Link · {href}
- src/components/ui/EntityCard.tsx:62 · Link · Read Record → / {href}
- src/components/ui/RecordCitation.tsx:21 · a · Permanent record / {href}
- src/components/ui/RecordCitation.tsx:22 · button · Copy record citation / {copyCitation}
- src/components/ui/RelatedRecordsSection.tsx:20 · Link · Explore Relationship Map → / {`/research?focus=${currentSlug}`}
- src/components/ui/RelatedRecordsSection.tsx:32 · Link · {rec.href}
- src/components/ui/SourceCitationList.tsx:28 · a · {cit.url || source?.uri}
