Relaciones y campos (POST) — Dagda-Back

- Developer
  - Relación: 1 Developer <- N Education, N Experience, N Projects, N Notes, N Technologies
  - Campos POST:
    - name: String
    - availability: String
    - email: String
    - phone: String
    - linkedin: String
    - github: String
    - summary: String
    - city: String
    - country: String

- Education
  - Relación: Education -> Developer (ManyToOne), Education <-> Technologies (ManyToMany)
  - Campos POST:
    - institution: String
    - degree: String
    - fieldOfStudy: String
    - startDate: String
    - endDate: String
    - developerId: Long
    - technologiesIds: List<Long>

- Experience
  - Relación: Experience -> Developer (ManyToOne), Experience <-> Technologies (ManyToMany)
  - Campos POST:
    - company: String (required)
    - role: String
    - startDate: String
    - endDate: String
    - description: String
    - developerId: Long
    - technologiesIds: List<Long>

- Projects
  - Relación: Projects -> Developer (ManyToOne), Projects <-> Technologies (ManyToMany)
  - Campos POST:
    - title: String
    - description: String
    - imgUrl: String
    - link: String
    - developerId: Long
    - technologiesIds: List<Long>

- Notes
  - Relación: Notes -> Developer (ManyToOne)
  - Campos POST:
    - title: String
    - content: String
    - developerId: Long

- Technologies
  - Relación: Technologies <-> (Education, Experience, Projects) (ManyToMany)
  - Campos POST:
    - name: String
    - imgUrl: String

- User (auth)
  - Relación: User standalone (used for auth)
  - Campos POST (registro/login uses separate DTOs):
    - name: String
    - email: String
    - password: String
    - role: Enum (ADMIN | GUEST)


Fin.