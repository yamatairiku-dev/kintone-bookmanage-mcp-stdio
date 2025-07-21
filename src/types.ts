export interface BookRecord {
  publisher_input: {
    type: 'SINGLE_LINE_TEXT';
    value: string;
  };
  memo_input: {
    type: 'MULTI_LINE_TEXT';
    value: string;
  };
  description_input: {
    type: 'MULTI_LINE_TEXT';
    value: string;
  };
  title_input: {
    type: 'SINGLE_LINE_TEXT';
    value: string;
  };
  '$id': {
    type: '__ID__';
    value: string;
  };
  [fieldCode: string]: any;
}

export type KintoneResponse = BookRecord[];

export interface bookInfo {
      publisher:string
      memo:string
      description: string
      title: string
      id: string
}

export type booksInfo = bookInfo[];
