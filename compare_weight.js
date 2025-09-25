function compWeight(s1, s2) {
  // compare lil & big, set the longer str as big and the shorter as lil
  if (s1.length > s2.length) {
    var lil = s2.toLowerCase();
    var big = s1.toLowerCase();
  } else {
    var lil = s1.toLowerCase();
    var big = s2.toLowerCase();
  }

  if (lil.length < 2) {
    return false;
  }
  // Get the weight
  return getWeight(lil, big);
}

function getWeight(lil, big) {
  let totalWeight = 0;
  let lilLength = lil.length;
  let bigLength = big.length;
  let subsLength = lil.length;
  // for each subs of lil starting from length of lil to 1
  while (subsLength >= 1) {
    for (let i = 0; i <= lilLength - subsLength; i++) {
      const lilSubs = lil.slice(i, subsLength + i);
      // get the weight of subs
      const lilWeight = subsLength / lilLength;
      // get the weight of big & subs
      const bigWeight = subsLength / bigLength;
      // see how many times subs is in big
      let presentCount = 0;
      // What does 'bigLength - subsLength' mean??
      for (let j = 0; j <= bigLength - subsLength; j++) {
        const bigSubs = big.slice(j, subsLength + j);

        if (lilSubs === bigSubs) {
          presentCount++;
        }
      }
      // multiply this number by the weight of big & subs, then multiply by the weight of subs
      const totalSubsWeight = lilWeight * (bigWeight * presentCount);
      totalWeight += totalSubsWeight;

      if (subsLength === lilLength && totalSubsWeight > 0) {
        return totalWeight;
      }
    }
    subsLength--;
  }
  // **Not sure how yet but i need to implement the check where if the string matches then i'm returning 100% w/o doing unnecessary work
  // return the total weight
  return totalWeight;
}

console.log('********************');
// console.log('result: ', compWeight('abc', 'ab'));
// console.log('result: ', compWeight('abc', 'ad'));
// console.log('result: ', compWeight('Reference', 'indv_external_reference_id'));
// console.log('result: ', compWeight('Reference', '_reference_id'));
// console.log('result: ', compWeight('gender_type_id', 'gender'));
// checkSimilarity('date_of_birth', 'birth_date', true)
// checkSimilarity('date_of_birth', 'birth_date')
console.log('********************');

function getComp(obj, obj1Key) {
  let compResult = []

  function innerFunc(innerObj, history) {
    if (Array.isArray(innerObj)) {
      for (let val of innerObj) {
        let currentHistory = [...history];
        if (typeof val === 'object') {
          innerFunc(val, currentHistory);
          continue;
        }

        const score = compWeight(val, obj1Key);
        if (score > .66) {
          compResult.push(currentHistory);
        }
      }
    } else {
      for (const [key, val] of Object.entries(innerObj)) {
        let currentHistory = [...history];
        if (typeof val === 'object' && val !== null) {
          currentHistory.push(key);
          innerFunc(val, currentHistory);
          continue;
        }

        const score = compWeight(key, obj1Key);

        if (score > .66) {
          currentHistory.push(key);
          compResult.push(currentHistory);
        }
      }
    }
  };

  innerFunc(obj, []);
  return compResult;
};

const obj1 = {
  "a1": {
    "b1": 'some',
    "packages": {
      "ReferenceNDC": 5
    },
    "prescriptions": "amoxicilin",
    "prescription_id": [
      {
        "newID": 4
      }
    ]
  },
  "a2": 'ham',
  "a3": [
    {
      "newPrescribers": "meow"
    }
  ]
};

const obj2 = {
  "x1": {
    "z1": 'some',
    "prescriptions": {
      "prescription_number": 5,
      "innerTest": [
        {
          "coolStuff": 'yolo'
        },
        [{"referNDC": 'curious George'}],
        "putty"
      ]
    },
    "z3": 'stuff',
    "newID": 'stuff',
  },
  "v2": 'ham'
};

