import { useState } from 'react';

const SAMPLE_ENGLISH = `Speed reading is the process of rapidly recognizing and absorbing phrases or sentences on a page all at once, rather than identifying individual words. The average reading speed is around 200 to 250 words per minute. Speed readers can reach speeds of 500 to 1000 words per minute or more. The key to speed reading is reducing subvocalization, which is the habit of pronouncing each word in your head as you read. By training your brain to process words visually rather than audibly, you can dramatically increase your reading speed while maintaining good comprehension. Practice regularly with different types of text to improve your skills over time.`;

const SAMPLE_HEBREW = `קריאה מהירה היא תהליך של זיהוי וקליטה מהירים של ביטויים או משפטים בעמוד בבת אחת, במקום לזהות מילים בודדות. מהירות הקריאה הממוצעת היא כ-200 עד 250 מילים לדקה. קוראים מהירים יכולים להגיע למהירויות של 500 עד 1000 מילים לדקה ואף יותר. המפתח לקריאה מהירה הוא הפחתת התת-קולנוע, שהוא ההרגל להגות כל מילה בראש תוך כדי קריאה. על ידי אימון המוח לעבד מילים חזותית ולא שמיעתית, ניתן להגדיל באופן דרמטי את מהירות הקריאה תוך שמירה על הבנה טובה.`;

interface TextInputProps {
  onStart: (text: string) => void;
}

export function TextInput({ onStart }: TextInputProps) {
  const [text, setText] = useState('');

  const handleStart = () => {
    if (text.trim()) onStart(text);
  };

  return (
    <div className="text-input">
      <h2>Paste your text to start speed reading</h2>
      <textarea
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="Paste English or Hebrew text here..."
        rows={8}
      />
      <div className="text-input-actions">
        <button className="btn primary" onClick={handleStart} disabled={!text.trim()}>
          Start Reading
        </button>
        <div className="sample-buttons">
          <button className="btn secondary" onClick={() => setText(SAMPLE_ENGLISH)}>
            Sample English
          </button>
          <button className="btn secondary" onClick={() => setText(SAMPLE_HEBREW)}>
            עברית לדוגמה
          </button>
        </div>
      </div>
    </div>
  );
}
