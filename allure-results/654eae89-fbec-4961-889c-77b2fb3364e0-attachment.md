# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: normalcases\EligibiltyCheck\Eligibility.spec.ts >> eligible patient
- Location: src\tests\normalcases\EligibiltyCheck\Eligibility.spec.ts:7:5

# Error details

```
TimeoutError: locator.innerText: Timeout 60000ms exceeded.
Call log:
  - waiting for locator('.patients-list .list-content > div').first().locator(':scope > div.col-3 p')

```

# Page snapshot

```yaml
- generic [ref=e4]:
  - generic [ref=e6]:
    - img [ref=e9] [cursor=pointer]
    - img [ref=e12] [cursor=pointer]
  - generic [ref=e14]:
    - generic [ref=e17]:
      - textbox "Search for patients by name/mobile number/ UHID/ Insurance ID" [ref=e20]
      - generic [ref=e21]:
        - generic [ref=e22]:
          - text: Language
          - generic [ref=e23] [cursor=pointer]: English
        - generic [ref=e25]:
          - text: Governance
          - generic [ref=e26] [cursor=pointer]: Port Said
        - generic [ref=e28]:
          - text: Facility
          - generic [ref=e29] [cursor=pointer]: El Arab Center - UAT
        - generic [ref=e31] [cursor=pointer]: TT
    - generic [ref=e37]:
      - generic [ref=e38]:
        - generic [ref=e39] [cursor=pointer]: Family Medicine
        - generic [ref=e42]:
          - textbox "Date" [ref=e44] [cursor=pointer]: Sun, 15 Nov
          - generic [ref=e47] [cursor=pointer]: Actions
          - generic [ref=e48] [cursor=pointer]
      - generic [ref=e50]:
        - generic [ref=e54]:
          - generic [ref=e55]:
            - generic [ref=e56]: Practitioner
            - generic [ref=e57] [cursor=pointer]:
              - generic [ref=e58]: DOCOPD
              - generic [ref=e59]: "37"
              - checkbox [ref=e63]
            - generic [ref=e64] [cursor=pointer]:
              - generic [ref=e65]: IPFORMS
              - generic [ref=e66]: "37"
              - checkbox [ref=e70]
            - generic [ref=e71] [cursor=pointer]:
              - generic [ref=e72]: akbar sherif
              - generic [ref=e73]: "37"
              - checkbox [ref=e77]
            - generic [ref=e78] [cursor=pointer]:
              - generic [ref=e79]: Doctor El Zohour Inpatient 01
              - generic [ref=e80]: "37"
              - checkbox [ref=e84]
            - generic [ref=e85] [cursor=pointer]:
              - generic [ref=e86]: Doctor Out El Arab Center
              - generic [ref=e87]: "37"
              - checkbox [ref=e91]
            - generic [ref=e92] [cursor=pointer]:
              - generic [ref=e93]: MOHAMED EMAD SAYED
              - generic [ref=e94]: "37"
              - checkbox [ref=e98]
            - generic [ref=e99] [cursor=pointer]:
              - generic [ref=e100]: Dr Rajeesh
              - generic [ref=e101]: "37"
              - checkbox [ref=e105]
            - generic [ref=e106] [cursor=pointer]:
              - generic [ref=e107]: Mahmoud Abozaid - A1
              - generic [ref=e108]: "37"
              - checkbox [ref=e112]
            - generic [ref=e113] [cursor=pointer]:
              - generic [ref=e114]: Mai Samir El-Meligy
              - generic [ref=e115]: "113"
              - checkbox [ref=e119]
            - generic [ref=e120] [cursor=pointer]:
              - generic [ref=e121]: Dr Shaimaa Madgy el Sayed
              - generic [ref=e122]: "0"
              - checkbox [ref=e126]
            - generic [ref=e127] [cursor=pointer]:
              - generic [ref=e128]: gu udqd vdpb prkdphg
              - generic [ref=e129]: "2"
              - checkbox [ref=e133]
            - generic [ref=e134] [cursor=pointer]:
              - generic [ref=e135]: Family Doctor
              - generic [ref=e136]: "37"
              - checkbox [checked] [ref=e140]
            - generic [ref=e141] [cursor=pointer]:
              - generic [ref=e142]: Dr Ali Mohamed Ali Mohamed ?sa
              - generic [ref=e143]: "10"
              - checkbox [ref=e147]
            - generic [ref=e148] [cursor=pointer]:
              - generic [ref=e149]: mahitab abdeldayem
              - generic [ref=e150]: "0"
              - checkbox [ref=e154]
            - generic [ref=e155] [cursor=pointer]:
              - generic [ref=e156]: norhan ezzat elsayed hussein
              - generic [ref=e157]: "0"
              - checkbox [ref=e161]
            - generic [ref=e162] [cursor=pointer]:
              - generic [ref=e163]: Dr. Mohamed Rohayem
              - generic [ref=e164]: "22"
              - checkbox [ref=e168]
            - generic [ref=e169] [cursor=pointer]:
              - generic [ref=e170]: Yasmine Mamdoud Mohamed
              - generic [ref=e171]: "37"
              - checkbox [ref=e175]
            - generic [ref=e176] [cursor=pointer]:
              - generic [ref=e177]: Mohamed Fathy Rohayem
              - generic [ref=e178]: "22"
              - checkbox [ref=e182]
            - generic [ref=e183] [cursor=pointer]:
              - generic [ref=e184]: test99
              - generic [ref=e185]: "1"
              - checkbox [ref=e189]
          - generic [ref=e190]:
            - generic [ref=e191]: Visit type
            - generic [ref=e192] [cursor=pointer]:
              - generic [ref=e195]: Annual Check-Up
              - generic [ref=e196]: "2"
              - checkbox [ref=e200]
            - generic [ref=e201] [cursor=pointer]:
              - generic [ref=e204]: Student Check Up Visit
              - generic [ref=e205]: "6"
              - checkbox [ref=e209]
            - generic [ref=e210] [cursor=pointer]:
              - generic [ref=e213]: New
              - generic [ref=e214]: "3"
              - checkbox [ref=e218]
          - generic [ref=e219]:
            - generic [ref=e220]: Visit status
            - generic [ref=e221] [cursor=pointer]:
              - generic [ref=e224]: Yet to arrive
              - generic [ref=e225]: "2"
              - checkbox [ref=e229]
            - generic [ref=e230] [cursor=pointer]:
              - generic [ref=e233]: Checked in
              - generic [ref=e234]: "9"
              - checkbox [ref=e238]
            - generic [ref=e239] [cursor=pointer]:
              - generic [ref=e242]: Checked out
              - generic [ref=e243]: "0"
              - checkbox [ref=e247]
        - generic [ref=e252]:
          - generic [ref=e253]: Family Doctor
          - generic [ref=e259]:
            - generic [ref=e260]: 10 am
            - generic [ref=e276] [cursor=pointer]:
              - generic [ref=e278]: يوسف اسلام متولى غريب السقا
              - generic [ref=e279]: A100067537
            - generic [ref=e280]:
              - generic [ref=e281]: 11 am
              - generic [ref=e287] [cursor=pointer]:
                - generic [ref=e289]: مالك هيثم ابراهيم ابراهيم الناغى
                - generic [ref=e290]: A100051859
            - generic [ref=e297] [cursor=pointer]:
              - generic [ref=e299]: معاذ يوسف محمد السيد الغزناوى
              - generic [ref=e300]: A100064466
            - generic [ref=e310] [cursor=pointer]:
              - generic [ref=e312]: يوسف ياسر السعيد محمود عثمان
              - generic [ref=e313]: A100061883
            - generic [ref=e314]: 12 pm
            - generic [ref=e324] [cursor=pointer]:
              - generic [ref=e326]: يحيى حسين محمد عبدالمعطى رزق
              - generic [ref=e327]: A100068161
            - generic [ref=e334] [cursor=pointer]:
              - generic [ref=e336]: محمد جابر عبده حسانين
              - generic [ref=e337]: A100056437
            - generic [ref=e344] [cursor=pointer]:
              - generic [ref=e346]: ناريمان كامل محمد احمد الكنانى
              - generic [ref=e347]: A100061152
            - generic [ref=e348]:
              - generic [ref=e349]: 01 pm
              - generic [ref=e355] [cursor=pointer]:
                - generic [ref=e357]: عمار محمود مرعى العدل السيد
                - generic [ref=e358]: A100058437
            - generic [ref=e365] [cursor=pointer]:
              - generic [ref=e367]: محمد عادل عبده متولى
              - generic [ref=e368]: C100035960
            - generic [ref=e378] [cursor=pointer]:
              - generic [ref=e380]: ياسر محمد محمد ندا
              - generic [ref=e381]: C100038749
            - generic [ref=e382]:
              - generic [ref=e383]: 02 pm
              - generic [ref=e389] [cursor=pointer]:
                - generic [ref=e391]: بسنت شريف عبده يوسف عبده
                - generic [ref=e392]: A100073589
            - generic [ref=e402]: 03 pm
            - generic [ref=e415]: 04 pm
            - generic [ref=e428]: 05 pm
            - generic [ref=e441]: 06 pm
            - generic [ref=e454]: 07 pm
            - generic [ref=e467]: 08 pm
            - generic [ref=e480]: 09 pm
            - generic [ref=e493]: 10 pm
            - generic [ref=e506]: 11 pm
    - generic [ref=e519]:
      - generic [ref=e520]:
        - paragraph [ref=e521]: Book Appointment
        - generic [ref=e522] [cursor=pointer]
      - generic [ref=e523]:
        - generic [ref=e524]:
          - generic [ref=e527]:
            - paragraph [ref=e528]: Clinic
            - paragraph [ref=e529]: Family Medicine
          - generic [ref=e532]:
            - paragraph [ref=e533]: Practitioner
            - paragraph [ref=e534]: Family Doctor
            - paragraph [ref=e535]: 15 Nov 2026
          - generic [ref=e538]:
            - paragraph [ref=e539]: Visit type
            - paragraph [ref=e540]: New
          - generic [ref=e543]:
            - paragraph [ref=e544]: Consultation time
            - paragraph [ref=e545]: 02:30 pm
          - paragraph [ref=e549]: Patient
        - generic [ref=e550]:
          - generic [ref=e551]:
            - paragraph [ref=e554]: Practitioner
            - paragraph [ref=e557]: Identify Patient
            - paragraph [ref=e560]: Confirm
          - generic [ref=e563]:
            - generic [ref=e564]:
              - generic [ref=e565]: Identify patient
              - generic [ref=e568]:
                - generic [ref=e569] [cursor=pointer]
                - textbox "Search patient Mobile/UHID/National ID/Insurance ID" [ref=e570]: "1731770166"
            - generic [ref=e577]:
              - generic [ref=e580]:
                - generic [ref=e581]:
                  - generic [ref=e582]: Find a patient
                  - img [ref=e583] [cursor=pointer]
                - generic [ref=e584]:
                  - generic [ref=e588]:
                    - generic [ref=e589]:
                      - generic [ref=e590]: By Identifier
                      - textbox "Enter Mobile Num/National ID/Insurance ID" [ref=e592]: "1731770166"
                      - generic [ref=e594]: By Patient ID
                      - textbox "Enter Patient ID" [ref=e596]
                    - generic [ref=e598]:
                      - generic [ref=e599]: By demographics
                      - generic [ref=e600]: First Name
                      - textbox "First Name" [ref=e602]
                      - generic [ref=e603]: Last Name
                      - textbox "Last Name" [ref=e605]
                    - generic [ref=e606]:
                      - generic [ref=e607]: Gender
                      - generic [ref=e608]:
                        - generic [ref=e610]:
                          - radio "Any" [checked] [ref=e611]
                          - text: Any
                        - generic [ref=e613]:
                          - radio "Male" [ref=e614]
                          - text: Male
                        - generic [ref=e616]:
                          - radio "Female" [ref=e617]
                          - text: Female
                    - generic [ref=e618]:
                      - generic [ref=e619]: Date of Birth
                      - application [ref=e621]:
                        - generic [ref=e622]:
                          - text: •
                          - generic [ref=e623]:
                            - textbox "Calendar" [ref=e625]
                            - text: 
                            - generic:
                              - text: 
                              - button "Calendar" [ref=e626]: 
                    - button "Find" [ref=e628] [cursor=pointer]
                  - generic [ref=e629]:
                    - generic [ref=e630]:
                      - generic [ref=e631]: Patient Name
                      - generic [ref=e632]: Age
                      - generic [ref=e633]: Gender
                      - generic [ref=e634]: Date of birth
                      - generic [ref=e635]: ID
                      - generic [ref=e636]: Contact
                    - generic [ref=e639] [cursor=pointer]:
                      - paragraph [ref=e641]: ممدوح مصطفى محمد ابراهيم
                      - generic [ref=e642]: 76Y
                      - generic [ref=e643]: M
                      - generic [ref=e644]: 07 Nov 1950
                      - generic [ref=e645]: A100049040
                      - generic [ref=e646]: "2001221133164"
                    - generic [ref=e647]:
                      - paragraph [ref=e648]: Other actions
                      - button "Register a patient" [ref=e649] [cursor=pointer]
              - generic [ref=e652]:
                - generic [ref=e653]:
                  - img [ref=e654] [cursor=pointer]
                  - generic [ref=e655] [cursor=pointer]: Back to search results
                - generic [ref=e657]:
                  - paragraph [ref=e660]: Timeline
                  - generic [ref=e662]:
                    - paragraph [ref=e663]: Actions
                    - paragraph [ref=e664] [cursor=pointer]: Create Consultation Visit
                    - paragraph [ref=e665] [cursor=pointer]: Book Appointment
                - generic [ref=e666]:
                  - button "Register a new patient" [ref=e667] [cursor=pointer]
                  - button "Print bill" [ref=e668] [cursor=pointer]
```

