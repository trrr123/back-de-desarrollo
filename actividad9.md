# Actividad 9 - CRUD Colegio Horizonte

En esta actividad se realizó el CRUD completo de todas las tablas del proyecto **Colegio Horizonte**, utilizando Node.js, TypeScript, Sequelize y MySQL. El objetivo principal fue construir una API REST funcional que permita gestionar la información de un colegio, incluyendo estudiantes, acudientes, grupos escolares, cursos, matrículas, asistencias, calificaciones y pagos de matrícula. Se siguió un orden lógico de desarrollo: creación de modelos, controladores, rutas, prueba de rutas, generación de datos con faker, verificación en DBeaver y pruebas completas con HTTP Client.

El proyecto fue desarrollado sobre una arquitectura MVC (Modelo - Vista - Controlador), donde cada capa tiene una responsabilidad clara y separada. La base de datos MySQL corre dentro de un contenedor Docker en el puerto 3307, y el servidor Node.js expone los endpoints en el puerto 3000.

---

## 1. Creación de Modelos

Los modelos son la representación de las tablas de la base de datos dentro de la aplicación. En este proyecto se utilizó **Sequelize** como ORM (Object Relational Mapping), lo que permite interactuar con la base de datos usando clases y objetos de TypeScript en lugar de escribir SQL directamente. Cada modelo extiende la clase `Model` de Sequelize y define los campos de la tabla con sus tipos de datos, restricciones y valores por defecto. También se definen las relaciones entre tablas usando los métodos `hasMany` y `belongsTo`.

El modelo **Student** define los campos principales de un estudiante como tipo de documento, número de documento, nombre, apellido, teléfono, email y estado. Los campos `doc_number` y `email` tienen restricción de unicidad.

![student_modelo](./img/student_modelo.png)

El modelo **Guardian** representa al acudiente de un estudiante. Incluye una llave foránea `student_id` que referencia directamente a la tabla de estudiantes, estableciendo la relación entre ambas entidades.

![guardian_modelo](./img/guardian_modelo.png)

El modelo **SchoolGroup** define los grupos escolares con sus campos de nombre, grado, periodo académico y estado. Este modelo es fundamental ya que cursos y matrículas dependen de él.

![schoolgroup_modelo](./img/schoolgroup_modelo.png)

El modelo **Course** define las materias o asignaturas asignadas a cada grupo escolar. Contiene una llave foránea `group_id` que referencia a `school_groups`, junto con campos como nombre, descripción y docente responsable.

![course_modelo](./img/course_modelo.png)

El modelo **Enrollment** representa la matrícula de un estudiante en un grupo escolar. Tiene llaves foráneas hacia `students` y `school_groups`, e incluye campos financieros como subtotal, impuesto y total.

![enrollments_modelo](./img/enrollments_modelo.png)

El modelo **Attendance** registra la asistencia de los estudiantes. Tiene llaves foráneas hacia `enrollments` y `courses`, con un campo `state` que puede ser `present`, `absent` o `late`.

![attendances_modelo](./img/attendances_modelo.png)

El modelo **Grade** almacena las calificaciones por curso y periodo académico. El campo `score` acepta valores entre 0 y 10, y el campo `status` indica si la nota es un borrador o está publicada.

![grade_modelo](./img/grade_modelo.png)

El modelo **TuitionPayment** gestiona los pagos de matrícula. Está vinculado a `enrollments` y contiene campos como referencia de pago, método, monto, fecha de pago y fecha de vencimiento.

![tuitionpayments_modelo](./img/tuitionpayments_modelo.png)

---

## 2. Creación de Controladores

Los controladores son las funciones que reciben las peticiones HTTP, interactúan con los modelos de Sequelize para realizar operaciones en la base de datos y devuelven las respuestas al cliente. Para cada tabla se implementaron los métodos: obtener todos, obtener por ID, crear, actualizar, eliminar físicamente y eliminar lógicamente. El manejo de errores se realiza con bloques `try/catch`, retornando códigos de estado HTTP apropiados.

