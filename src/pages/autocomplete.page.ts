import { expect, type Locator, type Page } from '@playwright/test';
import { BasePage } from './base.page.js';

export const Country = {
  Afghanistan: 'Afghanistan',
  Albania: 'Albania',
  Algeria: 'Algeria',
  Andorra: 'Andorra',
  Angola: 'Angola',
  Anguilla: 'Anguilla',
  AntiguaAndBarbuda: 'Antigua & Barbuda',
  Argentina: 'Argentina',
  Armenia: 'Armenia',
  Aruba: 'Aruba',
  Australia: 'Australia',
  Austria: 'Austria',
  Azerbaijan: 'Azerbaijan',
  Bahamas: 'Bahamas',
  Bahrain: 'Bahrain',
  Bangladesh: 'Bangladesh',
  Barbados: 'Barbados',
  Belarus: 'Belarus',
  Belgium: 'Belgium',
  Belize: 'Belize',
  Benin: 'Benin',
  Bermuda: 'Bermuda',
  Bhutan: 'Bhutan',
  Bolivia: 'Bolivia',
  BosniaAndHerzegovina: 'Bosnia & Herzegovina',
  Botswana: 'Botswana',
  Brazil: 'Brazil',
  BritishVirginIslands: 'British Virgin Islands',
  Brunei: 'Brunei',
  Bulgaria: 'Bulgaria',
  BurkinaFaso: 'Burkina Faso',
  Burundi: 'Burundi',
  Cambodia: 'Cambodia',
  Cameroon: 'Cameroon',
  Canada: 'Canada',
  CapeVerde: 'Cape Verde',
  CaymanIslands: 'Cayman Islands',
  CentralArfricanRepublic: 'Central Arfrican Republic',
  Chad: 'Chad',
  Chile: 'Chile',
  China: 'China',
  Colombia: 'Colombia',
  Congo: 'Congo',
  CookIslands: 'Cook Islands',
  CostaRica: 'Costa Rica',
  CoteDIvoire: 'Cote D Ivoire',
  Croatia: 'Croatia',
  Cuba: 'Cuba',
  Curacao: 'Curacao',
  Cyprus: 'Cyprus',
  CzechRepublic: 'Czech Republic',
  Denmark: 'Denmark',
  Djibouti: 'Djibouti',
  Dominica: 'Dominica',
  DominicanRepublic: 'Dominican Republic',
  Ecuador: 'Ecuador',
  Egypt: 'Egypt',
  ElSalvador: 'El Salvador',
  EquatorialGuinea: 'Equatorial Guinea',
  Eritrea: 'Eritrea',
  Estonia: 'Estonia',
  Ethiopia: 'Ethiopia',
  FalklandIslands: 'Falkland Islands',
  FaroeIslands: 'Faroe Islands',
  Fiji: 'Fiji',
  Finland: 'Finland',
  France: 'France',
  FrenchPolynesia: 'French Polynesia',
  FrenchWestIndies: 'French West Indies',
  Gabon: 'Gabon',
  Gambia: 'Gambia',
  Georgia: 'Georgia',
  Germany: 'Germany',
  Ghana: 'Ghana',
  Gibraltar: 'Gibraltar',
  Greece: 'Greece',
  Greenland: 'Greenland',
  Grenada: 'Grenada',
  Guam: 'Guam',
  Guatemala: 'Guatemala',
  Guernsey: 'Guernsey',
  Guinea: 'Guinea',
  GuineaBissau: 'Guinea Bissau',
  Guyana: 'Guyana',
  Haiti: 'Haiti',
  Honduras: 'Honduras',
  HongKong: 'Hong Kong',
  Hungary: 'Hungary',
  Iceland: 'Iceland',
  India: 'India',
  Indonesia: 'Indonesia',
  Iran: 'Iran',
  Iraq: 'Iraq',
  Ireland: 'Ireland',
  IsleOfMan: 'Isle of Man',
  Italy: 'Italy',
  Jamaica: 'Jamaica',
  Japan: 'Japan',
  Jersey: 'Jersey',
  Jordan: 'Jordan',
  Kazakhstan: 'Kazakhstan',
  Kenya: 'Kenya',
  Kiribati: 'Kiribati',
  Kosovo: 'Kosovo',
  Kuwait: 'Kuwait',
  Kyrgyzstan: 'Kyrgyzstan',
  Laos: 'Laos',
  Latvia: 'Latvia',
  Lebanon: 'Lebanon',
  Lesotho: 'Lesotho',
  Liberia: 'Liberia',
  Libya: 'Libya',
  Liechtenstein: 'Liechtenstein',
  Lithuania: 'Lithuania',
  Luxembourg: 'Luxembourg',
  Macau: 'Macau',
  Macedonia: 'Macedonia',
  Madagascar: 'Madagascar',
  Malawi: 'Malawi',
  Malaysia: 'Malaysia',
  Maldives: 'Maldives',
  Mali: 'Mali',
  Malta: 'Malta',
  MarshallIslands: 'Marshall Islands',
  Mauritania: 'Mauritania',
  Mauritius: 'Mauritius',
  Mexico: 'Mexico',
  Micronesia: 'Micronesia',
  Moldova: 'Moldova',
  Monaco: 'Monaco',
  Mongolia: 'Mongolia',
  Montenegro: 'Montenegro',
  Montserrat: 'Montserrat',
  Morocco: 'Morocco',
  Mozambique: 'Mozambique',
  Myanmar: 'Myanmar',
  Namibia: 'Namibia',
  Nauro: 'Nauro',
  Nepal: 'Nepal',
  Netherlands: 'Netherlands',
  NetherlandsAntilles: 'Netherlands Antilles',
  NewCaledonia: 'New Caledonia',
  NewZealand: 'New Zealand',
  Nicaragua: 'Nicaragua',
  Niger: 'Niger',
  Nigeria: 'Nigeria',
  NorthKorea: 'North Korea',
  Norway: 'Norway',
  Oman: 'Oman',
  Pakistan: 'Pakistan',
  Palau: 'Palau',
  Palestine: 'Palestine',
  Panama: 'Panama',
  PapuaNewGuinea: 'Papua New Guinea',
  Paraguay: 'Paraguay',
  Peru: 'Peru',
  Philippines: 'Philippines',
  Poland: 'Poland',
  Portugal: 'Portugal',
  PuertoRico: 'Puerto Rico',
  Qatar: 'Qatar',
  Reunion: 'Reunion',
  Romania: 'Romania',
  Russia: 'Russia',
  Rwanda: 'Rwanda',
  SaintPierreAndMiquelon: 'Saint Pierre & Miquelon',
  Samoa: 'Samoa',
  SanMarino: 'San Marino',
  SaoTomeAndPrincipe: 'Sao Tome and Principe',
  SaudiArabia: 'Saudi Arabia',
  Senegal: 'Senegal',
  Serbia: 'Serbia',
  Seychelles: 'Seychelles',
  SierraLeone: 'Sierra Leone',
  Singapore: 'Singapore',
  Slovakia: 'Slovakia',
  Slovenia: 'Slovenia',
  SolomonIslands: 'Solomon Islands',
  Somalia: 'Somalia',
  SouthAfrica: 'South Africa',
  SouthKorea: 'South Korea',
  SouthSudan: 'South Sudan',
  Spain: 'Spain',
  SriLanka: 'Sri Lanka',
  StKittsAndNevis: 'St Kitts & Nevis',
  StLucia: 'St Lucia',
  StVincent: 'St Vincent',
  Sudan: 'Sudan',
  Suriname: 'Suriname',
  Swaziland: 'Swaziland',
  Sweden: 'Sweden',
  Switzerland: 'Switzerland',
  Syria: 'Syria',
  Taiwan: 'Taiwan',
  Tajikistan: 'Tajikistan',
  Tanzania: 'Tanzania',
  Thailand: 'Thailand',
  TimorLEste: "Timor L'Este",
  Togo: 'Togo',
  Tonga: 'Tonga',
  TrinidadAndTobago: 'Trinidad & Tobago',
  Tunisia: 'Tunisia',
  Turkey: 'Turkey',
  Turkmenistan: 'Turkmenistan',
  TurksAndCaicos: 'Turks & Caicos',
  Tuvalu: 'Tuvalu',
  Uganda: 'Uganda',
  Ukraine: 'Ukraine',
  UnitedArabEmirates: 'United Arab Emirates',
  UnitedKingdom: 'United Kingdom',
  UnitedStatesOfAmerica: 'United States of America',
  Uruguay: 'Uruguay',
  Uzbekistan: 'Uzbekistan',
  Vanuatu: 'Vanuatu',
  VaticanCity: 'Vatican City',
  Venezuela: 'Venezuela',
  Vietnam: 'Vietnam',
  VirginIslandsUS: 'Virgin Islands (US)',
  Yemen: 'Yemen',
  Zambia: 'Zambia',
  Zimbabwe: 'Zimbabwe',
} as const;

