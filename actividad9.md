# Actividad 9 - CRUD Colegio Horizonte

En esta actividad se realizó el CRUD completo de todas las tablas del proyecto Colegio Horizonte, utilizando Node.js, TypeScript, Sequelize y MySQL. Se siguió el siguiente orden: creación de modelos, controladores, rutas, prueba de rutas, creación de datos faker y verificación en DBeaver.

---

## 1. Creación de Modelos

Se crearon los modelos de Sequelize para cada tabla de la base de datos. Cada modelo define la estructura de la tabla, los tipos de datos y las relaciones entre tablas.

![student_modelo](./img/student_modelo.png)
![guardian_modelo](./img/guardian_modelo.png)
![schoolgroup_modelo](./img/schoolgroup_modelo.png)
![course_modelo](./img/course_modelo.png)
![enrollments_modelo](./img/enrollments_modelo.png)
![attendances_modelo](./img/attendances_modelo.png)
![grade_modelo](./img/grade_modelo.png)
![tuitionpayments_modelo](./img/tuitionpayments_modelo.png)

---

## 2. Creación de Controladores

Se crearon los controladores para cada modelo. Cada controlador contiene los métodos para realizar las operaciones CRUD: obtener todos, obtener por ID, crear, actualizar, eliminar físicamente y eliminar lógicamente.

![student_control](./img/student_control.png)
![guardin_control](./img/guardin_control.png)
![schoolgroup_control](./img/schoolgroup_control.png)
![course_control](./img/course_control.png)
![enrollments_control](./img/enrollments_control.png)
![attendances_control](./img/attendances_control.png)
![grade_control](./img/grade_control.png)
![tutionpayments_control](./img/tutionpayments_control.png)

---

## 3. Creación de Rutas

Se crearon las rutas para cada modelo. Las rutas definen los endpoints de la API REST y los métodos HTTP que se pueden usar para cada operación.

![student_ruta](./img/student_ruta.png)
![guardian_ruta](./img/guardian_ruta.png)
![schoolgroup_ruta](./img/schoolgroup_ruta.png)
![course_ruta](./img/course_ruta.png)
![enrollments_ruta](./img/enrollments_ruta.png)
![attendances_ruta](./img/attendances_ruta.png)
![grade_ruta](./img/grade_ruta.png)
![tutionpayments_ruta](./img/tutionpayments_ruta.png)

---

## 4. Prueba de Rutas

Una vez creados los modelos, controladores y rutas, se procedió a probar que todas las rutas respondieran correctamente. Se verificó que el servidor levantara sin errores y que cada endpoint retornara los datos esperados.

![prueba_rutas](./img/pruebadelasrutasestanbien.png)
![prueba_rutas_bien](./img/pruebaderutasbien.png)

---

## 5. Creación Faker

Se creó el script de faker para poblar la base de datos con datos de prueba. El script crea registros en todas las tablas respetando las relaciones entre ellas: estudiantes, acudientes, grupos escolares, cursos, matrículas, asistencias, calificaciones y pagos de matrícula.

![creacionfaker](./img/creacionfaker.ts.png)

---

## 6. Prueba Faker Exitosa

Se ejecutó el script de faker y se verificó que todos los datos se insertaran correctamente en la base de datos sin errores.

![pruebafaker_exitosa](./img/pruebafaker_exitosa.png)

---

## 7. Datos Faker en DBeaver

Se verificó en DBeaver que todos los datos faker se insertaron correctamente en cada tabla de la base de datos.

![datosfaker_students](./img/datosfaker_students.png)
![datosfaker_guardian](./img/datosfaker_guardian.png)
![datosfaker_schoolgroups](./img/datosfaker_schoolgroups.png)
![datosfaker_courses](./img/datosfaker_courses.png)
![datosfaker_enrollment](./img/datosfaker_enrollment.png)
![datosfaker_attendances](./img/datosfaker_attendances.png)
![datosfaker_grades](./img/datosfaker_grades.png)
![datosfaker_tution](./img/datosfaker_tution.png)
---