El controlador de **Student** implementa todas las operaciones CRUD. El método `getStudents` usa `findAll()` para retornar todos los estudiantes, `getStudentById` usa `findByPk()` para buscar por ID, `createStudent` usa `create()` con los datos del body, `updateStudent` usa `update()` y `deleteStudent` usa `destroy()` para eliminación física.

![student_control](./img/student_control.png)

El controlador de **Guardian** sigue la misma estructura. El método de eliminación lógica actualiza el campo `status` a `inactive` en lugar de borrar el registro, conservando el historial de acudientes en el sistema.

![guardin_control](./img/guardin_control.png)

El controlador de **SchoolGroup** gestiona los grupos escolares. La eliminación lógica cambia el `status` a `inactive`, permitiendo mantener el historial de grupos de periodos anteriores sin perder información.

![schoolgroup_control](./img/schoolgroup_control.png)

El controlador de **Course** maneja las materias de cada grupo. Al igual que los demás, implementa eliminación lógica cambiando el `status` a `inactive` para no afectar los registros de asistencias y calificaciones que ya referencian ese curso.

![course_control](./img/course_control.png)

El controlador de **Enrollment** gestiona las matrículas. La eliminación lógica cambia el `status` a `cancelled`, lo que indica que la matrícula fue cancelada pero se conserva el registro para auditoría y reportes financieros.

![enrollments_control](./img/enrollments_control.png)

El controlador de **Attendance** registra y gestiona las asistencias. Al ser un registro histórico, solo implementa eliminación física ya que no tiene un campo de estado que permita eliminación lógica en este modelo.

![attendances_control](./img/attendances_control.png)

El controlador de **Grade** maneja las calificaciones. La eliminación lógica cambia el `status` a `draft`, lo que vuelve la calificación a estado de borrador sin eliminarla definitivamente del sistema.

![grade_control](./img/grade_control.png)

El controlador de **TuitionPayment** gestiona los pagos. La eliminación lógica cambia el `status` a `cancelled`, manteniendo el registro del pago para efectos contables y de auditoría financiera del colegio.

![tutionpayments_control](./img/tutionpayments_control.png)

---

## 3. Creación de Rutas

Las rutas definen los endpoints de la API REST y conectan cada URL con su controlador correspondiente. Se utilizó el `Router` de Express para organizar las rutas de cada recurso en archivos separados, lo que facilita el mantenimiento y la escalabilidad del proyecto. Todas las rutas se registran bajo el prefijo `/api/` en la clase `App`.

Las rutas de **Student** definen los cinco endpoints estándar: GET `/api/students`, GET `/api/students/:id`, POST `/api/students`, PUT `/api/students/:id` y DELETE `/api/students/:id`. Cada ruta apunta a su función controladora correspondiente.

![student_ruta](./img/student_ruta.png)

Las rutas de **Guardian** siguen el mismo patrón estándar bajo el prefijo `/api/guardians`. El router importa todas las funciones del controlador de guardians y las asigna a cada método HTTP.

![guardian_ruta](./img/guardian_ruta.png)

Las rutas de **SchoolGroup** están registradas bajo `/api/school-groups`. Se usa guión en la URL para seguir las convenciones REST de nombres de recursos en minúscula y separados por guiones.

![schoolgroup_ruta](./img/schoolgroup_ruta.png)

Las rutas de **Course** se registran bajo `/api/courses`. Al igual que los demás routers, importa directamente las funciones del controlador para mantener el código limpio y modular.

![course_ruta](./img/course_ruta.png)

Las rutas de **Enrollment** se registran bajo `/api/enrollments`. Definen los cinco endpoints estándar que permiten gestionar completamente las matrículas de los estudiantes.

![enrollments_ruta](./img/enrollments_ruta.png)

Las rutas de **Attendance** se registran bajo `/api/attendances`. Permiten crear, consultar, actualizar y eliminar registros de asistencia de los estudiantes a sus cursos.

![attendances_ruta](./img/attendances_ruta.png)

