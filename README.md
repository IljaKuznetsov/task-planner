## Setup
- clone the project 
    ```bash
    git clone https://github.com/rsmakota/task_manager.git
    ```
- Navigate into the project directory
    ```bash
    cd task_manager
    ```
- Install the requirements
   ```bash
   npm install
   ```
- (Optional) SetUp [Makefile for Windows](https://linuxhint.com/run-makefile-windows/) (or use Linux/Mac) or execute commands from Makefile in commandline by hand  

## Start application  
- Run DB in the docker container  
  ```bash
  make docker-start-dep  
  ```
- Run DB initialisation (create schema and seed data)  
  ```bash
  make next-db-init 
  ```
- Run application locally (http://localhost:3000)  
  ```bash
  make next-run-dev  
  ```

## Application API
### User
  - `http://localhost:3000/api/users/[id]` where `id` is the field from users table

| Endpoint      | Method | Body                                                                                                                                 | Description       |
|---------------|--------|--------------------------------------------------------------------------------------------------------------------------------------|-------------------|
| api/signup    | POST   | `{"login":"rsmakota","password":"1SomePass#"}`                                                                                       | Signup to app     |

### Task
The Task API can be accessed through `http://localhost:3000/api/task`
##### Client Classes
There are two client classes available to interact with the Task API:
* `TaskClient.ts`: used to make requests to the Task API for all task types except for Tree tasks.
* `TreeTaskClient.ts`: used to make requests to the Task API specifically for Tree tasks.

#### Find a Task

To find a task, use the `TaskRequest` interface, which allows you to search for a task based on specific criteria. The following parameters are available for searching:
```typescript
export interface TaskFindRequest {
  id?: number;
  ids?: number[];
  title?: string;
  range?: { from: string; to: string };
  status?: string;
  type?: string;
  order?: { [key: string]: string };
}

```
* `id`: the ID of the task.
* `ids`: an array of task IDs.
* `title`: the title of the task.
* `range`: allows you to search for tasks based on the from and to fields. These are string fields that contain dates in the format 2022-10-05T14:48:00.000Z.
* `status`: the status of the task.
* `type`: the type of the task.
* `order`: allows you to sort the results by field and direction (asc, desc).
##### Example
```typescript
import { TaskClient } from './TaskClient';

TaskClient.find({id: 100500});

// Find tasks of type 'TIMELINE' and within a certain date range
TaskClient.find({type: 'TIMELINE', range: {from: '2022-10-01T00:00:00.000Z', to: '2022-11-01T00:00:00.000Z'}});
```

#### Create task
To create a task, use the `TaskCreateRequest` interface. The following parameters are available for creating a task:
```typescript
export interface TaskCreateRequest {
  title: string;
  description: string;
  status: string;
  start?: string;
  end?: string;
  type: string;
  parentId?: number;
  priority?: number;
}
```
* `title`: the title of the task.
* `description`: the description of the task.
* `status`: the status of the task.
* `start`: the start date of the task (optional).
* `end`: the end date of the task (optional).
* `type`: the type of the task.
* `parentId`: the ID of the parent task, if the new task is a child of an existing Tree task (optional).
* `priority`: the priority of the new task, if it is a child of an existing Tree task (optional).

##### Example
```typescript
import { TreeTaskClient } from './TreeTaskClient';

// create a child tree task for task id=5 
TreeTaskClient.create({
  "title": "Tree Title3",
  "description": "Description",
  "status": "CREATED",
  "type": "TREE",
  "parentId": 5
});
```

```typescript
import { TaskClient } from './TaskClient';
// create check task
TaskClient.create({
  "title": "Test Title",
  "description": "Description",
  "status": "CREATED",
  "type": "CHECK",
  "start": "2022-10-05T14:48:00.000Z",
  "end": "2022-10-05T14:48:00.000Z"
});
```

```typescript
import { TaskClient } from './TaskClient';
// create TIMELINE task
TaskClient.create({
  "title": "Test Title",
  "description": "Description",
  "status": "CREATED",
  "type": "TIMELINE",
  "start": "2022-10-05T14:48:00.000Z",
  "end": "2022-10-05T15:48:00.000Z"
});
```

Tree task has relation table `task_hierarchy` and operate `TaskHierarchyCreateRequest`.
To create relationship between task we can create it:
```typescript
import { TreeTaskClient } from './TreeTaskClient';

TreeTaskClient.createHierarchy({
  "parentId": 4,
  "childrenId": 5,
  "priority": 0
});
```
where `parentId` and `childrenId` ids of tasks.

#### Update task
To update a task, use the `TaskUpdateRequest` interface.

```typescript
export interface TaskUpdateRequest {
  id: number,
  title:string,
  description: string,
  status: string,
  start?: string,
  end?: string,
  type: string
}
```
All the fields in this interface are the same as the fields in the `task` table.

##### Example
```typescript
import { TaskClient } from './TaskClient';

TaskClient.update({
  "id": 3,
  "title": "Test Title",
  "description": "Description",
  "status": "CREATED",
  "type": "CHECK",
  "start": "2022-10-05T14:48:00.000Z",
  "end": "2023-01-05T14:48:00.000Z",
  "userId": 1
});
```

Tree task relations are updated by:

```typescript
import { TreeTaskClient } from './TreeTaskClient';

TreeTaskClient.updateHierarchy({
  "parentId": 14,
  "childrenId": 16,
  "newParentId": 15,
  "priority": 0
});
```

#### Delete task
To delete task use `TaskRequest` interface.

```typescript
import { TaskClient } from './TaskClient';

// remove task with id = 1
TaskClient.delete({id: 1});
// remove tasks with ids 1,2,3
TaskClient.delete({ids: [1,2,3]});

// ...
```

### Password restore
To restore password use `PasswordRestoreRequest` interface.
There were created two endpoints for password restore:
- `POST /api/users/password/reset` - send request with email `{email: 'some@email.com'}`
```curl
curl --location 'localhost:3000/api/users/password/restore' \
--header 'Content-Type: application/json' \
--data-raw '{"email": "rodion@gmail.com"}'
```
You will receive token. Use it to restore password. `{token: '4e93c6f9-c0d7-492f-ae41-cb11e60bae81'}`

- `POST /api/users/password/restore` - send request with token and new password `{token: '4e93c6f9-c0d7-492f-ae41-cb11e60bae81', password: 'newPassword'}`
```curl
curl --location 'localhost:3000/api/users/password/restore' \
--header 'Content-Type: application/json' \
--data '{
    "token": "4e93c6f9-c0d7-492f-ae41-cb11e60bae81",
    "password": "newPassword"
}'
```

## Prisma
[Prisma](https://www.prisma.io/) is the [ORM](https://ru.wikipedia.org/wiki/ORM) lib that make life batter 

## Developing 
- Checkout to main branch
  ```bash
  git checkout main
  ```
- Update main branch  
  ```
  git pull
  ```
- Create branch from main
  ```bash
  git checkout -b [BRANCH_NAME]
  ```
  `BRANCH_NAME` - usually It's a task number or a feature name
- Make changes in the code
- Add files to your commit
  ```bash
  git add <file>...
  ```
- Commit changes
  ```bash
  git push --set-upstream origin [BRANCH_NAME]
  ```
- Create PR in github
  In the github push the button `Compare & pull request`
- A colleague check your commit may left comment
- Fix your commit and push changes
  ```
  git pull
  git add <file>...
  git push
  ```

