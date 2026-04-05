# Student CRUD API — Postman Testing Guide

> **Base URL:** `http://localhost:3000`

---

## API Endpoint Summary

| Method   | Endpoint          | Description               |
| -------- | ----------------- | ------------------------- |
| `POST`   | `/students`       | Add a new student         |
| `GET`    | `/students`       | Fetch all students        |
| `GET`    | `/students/:id`   | Fetch one student by ID   |
| `PUT`    | `/students/:id`   | Update a student by ID    |
| `DELETE` | `/students/:id`   | Delete a student by ID    |

---

## 1. POST — Add a New Student

**Endpoint:** `POST http://localhost:3000/students`
**Content-Type:** `application/json`

### Request Body

```json
{
  "studentId": "STU001",
  "name": "Kamal Perera",
  "address": "45 Galle Road, Colombo 03",
  "grade": "Grade 10"
}
```

### Success Response (201 Created)

```json
{
  "success": true,
  "message": "Student added successfully",
  "data": {
    "studentId": "STU001",
    "name": "Kamal Perera",
    "address": "45 Galle Road, Colombo 03",
    "grade": "Grade 10",
    "createdAt": "2026-04-05T07:50:00.000Z"
  }
}
```

### Error Response — Missing Fields (400)

```json
{
  "success": false,
  "message": "Student Name is required, Student Address is required"
}
```

### Error Response — Duplicate ID (409)

```json
{
  "success": false,
  "message": "Student ID \"STU001\" already exists"
}
```

---

## 2. GET — Fetch All Students

**Endpoint:** `GET http://localhost:3000/students`

### Success Response (200 OK)

```json
{
  "success": true,
  "message": "Found 2 student(s)",
  "data": [
    {
      "studentId": "STU001",
      "name": "Kamal Perera",
      "address": "45 Galle Road, Colombo 03",
      "grade": "Grade 10",
      "createdAt": "2026-04-05T07:50:00.000Z"
    },
    {
      "studentId": "STU002",
      "name": "Nimali Silva",
      "address": "12 Kandy Road, Peradeniya",
      "grade": "Grade 11",
      "createdAt": "2026-04-05T07:51:00.000Z"
    }
  ]
}
```

---

## 3. GET — Fetch One Student by ID

**Endpoint:** `GET http://localhost:3000/students/STU001`

### Success Response (200 OK)

```json
{
  "success": true,
  "message": "Student found",
  "data": {
    "studentId": "STU001",
    "name": "Kamal Perera",
    "address": "45 Galle Road, Colombo 03",
    "grade": "Grade 10",
    "createdAt": "2026-04-05T07:50:00.000Z"
  }
}
```

### Error Response — Not Found (404)

```json
{
  "success": false,
  "message": "Student with ID \"STU999\" not found"
}
```

---

## 4. PUT — Update a Student by ID

**Endpoint:** `PUT http://localhost:3000/students/STU001`
**Content-Type:** `application/json`

### Request Body

```json
{
  "name": "Kamal Jayawardena",
  "address": "78 Temple Road, Kandy",
  "grade": "Grade 11"
}
```

### Success Response (200 OK)

```json
{
  "success": true,
  "message": "Student updated successfully",
  "data": {
    "studentId": "STU001",
    "name": "Kamal Jayawardena",
    "address": "78 Temple Road, Kandy",
    "grade": "Grade 11",
    "createdAt": "2026-04-05T07:50:00.000Z",
    "updatedAt": "2026-04-05T08:00:00.000Z"
  }
}
```

### Error Response — Not Found (404)

```json
{
  "success": false,
  "message": "Student with ID \"STU999\" not found"
}
```

---

## 5. DELETE — Delete a Student by ID

**Endpoint:** `DELETE http://localhost:3000/students/STU001`

### Success Response (200 OK)

```json
{
  "success": true,
  "message": "Student deleted successfully",
  "data": {
    "studentId": "STU001",
    "name": "Kamal Jayawardena",
    "address": "78 Temple Road, Kandy",
    "grade": "Grade 11",
    "createdAt": "2026-04-05T07:50:00.000Z",
    "updatedAt": "2026-04-05T08:00:00.000Z"
  }
}
```

### Error Response — Not Found (404)

```json
{
  "success": false,
  "message": "Student with ID \"STU999\" not found"
}
```

---

## Postman Testing Steps

### Step 1: Setup

1. Open **Postman** desktop app or web version.
2. Create a new **Collection** called `Student CRUD API`.
3. Make sure the server is running at `http://localhost:3000`.

### Step 2: Create Requests

Add the following five requests to your collection:

#### Request 1 — Create Student

| Setting      | Value                                  |
| ------------ | -------------------------------------- |
| Method       | `POST`                                 |
| URL          | `http://localhost:3000/students`       |
| Headers      | `Content-Type: application/json`       |
| Body (raw)   | See JSON in Section 1 above            |

1. Click **Send**.
2. Verify you get a `201 Created` response with `"success": true`.
3. Add a second student with a different `studentId` (e.g., `STU002`).

#### Request 2 — Get All Students

| Setting | Value                              |
| ------- | ---------------------------------- |
| Method  | `GET`                              |
| URL     | `http://localhost:3000/students`   |

1. Click **Send**.
2. Verify you see all students in the `data` array.

#### Request 3 — Get Student by ID

| Setting | Value                                     |
| ------- | ----------------------------------------- |
| Method  | `GET`                                     |
| URL     | `http://localhost:3000/students/STU001`    |

1. Click **Send**.
2. Verify you see the student matching `STU001`.
3. Test with a non-existent ID to see the 404 error.

#### Request 4 — Update Student

| Setting      | Value                                     |
| ------------ | ----------------------------------------- |
| Method       | `PUT`                                     |
| URL          | `http://localhost:3000/students/STU001`   |
| Headers      | `Content-Type: application/json`          |
| Body (raw)   | See JSON in Section 4 above              |

1. Click **Send**.
2. Verify the response shows updated data with an `updatedAt` timestamp.
3. Use **Get All Students** to confirm the changes persisted.

#### Request 5 — Delete Student

| Setting | Value                                     |
| ------- | ----------------------------------------- |
| Method  | `DELETE`                                  |
| URL     | `http://localhost:3000/students/STU001`   |

1. Click **Send**.
2. Verify the response shows `"message": "Student deleted successfully"`.
3. Use **Get All Students** to confirm the student was removed.

### Step 3: Verify Error Handling

| Test Case               | Action                                     | Expected Result        |
| ------------------------ | ------------------------------------------ | ---------------------- |
| Empty fields             | POST with missing `name`                   | 400 error message      |
| Duplicate ID             | POST with an existing `studentId`          | 409 conflict error     |
| Non-existent student     | GET/PUT/DELETE with `STU999`               | 404 not found          |
| Invalid JSON             | POST with malformed JSON body              | 400 parse error        |

### Step 4: Environment Variable (Optional)

1. Create a Postman **Environment** called `Local`.
2. Add a variable: `base_url` = `http://localhost:3000`.
3. Replace URLs in your requests with `{{base_url}}/students`.
4. This makes it easy to switch between local and deployed environments.

---

## HTTP Status Codes Used

| Code  | Meaning           | When Used                        |
| ----- | ----------------- | -------------------------------- |
| `200` | OK                | Successful GET, PUT, DELETE      |
| `201` | Created           | Successful POST                  |
| `400` | Bad Request       | Validation errors                |
| `404` | Not Found         | Student ID doesn't exist         |
| `409` | Conflict          | Duplicate Student ID             |
| `500` | Server Error      | File read/write failure          |