Las rutas de **Grade** se registran bajo `/api/grades`. Permiten gestionar completamente las calificaciones de los estudiantes por curso y periodo académico.

![grade_ruta](./img/grade_ruta.png)

Las rutas de **TuitionPayment** se registran bajo `/api/tuition-payments`. Gestionan todos los endpoints necesarios para el manejo de los pagos de matrícula del colegio.

![tutionpayments_ruta](./img/tutionpayments_ruta.png)

---

## 4. Prueba de Rutas

Una vez creados los modelos, controladores y rutas, se procedió a verificar que el servidor levantara correctamente y que todos los endpoints estuvieran registrados y respondiendo. Se ejecutó el servidor con `npm run dev` y se realizaron pruebas iniciales de conectividad con la base de datos.

En la siguiente imagen se puede observar que el servidor levantó correctamente, mostrando el mensaje de conexión exitosa a MySQL y confirmando que está escuchando en el puerto 3000. También se aprecia que Sequelize sincronizó los modelos con las tablas existentes sin errores.

![prueba_rutas](./img/pruebadelasrutasestanbien.png)

En esta segunda imagen se confirma que todas las rutas responden correctamente con los códigos HTTP esperados. Los endpoints retornan los datos en formato JSON y el servidor procesa las peticiones sin errores, lo que indica que la configuración de Express y Sequelize es correcta.

![prueba_rutas_bien](./img/pruebaderutasbien.png)

---

## 5. Creación Faker

Para poblar la base de datos con datos de prueba realistas se creó un script de faker usando la librería `@faker-js/faker` con el locale `es` para generar datos en español. El script sigue el orden correcto de inserción respetando las relaciones entre tablas y las llaves foráneas. Antes de insertar los datos nuevos, el script limpia todas las tablas en orden inverso para evitar conflictos de integridad referencial.

En la imagen se puede ver el código del script faker con la lógica de creación de datos para cada tabla. Se puede apreciar cómo se usan funciones como `faker.person.firstName()`, `faker.string.numeric()` y `faker.internet.email()` para generar datos aleatorios y realistas. También se observa el uso de `faker.helpers.shuffle` para seleccionar materias sin repetir dentro del mismo grupo.

![creacionfaker](./img/creacionfaker.ts.png)

---

## 6. Prueba Faker Exitosa

Se ejecutó el script de faker con el comando `npm run faker` y se verificó en la consola que todos los registros se insertaran correctamente sin errores.

En la imagen se puede observar la salida del script en la terminal, donde se muestran los mensajes de confirmación de cada tabla: estudiantes creados, acudientes creados, grupos creados, cursos creados, matrículas creadas, asistencias creadas, calificaciones creadas y pagos creados. El mensaje final confirma que el proceso completó sin ningún error.

![pruebafaker_exitosa](./img/pruebafaker_exitosa.png)

---

## 7. Datos Faker en DBeaver

Después de ejecutar el faker se verificó en **DBeaver** que todos los datos se insertaron correctamente en cada tabla de la base de datos. La conexión a MySQL se realizó apuntando al contenedor Docker en el puerto 3307.

En la tabla `students` se pueden ver los 8 estudiantes generados por el faker con sus datos completos: tipo de documento, número de documento, nombre, apellido, teléfono, email y estado activo.

![datosfaker_students](./img/datosfaker_students.png)

En la tabla `guardians` se pueden ver los acudientes creados, cada uno vinculado a un estudiante a través del campo `student_id`. Se puede apreciar la relación entre las tablas y que cada acudiente tiene una relación familiar diferente.

![datosfaker_guardian](./img/datosfaker_guardian.png)

En la tabla `school_groups` se pueden ver los 5 grupos escolares creados desde Grupo A hasta Grupo E, cada uno asignado a un grado diferente del colegio para el periodo 2025.

![datosfaker_schoolgroups](./img/datosfaker_schoolgroups.png)

