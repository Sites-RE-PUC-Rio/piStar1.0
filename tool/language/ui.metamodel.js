/*!
 * This is open-source. Which means that you can contribute to it, and help
 * make it better! Also, feel free to use, modify, redistribute, and so on.
 *
 * If you are going to edit the code, always work from the source-code available for download at
 * https://github.com/jhcp/pistar
 */

ui.setupMetamodelUI = function () {
    'use strict';

    if (istar.metamodel.nodes.Goal) {
        istar.metamodel.nodes.Goal.buttonStatusText = 'Adding <b>Goal</b>: click on an actor/role/agent/position to add a Goal';
    }
    if (istar.metamodel.containers.Position) {
        istar.metamodel.containers.Position.buttonImage = 'Actor';
    }
    if (istar.metamodel.nodes.Softgoal) {
        istar.metamodel.nodes.Softgoal.buttonImage = 'Quality';
        istar.metamodel.nodes.Softgoal.dependencyButtonImage = 'QualityDependencyLink';
        istar.metamodel.nodes.Softgoal.buttonStatusText = 'Adding <b>Softgoal</b>: click on an actor/role/agent/position to add a Softgoal';
    }
    if (istar.metamodel.nodes.Task) {
        istar.metamodel.nodes.Task.buttonStatusText = 'Adding <b>Task</b>: click on an actor/role/agent/position to add a Task';
    }
    if (istar.metamodel.nodes.Resource) {
        istar.metamodel.nodes.Resource.buttonStatusText = 'Adding <b>Resource</b>: click on an actor/role/agent/position to add a Resource';
    }
    if (istar.metamodel.nodes.Belief) {
        istar.metamodel.nodes.Belief.buttonImage = 'DefaultNode';
        istar.metamodel.nodes.Belief.buttonStatusText = 'Adding <b>Belief</b>: click on an actor/role/agent/position to add a Belief';
    }

    if (istar.metamodel.containerLinks.IsPartOfLink) {
        istar.metamodel.containerLinks.IsPartOfLink.buttonImage = 'ParticipatesInLink';
        istar.metamodel.containerLinks.IsPartOfLink.buttonLabel = 'Is-part-of';
        istar.metamodel.containerLinks.IsPartOfLink.buttonTooltip = 'Add an is-part-of association between actors of the same type';
        istar.metamodel.containerLinks.IsPartOfLink.buttonStatusText = 'Adding <b>is-part-of</b>: click on the part and then on the whole';
    }
    if (istar.metamodel.containerLinks.IsaLink) {
        istar.metamodel.containerLinks.IsaLink.buttonImage = 'IsALink';
        istar.metamodel.containerLinks.IsaLink.buttonLabel = 'ISA';
        istar.metamodel.containerLinks.IsaLink.buttonTooltip = 'Add an ISA association between actors of the same type';
        istar.metamodel.containerLinks.IsaLink.buttonStatusText = 'Adding <b>ISA</b>: click on the specialized actor and then on the general actor';
    }
    if (istar.metamodel.containerLinks.PlaysLink) {
        istar.metamodel.containerLinks.PlaysLink.buttonImage = 'ParticipatesInLink';
        istar.metamodel.containerLinks.PlaysLink.buttonLabel = 'Plays';
        istar.metamodel.containerLinks.PlaysLink.buttonTooltip = 'Add a plays association from an Agent to a Role';
        istar.metamodel.containerLinks.PlaysLink.buttonStatusText = 'Adding <b>plays</b>: click on the Agent and then on the Role';
    }
    if (istar.metamodel.containerLinks.CoversLink) {
        istar.metamodel.containerLinks.CoversLink.buttonImage = 'ParticipatesInLink';
        istar.metamodel.containerLinks.CoversLink.buttonLabel = 'Covers';
        istar.metamodel.containerLinks.CoversLink.buttonTooltip = 'Add a covers association from a Position to a Role';
        istar.metamodel.containerLinks.CoversLink.buttonStatusText = 'Adding <b>covers</b>: click on the Position and then on the Role';
    }
    if (istar.metamodel.containerLinks.OccupiesLink) {
        istar.metamodel.containerLinks.OccupiesLink.buttonImage = 'ParticipatesInLink';
        istar.metamodel.containerLinks.OccupiesLink.buttonLabel = 'Occupies';
        istar.metamodel.containerLinks.OccupiesLink.buttonTooltip = 'Add an occupies association from an Agent to a Position';
        istar.metamodel.containerLinks.OccupiesLink.buttonStatusText = 'Adding <b>occupies</b>: click on the Agent and then on the Position';
    }
    if (istar.metamodel.containerLinks.InsLink) {
        istar.metamodel.containerLinks.InsLink.buttonImage = 'IsALink';
        istar.metamodel.containerLinks.InsLink.buttonLabel = 'INS';
        istar.metamodel.containerLinks.InsLink.buttonTooltip = 'Add an INS association between Agents';
        istar.metamodel.containerLinks.InsLink.buttonStatusText = 'Adding <b>INS</b>: click on the Agent instance and then on the general Agent';
    }

    if (istar.metamodel.nodeLinks.MeansEndLink) {
        istar.metamodel.nodeLinks.MeansEndLink.buttonImage = 'OrRefinementLink';
        istar.metamodel.nodeLinks.MeansEndLink.buttonLabel = 'Means-End';
        istar.metamodel.nodeLinks.MeansEndLink.buttonTooltip = 'Add a means-end link from a Task to a Goal or Softgoal';
        istar.metamodel.nodeLinks.MeansEndLink.buttonStatusText = 'Adding <b>means-end</b>: click first on the Task means and then on the Goal or Softgoal end';
    }
    if (istar.metamodel.nodeLinks.DecompositionLink) {
        istar.metamodel.nodeLinks.DecompositionLink.buttonImage = 'AndRefinementLink';
        istar.metamodel.nodeLinks.DecompositionLink.buttonLabel = 'Decomposition';
        istar.metamodel.nodeLinks.DecompositionLink.buttonTooltip = 'Add a task decomposition link';
        istar.metamodel.nodeLinks.DecompositionLink.buttonStatusText = 'Adding <b>decomposition</b>: click first on the component and then on the parent Task';
    }

    if (istar.metamodel.nodeLinks.ContributionLink) {
        istar.metamodel.nodeLinks.ContributionLink.buttonLabel = [
            'Contribution',
            'Make',
            'Some+',
            'Help',
            'Unknown',
            'Hurt',
            'Some-',
            'Break',
            'Or',
            'And'
        ];
        istar.metamodel.nodeLinks.ContributionLink.buttonTooltip = [
            'Add a contribution link',
            'Add a make contribution',
            'Add a some+ contribution',
            'Add a help contribution',
            'Add an unknown contribution',
            'Add a hurt contribution',
            'Add a some- contribution',
            'Add a break contribution',
            'Add an or contribution',
            'Add an and contribution'
        ];
        istar.metamodel.nodeLinks.ContributionLink.buttonImage = [
            'ContributionLink',
            'ContributionLink-make',
            'ContributionLink',
            'ContributionLink-help',
            'ContributionLink',
            'ContributionLink-hurt',
            'ContributionLink',
            'ContributionLink-break',
            'ContributionLink',
            'ContributionLink'
        ];
        istar.metamodel.nodeLinks.ContributionLink.buttonStatusText = [
            '',
            'Adding <b>make</b> contribution: click first on the contributing element and then on the Softgoal or Belief',
            'Adding <b>some+</b> contribution: click first on the contributing element and then on the Softgoal or Belief',
            'Adding <b>help</b> contribution: click first on the contributing element and then on the Softgoal or Belief',
            'Adding <b>unknown</b> contribution: click first on the contributing element and then on the Softgoal or Belief',
            'Adding <b>hurt</b> contribution: click first on the contributing element and then on the Softgoal or Belief',
            'Adding <b>some-</b> contribution: click first on the contributing element and then on the Softgoal or Belief',
            'Adding <b>break</b> contribution: click first on the contributing element and then on the Softgoal or Belief',
            'Adding <b>or</b> contribution: click first on the contributing element and then on the Softgoal or Belief',
            'Adding <b>and</b> contribution: click first on the contributing element and then on the Softgoal or Belief'
        ];
    }
}

/*definition of globals to prevent undue JSHint warnings*/
/*globals istar:false, ui:false */