export class AutocompletePage extends BasePage {
  protected readonly path = '/autocomplete';
  protected readonly loadedLocator: Locator;

  private readonly countryInput: Locator;
  private readonly submitButton: Locator;

  private readonly resultText: Locator;

  private readonly suggestionList: Locator;

  constructor(page: Page) {
    super(page);
    this.countryInput = page.getByRole('textbox', { name: 'Country name' });
    this.loadedLocator = this.countryInput;
    this.submitButton = page.getByRole('button', { name: 'Submit' });
    this.resultText = page.locator('#result');
    this.suggestionList = page.locator('.autocomplete-items');
  }

  async typeCountry(text: string): Promise<void> {
    await this.countryInput.pressSequentially(text, { delay: 80 });
  }

  async selectSuggestion(name: string): Promise<void> {
    await this.suggestionList.locator('div').filter({ hasText: name }).first().click();
  }

  async submit(): Promise<void> {
    await this.submitButton.click();
  }

  async clearInput(): Promise<void> {
    await this.countryInput.clear();
  }

  async expectResult(country: string): Promise<void> {
    await expect(this.resultText).toContainText(`You selected: ${country}`);
  }

  async expectResultEmpty(): Promise<void> {
    await expect(this.resultText).toHaveText('');
  }

  async expectInputEmpty(): Promise<void> {
    await expect(this.countryInput).toHaveValue('');
  }

  async expectSuggestionsVisible(): Promise<void> {
    await expect(this.suggestionList).toBeVisible();
  }

  async expectNoSuggestions(): Promise<void> {
    await expect(this.suggestionList).not.toBeVisible();
  }

  async expectSuggestionPresent(text: string): Promise<void> {
    await expect(this.suggestionList.locator('div').filter({ hasText: text }).first()).toBeVisible();
  }

  async expectHighlighted(text: string): Promise<void> {
    await expect(this.suggestionList.locator('strong').filter({ hasText: text }).first()).toBeVisible();
  }

  async expectSuggestionCount(n: number): Promise<void> {
    await expect(this.suggestionList.locator('> div')).toHaveCount(n);
  }

  async getInputValue(): Promise<string> {
    return this.countryInput.inputValue();
  }

  async pressKey(key: string): Promise<void> {
    await this.countryInput.press(key);
  }

  async clickOutside(): Promise<void> {
    await this.page.locator('body').click({ position: { x: 0, y: 0 } });
  }
}