En la tabla `courses` se pueden ver los 10 cursos creados, 2 por cada grupo escolar. Se puede apreciar el campo `group_id` que vincula cada curso con su grupo correspondiente y el nombre del docente asignado.

![datosfaker_courses](./img/datosfaker_courses.png)

En la tabla `enrollments` se pueden ver las 8 matrículas creadas, una por cada estudiante. Se puede observar el cálculo de subtotal, impuesto del 19% y total para cada matrícula, así como la fecha de matrícula y el estado activo.

![datosfaker_enrollment](./img/datosfaker_enrollment.png)

En la tabla `attendances` se pueden ver los 24 registros de asistencia creados. Cada registro muestra el `enrollment_id`, el `course_id`, la fecha de asistencia y el estado que puede ser `present`, `absent` o `late`.

![datosfaker_attendances](./img/datosfaker_attendances.png)

En la tabla `grades` se pueden ver las 16 calificaciones creadas. Cada registro muestra el curso, el periodo académico, la nota obtenida y el estado de publicación de la calificación.

![datosfaker_grades](./img/datosfaker_grades.png)

En la tabla `tuition_payments` se pueden ver los 8 pagos de matrícula creados. Cada pago tiene una referencia única, el método de pago utilizado, el monto, las fechas de pago y vencimiento, y el periodo al que corresponde.

![datosfaker_tution](./img/datosfaker_tution.png)

---

## 8. Pruebas HTTP Client

Para verificar el funcionamiento completo de la API REST se utilizó el plugin **REST Client** de Visual Studio Code, que permite enviar peticiones HTTP directamente desde archivos `.http` sin necesidad de herramientas externas. Cada tabla tiene su propio archivo `.http` en la carpeta `src/http/` del proyecto. Se probaron los seis métodos CRUD para cada tabla y en algunas se verificó en DBeaver que los cambios quedaron reflejados en la base de datos.

---

### Students

La tabla `students` fue la primera en probarse. Los campos `doc_number` y `email` tienen restricción de unicidad por lo que al crear un nuevo estudiante se deben usar valores únicos que no existan en la base de datos.

El endpoint GET `/api/students` retorna todos los estudiantes registrados. En la respuesta se puede observar el código `200 OK` y el arreglo JSON con todos los registros de la tabla incluyendo los datos generados por el faker.

![http_students_getall](./img/http_students_getall.png)

El endpoint GET `/api/students/:id` retorna un estudiante específico por su ID. Se puede observar que la respuesta contiene únicamente el registro del estudiante solicitado con todos sus campos.

![http_students_getbyid](./img/http_students_getbyid.png)

El endpoint POST `/api/students` crea un nuevo estudiante. Se envía el body en formato JSON con los datos del estudiante y el servidor responde con el registro recién creado incluyendo el ID asignado automáticamente por la base de datos.

![http_students_post](./img/http_students_post.png)

El endpoint PUT `/api/students/:id` actualiza los datos de un estudiante existente. Se envían solo los campos que se desean modificar en el body y el servidor responde con el mensaje de actualización exitosa.

![http_students_put](./img/http_students_put.png)

El endpoint DELETE `/api/students/:id` elimina físicamente el registro del estudiante de la base de datos. Esta operación es irreversible y el servidor responde con el mensaje de eliminación exitosa.

![http_students_delete](./img/http_students_delete.png)

La eliminación lógica se realiza con PUT enviando `"status": "inactive"` en el body. De esta forma el estudiante no se elimina físicamente sino que su estado cambia a inactivo, conservando el historial en la base de datos.

![http_students_softdelete](./img/http_students_softdelete.png)

---

### Guardians

La tabla `guardians` requiere que el campo `student_id` referencie un ID válido en la tabla `students`. Si se envía un ID que no existe, el servidor retorna un error de llave foránea.

El endpoint GET `/api/guardians` retorna todos los acudientes registrados en el sistema con sus datos completos y el `student_id` que los vincula a cada estudiante.

![http_guardians_getall](./img/http_guardians_getall.png)