# Test source

```ts
  856 |     }
  857 |   }
  858 | 
  859 |   async payBill(patientName: string) {
  860 |     await this.click(this.actionsButton, 10000);
  861 |     await this.click(this.manageBillButton, 10000);
  862 | 
  863 |     const searchpatientField = this.searchBillPatient;
  864 |     await searchpatientField.waitFor({ state: 'visible', timeout: 10000 });
  865 |     await searchpatientField.fill(patientName);
  866 |     await searchpatientField.click();
  867 | 
  868 |     await this.click(this.findBillButton, 10000);
  869 | 
  870 |     // Selenium waits 5 seconds for the patient list to load.
  871 |     await this.page.waitForTimeout(5000);
  872 | 
  873 |     await this.click(this.searchPatientList, 10000);
  874 |     await this.click(this.chooseVisitForBill, 10000);
  875 | 
  876 |     console.log(
  877 |       `✅ Successfully navigated to the bill details for patient: ${patientName}`
  878 |     );
  879 |     console.log('Navigating to the bill details page...');
  880 | 
  881 |     await this.click(this.payBillButton, 10000);
  882 |     await this.click(this.paymentBillButton, 10000);
  883 |     await this.click(this.closeButton, 10000);
  884 |   }
  885 | 
  886 |   async SelectClinic() {
  887 |     return this.selectClinic();
  888 |   }
  889 | 
  890 |   async SelectPractitioner() {
  891 |     return this.selectPractitioner();
  892 |   }
  893 | 
  894 |   async EligibilityCheck(patientPid: string) {
  895 |     return this.eligibilityCheck(patientPid);
  896 |   }
  897 | 
  898 |   async NonEligibilityCheck(patientPid: string) {
  899 |     return this.nonEligibilityCheck(patientPid);
  900 |   }
  901 | 
  902 |   async SearchPatientID(id: string) {
  903 |     return this.searchPatientID(id);
  904 |   }
  905 | 
  906 |   async SearchPatientName(name: string) {
  907 |     return this.searchPatientName(name);
  908 |   }
  909 | 
  910 |   async SearchNationalID(id: string) {
  911 |     return this.searchNationalID(id);
  912 |   }
  913 | 
  914 |   async SearchPatientGenderMale(name: string) {
  915 |     return this.searchPatientGenderMale(name);
  916 |   }
  917 | 
  918 |   async SearchPatientGenderFemale(name: string) {
  919 |     return this.searchPatientGenderFemale(name);
  920 |   }
  921 | 
  922 |   async SearchBMS(id: string) {
  923 |     return this.searchBMS(id);
  924 |   }
  925 | 
  926 |   async ValidateEligiblePatient(id: string) {
  927 |     return this.validateEligiblePatient(id);
  928 |   }
  929 | 
  930 |   async CancelBookedVisit() {
  931 |     return this.cancelBookedVisit();
  932 |   }
  933 | 
  934 |   async CancelAppointment() {
  935 |     return this.cancelAppointment();
  936 |   }
  937 | 
  938 |   async BillPage(patientName: string) {
  939 |     return this.billPage(patientName);
  940 |   }
  941 | 
  942 |   async PayBill(patientName: string) {
  943 |     return this.payBill(patientName);
  944 |   }
  945 | 
  946 | 
  947 |   async capturePatientDataBeforeSelection(bms: string) {
  948 |     await this.searchResult.waitFor({
  949 |       state: 'visible',
  950 |       timeout: 20000
  951 |     });
  952 | 
  953 |     const patientRow = this.searchResult;
  954 | 
  955 |     const patientName = (
> 956 |         await patientRow.locator(':scope > div.col-3 p').innerText()
      |                                                          ^ TimeoutError: locator.innerText: Timeout 60000ms exceeded.
  957 |     ).trim();
  958 | 
  959 |     const patientId = (
  960 |         await patientRow.locator(':scope > div').nth(4).innerText()
  961 |     ).trim();
  962 | 
  963 |     if (!patientName || !patientId) {
  964 |       throw new Error(
  965 |           `Failed to capture patient data. Name: ${patientName}, ID: ${patientId}`
  966 |       );
  967 |     }
  968 | 
  969 |     PatientBMS.setCapturedPatient({
  970 |       bms,
  971 |       patientName,
  972 |       patientId
  973 |     });
  974 | 
  975 |     console.log('========== PATIENT DATA CAPTURED ==========');
  976 |     console.log(`BMS: ${bms}`);
  977 |     console.log(`Patient Name: ${patientName}`);
  978 |     console.log(`Patient ID: ${patientId}`);
  979 |     console.log('===========================================');
  980 | 
  981 |     return {
  982 |       bms,
  983 |       patientName,
  984 |       patientId
  985 |     };
  986 |   }
  987 | 
  988 | }
```