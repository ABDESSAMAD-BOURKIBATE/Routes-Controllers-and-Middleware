import { Router } from 'express';
import authModule from '#@/modules/auth/index.js';
import projectsModule from '#@/modules/projects/index.js';

const router = Router();

router.use(authModule);
router.use(projectsModule);

export default router;
