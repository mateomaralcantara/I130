
// Shared utility types
export interface FullName {
    lastName: string;
    firstName: string;
    middleName: string;
}

export interface OtherName {
    type: 'maiden' | 'alias' | 'other';
    fullName: FullName;
}

export interface Address {
    street: string;
    aptType: 'Apt' | 'Ste' | 'Flr' | '';
    aptNumber: string;
    city: string;
    state: string;
    zipCode: string;
    country: string;
}

export interface AddressHistoryItem {
    fromDate: string;
    toDate: string;
    address: Address;
}

export interface PreviousMarriage {
    spouseFullName: FullName;
    marriageStartDate: string;
    marriageEndDate: string;
    marriageEndReason: string; // e.g., Divorce, Death
    placeOfMarriage: {
        city: string;
        state: string;
        country: string;
    };
}

export interface Employment {
    occupation: string;
    employerName: string;
    address: Address;
    startDate: string;
    endDate: string;
}

export interface Child {
    fullName: FullName;
    dob: string;
    countryOfBirth: string;
    livesWithBeneficiary: boolean;
}

// Enums
export enum PetitionerStatus {
    US_CITIZEN = "U.S. Citizen",
    LPR = "Lawful Permanent Resident",
}

export enum Ethnicity {
    HISPANIC_LATINO = "Hispanic or Latino",
    NOT_HISPANIC_LATINO = "Not Hispanic or Latino",
}

export enum Race {
    WHITE = "White",
    ASIAN = "Asian",
    BLACK_AFRICAN_AMERICAN = "Black or African American",
    AMERICAN_INDIAN_ALASKA_NATIVE = "American Indian or Alaska Native",
    NATIVE_HAWAIIAN_PACIFIC_ISLANDER = "Native Hawaiian or Other Pacific Islander",
}

export enum EyeColor {
    BLACK = "Black", BROWN = "Brown", BLUE = "Blue", GREEN = "Green", GRAY = "Gray", HAZEL = "Hazel", MAROON = "Maroon",
}

export enum HairColor {
    BALD = "Bald (No hair)", BLACK = "Black", BLONDE = "Blonde", BROWN = "Brown", GRAY = "Gray", RED = "Red", SANDY = "Sandy", WHITE = "White",
}

export enum PetitionerStatementType {
    SELF = "I can read and understand English, and I have read and understand every question and instruction on this petition and my answer to every question.",
    INTERPRETER = "My interpreter named below has read to me every question and instruction on this petition and my answer to every question in a language in which I am fluent, and I understood everything.",
    PREPARER = "At my request, the preparer named below, prepared this petition for me based only upon information I provided or authorized."
}

// Form parts interfaces
export interface RelationshipPart {
    relationshipType: "Spouse";
    petitionerIs: PetitionerStatus;
}

export interface PetitionerPart {
    aNumber: string;
    uscisOnlineAccountNumber: string;

    fullName: FullName;
    otherNames: OtherName[];
    hasOtherNames: boolean;

    dob: string;
    cityOfBirth: string;
    stateOfBirth: string;
    countryOfBirth: string;
    countryOfCitizenship: string;
    ssn: string;

    physicalAddress: Address;
    isMailingAddressSame: boolean;
    mailingAddress: Address;
    addressHistory: AddressHistoryItem[];

    maritalStatus: string;
    currentMarriageDate: string;
    placeOfCurrentMarriage: {
        city: string;
        state: string;
        country: string;
    };
    hasPreviousMarriages: boolean;
    previousMarriages: PreviousMarriage[];

    parent1: { fullName: FullName; dob: string; countryOfBirth: string; };
    parent2: { fullName: FullName; dob: string; countryOfBirth: string; };
    
    isLPR: true;
    classOfAdmission: string;
    dateBecameLPR: string;
    howGotLPR: string;

    employmentHistory: Employment[];
}

export interface PetitionerBiographicPart {
    ethnicity: Ethnicity | '';
    race: Race[];
    height: { feet: string, inches: string };
    weight: string; // lbs
    eyeColor: EyeColor | '';
    hairColor: HairColor | '';
}