El endpoint GET `/api/guardians/:id` retorna el acudiente específico con el ID solicitado, mostrando todos sus datos personales y la relación familiar con el estudiante.

![http_guardians_getbyid](./img/http_guardians_getbyid.png)

El endpoint POST `/api/guardians` crea un nuevo acudiente vinculado a un estudiante existente. El servidor responde con código `201 Created` y el registro completo del acudiente recién creado con su ID asignado.

![http_guardians_post](./img/http_guardians_post.png)

El endpoint PUT `/api/guardians/:id` actualiza los datos del acudiente. Se puede modificar cualquier campo como el nombre, teléfono, email o relación familiar del acudiente con el estudiante.

![http_guardians_put](./img/http_guardians_put.png)

El endpoint DELETE `/api/guardians/:id` elimina físicamente el registro del acudiente de la base de datos de forma permanente.

![http_guardians_delete](./img/http_guardians_delete.png)

La eliminación lógica del acudiente cambia el campo `status` a `inactive` mediante una petición PUT, conservando el registro en la base de datos para mantener el historial del sistema.

![http_guardians_softdelete](./img/http_guardians_softdelete.png)

---

### School Groups

Los grupos escolares son la base de la estructura académica del colegio. Los cursos y las matrículas dependen de los grupos, por lo que es importante gestionarlos correctamente.

El endpoint GET `/api/school-groups` retorna todos los grupos escolares con su nombre, grado, periodo y estado. Se pueden ver los grupos creados por el faker junto con cualquier grupo nuevo que se haya creado.

![http_schoolgroups_getall](./img/http_schoolgroups_getall.png)

El endpoint GET `/api/school-groups/:id` retorna un grupo específico por su ID con todos sus datos completos.

![http_schoolgroups_getbyid](./img/http_schoolgroups_getbyid.png)

El endpoint POST `/api/school-groups` crea un nuevo grupo escolar. El servidor responde con código `201 Created` y el objeto del grupo recién creado con su ID asignado por la base de datos.

![http_schoolgroups_post](./img/http_schoolgroups_post.png)

El endpoint PUT `/api/school-groups/:id` permite actualizar los datos de un grupo como su nombre, grado o periodo académico.

![http_schoolgroups_put](./img/http_schoolgroups_put.png)

El endpoint DELETE `/api/school-groups/:id` elimina físicamente el grupo de la base de datos de forma permanente e irreversible.

![http_schoolgroups_delete](./img/http_schoolgroups_delete.png)

La eliminación lógica cambia el `status` del grupo a `inactive`, lo que permite mantener el historial de grupos de periodos anteriores sin perder la información asociada a cursos y matrículas.

![http_schoolgroups_softdelete](./img/http_schoolgroups_softdelete.png)

---

### Courses

Los cursos están vinculados a los grupos escolares mediante el campo `group_id`. Al crear un curso se debe especificar un `group_id` válido que exista en la tabla `school_groups`.

El endpoint GET `/api/courses` retorna todos los cursos con su nombre, descripción, docente, grupo al que pertenecen y estado actual.

![http_courses_getall](./img/http_courses_getall.png)

El endpoint GET `/api/courses/:id` retorna el detalle completo de un curso específico identificado por su ID.

![http_courses_getbyid](./img/http_courses_getbyid.png)

El endpoint POST `/api/courses` crea un nuevo curso asignado a un grupo existente. El servidor responde con `201 Created` y los datos del curso recién creado.

![http_courses_post](./img/http_courses_post.png)

El endpoint PUT `/api/courses/:id` permite actualizar los datos del curso como el nombre de la materia, la descripción o el docente responsable.

![http_courses_put](./img/http_courses_put.png)

El endpoint DELETE `/api/courses/:id` elimina físicamente el curso de la base de datos de forma permanente e irreversible.

![http_courses_delete](./img/http_courses_delete.png)

La eliminación lógica del curso cambia su `status` a `inactive` mediante PUT, evitando afectar los registros de asistencias y calificaciones que ya referencian ese curso.