const obj3 = {
  "statusCode": 200,
  "headers": {
      "Access-Control-Allow-Origin": "*"
  },
  "message": "ESI Medical Records pulled successfully",
  "body": {
      "rxHistoryRequests": {
          "modified_date": "2021-12-07T18:15:01.538Z",
          "rx_history_requests_id": 680,
          "transaction_id": 18549,
          "requested_date": "2021-12-07T18:14:58.800Z",
          "source_division_id": 2,
          "source_key_id": 123,
          "first_name": "Jessica",
          "last_name": "Hunt",
          "postalCode": "60093",
          "gender_type_id": 3,
          "birth_date": "2010-01-01T00:00:00.000Z",
          "request_outcome": "FoundPartial",
          "requesting_user_key": "A2AF0180-1769-4143-BFAC-5C0F8EF3C28A",
          "add_date": "2021-12-07T18:15:01.538Z"
      },
      "newPrescribers": [
          {
              "prescribers": {
                  "prescriber_id": 20,
                  "external_prescriber_id": 1680,
                  "npi": "1710140272",
                  "first_name": "Hanumantha",
                  "middle_name": "R.",
                  "last_name": "Ancha",
                  "taxonomy_code": "207RG0100X"
              },
              "addresses": [
                  {
                      "address_id": 29,
                      "parent_type_id": 1,
                      "parent_key": 20,
                      "address_type": "Medication",
                      "address1": "364 Richland West Cir Ste A",
                      "address2": null,
                      "city": "Woodway",
                      "state": "TX",
                      "zip_code": "76712-7919",
                      "country": null
                  },
                  {
                      "address_id": 34,
                      "parent_type_id": 1,
                      "parent_key": 20,
                      "address_type": "External 1",
                      "address1": "364 RICHLAND WEST CIRCLE",
                      "address2": "SUITE A",
                      "city": "WACO",
                      "state": "TX",
                      "zip_code": "76712",
                      "country": "US "
                  }
              ],
              "contacts": []
          },
          []
      ],
      "newPharmacies": [
          {
              "pharmacies": {
                  "pharmacy_id": 13,
                  "external_pharmacy_id": 1679,
                  "npi": "1992717508",
                  "ncpdp_number": "4521539",
                  "pharmacy_org_name": "Hamilton City Drug"
              },
              "addresses": [
                  {
                      "address_id": 28,
                      "parent_type_id": 2,
                      "parent_key": 13,
                      "address_type": "Medication",
                      "address1": "105 E Henry St",
                      "address2": null,
                      "city": "Hamilton",
                      "state": "TX",
                      "zip_code": "76531",
                      "country": null
                  }
              ],
              "contacts": [
                  {
                      "contact_id": 1,
                      "parent_type_id": 2,
                      "parent_key": 13,
                      "contact_type_id": 6,
                      "contact_value": "new"
                  },
                  {
                      "contact_id": 3,
                      "parent_type_id": 2,
                      "parent_key": 13,
                      "contact_type_id": 4,
                      "contact_value": "news"
                  }
              ]
          }
      ],
      "medicationsInteractions": [],
      "newAccounts": [
          {
              "prescriptions": {
                  "prescription_id": 10964,
                  "prescription_number": "040101",
                  "dea_status_type_id": 1,
                  "substitution_type_id": 1,
                  "directions": "1 PO BID",
                  "date_written": "2021-03-09",
                  "prior_authorization_status": "Not Required - A prior authorization is not required for this medication.",
                  "medications_per_patient_id": 14139324
              },
              "therapeutic_info": {
                  "therapeutic_info_id": 4464,
                  "atc_code": "J01CA04",
                  "atc_description": "AMOXICILLIN",
                  "therapeutic_class": "Anti-Infective Agents",
                  "therapeutic_subclass": "Aminopenicillin Antibiotic",
                  "medications_per_patient_id": 14139324
              },
              "medication_fill_history": {
                  "medication_fill_history_id": 10699,
                  "ndc": "00143988815",
                  "prescriber_id": 20,
                  "pharmacy_id": 13,
                  "quantity": 300,
                  "days_supply": 7,
                  "refills_remaining": 0,
                  "fill_number": 0,
                  "fill_date": "2021-03-09",
                  "sold_date": "2021-03-09",
                  "med_fill_status_id": 5,
                  "prescription_id": 10964,
                  "medications_per_patient_id": 14139324
              },
              "medications_per_patient": {
                  "medications_per_patient_id": 14139324,
                  "ndc": "00143988815",
                  "product_name": "AMOXICILLIN",
                  "category": "UNSPECIFIED",
                  "manufacturer": "WEST-WARD/HIKMA",
                  "drug_description": "AMOXICILLIN 125 MG/5 ML SUSP",
                  "strength": "125 mg/5 mL Unspecified",
                  "rx_history_requests_id": 680
              }
          }
      ],
      "newRefillAccounts": [],
      "stuff": 5
  }
};