export interface BeneficiaryPart {
    aNumber: string;
    uscisOnlineAccountNumber: string;
    ssn: string;

    fullName: FullName;
    otherNames: OtherName[];
    hasOtherNames: boolean;
    
    dob: string;
    gender: 'Male' | 'Female' | '';
    cityOfBirth: string;
    stateOfBirth: string;
    countryOfBirth: string;
    countryOfCitizenship: string;

    physicalAddress: Address;
    isMailingAddressSame: boolean;
    mailingAddress: Address;

    hasLivedTogether: boolean;
    lastAddressTogether: Address;

    hasPreviousMarriages: boolean;
    previousMarriages: PreviousMarriage[];
    
    children: Child[];
    hasChildren: boolean;

    isCurrentlyInUS: boolean;
    i94Number: string;
    lastEntryDate: string;
    lastEntryPlace: string;
    classOfAdmission: string;
    authorizedStayExpires: string;
    passportNumber: string;
    travelDocumentNumber: string;
    countryOfPassportIssuance: string;
    passportExpirationDate: string;

    wasInImmigrationProceedings: boolean;
    proceedingsDetails: {
        type: string;
        place: string;
        date: string;
    };

    willAdjustStatus: boolean;
    uscisOffice: string;
    consulateCity: string;
    consulateCountry: string;
    beneficiaryNativeWrittenName: string;
}

export interface OtherInformationPart {
    previousPetitions: {
        beneficiaryName: string;
        relationship: string;
        filingDate: string;
        result: string;
    }[];
    hasFiledPreviousPetitions: boolean;
    isFilingOtherPetitions: boolean;
}

export interface PetitionerStatementPart {
    statementType: PetitionerStatementType | '';
    interpreterLanguage: string;
    contact: {
        phone: string;
        mobile: string;
        email: string;
    };
    declaration: boolean;
    signature: string;
    signatureDate: string;
}

export interface InterpreterPart {
    isInterpreterUsed: boolean;
    fullName: FullName;
    organizationName: string;
    address: Address;
    contact: {
        phone: string;
        email: string;
    };
    language: string;
    certification: boolean;
    signature: string;
    signatureDate: string;
}

export interface PreparerPart {
    isPreparerUsed: boolean;
    fullName: FullName;
    organizationName: string;
    address: Address;
    contact: {
        phone: string;
        email: string;
    };
    isAttorney: boolean;
    declaration: boolean;
    signature: string;
    signatureDate: string;
}

export interface AdditionalInformationPart {
    entries: {
        page: string;
        part: string;
        item: string;
        text: string;
    }[];
}

export interface SpouseSupplementalPart {
    addressHistory: AddressHistoryItem[];
    employmentHistory: Employment[];
    parent1: { fullName: FullName; dob: string; countryOfBirth: string; cityOfResidence: string; countryOfResidence: string; };
    parent2: { fullName: FullName; dob: string; countryOfBirth: string; cityOfResidence: string; countryOfResidence: string; };
}

// Root data structure
export interface I130SpousePetition {
    relationship: RelationshipPart;
    petitioner: PetitionerPart;
    petitionerBiographic: PetitionerBiographicPart;
    beneficiary: BeneficiaryPart;
    otherInfo: OtherInformationPart;
    petitionerStatement: PetitionerStatementPart;
    interpreter: InterpreterPart;
    preparer: PreparerPart;
    additionalInfo: AdditionalInformationPart;
    spouseSupplemental: SpouseSupplementalPart;
}

