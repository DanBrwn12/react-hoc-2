import { memo, type ComponentType } from 'react';

import type { AuthorizationProps } from '../types';
import AccessDenied from '../components/AccessDenied';

export function withAuthorization<P extends AuthorizationProps>(
  WrappedComponent: ComponentType<P>,
  allowedRoles: string[],
) {
  const AuthorizedComponent = (props: P) => {
    const user = props.currentUser;

    if (!user) {
      return <AccessDenied />;
    }

    let hasAccess = false;

    for (const role of user.roles) {
      if (allowedRoles.includes(role)) {
        hasAccess = true;
        break;
      }
    }

    if (!hasAccess) {
      return <AccessDenied />;
    }

    return <WrappedComponent {...props} />;
  };

  const componentName = WrappedComponent.displayName || WrappedComponent.name || 'Component';

  AuthorizedComponent.displayName = 'withAuthorization(' + componentName + ')';

  return memo(AuthorizedComponent);
}