const obj4 = {
  "date_created": "2023-09-14T18:53:32.323Z",
  "date_modified": "2023-09-14T19:15:15.151Z",
  "date_deleted": null,
  "id": "9572726555",
  "account_id": "15984054555",
  "sqs_applicant_id": "16613579",
  "individual_id": "16613579",
  "first_name": "Connor E",
  "middle_initial": null,
  "last_name": "Mcleod",
  "email": "",
  "date_of_birth": null,
  "gender": "Female",
  "is_primary": null,
  "extra_help_level": 1,
  "contacts": [
    {
      "date_created": "2023-09-14T18:53:33.333Z",
      "date_modified": "2023-09-14T18:53:33.333Z",
      "date_deleted": null,
      "id": "32948829",
      "interaction_id": "29953076",
      "contact_type_id": 6,
      "address_line_1": null,
      "address_line_2": null,
      "city": null,
      "county": null,
      "state": null,
      "state_id": null,
      "zip_code": null,
      "fips_code": "48143555",
      "phone_number": null,
      "email_address": null,
      "deleted_by": null,
      "interaction_source": "AQE"
    },
    {
      "date_created": "2023-09-14T18:53:33.333Z",
      "date_modified": "2023-09-14T18:53:33.333Z",
      "date_deleted": null,
      "id": "32948828",
      "interaction_id": "29953076",
      "contact_type_id": 5,
      "address_line_1": null,
      "address_line_2": null,
      "city": null,
      "county": null,
      "state": null,
      "state_id": null,
      "zip_code": "76401",
      "fips_code": null,
      "phone_number": null,
      "email_address": null,
      "deleted_by": null,
      "interaction_source": "AQE"
    }
  ],
  "prescriptions": [
    {
      "date_created": "2023-09-14T19:15:34.343Z",
      "date_modified": "2023-09-14T19:15:34.343Z",
      "date_deleted": null,
      "id": "26137739",
      "interaction_id": "29953076",
      "drug_id": 13424,
      "drug": "metformin hcl",
      "drug_name": "metformin hcl",
      "package": "42571036007",
      "package_name": "473ML Bottle (Package of 1)",
      "dosage_id": "0J9WQCPNP6",
      "amount_per_30_days": 1,
      "dated": "2023-09-14T14:15:33.000Z",
      "drug_info_as_xml": "<Drug xmlns:i=\"http://www.w3.org/2001/XMLSchema-instance\"><DrugID>13424</DrugID><DrugName>metformin hcl</DrugName><DrugType>Generic</DrugType><DrugTypeID>2</DrugTypeID><ChemicalName>Metformin HCl</ChemicalName><DrugTypeNDA>Generic</DrugTypeNDA><Dosages><DosageInfo><CommonMetricQuantity>473</CommonMetricQuantity><CommonUserQuantity>1</CommonUserQuantity><CommonDaysOfSupply>30</CommonDaysOfSupply><DosageForm>SOLN</DosageForm><DosageFormName>SOLUTION</DosageFormName><DosageID>0J9WQCPNP6</DosageID><LabelName>metformin hcl SOL 500/5ML</LabelName><ReferenceNDC>42571036007</ReferenceNDC><Packages><DrugPackageInfo><CommonUserQuantity>1</CommonUserQuantity><CommonMetricQuantity>473</CommonMetricQuantity><PackageDescription>Bottle</PackageDescription><IsCommonPackage>true</IsCommonPackage><PackageSize>473</PackageSize><PackageSizeUnitOfMeasure>ML</PackageSizeUnitOfMeasure><PackageQuantity>1</PackageQuantity><TotalPackageQuantity>473</TotalPackageQuantity><ReferenceNDC>42571036007</ReferenceNDC><undefined>473ML Bottle</undefined></DrugPackageInfo><DrugPackageInfo><CommonUserQuantity>1</CommonUserQuantity><CommonMetricQuantity>118</CommonMetricQuantity><PackageDescription>Bottle</PackageDescription><IsCommonPackage>false</IsCommonPackage><PackageSize>118</PackageSize><PackageSizeUnitOfMeasure>ML</PackageSizeUnitOfMeasure><PackageQuantity>1</PackageQuantity><TotalPackageQuantity>118</TotalPackageQuantity><ReferenceNDC>42571036010</ReferenceNDC><undefined>118ML Bottle</undefined></DrugPackageInfo></Packages></DosageInfo><DosageInfo><CommonMetricQuantity>60</CommonMetricQuantity><CommonUserQuantity>60</CommonUserQuantity><CommonDaysOfSupply>30</CommonDaysOfSupply><DosageForm>TABS</DosageForm><DosageFormName>TABLET</DosageFormName><DosageID>1TL8QYT6N3</DosageID><LabelName>metformin hcl TAB 500MG</LabelName><ReferenceNDC>70010006310</ReferenceNDC></DosageInfo><DosageInfo><CommonMetricQuantity>30</CommonMetricQuantity><CommonUserQuantity>30</CommonUserQuantity><CommonDaysOfSupply>30</CommonDaysOfSupply><DosageForm>TABS</DosageForm><DosageFormName>TABLET</DosageFormName><DosageID>181TK46VTB</DosageID><LabelName>METFORMIN HYDROCHLORIDE TABLET 625MG</LabelName><ReferenceNDC>72336006430</ReferenceNDC></DosageInfo><DosageInfo><CommonMetricQuantity>60</CommonMetricQuantity><CommonUserQuantity>60</CommonUserQuantity><CommonDaysOfSupply>30</CommonDaysOfSupply><DosageForm>TABS</DosageForm><DosageFormName>TABLET</DosageFormName><DosageID>0JDV8Q4NNP</DosageID><LabelName>metformin hcl TAB 850MG</LabelName><ReferenceNDC>65862000905</ReferenceNDC></DosageInfo><DosageInfo><CommonMetricQuantity>60</CommonMetricQuantity><CommonUserQuantity>60</CommonUserQuantity><CommonDaysOfSupply>30</CommonDaysOfSupply><DosageForm>TABS</DosageForm><DosageFormName>TABLET</DosageFormName><DosageID>19R10ZBDNR</DosageID><LabelName>metformin hcl TAB 1000MG</LabelName><ReferenceNDC>70010006510</ReferenceNDC></DosageInfo><DosageInfo><CommonMetricQuantity>60</CommonMetricQuantity><CommonUserQuantity>60</CommonUserQuantity><CommonDaysOfSupply>30</CommonDaysOfSupply><DosageForm>TB24</DosageForm><DosageFormName>TABLET EXTENDED RELEASE 24 HR</DosageFormName><DosageID>1J3Q8JTQVQ</DosageID><LabelName>metformin hcl TAB 750MG ER</LabelName><ReferenceNDC>67877041401</ReferenceNDC></DosageInfo><DosageInfo><CommonMetricQuantity>30</CommonMetricQuantity><CommonUserQuantity>30</CommonUserQuantity><CommonDaysOfSupply>30</CommonDaysOfSupply><DosageForm>TB24</DosageForm><DosageFormName>TABLET EXTENDED RELEASE 24 HR</DosageFormName><DosageID>19TLCR593Q</DosageID><LabelName>metformin hcl TAB 1000 ER</LabelName><ReferenceNDC>42571033490</ReferenceNDC></DosageInfo><DosageInfo><CommonMetricQuantity>30</CommonMetricQuantity><CommonUserQuantity>30</CommonUserQuantity><CommonDaysOfSupply>30</CommonDaysOfSupply><DosageForm>TB24 </DosageForm><DosageFormName>TABLET EXTENDED RELEASE 24 HR</DosageFormName><DosageID>1TBRPB0MNT</DosageID><LabelName>metformin hcl TAB 500MG ER (modified release)</LabelName><ReferenceNDC>42571033301</ReferenceNDC></DosageInfo><DosageInfo><CommonMetricQuantity>30</CommonMetricQuantity><CommonUserQuantity>30</CommonUserQuantity><CommonDaysOfSupply>30</CommonDaysOfSupply><DosageForm>TB24 </DosageForm><DosageFormName>TABLET EXTENDED RELEASE 24 HR</DosageFormName><DosageID>0KW6NZRT17</DosageID><LabelName>metformin hcl TAB 1000MG (osmotic)</LabelName><ReferenceNDC>50742063460</ReferenceNDC></DosageInfo><DosageInfo><CommonMetricQuantity>30</CommonMetricQuantity><CommonUserQuantity>30</CommonUserQuantity><CommonDaysOfSupply>30</CommonDaysOfSupply><DosageForm>TB24</DosageForm><DosageFormName>TABLET EXTENDED RELEASE 24 HR</DosageFormName><DosageID>1MJP1DWL38</DosageID><LabelName>metformin hcl TAB 500MG ER</LabelName><ReferenceNDC>70010049105</ReferenceNDC></DosageInfo><DosageInfo><CommonMetricQuantity>30</CommonMetricQuantity><CommonUserQuantity>30</CommonUserQuantity><CommonDaysOfSupply>30</CommonDaysOfSupply><DosageForm>TB24</DosageForm><DosageFormName>TABLET EXTENDED RELEASE 24 HR</DosageFormName><DosageID>KTW4QKDL22</DosageID><LabelName>metformin hcl TAB 500MG ER (osmotic)</LabelName><ReferenceNDC>50742063360</ReferenceNDC></DosageInfo></Dosages><GenericDosages/></Drug>",
      "ndc": "42571036007",
      "va_prescription": false,
      "deleted_by": null,
      "interaction_source": "AQE"
    }
  ],
  "pharmacies": [
    {
      "date_created": "2023-09-14T19:16:19.191Z",
      "date_modified": "2023-09-14T19:16:19.191Z",
      "date_deleted": null,
      "id": "3849543",
      "interaction_id": "29953076",
      "pharmacy_drx_id": "PMWZV",
      "pharmacy_name": "Walgreens #9040",
      "address_line_1": "2315 W Washington St",
      "address_line_2": "",
      "city": "Stephenville",
      "county": null,
      "state": null,
      "state_id": null,
      "zip_code": "76401",
      "state_code": "TX",
      "phone": "254-965-2587",
      "latitude": "32.208244000000000",
      "longitude": "-98.228627000000000",
      "distance": "1.100000000000000",
      "pharmacy_npi": "1275548356",
      "has_24hr_service": false,
      "has_compounding": true,
      "has_delivery": false,
      "has_driveup": true,
      "has_durable_equipment": true,
      "has_e_script": true,
      "has_handicap_access": true,
      "is_home_infusion": false,
      "is_ltc": false,
      "json_response": "{\"PharmacyDRXID\":\"PMWZV\",\"Name\":\"Walgreens #9040\",\"Address1\":\"2315 W Washington St\",\"Address2\":\"\",\"City\":\"Stephenville\",\"State\":\"TX\",\"Zip\":\"76401\",\"PharmacyPhone\":\"254-965-2587\",\"Distance\":1.1,\"Latitude\":32.208244,\"Longitude\":-98.228627,\"Chain\":\"226\",\"PharmacyNPI\":\"1275548356\",\"PharmacyServices\":{\"Has24hrService\":false,\"HasCompounding\":true,\"HasDelivery\":false,\"HasDriveup\":true,\"HasDurableEquipment\":true,\"HasEPrescriptions\":true,\"HasHandicapAccess\":true,\"IsHomeInfusion\":false,\"IsLongTermCare\":false},\"IsAttested\":false,\"AttestionDate\":null}",
      "deleted_by": null,
      "interaction_source": "AQE"
    }
  ],
  "providers": [
    {
      "date_created": "2023-09-14T19:09:24.242Z",
      "date_modified": "2023-09-14T19:09:24.242Z",
      "date_deleted": null,
      "id": "8034187",
      "interaction_id": "29953076",
      "provider_type": "Surgery - General",
      "npi_number": "1063476877",
      "specialty": "Surgery - General",
      "name": "Maciasaaa, Carlosaaa",
      "address_line_1": "909 9th Ave",
      "address_line_2": "Ste 210",
      "city": "Fort Worth",
      "state": "TX",
      "zip_code": "76104",
      "phone": "8173351131",
      "email_address": null,
      "is_active": true,
      "is_pcp": false,
      "deleted_by": null,
      "interaction_source": "AQE"
    },
    {
      "date_created": "2023-09-14T19:06:20.202Z",
      "date_modified": "2023-09-14T19:06:20.202Z",
      "date_deleted": null,
      "id": "8034145",
      "interaction_id": "29953076",
      "provider_type": "Internal Medicine",
      "npi_number": "1023251410",
      "specialty": "Internal Medicine",
      "name": "Williamsaaa, Brandieaaa",
      "address_line_1": "725 N Graham St",
      "address_line_2": null,
      "city": "Stephenville",
      "state": "TX",
      "zip_code": "76401",
      "phone": "2549651190",
      "email_address": null,
      "is_active": true,
      "is_pcp": false,
      "deleted_by": null,
      "interaction_source": "AQE"
    },
    {
      "date_created": "2023-09-14T19:10:57.575Z",
      "date_modified": "2023-09-14T19:10:57.575Z",
      "date_deleted": null,
      "id": "8034215",
      "interaction_id": "29953076",
      "provider_type": "Surgery - General",
      "npi_number": "1861578965",
      "specialty": "Surgery - General",
      "name": "Warrenaaa, Williamaaa",
      "address_line_1": "150 River North Blvd",
      "address_line_2": "Ste 150",
      "city": "Stephenville",
      "state": "TX",
      "zip_code": "76401",
      "phone": "9403253330",
      "email_address": null,
      "is_active": true,
      "is_pcp": false,
      "deleted_by": null,
      "interaction_source": "AQE"
    },
    {
      "date_created": "2023-09-14T19:05:24.242Z",
      "date_modified": "2023-09-14T19:05:24.242Z",
      "date_deleted": null,
      "id": "8034127",
      "interaction_id": "29953076",
      "provider_type": "Obstetrics & Gynecology",
      "npi_number": "1588892004",
      "specialty": "Obstetrics & Gynecology",
      "name": "Maraaacum, Benaaajamin",
      "address_line_1": "160 River North Blvd",
      "address_line_2": null,
      "city": "Stephenville",
      "state": "TX",
      "zip_code": "76401",
      "phone": "2549652500",
      "email_address": null,
      "is_active": true,
      "is_pcp": true,
      "deleted_by": null,
      "interaction_source": "AQE"
    }
  ],
  "plans": [],
  "kvs": []
}