// Initial state for the form
export const initialData: I130SpousePetition = {
    relationship: {
        relationshipType: "Spouse",
        petitionerIs: PetitionerStatus.LPR,
    },
    petitioner: {
        aNumber: "",
        uscisOnlineAccountNumber: "",
        fullName: { lastName: "", firstName: "", middleName: "" },
        otherNames: [],
        hasOtherNames: false,
        dob: "",
        cityOfBirth: "",
        stateOfBirth: "",
        countryOfBirth: "",
        countryOfCitizenship: "",
        ssn: "",
        physicalAddress: { street: "", aptType: "", aptNumber: "", city: "", state: "", zipCode: "", country: "United States" },
        isMailingAddressSame: true,
        mailingAddress: { street: "", aptType: "", aptNumber: "", city: "", state: "", zipCode: "", country: "United States" },
        addressHistory: [],
        maritalStatus: "",
        currentMarriageDate: "",
        placeOfCurrentMarriage: { city: "", state: "", country: "" },
        hasPreviousMarriages: false,
        previousMarriages: [],
        parent1: { fullName: { lastName: "", firstName: "", middleName: "" }, dob: "", countryOfBirth: "" },
        parent2: { fullName: { lastName: "", firstName: "", middleName: "" }, dob: "", countryOfBirth: "" },
        isLPR: true,
        classOfAdmission: "",
        dateBecameLPR: "",
        howGotLPR: "",
        employmentHistory: [],
    },
    petitionerBiographic: {
        ethnicity: "",
        race: [],
        height: { feet: "", inches: "" },
        weight: "",
        eyeColor: "",
        hairColor: "",
    },
    beneficiary: {
        aNumber: "",
        uscisOnlineAccountNumber: "",
        ssn: "",
        fullName: { lastName: "", firstName: "", middleName: "" },
        otherNames: [],
        hasOtherNames: false,
        dob: "",
        gender: "",
        cityOfBirth: "",
        stateOfBirth: "",
        countryOfBirth: "",
        countryOfCitizenship: "",
        physicalAddress: { street: "", aptType: "", aptNumber: "", city: "", state: "", zipCode: "", country: "" },
        isMailingAddressSame: true,
        mailingAddress: { street: "", aptType: "", aptNumber: "", city: "", state: "", zipCode: "", country: "" },
        hasLivedTogether: false,
        lastAddressTogether: { street: "", aptType: "", aptNumber: "", city: "", state: "", zipCode: "", country: "" },
        hasPreviousMarriages: false,
        previousMarriages: [],
        children: [],
        hasChildren: false,
        isCurrentlyInUS: false,
        i94Number: "",
        lastEntryDate: "",
        lastEntryPlace: "",
        classOfAdmission: "",
        authorizedStayExpires: "",
        passportNumber: "",
        travelDocumentNumber: "",
        countryOfPassportIssuance: "",
        passportExpirationDate: "",
        wasInImmigrationProceedings: false,
        proceedingsDetails: { type: "", place: "", date: "" },
        willAdjustStatus: false,
        uscisOffice: "",
        consulateCity: "",
        consulateCountry: "",
        beneficiaryNativeWrittenName: "",
    },
    otherInfo: {
        previousPetitions: [],
        hasFiledPreviousPetitions: false,
        isFilingOtherPetitions: false,
    },
    petitionerStatement: {
        statementType: "",
        interpreterLanguage: "",
        contact: { phone: "", mobile: "", email: "" },
        declaration: false,
        signature: "",
        signatureDate: "",
    },
    interpreter: {
        isInterpreterUsed: false,
        fullName: { lastName: "", firstName: "", middleName: "" },
        organizationName: "",
        address: { street: "", aptType: "", aptNumber: "", city: "", state: "", zipCode: "", country: "" },
        contact: { phone: "", email: "" },
        language: "",
        certification: false,
        signature: "",
        signatureDate: "",
    },
    preparer: {
        isPreparerUsed: false,
        fullName: { lastName: "", firstName: "", middleName: "" },
        organizationName: "",
        address: { street: "", aptType: "", aptNumber: "", city: "", state: "", zipCode: "", country: "" },
        contact: { phone: "", email: "" },
        isAttorney: false,
        declaration: false,
        signature: "",
        signatureDate: "",
    },
    additionalInfo: {
        entries: [],
    },
    spouseSupplemental: {
        addressHistory: [],
        employmentHistory: [],
        parent1: { fullName: { lastName: "", firstName: "", middleName: "" }, dob: "", countryOfBirth: "", cityOfResidence: "", countryOfResidence: "" },
        parent2: { fullName: { lastName: "", firstName: "", middleName: "" }, dob: "", countryOfBirth: "", cityOfResidence: "", countryOfResidence: "" },
    },
};
