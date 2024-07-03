import { IUser } from '../interfaces/user.interface';

/**
 * User Class
 * Represents a user with extended properties and methods.
 * @implements IUser
 */
export class User implements IUser {
  /**
   * User ID.
   * @type {number}
   */
  public id: number;

  /**
   * User email.
   * @type {string}
   */
  public email: string;

  /**
   * User family name in Kanji.
   * @type {string}
   */
  public nameFamilyKanji: string;

  /**
   * User name in Katakana.
   * @type {string}
   * @public
   */
  public nameKatakana: string;

  /**
   * User family name in Katakana.
   * @type {string}
   * @public
   */
  public nameFamilyKatakana: string;

  /**
   * User name in Kanji.
   * @type {string}
   * @public
   */
  public nameKanji: string;

  /**
   * Indicates if the user has changed their password after his first login.
   * @type {boolean}
   * @public
   */
  public hasChangedPassword: boolean;

  /**
   * Indicates whether the user needs work instructions (0 - No, 1 - Yes).
   * @type {0 | 1}
   * @public
   */
  public need_work_instructions: 0 | 1;

  /**
   * User language preference ('en' for English, 'jp' for Japanese).
   * @type {'en' | 'jp'}
   * @public
   */
  public language: 'en' | 'jp';

  /**
   * User image URL.
   * @type {string}
   * @public
   */
  public image: string;

  /**
   * Access token property (getter and setter).
   * @type {string}
   */
  public _accessToken: string;

  /**
   * Permissions property (getter and setter).
   * @type {string[]}
   */
  public _permissions: string[];

  constructor(args: IUser) {
    // Copy properties from the provided argument to the class instance.
    Object.assign(this, args);
  }

  /**
   * Getter for the access token.
   * @returns {string} The access token.
   */
  get access_token(): string {
    return this._accessToken;
  }

  /**
   * Setter for the access token.
   * @param {string} x - The new access token value.
   */
  set access_token(x: string) {
    this._accessToken = x;
  }

  /**
   * Getter for the user permissions.
   * @returns {string[]} The user permissions.
   */
  get permissions(): string[] {
    return this._permissions;
  }

  /**
   * Setter for the user permissions.
   * @param {string[]} x - The new user permissions.
   */
  set permissions(x: string[]) {
    this._permissions = x;
  }
}
