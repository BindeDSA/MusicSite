# Idea 1: Interactive Multi-Track Stem & Lyric Sync Player

## Overview
An interactive lyric player that synchronizes syllable-by-syllable with Jabari's vocal delivery on tracks like *Look Outside*, *Haikus*, and *Forewords*.

## Key Features
- **Real-Time Word Highlighting**: As Barry delivers each line, internal rhymes and multisyllabic sound patterns are color-coded dynamically.
- **Stem Isolation / Mute Toggle**: Allow listeners to toggle between the full mix, acapella vocals, and instrumental beat stems.
- **Annotated Rhyme Breakdown**: Click on specific bars to reveal footnotes explaining double meanings, cultural references, and algorithmic rhyme structures.

## Implementation Details
- Use timestamped `.vtt` / `.lrc` or JSON lyric data.
- Web Audio API gain nodes for multi-track stem volume control.