![http_courses_softdelete](./img/http_courses_softdelete.png)

---

### Enrollments

Las matrículas vinculan a los estudiantes con los grupos escolares. Al crear una matrícula se deben proporcionar `student_id` y `group_id` válidos, además de los datos financieros de la matrícula.

El endpoint GET `/api/enrollments` retorna todas las matrículas con sus datos financieros: subtotal, impuesto y total, junto con las referencias al estudiante y grupo correspondientes.

![http_enrollments_getall](./img/http_enrollments_getall.png)

El endpoint GET `/api/enrollments/:id` retorna el detalle completo de una matrícula específica identificada por su ID.

![http_enrollments_getbyid](./img/http_enrollments_getbyid.png)

El endpoint POST `/api/enrollments` crea una nueva matrícula. Se envían el `student_id`, `group_id`, fecha de matrícula y valores financieros. El servidor responde con `201 Created` y el registro completo.

![http_enrollments_post](./img/http_enrollments_post.png)

El endpoint PUT `/api/enrollments/:id` actualiza los datos de una matrícula existente, como su estado o los valores financieros asociados.

![http_enrollments_put](./img/http_enrollments_put.png)

El endpoint DELETE `/api/enrollments/:id` elimina físicamente la matrícula de la base de datos de forma permanente.

![http_enrollments_delete](./img/http_enrollments_delete.png)

La eliminación lógica de la matrícula cambia su `status` a `cancelled`, indicando que fue cancelada pero conservando el registro para auditoría y reportes financieros del colegio.

![http_enrollments_softdelete](./img/http_enrollments_softdelete.png)

---

### Attendances

Los registros de asistencia están vinculados a una matrícula y un curso. Los campos `enrollment_id` y `course_id` deben referenciar registros válidos en sus respectivas tablas.

El endpoint GET `/api/attendances` retorna todos los registros de asistencia con el estado de cada uno, la fecha y la nota opcional asociada al registro.

![http_attendances_getall](./img/http_attendances_getall.png)

El endpoint GET `/api/attendances/:id` retorna el detalle de una asistencia específica con todos sus campos y valores.

![http_attendances_getbyid](./img/http_attendances_getbyid.png)

El endpoint POST `/api/attendances` crea un nuevo registro de asistencia. Se envían el `enrollment_id`, `course_id`, fecha, estado y nota opcional. El servidor responde con `201 Created`.

![http_attendances_post](./img/http_attendances_post.png)

El endpoint PUT `/api/attendances/:id` permite actualizar el estado o la nota de una asistencia ya registrada en el sistema.

![http_attendances_put](./img/http_attendances_put.png)

El endpoint DELETE `/api/attendances/:id` elimina físicamente el registro de asistencia de la base de datos de forma permanente.

![http_attendances_delete](./img/http_attendances_delete.png)

En la siguiente imagen se puede verificar en DBeaver que el registro de asistencia creado mediante la petición POST quedó correctamente guardado en la tabla `attendances` con todos sus campos y valores correctos, confirmando que la operación se realizó exitosamente en la base de datos.

![dbeaver_attendances](./img/creardbeaver_attendaces.png)

---

### Grades

Las calificaciones están vinculadas a una matrícula y un curso. El campo `score` acepta valores entre 0 y 10 con decimales, y el campo `period` indica el periodo académico al que corresponde la nota.

El endpoint GET `/api/grades` retorna todas las calificaciones registradas con el periodo, la nota, los comentarios y el estado de publicación de cada una.

![http_grades_getall](./img/http_grades_getall.png)

El endpoint GET `/api/grades/:id` retorna el detalle completo de una calificación específica identificada por su ID.

![http_grades_getbyid](./img/http_grades_getbyid.png)

El endpoint POST `/api/grades` crea una nueva calificación. Se envían el `enrollment_id`, `course_id`, periodo, nota, comentarios y estado. El servidor responde con `201 Created` y el registro completo.

![http_grades_post](./img/http_grades_post.png)