## 8. Pruebas HTTP Client y Creacion de cada uno de los archivos http

Se probaron todos los endpoints de la API REST utilizando el plugin REST Client de VS Code. Se verificó que cada operación CRUD funcionara correctamente para todas las tablas.

### Students
![http_students_getall](./img/http_students_getall.png)
![http_students_getbyid](./img/http_students_getbyid.png)
![http_students_post](./img/http_students_post.png)
![http_students_put](./img/http_students_put.png)
![http_students_delete](./img/http_students_delete.png)
![http_students_softdelete](./img/http_students_softdelete.png)

### Guardians
![http_guardians_getall](./img/http_guardians_getall.png)
![http_guardians_getbyid](./img/http_guardians_getbyid.png)
![http_guardians_post](./img/http_guardians_post.png)
![http_guardians_put](./img/http_guardians_put.png)
![http_guardians_delete](./img/http_guardians_delete.png)
![http_guardians_softdelete](./img/http_guardians_softdelete.png)

### School Groups
![http_schoolgroups_getall](./img/http_schoolgroups_getall.png)
![http_schoolgroups_getbyid](./img/http_schoolgroups_getbyid.png)
![http_schoolgroups_post](./img/http_schoolgroups_post.png)
![http_schoolgroups_put](./img/http_schoolgroups_put.png)
![http_schoolgroups_delete](./img/http_schoolgroups_delete.png)
![http_schoolgroups_softdelete](./img/http_schoolgroups_softdelete.png)

### Courses
![http_courses_getall](./img/http_courses_getall.png)
![http_courses_getbyid](./img/http_courses_getbyid.png)
![http_courses_post](./img/http_courses_post.png)
![http_courses_put](./img/http_courses_put.png)
![http_courses_delete](./img/http_courses_delete.png)
![http_courses_softdelete](./img/http_courses_softdelete.png)

### Enrollments
![http_enrollments_getall](./img/http_enrollments_getall.png)
![http_enrollments_getbyid](./img/http_enrollments_getbyid.png)
![http_enrollments_post](./img/http_enrollments_post.png)
![http_enrollments_put](./img/http_enrollments_put.png)
![http_enrollments_delete](./img/http_enrollments_delete.png)
![http_enrollments_softdelete](./img/http_enrollments_softdelete.png)

### Attendances
![http_attendances_getall](./img/http_attendances_getall.png)
![http_attendances_getbyid](./img/http_attendances_getbyid.png)
![http_attendances_post](./img/http_attendances_post.png)
![http_attendances_put](./img/http_attendances_put.png)
![http_attendances_delete](./img/http_attendances_delete.png)
![dbeaver_attendances](./img/creardbeaver_attendaces.png)

### Grades
![http_grades_getall](./img/http_grades_getall.png)
![http_grades_getbyid](./img/http_grades_getbyid.png)
![http_grades_post](./img/http_grades_post.png)
![http_grades_put](./img/http_grades_put.png)
![http_grades_delete](./img/http_grades_delete.png)
![http_grades_softdelete](./img/http_grades_softdelete.png)
![dbeaver_grades](./img/creargrade_dbeaver.png)

### Tuition Payments
![http_tuitionpayments_getall](./img/http_tuitionpayments_getall.png)
![http_tuitionpayments_getbyid](./img/http_tuitionpayments_getbyid.png)
![http_tuitionpayments_post](./img/http_tuitionpayments_post.png)
![http_tuitionpayments_put](./img/http_tuitionpayments_put.png)
![http_tuitionpayments_delete](./img/http_tuitionpayments_delete.png)
![http_tuitionpayments_softdelete](./img/http_tuitionpayments_softdelete.png)
![dbeaver_tuitionpayments](./img/crearpago_dbeaver.png)

### Autenticación
![http_auth_register](./img/http_auth_register.png)
![http_auth_login](./img/http_auth_login.png)
![dbeaver_users](./img/crearuserdbeaver.png)
