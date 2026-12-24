import { z } from 'zod';

import { datetime } from './datetime';
import { email } from './email';
import { empty } from './empty';
import { exception } from './exception';
import { file } from './file';
import { helpers } from './helpers';
import { id } from './id';
import { image } from './image';
import { language } from './language';
import { number } from './number';
import { pageNumber } from './page-number';
import { pageSize } from './page-size';
import { png } from './png';
import { string } from './string';
import { tables } from './tables';

export const validation = () => ({
  ...z,
  datetime,
  email,
  empty,
  exception,
  file,
  helpers,
  id,
  image,
  language,
  number,
  pageNumber,
  pageSize,
  png,
  rawFile: z.file,
  rawNumber: z.number,
  rawString: z.string,
  string,
  tables,
});