// Algo to compare weight b/w 2 json objects
// for each property in obj1
  // check if it's in obj2 by checking the weight
    // if obj2 val is an obj
      // then go in there and see (however deep it goes)
  // if obj1 val is an object then go in there and repeat

function compareJsonObjectsOuter(obj1) {
  let result = [];
  function compareJsonObjects(thing, ret) {
    if (Array.isArray(thing)) {
      for (let val of thing) {
        let localRet = [...ret];
        if (typeof val === 'object') {
          compareJsonObjects(val, localRet);
          continue;
        }

        const comp = getComp(obj4, val);
        if (comp.length > 0) {
          result.push([localRet, comp]);
        }
      }
    } else if (typeof thing === 'object' && thing !== null) {
      for (const [key, val] of Object.entries(thing)) {
        let localRet = [...ret];
        // if val is an object or array then go in
        if (typeof val === 'object' && val !== null) {
          localRet.push(key);
          compareJsonObjects(val, localRet);
          continue;
        }
    
        const comp = getComp(obj4, key);
        if (comp.length > 0) {
          localRet.push(key);
          result.push([localRet, comp]);
        }
      }
    }
  };

  compareJsonObjects(obj1, []);
  return result;
}

const result = compareJsonObjectsOuter(obj3);
console.log('********************');
console.log('result: ', JSON.stringify(result));
console.log('********************');