El endpoint PUT `/api/grades/:id` permite actualizar la nota, los comentarios o el estado de publicación de una calificación existente en el sistema.

![http_grades_put](./img/http_grades_put.png)

El endpoint DELETE `/api/grades/:id` elimina físicamente la calificación de la base de datos de forma permanente e irreversible.

![http_grades_delete](./img/http_grades_delete.png)

La eliminación lógica de la calificación cambia su `status` a `draft`, lo que la vuelve a estado de borrador sin eliminarla definitivamente del sistema, permitiendo recuperarla o editarla posteriormente.

![http_grades_softdelete](./img/http_grades_softdelete.png)

En la siguiente imagen se puede verificar en DBeaver que la calificación creada mediante el POST quedó correctamente registrada en la tabla `grades` con su nota, periodo y estado de publicación, confirmando que la operación fue exitosa en la base de datos.

![dbeaver_grades](./img/creargrade_dbeaver.png)

---

### Tuition Payments

Los pagos de matrícula están vinculados a una matrícula existente mediante el campo `enrollment_id`. Cada pago tiene una referencia única, método de pago, monto y fechas de pago y vencimiento.

El endpoint GET `/api/tuition-payments` retorna todos los pagos de matrícula registrados con su referencia, método, monto, fechas y estado actual.

![http_tuitionpayments_getall](./img/http_tuitionpayments_getall.png)

El endpoint GET `/api/tuition-payments/:id` retorna el detalle completo de un pago específico identificado por su ID.

![http_tuitionpayments_getbyid](./img/http_tuitionpayments_getbyid.png)

El endpoint POST `/api/tuition-payments` crea un nuevo pago de matrícula. Se envían todos los datos del pago incluyendo la referencia única, método, monto y fechas. El servidor responde con `201 Created`.

![http_tuitionpayments_post](./img/http_tuitionpayments_post.png)

El endpoint PUT `/api/tuition-payments/:id` permite actualizar los datos de un pago existente, como su estado o el método de pago utilizado para realizarlo.

![http_tuitionpayments_put](./img/http_tuitionpayments_put.png)

El endpoint DELETE `/api/tuition-payments/:id` elimina físicamente el registro del pago de la base de datos de forma permanente e irreversible.

![http_tuitionpayments_delete](./img/http_tuitionpayments_delete.png)

La eliminación lógica del pago cambia su `status` a `cancelled`, manteniendo el registro para efectos contables y de auditoría financiera del colegio sin perder el historial de transacciones.

![http_tuitionpayments_softdelete](./img/http_tuitionpayments_softdelete.png)

En la siguiente imagen se puede verificar en DBeaver que el pago creado mediante el POST quedó correctamente registrado en la tabla `tuition_payments` con todos sus campos y valores, confirmando que la operación fue exitosa en la base de datos.

![dbeaver_tuitionpayments](./img/crearpago_dbeaver.png)

---

### Autenticación

El sistema de autenticación implementa dos endpoints: registro e inicio de sesión. Las contraseñas se encriptan con **bcrypt** y al iniciar sesión se genera un **token JWT** con duración de 10 minutos.

El endpoint POST `/api/register` crea un nuevo usuario en el sistema. La contraseña se encripta automáticamente antes de guardarse en la base de datos gracias al hook `beforeCreate` definido en el modelo de usuario. El servidor responde con el usuario creado y el token JWT generado para su uso inmediato.

![http_auth_register](./img/http_auth_register.png)

El endpoint POST `/api/login` valida las credenciales del usuario. Si el email y la contraseña son correctos, el servidor retorna el token JWT que puede usarse para autenticar futuras peticiones a endpoints protegidos mediante el header `Authorization`.

![http_auth_login](./img/http_auth_login.png)

En la siguiente imagen se puede verificar en DBeaver que el usuario registrado quedó correctamente almacenado en la tabla `users` con la contraseña encriptada por bcrypt, confirmando que en ningún momento se guarda la contraseña en texto plano en la base de datos.

![dbeaver_users](./img/crearuserdbeaver.png)