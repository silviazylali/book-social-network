import {
    Injectable,
    CanActivate,
    ExecutionContext,
    ForbiddenException,
} from "@nestjs/common";
import { Reflector } from "@nestjs/core";

@Injectable()
export class RolesGuard implements CanActivate {
    constructor(private reflector: Reflector) { }

    canActivate(context: ExecutionContext): boolean {
        // merr rolet e kërkuara nga dekoratori @Roles()
        const requiredRoles = this.reflector.getAllAndOverride<string[]>("roles", [
            context.getHandler(),
            context.getClass(),
        ]);

        if (!requiredRoles) {
            return true; // nëse nuk ka role të specifikuara, lejo qasjen
        }

        const request = context.switchToHttp().getRequest();
        const user = request.user; // ky vjen nga JwtAuthGuard (nga token-i)

        if (!user) {
            throw new ForbiddenException("❌ Nuk ka user në request (JwtAuthGuard).");
        }

        if (!requiredRoles.includes(user.role)) {
            throw new ForbiddenException(
                `❌ Qasja e refuzuar. Roli yt (${user.role}) nuk lejohet.`
            );
        }

        return true; // lejohet
    }
}
