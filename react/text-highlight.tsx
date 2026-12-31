import React from 'react';
import {highlightText} from '../shared/text-highlight';

export interface BaftTextHighlightProps {text: string; query: string}
export function BaftTextHighlight({text, query}: BaftTextHighlightProps) {
  return <span className="bf-text-highlight">{highlightText(text, query).map((part, index) =>
    part.highlighted ? <mark key={index}>{part.text}</mark> : <React.Fragment key={index}>{part.text}</React.Fragment>)}</span>;
}
