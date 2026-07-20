/*!
 * This is open-source. Which means that you can contribute to it, and help
 * make it better! Also, feel free to use, modify, redistribute, and so on.
 *
 * If you are going to edit the code, always work from the source-code available for download at
 * https://github.com/jhcp/pistar
 */

function istar10Result(message) {
    'use strict';
    return {isValid: !message, message: message || ''};
}

function istar10SameActor(source, target) {
    'use strict';
    return source.attributes.parent && source.attributes.parent === target.attributes.parent;
}

function istar10NoDuplicate(source, target, typeName) {
    'use strict';
    if (istar.isThereLinkBetween(source, target, typeName)) {
        return 'there can only be one ' + typeName + ' between the same two elements.';
    }
    return '';
}

function istar10ContainerLink(source, target, typeName, extraValidation) {
    'use strict';
    var message = '';
    if (!source.isKindOfActor()) {
        message = 'the source of a ' + typeName + ' must be an actor, agent, role or position.';
    }
    else if (!target.isKindOfActor()) {
        message = 'the target of a ' + typeName + ' must be an actor, agent, role or position.';
    }
    else if (source === target) {
        message = 'you cannot make a ' + typeName + ' from an actor onto itself.';
    }
    else if (extraValidation) {
        message = extraValidation(source, target);
    }
    return istar10Result(message || istar10NoDuplicate(source, target, typeName));
}

istar.metamodel.containerLinks.IsPartOfLink.isValid = function (source, target) {
    'use strict';
    return istar10ContainerLink(source, target, 'IsPartOfLink', function (source, target) {
        if (source.get('type') !== target.get('type')) {
            return 'is-part-of can only be applied between actors of the same type in iStar 1.0.';
        }
        return '';
    });
};

istar.metamodel.containerLinks.IsaLink.isValid = function (source, target) {
    'use strict';
    return istar10ContainerLink(source, target, 'IsaLink', function (source, target) {
        if (source.get('type') !== target.get('type')) {
            return 'ISA can only be applied between actors of the same type in iStar 1.0.';
        }
        return '';
    });
};

istar.metamodel.containerLinks.PlaysLink.isValid = function (source, target) {
    'use strict';
    return istar10ContainerLink(source, target, 'PlaysLink', function (source, target) {
        if (!(source.isAgent() && target.isRole())) {
            return 'plays must link an Agent to a Role in iStar 1.0.';
        }
        return '';
    });
};

istar.metamodel.containerLinks.CoversLink.isValid = function (source, target) {
    'use strict';
    return istar10ContainerLink(source, target, 'CoversLink', function (source, target) {
        if (!(source.isPosition() && target.isRole())) {
            return 'covers must link a Position to a Role in iStar 1.0.';
        }
        return '';
    });
};

istar.metamodel.containerLinks.OccupiesLink.isValid = function (source, target) {
    'use strict';
    return istar10ContainerLink(source, target, 'OccupiesLink', function (source, target) {
        if (!(source.isAgent() && target.isPosition())) {
            return 'occupies must link an Agent to a Position in iStar 1.0.';
        }
        return '';
    });
};

istar.metamodel.containerLinks.InsLink.isValid = function (source, target) {
    'use strict';
    return istar10ContainerLink(source, target, 'InsLink', function (source, target) {
        if (!(source.isAgent() && target.isAgent())) {
            return 'INS must link an Agent instance to a more general Agent in iStar 1.0.';
        }
        return '';
    });
};

istar.metamodel.dependencyLinks.DependencyLink.isValid = function (source, target) {
    'use strict';
    var sourceParentId;
    var targetParentId;
    var message = '';

    if (source.isKindOfActor()) {
        sourceParentId = source.id;
    } else if (source.isNode()) {
        sourceParentId = source.attributes.parent;
    }

    if (target.isKindOfActor()) {
        targetParentId = target.id;
    } else if (target.isNode()) {
        targetParentId = target.attributes.parent;
    }

    if (source.isLink()) {
        message = 'the source of a Dependency link cannot be a link.';
    }
    else if (target.isLink()) {
        message = 'the target of a Dependency link cannot be a link.';
    }
    else if (source === target) {
        message = 'a Dependency link cannot link an element onto itself.';
    }
    else if (source.isDependum()) {
        message = 'a Dependency link cannot start from a dependum.';
    }
    else if (target.isDependum()) {
        message = 'a Dependency link cannot end in a dependum.';
    }
    else if (sourceParentId === targetParentId) {
        message = 'a Dependency link must involve two different actors in iStar 1.0.';
    }

    return istar10Result(message);
};

istar.metamodel.nodeLinks.MeansEndLink.isValid = function (source, target) {
    'use strict';
    var message = '';
    if (!source.isTask()) {
        message = 'the source of a means-end link must be a Task in iStar 1.0.';
    }
    else if (!(target.isGoal() || target.isSoftgoal())) {
        message = 'the target of a means-end link must be a Goal or Softgoal in iStar 1.0.';
    }
    else if (source === target) {
        message = 'you cannot make a means-end link from an element onto itself.';
    }
    else if (source.isDependum() || target.isDependum()) {
        message = 'you cannot make a means-end link with a dependum.';
    }
    else if (!istar10SameActor(source, target)) {
        message = 'the source and target of a means-end link must pertain to the same actor.';
    }
    return istar10Result(message || istar10NoDuplicate(source, target, 'MeansEndLink'));
};

istar.metamodel.nodeLinks.DecompositionLink.isValid = function (source, target) {
    'use strict';
    var message = '';
    if (!(source.isGoal() || source.isTask() || source.isResource() || source.isSoftgoal())) {
        message = 'the source of a decomposition link must be a Goal, Task, Resource or Softgoal in iStar 1.0.';
    }
    else if (!target.isTask()) {
        message = 'the target of a decomposition link must be a Task in iStar 1.0.';
    }
    else if (source === target) {
        message = 'you cannot make a decomposition link from an element onto itself.';
    }
    else if (source.isDependum() || target.isDependum()) {
        message = 'you cannot make a decomposition link with a dependum.';
    }
    else if (!istar10SameActor(source, target)) {
        message = 'the source and target of a decomposition link must pertain to the same actor.';
    }
    return istar10Result(message || istar10NoDuplicate(source, target, 'DecompositionLink'));
};

istar.metamodel.nodeLinks.ContributionLink.isValid = function (source, target) {
    'use strict';
    var message = '';
    if (!(source.isGoal() || source.isTask() || source.isResource() || source.isSoftgoal() || source.isBelief())) {
        message = 'the source of a contribution link must be a Goal, Task, Resource, Softgoal or Belief in iStar 1.0.';
    }
    else if (!(target.isSoftgoal() || target.isBelief())) {
        message = 'the target of a contribution link must be a Softgoal or Belief in iStar 1.0.';
    }
    else if (source === target) {
        message = 'you cannot make a contribution link from an element onto itself.';
    }
    else if (source.isDependum() || target.isDependum()) {
        message = 'you cannot make a contribution link with a dependum.';
    }
    else if (!istar10SameActor(source, target)) {
        message = 'the source and target of a contribution link must pertain to the same actor.';
    }
    return istar10Result(message || istar10NoDuplicate(source, target, 'ContributionLink'));
};

/*definition of globals to prevent undue JSHint warnings*/
/*globals istar:false */
