# app.js の関数の地図（自動で作る：node core/tools/function-map.mjs）

R1（refactor-design.md 第 7 版 §6.1）。開発チャットは変更の前にここを読む。app.js の行数 39,567、ページの関数の一番上の関数 1,816、共有の変数（let）124。

- 「書く変数」は、その関数（中の関数も含む）が代入する共有の変数。同じ名前を中で宣言した関数の分は数えない（簡単な決まり）。
- 部分は app.js の「// ------- 名前」の区切り。行は今の app.js の行。

- R4 から app.js は page/app の部品をつないで作る（core/tools/build-app.mjs）。「ファイル」はその関数のある部品。

## 長い関数（上位 30）

| 関数 | 行 | 長さ | 部分 | ファイル |
|---|---|---|---|---|
| draw3d | 24903 | 786 | 3D plot | 0320-3d-plot-4.js |
| openStatsTool | 33096 | 750 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| openNotesTool | 32114 | 685 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openShapes | 26323 | 534 | shapes: area, length, volume | 0330-shapes-area-length-volume.js |
| commitWork | 5868 | 270 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| buildConverter | 34019 | 258 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| modelOverlay | 24647 | 251 | 3D plot | 0310-3d-plot-3.js |
| openSections | 27778 | 247 | volume from measured values (1.11.0) | 0370-volume-from-measured-values.js |
| simpleTool | 29917 | 220 | everyday calculations (1.12.0, C1) | 0440-everyday-calculations.js |
| openPlot | 14973 | 213 | sliders (1.15.0) | 0190-sliders.js |
| openSettings | 36885 | 208 | settings | 0520-settings.js |
| curveSolidShape | 18355 | 204 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| openProfileTool | 26993 | 202 | solid from a profile (1.12.0, D2; QCalc Pro) | 0340-solid-from-a-profile.js |
| liquidPaint | 23732 | 196 | 3D plot | 0310-3d-plot-3.js |
| openWhole | 9851 | 191 | next steps and details (1.15.0) | 0130-next-steps-and-details-1.js |
| build3d | 21038 | 189 | 3D plot | 0290-3d-plot-1.js |
| openPhysicsTool | 35169 | 189 | tools | 0480-tools-1.js |
| surfacePaint | 22725 | 177 | 3D plot | 0300-3d-plot-2.js |
| compute3d | 21810 | 170 | 3D plot | 0290-3d-plot-1.js |
| computeCurveSolid | 18578 | 163 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| applyHistEdit | 12375 | 161 | a line of the history edited in place (1.15.0) | 0150-a-line-of-the.js |
| liquidMesh | 23524 | 161 | 3D plot | 0300-3d-plot-2.js |
| notePasteRead | 31707 | 155 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openDefs | 28207 | 154 | user definitions | 0380-user-definitions.js |
| buildVolume3d | 19142 | 146 | volume (3D graph) | 0260-volume.js |
| PHYS | 34864 | 146 | tools | 0480-tools-1.js |
| revShells | 17834 | 145 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| buildRevolution | 18098 | 143 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| casTry | 5164 | 142 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| setupPlotGestures | 15677 | 134 | sliders (1.15.0) | 0190-sliders.js |

## 共有の変数（書く関数の多い順、上位 60）

| 変数 | 宣言の行 | 読む関数 | 書く関数 | 書く関数（10 まで） |
|---|---|---|---|---|
| sheetResolve | 12545 | 20 | 18 | backupSheet, closeSheet, digitsSheet, lineSizeSheet, messageSheet, openDetails, openQuickSheet, openStatsTool, openSteps, openStlSheet |
| histPinned | 1930 | 7 | 10 | addToolLine, commitWork, keepResultLine, keysBackAtEnd, openSteps, pinHistHere, readHistoryFile, renderHistory, revealCaret, revealHistLine |
| editTarget | 2925 | 17 | 9 | buildEquations, buildMatrixGrid, closeForm, focusBox, formCalculate, formClear, makeFormBox, openForm, setMatrixCells |
| histNo | 1751 | 10 | 4 | clearAllHistory, numberLines, renumberRead, resetAll |
| histEdit | 11593 | 40 | 3 | applyHistEdit, endHistEdit, startHistEdit |
| tapMarks | 1937 | 6 | 3 | dropTapMark, keepLine, pruneTapMarks |
| page2 | 2430 | 5 | 3 | applyDualKeys, setPage, settingsChanged |
| ratesTime | 28388 | 5 | 3 | autoUpdateRates, openRates, tryEngine |
| olderLeft | 8963 | 4 | 3 | commitWork, drawOlder, renderHistory |
| undoText | 2892 | 2 | 3 | dropUndo, offerUndo, remapRefsOutside |
| selLast | 28501 | 1 | 3 | openHistSelect, selectRange, toggleSelected |
| statImport | 31986 | 1 | 3 | importArrived, openNotesTool, openStatsTool |
| kept | 1934 | 60 | 2 | keepLine, releaseKept |
| histSel | 1911 | 13 | 2 | closeHistSelect, openHistSelect |
| liveCellOn | 1939 | 8 | 2 | liveCell, liveCellOff |
| page | 2221 | 8 | 2 | setPage, settingsChanged |
| sugData | 13713 | 6 | 2 | buildSugData, invalidateCatalogs |
| memory | 1913 | 5 | 2 | memAdd, memOp |
| backupTip | 39085 | 5 | 2 | closeBackupTip, maybeBackupTip |
| newsCard | 1911 | 4 | 2 | closeNews, showNews |
| fromBand | 1940 | 4 | 2 | hideFromBand, showFromBand |
| committing | 5790 | 4 | 2 | commit, commitWork |
| stopping | 5790 | 4 | 2 | commit, commitWork |
| ansLater | 582 | 3 | 2 | ansAgain, ansBack |
| skinTip | 39150 | 3 | 2 | closeSkinTip, maybeSkinTip |
| toastTimer | 352 | 2 | 2 | hideToast, toast |
| histQuery | 1911 | 2 | 2 | closeHistSearch, openHistSearch |
| liveComposing | 1939 | 2 | 2 | liveCell, liveCellOff |
| autoFolded | 2010 | 2 | 2 | autoFold, foldKeys |
| refitT | 902 | 1 | 2 | applyTextSize, refitLines |
| lastSaved | 988 | 1 | 2 | openSettings, saveSettings |
| livePending | 1938 | 1 | 2 | exprChanged, showPreview |
| previewAgain | 3695 | 1 | 2 | runPreview, stopPreview |
| commitWaiting | 5790 | 1 | 2 | commitWork, tryEngine |
| nextOpts | 13034 | 1 | 2 | runStarter, takeNextOpts |
| sugLoading | 13713 | 1 | 2 | invalidateCatalogs, loadSugData |
| histImport | 37779 | 1 | 2 | clearHistImport, importHistory |
| savingWhat | 38393 | 1 | 2 | fileSaved, saveText |
| S | 951 | 81 | 1 | openSettings |
| NF | 1020 | 46 | 1 | applyNumFmt |
| commaMode | 1020 | 30 | 1 | applyNumFmt |
| engineReady | 3695 | 13 | 1 | tryEngine |
| ansNos | 1769 | 10 | 1 | setAnsNos |
| PRO | 1309 | 6 | 1 | proChanged |
| dualKeys | 2430 | 6 | 1 | applyDualKeys |
| keysFolded | 2474 | 6 | 1 | foldKeys |
| rpnKeys | 2385 | 5 | 1 | buildKeypad |
| histTouching | 1953 | 4 | 1 | histTouchEnd |
| digitsSeen | 29333 | 4 | 1 | digitsMark |
| histReveal | 1943 | 3 | 1 | revealHistLine |
| pinch | 2070 | 3 | 1 | bindPinch |
| engineName | 37291 | 3 | 1 | tryEngine |
| ansFromPage | 592 | 2 | 1 | setAnsFromPage |
| liveRes | 1938 | 2 | 1 | showPreview |
| progEl | 2602 | 2 | 1 | progBand |
| rpnEl | 2802 | 2 | 1 | rpnPaint |
| previewTimer | 3695 | 2 | 1 | exprChanged |
| busyTimer | 5790 | 2 | 1 | commitWork |
| flashTimer | 6161 | 2 | 1 | flashRecorded |
| iRad | 16088 | 2 | 1 | computeCurveSolid |

## 部分ごとの関数


### helpers

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| tr | 341 | 1 | — | 0020-helpers.js |
| trf | 345 | 1 | — | 0020-helpers.js |
| vibrate | 350 | 1 | — | 0020-helpers.js |
| toast | 355 | 10 | toastTimer | 0020-helpers.js |
| heldNote | 384 | 5 | heldTimer | 0020-helpers.js |
| hideToast | 389 | 7 | toastTimer | 0020-helpers.js |
| copyText | 398 | 4 | — | 0020-helpers.js |
| openUrl | 402 | 4 | — | 0020-helpers.js |
| manualLang | 416 | 1 | — | 0020-helpers.js |
| manualUrl | 417 | 1 | — | 0020-helpers.js |
| manualPdf | 418 | 1 | — | 0020-helpers.js |
| loadManual | 419 | 11 | — | 0020-helpers.js |
| openManualWeb | 431 | 4 | — | 0020-helpers.js |
| openManual | 436 | 13 | — | 0020-helpers.js |
| toolNorm | 451 | 1 | — | 0020-helpers.js |
| renderManual | 452 | 35 | — | 0020-helpers.js |
| manualGo | 487 | 6 | — | 0020-helpers.js |

### bridge

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| pass | 545 | 1 | — | 0030-bridge.js |
| setAnsFromPage | 598 | 1 | ansFromPage | 0030-bridge.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| textMax | 880 | 1 | — | 0040-settings.js |
| clampText | 881 | 1 | — | 0040-settings.js |
| textFactor | 882 | 1 | — | 0040-settings.js |
| textScale | 883 | 1 | — | 0040-settings.js |
| histScale | 884 | 1 | — | 0040-settings.js |
| wrapMode | 892 | 1 | — | 0040-settings.js |
| wrapChars | 893 | 1 | — | 0040-settings.js |
| applyWrap | 894 | 5 | — | 0040-settings.js |
| applyTextSize | 903 | 16 | fitScales, refitT | 0040-settings.js |
| refitLines | 919 | 5 | refitT | 0040-settings.js |
| setTextFactor | 926 | 8 | — | 0040-settings.js |

### number format

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| deviceLocale | 1002 | 4 | — | 0050-number-format.js |
| localeFormat | 1009 | 11 | — | 0050-number-format.js |
| groupLike | 1027 | 14 | — | 0050-number-format.js |
| applyNumFmt | 1042 | 6 | NF, commaMode | 0050-number-format.js |
| mapSeps | 1082 | 14 | — | 0050-number-format.js |
| isDigit | 1096 | 1 | — | 0050-number-format.js |
| dotInComma | 1098 | 1 | — | 0050-number-format.js |
| ungroupDots | 1104 | 5 | — | 0050-number-format.js |
| unApart | 1112 | 1 | — | 0050-number-format.js |
| toInternal | 1113 | 12 | — | 0050-number-format.js |
| basedPoint | 1126 | 1 | — | 0050-number-format.js |
| toDisplay | 1131 | 1 | — | 0050-number-format.js |
| answerDisplay | 1133 | 1 | — | 0050-number-format.js |
| withSigns | 1134 | 7 | — | 0050-number-format.js |
| displayed | 1141 | 8 | — | 0050-number-format.js |
| mathSource | 1166 | 13 | — | 0050-number-format.js |
| commaMath | 1180 | 17 | — | 0050-number-format.js |
| decSign | 1198 | 1 | — | 0050-number-format.js |
| digitSpaces | 1210 | 27 | — | 0050-number-format.js |
| groupedRun | 1240 | 11 | — | 0050-number-format.js |
| barsProblem | 1254 | 5 | — | 0050-number-format.js |
| formatProblem | 1260 | 37 | — | 0050-number-format.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| readPro | 1310 | 8 | — | 0060-pro.js |
| proOffered | 1318 | 1 | — | 0060-pro.js |
| hasPro | 1319 | 1 | — | 0060-pro.js |
| proGate | 1390 | 6 | — | 0060-pro.js |
| maxPrecision | 1396 | 1 | — | 0060-pro.js |
| try3dLeft | 1406 | 4 | — | 0060-pro.js |
| can3d | 1410 | 1 | — | 0060-pro.js |
| may3d | 1412 | 1 | — | 0060-pro.js |
| open3dOk | 1414 | 6 | — | 0060-pro.js |
| startTry3d | 1420 | 6 | — | 0060-pro.js |
| endTry3d | 1427 | 7 | — | 0060-pro.js |
| showTry3d | 1434 | 1 | — | 0060-pro.js |
| trycadLeft | 1439 | 1 | — | 0060-pro.js |
| trycadMark | 1443 | 1 | — | 0060-pro.js |
| trycadWasOn | 1444 | 1 | — | 0060-pro.js |
| cadOk | 1445 | 12 | — | 0060-pro.js |
| endTrycad | 1457 | 6 | — | 0060-pro.js |
| left3d | 1465 | 6 | — | 0060-pro.js |
| reviewApi | 1495 | 4 | — | 0060-pro.js |
| reviewRec | 1499 | 1 | — | 0060-pro.js |
| installTime | 1507 | 6 | — | 0060-pro.js |
| reviewWhy | 1514 | 22 | — | 0060-pro.js |
| reviewMoment | 1537 | 6 | — | 0060-pro.js |
| askReview | 1543 | 6 | — | 0060-pro.js |
| reviewNote | 1549 | 1 | — | 0060-pro.js |
| noteUse | 1555 | 5 | — | 0060-pro.js |
| countGoodAnswer | 1560 | 9 | — | 0060-pro.js |
| reviewDone | 1570 | 7 | — | 0060-pro.js |
| decimalsOnly | 1584 | 1 | — | 0060-pro.js |
| withFraction | 1586 | 1 | — | 0060-pro.js |
| optsFor | 1587 | 4 | — | 0060-pro.js |
| addNotes | 1594 | 4 | — | 0060-pro.js |
| exactBeside | 1601 | 4 | — | 0060-pro.js |
| plainerForms | 1605 | 19 | — | 0060-pro.js |
| engineOpts | 1624 | 7 | — | 0060-pro.js |
| timeLimit | 1656 | 3 | — | 0060-pro.js |

### history

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fitHistory | 1674 | 14 | — | 0070-history.js |
| histLineCheck | 1716 | 16 | — | 0070-history.js |
| validAnsNo | 1732 | 1 | — | 0070-history.js |
| histNoOf | 1750 | 1 | — | 0070-history.js |
| numberLines | 1753 | 6 | histNo | 0070-history.js |
| ansSkip | 1768 | 1 | — | 0070-history.js |
| setAnsNos | 1777 | 4 | ansNos | 0070-history.js |
| ansOf | 1783 | 13 | — | 0070-history.js |
| ansFollowHistory | 1798 | 9 | — | 0070-history.js |
| ansOfNow | 1808 | 7 | — | 0070-history.js |
| keepAsAns | 1817 | 15 | — | 0070-history.js |
| ansAgain | 1832 | 22 | ansLater | 0070-history.js |
| ansNowIndex | 1855 | 6 | — | 0070-history.js |
| ansNowAt | 1862 | 6 | — | 0070-history.js |
| toAsk | 1883 | 1 | — | 0070-history.js |
| askUses | 1884 | 16 | — | 0070-history.js |
| saveHistoryNow | 1901 | 1 | — | 0070-history.js |
| trimHistory | 1904 | 6 | — | 0070-history.js |

### elements

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stickEnd | 1964 | 6 | histStickT | 0080-elements-1.js |
| histToEnd | 1970 | 1 | — | 0080-elements-1.js |
| histUser | 1971 | 1 | — | 0080-elements-1.js |
| pinHistHere | 1972 | 1 | histPinned | 0080-elements-1.js |
| markHistScrolled | 1998 | 4 | histScrolled | 0080-elements-1.js |
| autoFold | 2013 | 10 | autoFolded | 0080-elements-1.js |
| keysBackAtEnd | 2024 | 5 | histPinned, histStickTill, histStickY | 0080-elements-1.js |
| histTouchEnd | 2046 | 1 | histDragged, histFlingTill, histTouching, histUserTill | 0080-elements-1.js |
| keepHistEnd | 2052 | 5 | — | 0080-elements-1.js |
| pinchBusy | 2071 | 1 | — | 0080-elements-1.js |
| pinchApply | 2074 | 9 | — | 0080-elements-1.js |
| freezeLong | 2087 | 9 | — | 0080-elements-1.js |
| thawLong | 2096 | 1 | — | 0080-elements-1.js |
| bindPinch | 2097 | 26 | pinch, pinchDone, pinchTipTimer | 0080-elements-1.js |
| varText | 2207 | 1 | — | 0080-elements-1.js |
| makeKey | 2246 | 46 | — | 0080-elements-1.js |
| bindPress | 2295 | 25 | — | 0080-elements-1.js |
| openVarPop | 2323 | 12 | — | 0080-elements-1.js |
| placeVarPop | 2335 | 6 | — | 0080-elements-1.js |
| closeVarPop | 2341 | 1 | — | 0080-elements-1.js |
| symPage | 2345 | 23 | — | 0080-elements-1.js |
| symFields | 2369 | 12 | — | 0080-elements-1.js |
| buildKeypad | 2386 | 39 | naturalRow, rpnKeys | 0080-elements-1.js |
| applyDualKeys | 2432 | 17 | dualKeys, page2 | 0080-elements-1.js |
| compactKeys | 2455 | 1 | — | 0080-elements-1.js |
| applyCompactKeys | 2456 | 12 | — | 0080-elements-1.js |
| foldKeys | 2475 | 16 | autoFolded, keysFolded | 0080-elements-1.js |
| bindKeySwipes | 2491 | 35 | — | 0080-elements-1.js |
| setPage | 2526 | 13 | page, page2 | 0080-elements-1.js |
| renderPage | 2539 | 13 | — | 0080-elements-1.js |
| updateToolbar | 2552 | 9 | — | 0080-elements-1.js |
| progOn | 2572 | 1 | — | 0080-elements-1.js |
| progDigitOk | 2573 | 4 | — | 0080-elements-1.js |
| progType | 2578 | 7 | — | 0080-elements-1.js |
| progInt | 2586 | 5 | — | 0080-elements-1.js |
| progParts | 2591 | 11 | — | 0080-elements-1.js |
| progBand | 2603 | 10 | progEl | 0080-elements-1.js |
| progSave | 2613 | 1 | — | 0080-elements-1.js |
| rpnClean | 2629 | 10 | — | 0080-elements-1.js |
| rpnItem | 2640 | 8 | — | 0080-elements-1.js |
| rpnLine | 2649 | 1 | — | 0080-elements-1.js |
| rpnFill | 2651 | 6 | — | 0080-elements-1.js |
| rpnRenumber | 2658 | 7 | — | 0080-elements-1.js |
| rpnAllowed | 2665 | 1 | — | 0080-elements-1.js |
| rpnSave | 2667 | 1 | — | 0080-elements-1.js |
| rpnSnap | 2668 | 1 | — | 0080-elements-1.js |
| rpnKey | 2672 | 7 | — | 0080-elements-1.js |
| rpnArg | 2682 | 14 | — | 0080-elements-1.js |
| rpnWork | 2699 | 8 | commitUnc | 0080-elements-1.js |
| histEditing | 2709 | 1 | — | 0080-elements-1.js |
| rpnTake | 2710 | 16 | — | 0080-elements-1.js |
| rpnOp | 2726 | 25 | — | 0080-elements-1.js |
| rpnEnter | 2751 | 11 | — | 0080-elements-1.js |
| rpnSwap | 2762 | 11 | — | 0080-elements-1.js |
| rpnDrop | 2773 | 6 | — | 0080-elements-1.js |
| rpnUndo | 2779 | 7 | — | 0080-elements-1.js |
| rpnShown | 2790 | 12 | — | 0080-elements-1.js |
| rpnPaint | 2803 | 29 | rpnEl | 0080-elements-1.js |
| fitRpn | 2832 | 1 | — | 0080-elements-1.js |
| openProgKeys | 2835 | 6 | — | 0080-elements-1.js |
| progRefresh | 2842 | 5 | progLast | 0080-elements-1.js |
| progPaint | 2847 | 37 | — | 0080-elements-1.js |
| offerUndo | 2893 | 5 | undoText | 0080-elements-1.js |
| dropUndo | 2898 | 5 | undoText | 0080-elements-1.js |
| setExpr | 2916 | 6 | — | 0080-elements-1.js |
| nfOpts | 2926 | 1 | — | 0080-elements-1.js |
| tgt | 2930 | 1 | — | 0080-elements-1.js |
| boxed | 2930 | 1 | — | 0080-elements-1.js |
| targetChanged | 2933 | 1 | — | 0080-elements-1.js |
| boxSelected | 2935 | 1 | — | 0080-elements-1.js |
| stepOver | 2937 | 1 | — | 0080-elements-1.js |
| insert | 2938 | 34 | — | 0080-elements-1.js |
| naturalKey | 2977 | 17 | — | 0080-elements-1.js |
| naturalMove | 2996 | 11 | — | 0080-elements-1.js |
| mlOn | 3015 | 1 | — | 0080-elements-1.js |
| mlSetup | 3026 | 31 | — | 0080-elements-1.js |
| mlTakeFocus | 3057 | 1 | — | 0080-elements-1.js |
| mlDrawn | 3059 | 1 | — | 0080-elements-1.js |
| mlFromField | 3063 | 22 | — | 0080-elements-1.js |
| mlPlain | 3085 | 5 | — | 0080-elements-1.js |
| mlChanged | 3092 | 9 | — | 0080-elements-1.js |
| mlText | 3101 | 1 | — | 0080-elements-1.js |
| mlKeyboard | 3102 | 2 | — | 0080-elements-1.js |
| mlWords | 3105 | 5 | — | 0080-elements-1.js |
| mlInsert | 3111 | 14 | — | 0080-elements-1.js |
| mlAction | 3126 | 8 | — | 0080-elements-1.js |
| action | 3134 | 89 | — | 0080-elements-1.js |
| toggleKeyboard | 3224 | 13 | kbdMinH, kbdW | 0080-elements-1.js |
| fitText | 3343 | 14 | — | 0080-elements-1.js |
| autosize | 3357 | 19 | — | 0080-elements-1.js |
| wrapScroll | 3379 | 7 | — | 0080-elements-1.js |
| wrapWidth | 3386 | 15 | — | 0080-elements-1.js |
| revealX | 3401 | 15 | — | 0080-elements-1.js |
| fitKeyTabs | 3424 | 20 | — | 0085-key-tabs-fit.js |
| lowScreen | 3459 | 1 | — | 0085-key-tabs-fit.js |
| fitLowKeys | 3460 | 19 | — | 0085-key-tabs-fit.js |
| KM_NAMES | 3496 | 1 | — | 0086-key-modes.js |
| kmParen | 3498 | 6 | — | 0086-key-modes.js |
| KM_KEYS | 3504 | 5 | — | 0086-key-modes.js |
| kmBuild | 3509 | 12 | — | 0086-key-modes.js |
| firstModes | 3522 | 5 | — | 0086-key-modes.js |
| kmTitle | 3535 | 1 | — | 0086-key-modes.js |
| kmChoose | 3536 | 5 | — | 0086-key-modes.js |
| kmSet | 3541 | 4 | — | 0086-key-modes.js |
| kmSync | 3546 | 23 | — | 0086-key-modes.js |
| kmLeave | 3570 | 1 | — | 0086-key-modes.js |
| focusExpr | 3571 | 11 | — | 0090-elements-2.js |
| normalizeJa | 3585 | 9 | — | 0090-elements-2.js |
| normalizeExpr | 3604 | 9 | — | 0090-elements-2.js |
| givenExpr | 3620 | 43 | — | 0090-elements-2.js |
| stopped | 3664 | 1 | — | 0090-elements-2.js |
| partOnly | 3666 | 14 | — | 0090-elements-2.js |
| leftOver | 3681 | 4 | — | 0090-elements-2.js |
| normalizeField | 3685 | 7 | — | 0090-elements-2.js |
| noteField | 3702 | 9 | — | 0090-elements-2.js |
| stepField | 3711 | 13 | — | 0090-elements-2.js |
| syncTyping | 3726 | 1 | — | 0090-elements-2.js |
| exprChanged | 3727 | 19 | livePending, previewTimer | 0090-elements-2.js |
| withoutOpenTo | 3748 | 1 | — | 0090-elements-2.js |
| asRead | 3749 | 1 | — | 0090-elements-2.js |
| treeProblem | 3757 | 28 | — | 0090-elements-2.js |
| isOpen | 3786 | 1 | — | 0090-elements-2.js |
| updateMathView | 3790 | 32 | — | 0090-elements-2.js |
| sameAsNotation | 3823 | 9 | — | 0090-elements-2.js |
| mathMarks | 3835 | 9 | — | 0090-elements-2.js |
| naturalSource | 3850 | 8 | — | 0090-elements-2.js |
| revealAt | 3858 | 10 | — | 0090-elements-2.js |
| revealIn | 3869 | 5 | — | 0090-elements-2.js |
| inputNotes | 3920 | 72 | — | 0090-elements-2.js |
| withNotes | 3994 | 10 | — | 0090-elements-2.js |
| previewFor | 4006 | 24 | — | 0090-elements-2.js |
| previewAnswer | 4031 | 9 | — | 0090-elements-2.js |
| previewRefs | 4043 | 9 | — | 0090-elements-2.js |
| stopPreview | 4054 | 1 | previewAgain | 0090-elements-2.js |
| runPreview | 4055 | 32 | previewAgain, previewBusy | 0090-elements-2.js |
| displayText | 4094 | 17 | — | 0090-elements-2.js |
| resultOf | 4113 | 1 | — | 0090-elements-2.js |
| shownText | 4114 | 6 | — | 0090-elements-2.js |
| displayResult | 4120 | 7 | — | 0090-elements-2.js |
| typedAgain | 4131 | 5 | — | 0090-elements-2.js |
| copyResultText | 4136 | 5 | — | 0090-elements-2.js |
| latexOf | 4144 | 31 | — | 0090-elements-2.js |
| unitsTeX | 4178 | 20 | — | 0090-elements-2.js |
| ungroupText | 4200 | 6 | — | 0090-elements-2.js |
| copyDisplayResult | 4206 | 4 | — | 0090-elements-2.js |
| resultText | 4210 | 4 | — | 0090-elements-2.js |
| splitMatrices | 4221 | 40 | — | 0090-elements-2.js |
| supText | 4274 | 1 | — | 0090-elements-2.js |
| topApprox | 4276 | 13 | — | 0090-elements-2.js |
| answerWords | 4292 | 6 | — | 0090-elements-2.js |
| resultLines | 4299 | 7 | — | 0090-elements-2.js |
| hasUnits | 4307 | 1 | — | 0090-elements-2.js |
| noEndZeros | 4315 | 7 | — | 0090-elements-2.js |
| numberNodes | 4325 | 41 | — | 0090-elements-2.js |
| plainInto | 4367 | 14 | — | 0090-elements-2.js |
| groupText | 4387 | 14 | — | 0090-elements-2.js |
| mathWords | 4405 | 62 | mathWordsMade | 0090-elements-2.js |
| mathInto | 4469 | 8 | — | 0090-elements-2.js |
| mjRedraw | 4500 | 37 | mjChain | 0090-elements-2.js |
| resultLine | 4537 | 7 | — | 0090-elements-2.js |
| showResult | 4544 | 20 | — | 0090-elements-2.js |
| showReply | 4564 | 1 | — | 0090-elements-2.js |
| fitLines | 4567 | 34 | — | 0090-elements-2.js |
| isMathWord | 4604 | 1 | — | 0090-elements-2.js |
| mathResult | 4607 | 5 | — | 0090-elements-2.js |
| isMisplaced | 4821 | 1 | — | 0090-elements-2.js |
| ignoredNote | 4822 | 6 | — | 0090-elements-2.js |
| argName | 4908 | 8 | — | 0090-elements-2.js |
| argNames | 4916 | 1 | — | 0090-elements-2.js |
| kindText | 4917 | 7 | — | 0090-elements-2.js |
| localMessage | 4926 | 16 | — | 0090-elements-2.js |
| sayable | 4950 | 1 | — | 0090-elements-2.js |
| POLE | 4951 | 1 | — | 0090-elements-2.js |
| UNDEFINED | 4952 | 1 | — | 0090-elements-2.js |
| typedCall | 4954 | 4 | — | 0090-elements-2.js |
| TOO_LARGE | 4958 | 1 | — | 0090-elements-2.js |

### Giac (2.1.0, feature/cas-giac, D-018 to D-020)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| casOn | 4969 | 1 | — | 0100-giac-1.js |
| casKind | 4973 | 4 | — | 0100-giac-1.js |
| lateReply | 4977 | 1 | — | 0100-giac-1.js |
| casUnsolved | 4979 | 10 | — | 0100-giac-1.js |
| typedDecimal | 4992 | 1 | — | 0100-giac-1.js |
| casApproxOnly | 4993 | 6 | — | 0100-giac-1.js |
| casAntiOdd | 5003 | 7 | — | 0100-giac-1.js |
| casHint | 5011 | 13 | — | 0100-giac-1.js |
| casLoad | 5027 | 4 | — | 0100-giac-1.js |
| CAS_FAIL | 5031 | 9 | — | 0100-giac-1.js |
| casFailText | 5042 | 1 | — | 0100-giac-1.js |
| casPlain | 5049 | 1 | — | 0100-giac-1.js |
| casShownPlain | 5050 | 1 | — | 0100-giac-1.js |
| casPlainReply | 5055 | 6 | — | 0100-giac-1.js |
| casChecks | 5064 | 1 | — | 0100-giac-1.js |
| casSame | 5065 | 1 | — | 0100-giac-1.js |
| casClose | 5065 | 1 | — | 0100-giac-1.js |
| casBoolNum | 5066 | 1 | — | 0100-giac-1.js |
| casCheck | 5066 | 1 | — | 0100-giac-1.js |
| casPoleFail | 5073 | 26 | — | 0100-giac-1.js |
| casSidesFail | 5103 | 21 | — | 0100-giac-1.js |
| casAngled | 5129 | 1 | — | 0100-giac-1.js |
| giacPairExact | 5135 | 16 | — | 0100-giac-1.js |
| casSigned | 5154 | 9 | — | 0100-giac-1.js |
| casTry | 5164 | 142 | casUsed | 0100-giac-1.js |
| withGiac | 5312 | 21 | — | 0100-giac-1.js |
| undoneMessage | 5335 | 65 | — | 0100-giac-1.js |
| whyNone | 5401 | 6 | — | 0100-giac-1.js |
| topArgs | 5408 | 10 | — | 0100-giac-1.js |
| orderNote | 5420 | 3 | — | 0100-giac-1.js |
| INFINITE_SUM | 5423 | 1 | — | 0100-giac-1.js |
| engineForm | 5424 | 1 | — | 0100-giac-1.js |
| exactAgain | 5435 | 11 | — | 0100-giac-1.js |
| fixIntegral | 5446 | 32 | — | 0100-giac-1.js |
| QUANTITY | 5484 | 15 | — | 0100-giac-1.js |
| quantityName | 5499 | 1 | — | 0100-giac-1.js |
| dimText | 5501 | 12 | — | 0100-giac-1.js |
| mismatchNote | 5513 | 4 | — | 0100-giac-1.js |
| unitsNamed | 5523 | 11 | — | 0100-giac-1.js |
| targetOf | 5535 | 19 | — | 0100-giac-1.js |
| dimSum | 5555 | 1 | — | 0100-giac-1.js |
| powersOf | 5556 | 1 | — | 0100-giac-1.js |
| sourceOf | 5558 | 17 | — | 0100-giac-1.js |
| KIND_NAME | 5577 | 1 | — | 0100-giac-1.js |
| oneOfKinds | 5578 | 1 | — | 0100-giac-1.js |
| otherKind | 5579 | 1 | — | 0100-giac-1.js |
| nearKind | 5582 | 2 | — | 0100-giac-1.js |
| showUnitLine | 5640 | 25 | — | 0100-giac-1.js |
| showPreview | 5673 | 8 | livePending, liveRes | 0100-giac-1.js |
| squashExpr | 5685 | 1 | — | 0100-giac-1.js |
| sameAsTyped | 5686 | 1 | — | 0100-giac-1.js |
| showPreviewIn | 5687 | 39 | — | 0100-giac-1.js |
| inchHint | 5729 | 10 | — | 0100-giac-1.js |
| zeroPowIn | 5743 | 1 | — | 0100-giac-1.js |
| symbolNote | 5746 | 21 | — | 0100-giac-1.js |
| inNote | 5768 | 4 | — | 0100-giac-1.js |
| inchNote | 5772 | 10 | — | 0100-giac-1.js |
| cutMessage | 5783 | 6 | — | 0100-giac-1.js |
| STARTING | 5790 | 1 | — | 0100-giac-1.js |
| fieldEnd | 5805 | 1 | — | 0100-giac-1.js |
| fieldStep | 5806 | 1 | — | 0100-giac-1.js |
| later | 5807 | 1 | — | 0100-giac-1.js |
| waits | 5808 | 1 | — | 0100-giac-1.js |
| commit | 5829 | 17 | committing, stopping | 0100-giac-1.js |
| sayNote | 5848 | 5 | — | 0100-giac-1.js |
| unanswered | 5855 | 7 | — | 0100-giac-1.js |
| exactCame | 5865 | 3 | — | 0100-giac-1.js |
| commitWork | 5868 | 270 | busyTimer, commitWaiting, committing, histPinned, olderLeft, stopping | 0100-giac-1.js |
| keptOpts | 6153 | 1 | — | 0100-giac-1.js |
| keptStale | 6154 | 1 | — | 0100-giac-1.js |
| keptGoesOn | 6158 | 1 | — | 0100-giac-1.js |
| flashRecorded | 6162 | 8 | flashTimer | 0100-giac-1.js |
| keptShow | 6173 | 11 | — | 0100-giac-1.js |
| keepLine | 6184 | 37 | kept, tapMarks | 0100-giac-1.js |
| keptFit | 6225 | 20 | — | 0100-giac-1.js |
| releaseKept | 6247 | 31 | kept | 0100-giac-1.js |
| keptRoom | 6279 | 1 | — | 0100-giac-1.js |
| keptCut | 6286 | 50 | — | 0100-giac-1.js |
| keptStillNewest | 6337 | 5 | — | 0100-giac-1.js |
| refreshDefined | 6362 | 15 | defCount | 0100-giac-1.js |
| saveArgs | 6395 | 16 | — | 0100-giac-1.js |
| definitionKept | 6413 | 23 | — | 0100-giac-1.js |
| definitionMade | 6436 | 11 | — | 0100-giac-1.js |
| setInput | 6447 | 12 | — | 0100-giac-1.js |
| hasAns | 6465 | 1 | — | 0110-giac-2.js |
| ansResolved | 6466 | 14 | — | 0110-giac-2.js |
| nativeFailed | 6487 | 7 | — | 0110-giac-2.js |
| announce | 6519 | 7 | — | 0110-giac-2.js |
| formBoxes | 6552 | 1 | — | 0110-giac-2.js |
| cfRow | 6554 | 1 | — | 0110-giac-2.js |
| cfCol | 6555 | 1 | — | 0110-giac-2.js |
| cfOp | 6556 | 1 | — | 0110-giac-2.js |
| cfBig | 6557 | 1 | — | 0110-giac-2.js |
| cfT | 6558 | 1 | — | 0110-giac-2.js |
| cfLbl | 6559 | 1 | — | 0110-giac-2.js |
| textWidth | 6659 | 1 | — | 0110-giac-2.js |
| cfTeX | 6661 | 1 | — | 0110-giac-2.js |
| renderTeX | 6662 | 4 | — | 0110-giac-2.js |
| scanBox | 6670 | 11 | — | 0110-giac-2.js |
| boxText | 6682 | 5 | — | 0110-giac-2.js |
| asUnknown | 6690 | 5 | — | 0110-giac-2.js |
| formUnknown | 6698 | 1 | — | 0110-giac-2.js |
| formDefinedVar | 6700 | 9 | — | 0110-giac-2.js |
| formVar | 6710 | 5 | — | 0110-giac-2.js |
| formValue | 6715 | 10 | — | 0110-giac-2.js |
| eqNames | 6726 | 4 | — | 0110-giac-2.js |
| countEq | 6730 | 1 | — | 0110-giac-2.js |
| formProblems | 6732 | 36 | — | 0110-giac-2.js |
| formMissing | 6769 | 9 | — | 0110-giac-2.js |
| openForm | 6779 | 123 | editTarget | 0110-giac-2.js |
| makeFormBox | 6902 | 47 | editTarget | 0110-giac-2.js |
| parseMatrix | 6964 | 24 | — | 0110-giac-2.js |
| matrixLayout | 6988 | 50 | — | 0110-giac-2.js |
| saveMatrixCells | 7038 | 3 | — | 0110-giac-2.js |
| buildMatrixGrid | 7042 | 34 | editTarget | 0110-giac-2.js |
| cellPos | 7077 | 7 | — | 0110-giac-2.js |
| showCellPos | 7084 | 5 | — | 0110-giac-2.js |
| matrixExpr | 7089 | 27 | — | 0110-giac-2.js |
| equationsLayout | 7118 | 10 | — | 0110-giac-2.js |
| saveEqCells | 7128 | 1 | — | 0110-giac-2.js |
| buildEquations | 7129 | 34 | editTarget | 0110-giac-2.js |
| eqHint | 7163 | 2 | — | 0110-giac-2.js |
| removeEquation | 7165 | 10 | — | 0110-giac-2.js |
| eqVarNames | 7176 | 6 | — | 0110-giac-2.js |
| eqSide | 7183 | 5 | — | 0110-giac-2.js |
| solveExpr | 7188 | 13 | — | 0110-giac-2.js |
| matrixProblem | 7202 | 4 | — | 0110-giac-2.js |
| closeForm | 7206 | 11 | editTarget | 0110-giac-2.js |
| formNext | 7218 | 4 | — | 0110-giac-2.js |
| focusBox | 7225 | 8 | editTarget | 0110-giac-2.js |
| formMove | 7234 | 11 | — | 0110-giac-2.js |
| formEnter | 7248 | 17 | — | 0110-giac-2.js |
| formChanged | 7265 | 68 | — | 0110-giac-2.js |
| revealResult | 7337 | 14 | — | 0110-giac-2.js |
| formInsert | 7352 | 17 | — | 0110-giac-2.js |
| formCalculate | 7369 | 16 | editTarget | 0110-giac-2.js |
| formSnapshot | 7402 | 8 | — | 0110-giac-2.js |
| formRestore | 7410 | 8 | — | 0110-giac-2.js |
| formRemember | 7419 | 19 | — | 0110-giac-2.js |
| keepDraft | 7441 | 5 | — | 0110-giac-2.js |
| updateFormBar | 7446 | 5 | — | 0110-giac-2.js |
| formStep | 7452 | 14 | — | 0110-giac-2.js |
| formClear | 7466 | 10 | editTarget | 0110-giac-2.js |
| formMenu | 7477 | 23 | — | 0110-giac-2.js |
| matrixCells | 7501 | 10 | — | 0110-giac-2.js |
| setMatrixCells | 7511 | 12 | editTarget | 0110-giac-2.js |
| matrixEdit | 7524 | 8 | — | 0110-giac-2.js |
| tableIn | 7541 | 18 | — | 0110-giac-2.js |
| splitRow | 7559 | 1 | — | 0110-giac-2.js |
| pasteValue | 7575 | 6 | — | 0110-giac-2.js |
| ungroupPasted | 7583 | 10 | — | 0110-giac-2.js |
| pastedValues | 7594 | 7 | — | 0110-giac-2.js |
| pastedCells | 7602 | 8 | — | 0110-giac-2.js |
| pasteText | 7612 | 6 | — | 0110-giac-2.js |
| clipApi | 7621 | 1 | — | 0110-giac-2.js |
| clipShow | 7624 | 4 | — | 0110-giac-2.js |
| clipLook | 7628 | 8 | — | 0110-giac-2.js |
| clipPaste | 7636 | 11 | — | 0110-giac-2.js |
| pasteChoice | 7649 | 62 | — | 0110-giac-2.js |
| pastedExpr | 7718 | 9 | — | 0110-giac-2.js |
| pasteToHistory | 7727 | 29 | — | 0110-giac-2.js |
| undoPasteToHistory | 7756 | 27 | — | 0110-giac-2.js |
| parseBlock | 7784 | 14 | — | 0110-giac-2.js |
| matrixPaste | 7798 | 21 | — | 0110-giac-2.js |
| formPaste | 7819 | 28 | — | 0110-giac-2.js |
| splitTop | 7849 | 11 | — | 0110-giac-2.js |
| formFromExpr | 7860 | 41 | — | 0110-giac-2.js |
| markFaultyBox | 7903 | 9 | — | 0110-giac-2.js |
| hasX | 7918 | 1 | — | 0110-giac-2.js |
| r6 | 7919 | 1 | — | 0110-giac-2.js |
| eqVars | 7920 | 4 | — | 0110-giac-2.js |
| formGraphable | 7924 | 19 | — | 0110-giac-2.js |
| resultNumbers | 7944 | 12 | — | 0110-giac-2.js |
| around | 7956 | 1 | — | 0110-giac-2.js |
| pairText | 7958 | 1 | — | 0110-giac-2.js |
| formGraph | 7959 | 83 | — | 0120-giac-3.js |
| plotMatrixRows | 8043 | 11 | — | 0120-giac-3.js |
| plotSystem | 8055 | 15 | — | 0120-giac-3.js |
| matrixRows | 8081 | 15 | — | 0120-giac-3.js |
| graphRoute | 8096 | 39 | — | 0120-giac-3.js |
| graphOf | 8135 | 23 | — | 0120-giac-3.js |
| graphLabel | 8159 | 2 | — | 0120-giac-3.js |
| plottable | 8166 | 3 | — | 0120-giac-3.js |
| updateNextBox | 8175 | 1 | — | 0120-giac-3.js |
| beforeClose | 8177 | 4 | — | 0120-giac-3.js |
| selectBox | 8183 | 17 | — | 0120-giac-3.js |
| firstPart | 8202 | 1 | — | 0120-giac-3.js |
| referenceParts | 8216 | 1 | — | 0120-giac-3.js |
| referenceText | 8217 | 1 | — | 0120-giac-3.js |
| replaceRefs | 8218 | 1 | — | 0120-giac-3.js |
| lineRefs | 8220 | 1 | — | 0120-giac-3.js |
| expandLineRefs | 8221 | 20 | — | 0120-giac-3.js |
| bareOfRefs | 8248 | 1 | — | 0120-giac-3.js |
| resolveRefs | 8270 | 1 | — | 0120-giac-3.js |
| asValue | 8273 | 1 | — | 0120-giac-3.js |
| refsPut | 8275 | 23 | — | 0120-giac-3.js |
| putAns | 8304 | 8 | — | 0120-giac-3.js |
| ansPutIn | 8315 | 1 | — | 0120-giac-3.js |
| isOwnName | 8326 | 1 | — | 0120-giac-3.js |
| ansApart | 8327 | 1 | — | 0120-giac-3.js |
| ansFixed | 8328 | 12 | — | 0120-giac-3.js |
| ansNot | 8340 | 4 | — | 0120-giac-3.js |
| expandHistRefs | 8354 | 1 | — | 0120-giac-3.js |
| hasConstant | 8387 | 4 | — | 0120-giac-3.js |
| rowValue | 8392 | 9 | — | 0120-giac-3.js |
| wrapValue | 8406 | 1 | — | 0120-giac-3.js |
| shownRoundNote | 8409 | 7 | — | 0120-giac-3.js |
| roundHowText | 8417 | 5 | — | 0120-giac-3.js |
| legacyInsertText | 8423 | 1 | — | 0120-giac-3.js |
| approxDecimal | 8429 | 1 | — | 0120-giac-3.js |
| sureZeros | 8434 | 6 | — | 0120-giac-3.js |
| endsOf | 8441 | 4 | — | 0120-giac-3.js |
| farFrom | 8446 | 8 | — | 0120-giac-3.js |
| halfUlp | 8455 | 1 | — | 0120-giac-3.js |
| keptValue | 8463 | 11 | — | 0120-giac-3.js |
| applyUnc | 8476 | 1 | — | 0120-giac-3.js |
| settlePM | 8481 | 1 | — | 0120-giac-3.js |
| settleUnc | 8486 | 24 | — | 0120-giac-3.js |
| pmRight | 8527 | 1 | — | 0120-giac-3.js |
| lossKind | 8528 | 14 | — | 0120-giac-3.js |
| decNoEndZeros | 8543 | 1 | — | 0120-giac-3.js |
| lossFound | 8547 | 18 | — | 0120-giac-3.js |
| settleLoss | 8567 | 35 | — | 0120-giac-3.js |
| lossPreview | 8604 | 6 | — | 0120-giac-3.js |
| decParts | 8612 | 1 | — | 0120-giac-3.js |
| sigDigits | 8614 | 1 | — | 0120-giac-3.js |
| roundSig | 8616 | 1 | — | 0120-giac-3.js |
| decAgree | 8618 | 1 | — | 0120-giac-3.js |
| curPrecision | 8620 | 1 | — | 0120-giac-3.js |
| ansPrecision | 8624 | 1 | — | 0120-giac-3.js |
| ansBack | 8640 | 10 | ansLater | 0120-giac-3.js |
| isSure | 8658 | 1 | — | 0120-giac-3.js |
| bigGet | 8664 | 1 | — | 0120-giac-3.js |
| forgetWorked | 8667 | 1 | — | 0120-giac-3.js |
| bigTried | 8668 | 1 | — | 0120-giac-3.js |
| hpGet | 8669 | 1 | — | 0120-giac-3.js |
| selUnc | 8673 | 5 | — | 0120-giac-3.js |
| lineUsable | 8679 | 1 | — | 0120-giac-3.js |
| refApprox | 8681 | 7 | — | 0120-giac-3.js |
| refineRefs | 8692 | 36 | — | 0120-giac-3.js |
| askExact | 8738 | 8 | — | 0120-giac-3.js |
| askValue | 8746 | 14 | — | 0120-giac-3.js |
| sameAsShown | 8762 | 23 | — | 0120-giac-3.js |
| knowSure | 8787 | 26 | — | 0120-giac-3.js |
| sureRefs | 8814 | 6 | — | 0120-giac-3.js |
| lineAgain | 8825 | 1 | — | 0120-giac-3.js |
| ungrouped | 8826 | 1 | — | 0120-giac-3.js |
| bigExact | 8827 | 28 | — | 0120-giac-3.js |
| endsWithValue | 8868 | 11 | — | 0120-giac-3.js |
| startsWithValue | 8880 | 6 | — | 0120-giac-3.js |
| isFunctionName | 8886 | 4 | — | 0120-giac-3.js |
| insertResult | 8891 | 37 | tapRef | 0120-giac-3.js |
| addTapMark | 8930 | 9 | — | 0120-giac-3.js |
| dropTapMark | 8939 | 1 | tapMarks | 0120-giac-3.js |
| pruneTapMarks | 8941 | 6 | tapMarks | 0120-giac-3.js |
| tapMarkOf | 8947 | 1 | — | 0120-giac-3.js |
| paintTapMark | 8948 | 8 | — | 0120-giac-3.js |
| paintTapMarks | 8956 | 1 | — | 0120-giac-3.js |
| renderHistory | 8964 | 39 | histPinned, olderLeft | 0120-giac-3.js |
| drawOlderLater | 9003 | 6 | — | 0120-giac-3.js |
| drawOlder | 9009 | 17 | olderLeft | 0120-giac-3.js |
| drawAllOlder | 9027 | 1 | — | 0120-giac-3.js |
| prettyExpr | 9031 | 12 | — | 0120-giac-3.js |
| historyItem | 9044 | 61 | — | 0120-giac-3.js |
| fitResultBox | 9107 | 21 | — | 0120-giac-3.js |
| fitMatrices | 9133 | 16 | — | 0120-giac-3.js |
| oneItems | 9156 | 1 | — | 0120-giac-3.js |
| oneLinesOff | 9157 | 1 | — | 0120-giac-3.js |
| oneLineMay | 9158 | 11 | — | 0120-giac-3.js |
| oneLines | 9169 | 14 | — | 0120-giac-3.js |
| edgeFade | 9185 | 6 | — | 0120-giac-3.js |
| fadeSel | 9195 | 1 | — | 0120-giac-3.js |
| fadesIn | 9196 | 6 | — | 0120-giac-3.js |
| dropStrayClick | 9209 | 9 | — | 0120-giac-3.js |
| bindLongPress | 9222 | 27 | — | 0120-giac-3.js |
| placeNumbers | 9253 | 46 | numQ | 0120-giac-3.js |
| lineFsMax | 9305 | 1 | — | 0120-giac-3.js |
| lineFsApply | 9306 | 8 | — | 0120-giac-3.js |
| lineSizeSheet | 9314 | 34 | sheetResolve | 0120-giac-3.js |
| menuName | 9349 | 1 | — | 0120-giac-3.js |
| historyMenu | 9350 | 93 | — | 0120-giac-3.js |
| functionOfX | 9445 | 8 | — | 0120-giac-3.js |
| outerParens | 9454 | 5 | — | 0120-giac-3.js |

### next steps and details (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| nextSteps | 9469 | 57 | — | 0130-next-steps-and-details-1.js |
| moneyOf | 9528 | 7 | — | 0130-next-steps-and-details-1.js |
| toolWith | 9538 | 9 | — | 0130-next-steps-and-details-1.js |
| convertWith | 9548 | 13 | — | 0130-next-steps-and-details-1.js |
| runStep | 9561 | 5 | — | 0130-next-steps-and-details-1.js |
| runStepOnly | 9566 | 12 | — | 0130-next-steps-and-details-1.js |
| formSays | 9579 | 1 | — | 0130-next-steps-and-details-1.js |
| keepWithOpts | 9581 | 10 | — | 0130-next-steps-and-details-1.js |
| refreshSteps | 9594 | 3 | — | 0130-next-steps-and-details-1.js |
| refreshStepsNow | 9597 | 14 | — | 0130-next-steps-and-details-1.js |
| vtDec | 9618 | 6 | — | 0130-next-steps-and-details-1.js |
| vtScale | 9624 | 1 | — | 0130-next-steps-and-details-1.js |
| vtText | 9625 | 6 | — | 0130-next-steps-and-details-1.js |
| vtXs | 9632 | 26 | — | 0130-next-steps-and-details-1.js |
| vtAsk | 9662 | 1 | — | 0130-next-steps-and-details-1.js |
| vtShown | 9663 | 4 | — | 0130-next-steps-and-details-1.js |
| vtValue | 9667 | 18 | — | 0130-next-steps-and-details-1.js |
| openValueTable | 9685 | 109 | — | 0130-next-steps-and-details-1.js |
| detailRows | 9803 | 41 | — | 0130-next-steps-and-details-1.js |
| openWhole | 9851 | 191 | wvCancel | 0130-next-steps-and-details-1.js |
| openDetails | 10042 | 61 | sheetResolve | 0130-next-steps-and-details-1.js |
| detailGraph | 10104 | 34 | — | 0130-next-steps-and-details-1.js |
| unitRows | 10139 | 21 | — | 0130-next-steps-and-details-1.js |
| rowActions | 10160 | 7 | — | 0130-next-steps-and-details-1.js |
| stepRaw | 11274 | 13 | — | 0140-next-steps-and-details-2.js |
| stepFits | 11288 | 2 | — | 0140-next-steps-and-details-2.js |
| factoredAnswer | 11291 | 1 | — | 0140-next-steps-and-details-2.js |
| stepCommand | 11297 | 1 | — | 0140-next-steps-and-details-2.js |
| stepJob | 11298 | 16 | — | 0140-next-steps-and-details-2.js |
| STEP_OPTS | 11315 | 1 | — | 0140-next-steps-and-details-2.js |
| stepKeepOpts | 11319 | 1 | — | 0140-next-steps-and-details-2.js |
| stepNum | 11320 | 12 | — | 0140-next-steps-and-details-2.js |
| stepValues | 11332 | 8 | — | 0140-next-steps-and-details-2.js |
| stepCheck | 11342 | 60 | — | 0140-next-steps-and-details-2.js |
| stepCheck2 | 11404 | 38 | — | 0140-next-steps-and-details-2.js |
| openSteps | 11444 | 132 | histPinned, sheetResolve | 0140-next-steps-and-details-2.js |
| historyChanged | 11577 | 7 | — | 0140-next-steps-and-details-2.js |

### a line of the history edited in place (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| showFromBand | 11619 | 7 | fromBand | 0150-a-line-of-the.js |
| hideFromBand | 11626 | 1 | fromBand | 0150-a-line-of-the.js |
| editFromBand | 11627 | 8 | — | 0150-a-line-of-the.js |
| angleIn | 11639 | 1 | — | 0150-a-line-of-the.js |
| ANGLE_NAME | 11640 | 1 | — | 0150-a-line-of-the.js |
| lineOpts | 11641 | 1 | — | 0150-a-line-of-the.js |
| angleNote | 11642 | 6 | — | 0150-a-line-of-the.js |
| startHistEdit | 11648 | 26 | histEdit | 0150-a-line-of-the.js |
| markEditing | 11674 | 1 | — | 0150-a-line-of-the.js |
| toolLinePassed | 11688 | 7 | — | 0150-a-line-of-the.js |
| addToolLine | 11695 | 16 | histPinned | 0150-a-line-of-the.js |
| syncLiveRow | 11711 | 62 | — | 0150-a-line-of-the.js |
| liveCell | 11780 | 41 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| fromCell | 11822 | 7 | — | 0150-a-line-of-the.js |
| caretX | 11831 | 1 | — | 0150-a-line-of-the.js |
| liveCaret | 11840 | 9 | — | 0150-a-line-of-the.js |
| liveCellOff | 11849 | 7 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| cellSpot | 11859 | 14 | — | 0150-a-line-of-the.js |
| caretKept | 11875 | 7 | — | 0150-a-line-of-the.js |
| caretDown | 11883 | 5 | — | 0150-a-line-of-the.js |
| revealCaret | 11889 | 16 | histPinned | 0150-a-line-of-the.js |
| queueLive | 11905 | 1 | liveQ | 0150-a-line-of-the.js |
| endHistEdit | 11910 | 11 | histEdit | 0150-a-line-of-the.js |
| defName | 11922 | 1 | — | 0150-a-line-of-the.js |
| escRe | 11923 | 1 | — | 0150-a-line-of-the.js |
| ansUses | 11925 | 1 | — | 0150-a-line-of-the.js |
| keptUses | 11928 | 1 | — | 0150-a-line-of-the.js |
| askUsesOf | 11934 | 9 | — | 0150-a-line-of-the.js |
| mayHide | 11947 | 1 | — | 0150-a-line-of-the.js |
| fillUses | 11948 | 1 | — | 0150-a-line-of-the.js |
| usesNow | 11950 | 6 | — | 0150-a-line-of-the.js |
| noAnsYet | 11957 | 4 | — | 0150-a-line-of-the.js |
| ansGone | 11978 | 10 | — | 0150-a-line-of-the.js |
| ansIdx | 11989 | 1 | — | 0150-a-line-of-the.js |
| editRefs | 12000 | 17 | — | 0150-a-line-of-the.js |
| ownAns | 12021 | 9 | — | 0150-a-line-of-the.js |
| heldFor | 12031 | 6 | — | 0150-a-line-of-the.js |
| memValue | 12041 | 6 | — | 0150-a-line-of-the.js |
| memPut | 12048 | 1 | — | 0150-a-line-of-the.js |
| snapEntry | 12056 | 1 | — | 0150-a-line-of-the.js |
| putEntry | 12057 | 1 | — | 0150-a-line-of-the.js |
| usedBelow | 12106 | 1 | — | 0150-a-line-of-the.js |
| recalcLine | 12110 | 10 | — | 0150-a-line-of-the.js |
| recalcNamed | 12120 | 44 | — | 0150-a-line-of-the.js |
| hasHistoryRoom | 12169 | 14 | — | 0150-a-line-of-the.js |
| defAbove | 12187 | 1 | — | 0150-a-line-of-the.js |
| usedNames | 12188 | 1 | — | 0150-a-line-of-the.js |
| namesOf | 12189 | 1 | — | 0150-a-line-of-the.js |
| isFunction | 12190 | 1 | — | 0150-a-line-of-the.js |
| usedInDef | 12193 | 4 | — | 0150-a-line-of-the.js |
| namesAt | 12198 | 6 | — | 0150-a-line-of-the.js |
| namesPast | 12205 | 1 | — | 0150-a-line-of-the.js |
| giveLine | 12208 | 13 | — | 0150-a-line-of-the.js |
| giveNames | 12221 | 1 | — | 0150-a-line-of-the.js |
| namesBack | 12223 | 7 | — | 0150-a-line-of-the.js |
| editDependents | 12234 | 8 | — | 0150-a-line-of-the.js |
| dependentsOf | 12242 | 25 | — | 0150-a-line-of-the.js |
| isAnsNow | 12270 | 1 | — | 0150-a-line-of-the.js |
| engineAsHistory | 12272 | 14 | — | 0150-a-line-of-the.js |
| redrawEntries | 12286 | 12 | — | 0150-a-line-of-the.js |
| revealHistLine | 12302 | 33 | histPinned, histReveal | 0150-a-line-of-the.js |
| flashLines | 12336 | 11 | — | 0150-a-line-of-the.js |
| madeOf | 12350 | 6 | — | 0150-a-line-of-the.js |
| oneNumber | 12357 | 1 | — | 0150-a-line-of-the.js |
| readingNote | 12358 | 7 | — | 0150-a-line-of-the.js |
| heldHistEdit | 12370 | 5 | — | 0150-a-line-of-the.js |
| applyHistEdit | 12375 | 161 | histEdit | 0150-a-line-of-the.js |
| tapButton | 12537 | 6 | — | 0150-a-line-of-the.js |
| sheet | 12547 | 18 | sheetResolve | 0150-a-line-of-the.js |
| closeSheet | 12565 | 9 | sheetResolve | 0150-a-line-of-the.js |
| confirmSheet | 12574 | 3 | — | 0150-a-line-of-the.js |
| MOVED | 12595 | 6 | — | 0150-a-line-of-the.js |
| buildDrawer | 12601 | 21 | — | 0150-a-line-of-the.js |
| openDrawer | 12622 | 6 | — | 0150-a-line-of-the.js |
| closeDrawer | 12628 | 8 | — | 0150-a-line-of-the.js |
| historyActions | 12638 | 12 | — | 0150-a-line-of-the.js |
| menuAction | 12653 | 24 | — | 0150-a-line-of-the.js |
| emptyHistoryToast | 12685 | 5 | — | 0150-a-line-of-the.js |
| clearAllHistory | 12690 | 38 | clearUndo, histNo | 0150-a-line-of-the.js |
| remapRefsOutside | 12729 | 15 | undoText | 0150-a-line-of-the.js |
| sheetName | 12759 | 4 | — | 0150-a-line-of-the.js |
| layers | 12763 | 17 | — | 0150-a-line-of-the.js |
| panel | 12782 | 39 | — | 0150-a-line-of-the.js |
| pinAnswer | 12827 | 72 | — | 0150-a-line-of-the.js |
| fitTitle | 12902 | 7 | — | 0150-a-line-of-the.js |
| closePanel | 12910 | 13 | — | 0150-a-line-of-the.js |
| recalcWithDigits | 12927 | 50 | — | 0150-a-line-of-the.js |
| openRates | 12978 | 27 | ratesTime | 0150-a-line-of-the.js |
| promptSheet | 13008 | 20 | sheetResolve | 0150-a-line-of-the.js |

### examples

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| takeNextOpts | 13035 | 1 | nextOpts | 0160-examples.js |
| STARTERS | 13040 | 14 | — | 0160-examples.js |
| runStarter | 13054 | 6 | nextOpts | 0160-examples.js |
| inRadians | 13064 | 1 | — | 0160-examples.js |
| useExample | 13206 | 4 | — | 0160-examples.js |
| openExamples | 13210 | 31 | — | 0160-examples.js |

### catalogs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| loadCatalog | 13246 | 8 | — | 0170-catalogs.js |
| readCatalog | 13261 | 33 | — | 0170-catalogs.js |
| addPrefixed | 13327 | 8 | — | 0170-catalogs.js |
| addCurrencies | 13335 | 7 | — | 0170-catalogs.js |
| catName | 13383 | 1 | — | 0170-catalogs.js |
| openCatalog | 13553 | 67 | — | 0170-catalogs.js |
| localName | 13625 | 8 | — | 0170-catalogs.js |
| catalogRow | 13633 | 39 | — | 0170-catalogs.js |
| syntaxArgs | 13673 | 6 | — | 0170-catalogs.js |
| argSep | 13681 | 1 | — | 0170-catalogs.js |
| syntaxText | 13682 | 9 | — | 0170-catalogs.js |
| functionTemplate | 13693 | 4 | — | 0170-catalogs.js |
| useItem | 13697 | 5 | — | 0170-catalogs.js |
| unitText | 13740 | 5 | — | 0170-catalogs.js |
| loadSugData | 13745 | 7 | sugLoading | 0170-catalogs.js |
| buildSugData | 13752 | 26 | sugData | 0170-catalogs.js |
| sugContext | 13780 | 16 | — | 0170-catalogs.js |
| lookupUnit | 13796 | 15 | — | 0170-catalogs.js |
| unitsIn | 13813 | 14 | — | 0170-catalogs.js |
| unitNote | 13827 | 1 | — | 0170-catalogs.js |
| conversionChips | 13867 | 13 | — | 0170-catalogs.js |
| nameChips | 13882 | 40 | — | 0170-catalogs.js |
| unitCategory | 13923 | 4 | — | 0170-catalogs.js |
| showSuggest | 13927 | 11 | — | 0170-catalogs.js |
| applySuggest | 13939 | 22 | — | 0170-catalogs.js |
| ARG_WORDS | 13966 | 40 | — | 0170-catalogs.js |
| ARG_FUNCS | 14008 | 62 | — | 0170-catalogs.js |
| argContext | 14076 | 18 | — | 0170-catalogs.js |
| updateArgHint | 14094 | 32 | ahHidden, ahOpen | 0170-catalogs.js |
| updateSuggest | 14131 | 16 | — | 0170-catalogs.js |

### plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| kindName | 14163 | 1 | — | 0180-plot.js |
| topParts | 14165 | 12 | — | 0180-plot.js |
| topEquals | 14178 | 9 | — | 0180-plot.js |
| polarText | 14188 | 1 | — | 0180-plot.js |
| lineItems | 14190 | 28 | — | 0180-plot.js |
| equal2dKey | 14222 | 1 | — | 0180-plot.js |
| equal2dFor | 14223 | 9 | — | 0180-plot.js |
| plotItems | 14232 | 7 | — | 0180-plot.js |
| itemDefines | 14242 | 1 | — | 0180-plot.js |
| boxKind | 14257 | 1 | — | 0180-plot.js |
| tRange | 14259 | 1 | — | 0180-plot.js |
| sampleCurve | 14261 | 28 | — | 0180-plot.js |
| marchCells | 14291 | 48 | — | 0180-plot.js |
| gridAxis | 14339 | 1 | — | 0180-plot.js |
| computeImplicit | 14341 | 50 | — | 0180-plot.js |
| implicitWindow | 14392 | 8 | — | 0180-plot.js |
| shownExpr | 14403 | 1 | — | 0180-plot.js |

### sliders (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| slIsLetter | 14415 | 1 | — | 0190-sliders.js |
| fkLetters | 14418 | 4 | — | 0190-sliders.js |
| sliderLetters | 14422 | 10 | — | 0190-sliders.js |
| withSliders | 14433 | 4 | — | 0190-sliders.js |
| sliderOf | 14440 | 9 | — | 0190-sliders.js |
| sliderSet | 14449 | 5 | — | 0190-sliders.js |
| sliderValues | 14454 | 5 | — | 0190-sliders.js |
| sliderShown | 14459 | 1 | — | 0190-sliders.js |
| sliderBox | 14462 | 127 | sheetResolve | 0190-sliders.js |
| sliderRedraw2d | 14590 | 22 | — | 0190-sliders.js |
| sliderGif | 14614 | 39 | — | 0190-sliders.js |
| frameWithBand | 14654 | 12 | — | 0190-sliders.js |
| closedCurve | 14668 | 6 | — | 0190-sliders.js |
| selfCrossings | 14680 | 35 | — | 0190-sliders.js |
| crossesItself | 14715 | 40 | — | 0190-sliders.js |
| polarCover | 14764 | 42 | — | 0190-sliders.js |
| overlapShare | 14806 | 38 | — | 0190-sliders.js |
| polarAreaParts | 14846 | 31 | — | 0190-sliders.js |
| curvesBoxOf | 14877 | 1 | — | 0190-sliders.js |
| curveValue | 14878 | 21 | — | 0190-sliders.js |
| curveToolsChanged | 14899 | 23 | — | 0190-sliders.js |
| computeCurves | 14922 | 12 | — | 0190-sliders.js |
| curvesBox | 14935 | 8 | — | 0190-sliders.js |
| drawCurves | 14943 | 19 | — | 0190-sliders.js |
| nearestCurvePoint | 14963 | 10 | — | 0190-sliders.js |
| openPlot | 14973 | 213 | — | 0190-sliders.js |
| openPlotWith | 15194 | 30 | — | 0190-sliders.js |
| askEngine | 15229 | 4 | — | 0190-sliders.js |
| askNumber | 15238 | 4 | — | 0190-sliders.js |
| askText | 15244 | 1 | — | 0190-sliders.js |
| withoutC | 15248 | 8 | — | 0190-sliders.js |
| applyPending | 15257 | 45 | — | 0190-sliders.js |
| compute | 15302 | 98 | — | 0190-sliders.js |
| autoView | 15400 | 50 | — | 0190-sliders.js |
| ctlRoom | 15451 | 4 | — | 0190-sliders.js |
| withoutRoom | 15456 | 5 | — | 0190-sliders.js |
| gifRoom | 15462 | 5 | — | 0190-sliders.js |
| niceStep | 15467 | 6 | — | 0190-sliders.js |
| fmt | 15474 | 7 | — | 0190-sliders.js |
| gridValues | 15483 | 8 | — | 0190-sliders.js |
| viewOk | 15492 | 4 | — | 0190-sliders.js |
| draw | 15496 | 108 | — | 0190-sliders.js |
| drawAreaEdges | 15607 | 27 | — | 0190-sliders.js |
| shortValue | 15636 | 10 | — | 0190-sliders.js |
| zoom | 15646 | 11 | — | 0190-sliders.js |
| setupPlotGestures | 15677 | 134 | — | 0190-sliders.js |
| showPoint | 15811 | 22 | — | 0190-sliders.js |
| setItems | 15834 | 29 | — | 0190-sliders.js |

### calculus in the 2D graph

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildCalc2d | 15866 | 45 | — | 0200-calculus-in-the-2d.js |
| measRound | 15914 | 1 | — | 0200-calculus-in-the-2d.js |
| measShow | 15915 | 4 | — | 0200-calculus-in-the-2d.js |
| measAnswer | 15920 | 13 | — | 0200-calculus-in-the-2d.js |
| measBegin | 15936 | 4 | — | 0200-calculus-in-the-2d.js |
| measSeen | 15940 | 1 | — | 0200-calculus-in-the-2d.js |
| buildMeasure2d | 15941 | 14 | — | 0200-calculus-in-the-2d.js |
| measTap | 15956 | 29 | — | 0200-calculus-in-the-2d.js |
| calcFunctionsChanged | 15985 | 10 | — | 0200-calculus-in-the-2d.js |
| drawTangent | 15999 | 21 | — | 0200-calculus-in-the-2d.js |
| markFeatures | 16024 | 52 | — | 0200-calculus-in-the-2d.js |

### integrals for lengths, areas, volumes and surfaces (exact or numeric)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| iOpts | 16086 | 1 | — | 0210-integrals-for-lengths-areas.js |
| sampleOpts | 16091 | 1 | — | 0210-integrals-for-lengths-areas.js |
| fullTurn | 16092 | 1 | — | 0210-integrals-for-lengths-areas.js |
| subXY | 16094 | 1 | — | 0210-integrals-for-lengths-areas.js |
| absBars | 16098 | 10 | — | 0210-integrals-for-lengths-areas.js |
| arcText | 16110 | 13 | — | 0210-integrals-for-lengths-areas.js |
| symText | 16124 | 5 | — | 0210-integrals-for-lengths-areas.js |
| surfaceText | 16130 | 4 | — | 0210-integrals-for-lengths-areas.js |
| exactIntegral | 16139 | 24 | — | 0210-integrals-for-lengths-areas.js |
| sumVector | 16165 | 11 | — | 0210-integrals-for-lengths-areas.js |
| tsIntegral | 16183 | 22 | — | 0210-integrals-for-lengths-areas.js |
| halved | 16207 | 10 | — | 0210-integrals-for-lengths-areas.js |
| tsResult | 16219 | 8 | — | 0210-integrals-for-lengths-areas.js |
| trustedDigits | 16228 | 1 | — | 0210-integrals-for-lengths-areas.js |
| nothing | 16231 | 1 | — | 0210-integrals-for-lengths-areas.js |
| trusted | 16233 | 1 | — | 0210-integrals-for-lengths-areas.js |
| gkParts | 16241 | 14 | — | 0210-integrals-for-lengths-areas.js |
| tsAnnulus | 16261 | 22 | — | 0210-integrals-for-lengths-areas.js |
| simpsonTurn | 16284 | 8 | — | 0210-integrals-for-lengths-areas.js |
| tsDisk | 16292 | 1 | — | 0210-integrals-for-lengths-areas.js |
| roundIntegrand | 16294 | 11 | — | 0210-integrals-for-lengths-areas.js |
| simpsonRect | 16308 | 26 | — | 0210-integrals-for-lengths-areas.js |
| fmtV | 16334 | 1 | — | 0210-integrals-for-lengths-areas.js |
| bestValue | 16336 | 5 | — | 0210-integrals-for-lengths-areas.js |
| sumValues | 16342 | 15 | — | 0210-integrals-for-lengths-areas.js |
| valueShown | 16364 | 1 | — | 0210-integrals-for-lengths-areas.js |
| exactForm | 16366 | 7 | — | 0210-integrals-for-lengths-areas.js |

### only where the functions have real values (1.9.3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| simpleIn | 16386 | 22 | — | 0220-only-where-the-functions.js |
| realSamples | 16409 | 5 | — | 0220-only-where-the-functions.js |
| nonRealAt | 16415 | 5 | — | 0220-only-where-the-functions.js |
| realEdge | 16422 | 19 | — | 0220-only-where-the-functions.js |
| realIntervals | 16444 | 30 | — | 0220-only-where-the-functions.js |
| fineSamples | 16475 | 4 | — | 0220-only-where-the-functions.js |
| endSamples | 16481 | 6 | — | 0220-only-where-the-functions.js |
| breakIn | 16491 | 31 | — | 0220-only-where-the-functions.js |
| breaksOf | 16523 | 19 | — | 0220-only-where-the-functions.js |
| valuesAt | 16543 | 1 | — | 0220-only-where-the-functions.js |
| smoothAt | 16545 | 9 | — | 0220-only-where-the-functions.js |
| cornerIn | 16555 | 16 | — | 0220-only-where-the-functions.js |
| topIn | 16573 | 7 | — | 0220-only-where-the-functions.js |
| partsAt | 16581 | 5 | — | 0220-only-where-the-functions.js |
| zerosTouched | 16588 | 14 | — | 0220-only-where-the-functions.js |
| intersectParts | 16605 | 8 | — | 0220-only-where-the-functions.js |
| realParts | 16617 | 13 | — | 0220-only-where-the-functions.js |
| numberPartVec | 16630 | 1 | — | 0220-only-where-the-functions.js |
| limitNums | 16632 | 4 | — | 0220-only-where-the-functions.js |
| rangeNums | 16637 | 5 | — | 0220-only-where-the-functions.js |
| partsText | 16643 | 1 | — | 0220-only-where-the-functions.js |
| realNote | 16644 | 2 | — | 0220-only-where-the-functions.js |
| noRealText | 16646 | 1 | — | 0220-only-where-the-functions.js |
| infiniteText | 16647 | 1 | — | 0220-only-where-the-functions.js |
| symInfo | 16654 | 8 | — | 0220-only-where-the-functions.js |
| curveRange | 16664 | 6 | — | 0220-only-where-the-functions.js |
| curveOwn | 16672 | 51 | — | 0220-only-where-the-functions.js |
| cuspsOf | 16724 | 19 | — | 0220-only-where-the-functions.js |
| arcByValues | 16745 | 4 | — | 0220-only-where-the-functions.js |
| roughly | 16750 | 7 | — | 0220-only-where-the-functions.js |
| integralInPieces | 16758 | 12 | — | 0220-only-where-the-functions.js |
| curveLength | 16773 | 29 | — | 0220-only-where-the-functions.js |
| computeLength | 16805 | 63 | — | 0220-only-where-the-functions.js |

### area (2D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildArea2d | 16874 | 65 | — | 0230-area.js |
| syncAreaBox | 16940 | 8 | — | 0230-area.js |
| setAreaOpen | 16950 | 11 | — | 0230-area.js |
| revToggled | 16963 | 11 | — | 0230-area.js |
| revFailed | 16982 | 6 | — | 0230-area.js |
| revLit | 16988 | 1 | — | 0230-area.js |
| revTo3d | 16989 | 25 | — | 0230-area.js |
| revHint | 17016 | 13 | — | 0230-area.js |
| revReady | 17031 | 7 | — | 0230-area.js |
| buildShapes | 17042 | 27 | — | 0230-area.js |
| buildShapes2d | 17069 | 1 | — | 0230-area.js |
| drawShape2d | 17072 | 11 | — | 0230-area.js |
| areaFunctionsChanged | 17084 | 23 | — | 0230-area.js |
| areaG | 17107 | 1 | — | 0230-area.js |
| areaTyped | 17111 | 1 | — | 0230-area.js |
| areaPairChanged | 17112 | 69 | — | 0230-area.js |
| areaEdgeMoved | 17184 | 16 | — | 0230-area.js |
| findCrossings | 17204 | 44 | — | 0230-area.js |
| crossingsOver | 17251 | 12 | — | 0230-area.js |
| short | 17264 | 1 | — | 0230-area.js |
| splitRoots | 17266 | 8 | — | 0230-area.js |
| computeArea | 17277 | 12 | — | 0230-area.js |
| areaNotDrawn | 17290 | 10 | — | 0230-area.js |
| areaKey | 17301 | 4 | — | 0230-area.js |
| showAreaMode | 17305 | 7 | — | 0230-area.js |
| setAreaMode | 17312 | 11 | — | 0230-area.js |
| revealArea | 17324 | 9 | — | 0230-area.js |
| computeAreaOnly | 17334 | 95 | — | 0230-area.js |
| seriesY | 17431 | 11 | — | 0230-area.js |
| drawArea | 17442 | 88 | — | 0230-area.js |
| fmtK | 17531 | 5 | — | 0230-area.js |
| revState | 17537 | 4 | — | 0230-area.js |
| revUndoable | 17541 | 12 | — | 0230-area.js |
| revRestore | 17553 | 7 | — | 0230-area.js |
| revOpen | 17561 | 1 | — | 0230-area.js |

### solids of revolution (2D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| revParen | 17580 | 1 | — | 0240-solids-of-revolution.js |
| revMinus | 17581 | 1 | — | 0240-solids-of-revolution.js |
| revPretty | 17583 | 1 | — | 0240-solids-of-revolution.js |
| revArc | 17588 | 11 | — | 0240-solids-of-revolution.js |
| revAt | 17600 | 1 | — | 0240-solids-of-revolution.js |
| revInside | 17603 | 11 | — | 0240-solids-of-revolution.js |
| revSolve | 17616 | 11 | — | 0240-solids-of-revolution.js |
| revCuts | 17631 | 48 | — | 0240-solids-of-revolution.js |
| revSamplesOf | 17680 | 6 | — | 0240-solids-of-revolution.js |
| revPieces | 17687 | 5 | — | 0240-solids-of-revolution.js |
| poleEndless | 17694 | 8 | — | 0240-solids-of-revolution.js |
| revIntegral | 17705 | 21 | — | 0240-solids-of-revolution.js |
| areaByPieces | 17728 | 20 | — | 0240-solids-of-revolution.js |
| areaAgrees | 17749 | 12 | — | 0240-solids-of-revolution.js |
| revConst | 17763 | 5 | — | 0240-solids-of-revolution.js |
| revSolid | 17773 | 3 | — | 0240-solids-of-revolution.js |
| revWashers | 17777 | 54 | — | 0240-solids-of-revolution.js |
| pieceCuts | 17832 | 1 | — | 0240-solids-of-revolution.js |
| revShells | 17834 | 145 | — | 0240-solids-of-revolution.js |
| revSymmetric | 17980 | 13 | — | 0240-solids-of-revolution.js |
| computeSections | 18007 | 88 | — | 0240-solids-of-revolution.js |
| buildRevolution | 18098 | 143 | — | 0240-solids-of-revolution.js |
| revPappus | 18244 | 30 | — | 0240-solids-of-revolution.js |
| revRow | 18276 | 11 | — | 0240-solids-of-revolution.js |
| revShow | 18289 | 4 | — | 0240-solids-of-revolution.js |
| revCurves | 18305 | 1 | — | 0240-solids-of-revolution.js |
| canTurn | 18306 | 1 | — | 0240-solids-of-revolution.js |
| noFnReason | 18308 | 11 | — | 0240-solids-of-revolution.js |
| syncCurveMode | 18320 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidExprs | 18333 | 6 | — | 0240-solids-of-revolution.js |
| radValue | 18340 | 4 | — | 0240-solids-of-revolution.js |
| radText | 18344 | 5 | — | 0240-solids-of-revolution.js |
| curveSolidShape | 18355 | 204 | — | 0240-solids-of-revolution.js |
| curveEnd | 18561 | 16 | — | 0240-solids-of-revolution.js |
| computeCurveSolid | 18578 | 163 | iRad | 0240-solids-of-revolution.js |
| curveSurfRows | 18744 | 18 | — | 0240-solids-of-revolution.js |
| noSurfText | 18762 | 1 | — | 0240-solids-of-revolution.js |
| halfAngleSpeed | 18765 | 22 | — | 0240-solids-of-revolution.js |
| halfAnglePieces | 18789 | 18 | — | 0240-solids-of-revolution.js |
| curveSpeed | 18809 | 5 | — | 0240-solids-of-revolution.js |
| drawCurveSolid | 18816 | 23 | — | 0240-solids-of-revolution.js |
| curveSolid3d | 18841 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidModel | 18854 | 64 | — | 0240-solids-of-revolution.js |
| computeRevolution | 18920 | 111 | — | 0240-solids-of-revolution.js |
| drawRevAxis | 19033 | 28 | — | 0240-solids-of-revolution.js |

### partial derivatives (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| partialOf | 19068 | 13 | — | 0250-partial-derivatives.js |
| buildPartial3d | 19081 | 30 | — | 0250-partial-derivatives.js |
| partialSurfacesChanged | 19111 | 8 | — | 0250-partial-derivatives.js |

### volume (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SHAPES3D | 19133 | 1 | — | 0260-volume.js |
| shapeTo3d | 19135 | 7 | — | 0260-volume.js |
| buildVolume3d | 19142 | 146 | — | 0260-volume.js |
| volumeAuto | 19290 | 10 | — | 0260-volume.js |
| volumeAndSurface | 19302 | 7 | — | 0260-volume.js |
| drawSphere | 19311 | 26 | — | 0260-volume.js |
| clearVolume | 19338 | 8 | — | 0260-volume.js |
| setVolumeShade | 19348 | 15 | — | 0260-volume.js |
| solidNow | 19371 | 7 | — | 0260-volume.js |
| showSolidValues | 19378 | 17 | — | 0260-volume.js |
| solidRefresh | 19396 | 4 | — | 0260-volume.js |
| closeVolumeBox | 19401 | 6 | — | 0260-volume.js |
| volumeSurfacesChanged | 19408 | 30 | — | 0260-volume.js |
| volumeSetup | 19439 | 10 | — | 0260-volume.js |
| realRegion | 19459 | 10 | — | 0260-volume.js |
| findRealRegion | 19469 | 58 | — | 0260-volume.js |
| signChanges | 19528 | 9 | — | 0260-volume.js |
| polar | 19537 | 1 | — | 0260-volume.js |
| regionExpr | 19540 | 6 | — | 0260-volume.js |
| regionNumeric | 19548 | 10 | — | 0260-volume.js |
| regionDigits | 19559 | 1 | — | 0260-volume.js |
| regionExact | 19565 | 1 | — | 0260-volume.js |
| regionIntegral | 19568 | 8 | — | 0260-volume.js |
| aboutValue | 19577 | 1 | — | 0260-volume.js |
| computeVolume | 19580 | 32 | — | 0260-volume.js |
| encOffer | 19615 | 9 | — | 0260-volume.js |
| computeSurface | 19626 | 71 | — | 0260-volume.js |
| encD | 19720 | 1 | — | 0260-volume.js |
| encGrid | 19722 | 5 | — | 0260-volume.js |
| encParts | 19728 | 22 | — | 0260-volume.js |
| encEdge | 19752 | 14 | — | 0260-volume.js |
| nearSimples | 19767 | 12 | — | 0260-volume.js |
| nearSimple | 19779 | 1 | — | 0260-volume.js |
| shiftSq | 19781 | 1 | — | 0260-volume.js |
| encValues | 19783 | 1 | — | 0260-volume.js |
| encRound | 19785 | 39 | — | 0260-volume.js |
| encRect | 19826 | 33 | — | 0260-volume.js |
| encSum | 19861 | 28 | — | 0260-volume.js |
| encNumeric | 19891 | 6 | — | 0260-volume.js |
| encText | 19898 | 12 | — | 0260-volume.js |
| encExpr | 19912 | 13 | — | 0260-volume.js |
| encIntegral | 19927 | 20 | — | 0260-volume.js |
| encRegion | 19950 | 34 | — | 0260-volume.js |
| computeEnclosed | 19985 | 73 | — | 0260-volume.js |

### regions given by formulas (3D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| AND_WORD | 20075 | 1 | — | 0270-regions-given-by-formulas.js |
| CUS_DEF | 20076 | 2 | — | 0270-regions-given-by-formulas.js |
| splitAtE | 20089 | 10 | — | 0270-regions-given-by-formulas.js |
| parseIneqs | 20101 | 20 | — | 0270-regions-given-by-formulas.js |
| cusP | 20122 | 1 | — | 0270-regions-given-by-formulas.js |
| customRegion | 20124 | 98 | — | 0270-regions-given-by-formulas.js |
| ineqPieces | 20224 | 70 | — | 0270-regions-given-by-formulas.js |
| tsGrid | 20297 | 17 | — | 0270-regions-given-by-formulas.js |
| TS_T | 20314 | 1 | — | 0270-regions-given-by-formulas.js |
| TS_W | 20314 | 1 | — | 0270-regions-given-by-formulas.js |
| pieceExpr | 20316 | 7 | — | 0270-regions-given-by-formulas.js |
| pieceGrid | 20324 | 14 | — | 0270-regions-given-by-formulas.js |
| pieceText | 20339 | 7 | — | 0270-regions-given-by-formulas.js |
| cusBest | 20347 | 4 | — | 0270-regions-given-by-formulas.js |
| cusIntegral | 20353 | 33 | — | 0270-regions-given-by-formulas.js |
| cusGridIntegral | 20388 | 9 | — | 0270-regions-given-by-formulas.js |
| cusShade | 20398 | 11 | — | 0270-regions-given-by-formulas.js |
| computeCustom | 20410 | 80 | — | 0270-regions-given-by-formulas.js |
| encFits | 20494 | 1 | — | 0270-regions-given-by-formulas.js |
| plotExprs | 20500 | 8 | — | 0270-regions-given-by-formulas.js |
| plotNote | 20509 | 12 | — | 0270-regions-given-by-formulas.js |

### samples for the graphs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| sampleExprs | 20588 | 1 | — | 0280-samples-for-the-graphs.js |
| thumbContext | 20590 | 8 | — | 0280-samples-for-the-graphs.js |
| thumbCurve | 20599 | 25 | — | 0280-samples-for-the-graphs.js |
| thumb2d | 20624 | 29 | — | 0280-samples-for-the-graphs.js |
| thumb3d | 20655 | 65 | — | 0280-samples-for-the-graphs.js |
| buildSamples | 20721 | 17 | — | 0280-samples-for-the-graphs.js |
| seeGraphFrom | 20741 | 13 | — | 0280-samples-for-the-graphs.js |
| drawSample2d | 20754 | 4 | — | 0280-samples-for-the-graphs.js |
| lnum | 20765 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonDot | 20766 | 6 | — | 0280-samples-for-the-graphs.js |
| fact | 20772 | 1 | — | 0280-samples-for-the-graphs.js |
| lifeNum | 20830 | 1 | — | 0280-samples-for-the-graphs.js |
| bigCash | 20831 | 1 | — | 0280-samples-for-the-graphs.js |
| smallCash | 20831 | 1 | — | 0280-samples-for-the-graphs.js |
| saved | 20832 | 1 | — | 0280-samples-for-the-graphs.js |
| monthly | 20833 | 1 | — | 0280-samples-for-the-graphs.js |
| braked | 20834 | 1 | — | 0280-samples-for-the-graphs.js |
| dayHours | 20835 | 1 | — | 0280-samples-for-the-graphs.js |
| graphCards | 20872 | 13 | — | 0280-samples-for-the-graphs.js |
| lessonKey | 20886 | 1 | — | 0280-samples-for-the-graphs.js |
| drawLesson2d | 20887 | 5 | — | 0280-samples-for-the-graphs.js |
| lessonUpdate | 20893 | 23 | — | 0280-samples-for-the-graphs.js |
| lessonKeep | 20917 | 9 | — | 0280-samples-for-the-graphs.js |
| drawSample3d | 20926 | 22 | — | 0280-samples-for-the-graphs.js |

### 3D plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| VIEWS3D | 20961 | 6 | — | 0290-3d-plot-1.js |
| resetView3d | 20968 | 1 | — | 0290-3d-plot-1.js |
| endTurn3d | 20971 | 6 | — | 0290-3d-plot-1.js |
| setView3d | 20978 | 17 | — | 0290-3d-plot-1.js |
| closeViewMenu3d | 20996 | 4 | — | 0290-3d-plot-1.js |
| toggleViewMenu3d | 21003 | 18 | — | 0290-3d-plot-1.js |
| keptLines | 21031 | 6 | — | 0290-3d-plot-1.js |
| hexRgb | 21037 | 1 | — | 0290-3d-plot-1.js |
| build3d | 21038 | 189 | — | 0290-3d-plot-1.js |
| zRange3d | 21228 | 11 | — | 0290-3d-plot-1.js |
| openPlot3dWith | 21241 | 49 | — | 0290-3d-plot-1.js |
| endRev3d | 21291 | 6 | — | 0290-3d-plot-1.js |
| showBack3d | 21299 | 9 | — | 0290-3d-plot-1.js |
| openSolid3d | 21315 | 32 | — | 0290-3d-plot-1.js |
| showModel3d | 21349 | 16 | — | 0290-3d-plot-1.js |
| realHost | 21367 | 1 | — | 0290-3d-plot-1.js |
| syncRealRow | 21368 | 5 | — | 0290-3d-plot-1.js |
| loadReal | 21375 | 4 | — | 0290-3d-plot-1.js |
| realMesh | 21381 | 11 | — | 0290-3d-plot-1.js |
| realTexts | 21393 | 5 | — | 0290-3d-plot-1.js |
| openReal | 21398 | 11 | — | 0290-3d-plot-1.js |
| realArrived | 21413 | 18 | realLast | 0290-3d-plot-1.js |
| syncSecRow | 21432 | 16 | — | 0290-3d-plot-1.js |
| syncSeeRow | 21453 | 47 | — | 0290-3d-plot-1.js |
| seeSomething | 21503 | 10 | — | 0290-3d-plot-1.js |
| labText | 21514 | 1 | — | 0290-3d-plot-1.js |
| levelStep | 21517 | 1 | — | 0290-3d-plot-1.js |
| syncLevelRow | 21518 | 9 | — | 0290-3d-plot-1.js |
| setLevel3d | 21529 | 13 | — | 0290-3d-plot-1.js |
| modelValuesChanged | 21544 | 4 | — | 0290-3d-plot-1.js |
| startFill | 21549 | 17 | — | 0290-3d-plot-1.js |
| endModel3d | 21568 | 13 | — | 0290-3d-plot-1.js |
| nearLevel3d | 21583 | 16 | — | 0290-3d-plot-1.js |
| DIG_KINDS | 21612 | 1 | — | 0290-3d-plot-1.js |
| DIG_DEF | 21614 | 1 | — | 0290-3d-plot-1.js |
| digEngineMax | 21616 | 1 | — | 0290-3d-plot-1.js |
| digits | 21618 | 9 | — | 0290-3d-plot-1.js |
| digitsGroupChanged | 21628 | 1 | — | 0290-3d-plot-1.js |
| digSpecPic | 21632 | 5 | — | 0290-3d-plot-1.js |
| digRound | 21639 | 29 | — | 0290-3d-plot-1.js |
| digText | 21669 | 8 | — | 0290-3d-plot-1.js |
| digPic | 21678 | 1 | — | 0290-3d-plot-1.js |
| geoKind | 21680 | 1 | — | 0290-3d-plot-1.js |
| csvNum | 21682 | 1 | — | 0290-3d-plot-1.js |
| digitsChanged | 21686 | 8 | — | 0290-3d-plot-1.js |
| digitsGroupRows | 21698 | 79 | — | 0290-3d-plot-1.js |
| points3dData | 21778 | 7 | — | 0290-3d-plot-1.js |
| sliderRedraw3d | 21787 | 15 | — | 0290-3d-plot-1.js |
| frame3d | 21803 | 7 | — | 0290-3d-plot-1.js |
| compute3d | 21810 | 170 | — | 0290-3d-plot-1.js |
| legend3d | 21983 | 22 | — | 0290-3d-plot-1.js |
| joinedSolid | 22010 | 25 | — | 0290-3d-plot-1.js |
| mirroredPairs | 22039 | 18 | — | 0290-3d-plot-1.js |
| meetMirrored | 22060 | 11 | — | 0290-3d-plot-1.js |
| withPairs | 22072 | 10 | — | 0290-3d-plot-1.js |
| solidColors | 22085 | 5 | — | 0290-3d-plot-1.js |
| refineClips | 22098 | 54 | — | 0290-3d-plot-1.js |
| batchOf | 22156 | 1 | — | 0290-3d-plot-1.js |
| rimJobs | 22159 | 12 | — | 0290-3d-plot-1.js |
| specRims | 22188 | 73 | — | 0290-3d-plot-1.js |
| guessRims | 22266 | 25 | — | 0290-3d-plot-1.js |
| refineRims | 22297 | 34 | — | 0290-3d-plot-1.js |
| refineMirrored | 22338 | 37 | — | 0290-3d-plot-1.js |
| keepEqual3d | 22383 | 4 | — | 0290-3d-plot-1.js |
| keepRims3d | 22390 | 6 | — | 0290-3d-plot-1.js |
| rimsKept | 22396 | 9 | — | 0290-3d-plot-1.js |
| setEqual3d | 22405 | 5 | — | 0290-3d-plot-1.js |
| equal3dNow | 22410 | 6 | — | 0290-3d-plot-1.js |
| clearMark3d | 22416 | 1 | — | 0290-3d-plot-1.js |
| zoom3d | 22417 | 1 | — | 0290-3d-plot-1.js |
| requestDraw3d | 22418 | 1 | — | 0290-3d-plot-1.js |
| cssRgb | 22422 | 1 | — | 0290-3d-plot-1.js |
| mixRgb | 22423 | 1 | — | 0290-3d-plot-1.js |
| hslRgb | 22424 | 4 | — | 0290-3d-plot-1.js |
| volumeColor | 22432 | 31 | — | 0300-3d-plot-2.js |
| triBuf | 22484 | 12 | — | 0300-3d-plot-2.js |
| lampMap | 22508 | 50 | — | 0300-3d-plot-2.js |
| lampLit | 22565 | 28 | — | 0300-3d-plot-2.js |
| boxBlur | 22595 | 16 | — | 0300-3d-plot-2.js |
| floorShadow | 22628 | 23 | — | 0300-3d-plot-2.js |
| lampInBox | 22652 | 4 | — | 0300-3d-plot-2.js |
| floorLayer | 22659 | 58 | — | 0300-3d-plot-2.js |
| smoothStep | 22718 | 1 | — | 0300-3d-plot-2.js |
| surfacePaint | 22725 | 177 | — | 0300-3d-plot-2.js |
| matLook | 22936 | 9 | — | 0300-3d-plot-2.js |
| gl3dGroups | 22955 | 41 | — | 0300-3d-plot-2.js |
| gl3dWanted | 22998 | 1 | — | 0300-3d-plot-2.js |
| devFlag | 23001 | 1 | — | 0300-3d-plot-2.js |
| gl3dReady | 23002 | 1 | — | 0300-3d-plot-2.js |
| gl3dHide | 23004 | 1 | — | 0300-3d-plot-2.js |
| techBadgeText | 23008 | 6 | — | 0300-3d-plot-2.js |
| techBadge3d | 23014 | 14 | — | 0300-3d-plot-2.js |
| gl3dInit | 23129 | 48 | — | 0300-3d-plot-2.js |
| gl3dPeelTargets | 23178 | 11 | — | 0300-3d-plot-2.js |
| gl3dPaint | 23198 | 133 | — | 0300-3d-plot-2.js |
| parabolaSlope | 23333 | 9 | — | 0300-3d-plot-2.js |
| gridNormals | 23346 | 41 | — | 0300-3d-plot-2.js |
| rimModel | 23403 | 101 | — | 0300-3d-plot-2.js |
| liquidMesh | 23524 | 161 | — | 0300-3d-plot-2.js |
| rasterTri | 23689 | 34 | — | 0300-3d-plot-2.js |
| liquidPaint | 23732 | 196 | EXPT | 0310-3d-plot-3.js |
| startGrow | 23933 | 21 | — | 0310-3d-plot-3.js |
| showAngle3d | 23954 | 1 | — | 0310-3d-plot-3.js |
| setAngle3d | 23956 | 8 | — | 0310-3d-plot-3.js |
| shadowCrossFade | 23967 | 13 | — | 0310-3d-plot-3.js |
| turnShadow | 23986 | 16 | — | 0310-3d-plot-3.js |
| newMesh | 24017 | 1 | — | 0310-3d-plot-3.js |
| pp | 24019 | 1 | — | 0310-3d-plot-3.js |
| lineSeg | 24022 | 5 | — | 0310-3d-plot-3.js |
| curveSeg | 24029 | 8 | — | 0310-3d-plot-3.js |
| arcSeg | 24039 | 5 | — | 0310-3d-plot-3.js |
| earClip | 24046 | 32 | — | 0310-3d-plot-3.js |
| revolve | 24084 | 39 | — | 0310-3d-plot-3.js |
| profileOutline | 24124 | 7 | — | 0310-3d-plot-3.js |
| scaleMesh | 24132 | 5 | — | 0310-3d-plot-3.js |
| extrude | 24139 | 30 | — | 0310-3d-plot-3.js |
| rgbCss | 24169 | 1 | — | 0310-3d-plot-3.js |
| modelColors | 24171 | 5 | — | 0310-3d-plot-3.js |
| headPts | 24178 | 5 | — | 0310-3d-plot-3.js |
| pfSimplify | 24195 | 14 | — | 0310-3d-plot-3.js |
| profileModel | 24209 | 67 | — | 0310-3d-plot-3.js |
| shapeModel | 24284 | 110 | — | 0310-3d-plot-3.js |
| tankModel | 24399 | 69 | — | 0310-3d-plot-3.js |
| standingLiquid | 24469 | 26 | — | 0310-3d-plot-3.js |
| lyingLiquid | 24498 | 50 | — | 0310-3d-plot-3.js |
| meshToTris | 24551 | 20 | — | 0310-3d-plot-3.js |
| glassPaint | 24576 | 58 | — | 0310-3d-plot-3.js |
| seamPath | 24635 | 9 | — | 0310-3d-plot-3.js |
| modelOverlay | 24647 | 251 | — | 0310-3d-plot-3.js |
| modelData | 24899 | 4 | — | 0310-3d-plot-3.js |
| draw3d | 24903 | 786 | — | 0320-3d-plot-4.js |
| buildMeasure3d | 25690 | 13 | — | 0320-3d-plot-4.js |
| measTap3d | 25703 | 21 | — | 0320-3d-plot-4.js |
| pick3d | 25724 | 25 | — | 0320-3d-plot-4.js |
| setup3dGestures | 25755 | 102 | — | 0320-3d-plot-4.js |

### shapes: area, length, volume

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| HEAD_TYPES | 25975 | 1 | — | 0330-shapes-area-length-volume.js |
| HEAD_MORE | 25976 | 1 | — | 0330-shapes-area-length-volume.js |
| headGeo | 25978 | 8 | — | 0330-shapes-area-length-volume.js |
| glPiece | 25987 | 1 | — | 0330-shapes-area-length-volume.js |
| glSum | 25988 | 1 | — | 0330-shapes-area-length-volume.js |
| circleSeg | 25990 | 1 | — | 0330-shapes-area-length-volume.js |
| headVolume | 25993 | 1 | — | 0330-shapes-area-length-volume.js |
| headStanding | 25994 | 6 | — | 0330-shapes-area-length-volume.js |
| headLying | 26000 | 10 | — | 0330-shapes-area-length-volume.js |
| headTank | 26011 | 1 | — | 0330-shapes-area-length-volume.js |
| headTankV | 26012 | 13 | — | 0330-shapes-area-length-volume.js |
| headTankTop | 26025 | 1 | — | 0330-shapes-area-length-volume.js |
| headSizes | 26058 | 14 | — | 0330-shapes-area-length-volume.js |
| headRow | 26072 | 19 | — | 0330-shapes-area-length-volume.js |
| tankHeadPic | 26092 | 19 | — | 0330-shapes-area-length-volume.js |
| tankPic | 26115 | 22 | — | 0330-shapes-area-length-volume.js |
| gaussLegendre | 26139 | 17 | — | 0330-shapes-area-length-volume.js |
| carlsonG | 26159 | 16 | — | 0330-shapes-area-length-volume.js |
| ellipsoidAreaNum | 26176 | 4 | — | 0330-shapes-area-length-volume.js |
| geoNumber | 26181 | 4 | — | 0330-shapes-area-length-volume.js |
| ellipsoidArea | 26187 | 12 | — | 0330-shapes-area-length-volume.js |
| ellipsePerimeterNum | 26201 | 1 | — | 0330-shapes-area-length-volume.js |
| thinEllipse | 26202 | 10 | — | 0330-shapes-area-length-volume.js |
| tankTop | 26219 | 1 | — | 0330-shapes-area-length-volume.js |
| geoValue | 26245 | 11 | — | 0330-shapes-area-length-volume.js |
| geoSizeProblem | 26259 | 23 | — | 0330-shapes-area-length-volume.js |
| geoProblem | 26283 | 10 | — | 0330-shapes-area-length-volume.js |
| geoLimits | 26296 | 24 | — | 0330-shapes-area-length-volume.js |
| openShapes | 26323 | 534 | — | 0330-shapes-area-length-volume.js |

### solid from a profile (1.12.0, D2; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| PF_EX | 26867 | 5 | — | 0340-solid-from-a-profile.js |
| PF_ROWS200 | 26873 | 1 | — | 0340-solid-from-a-profile.js |
| pfRises | 26877 | 1 | — | 0340-solid-from-a-profile.js |
| pfDec | 26878 | 1 | — | 0340-solid-from-a-profile.js |
| pfFrom | 26879 | 5 | — | 0340-solid-from-a-profile.js |
| pfPoints | 26885 | 18 | — | 0340-solid-from-a-profile.js |
| pfShape | 26904 | 57 | — | 0340-solid-from-a-profile.js |
| pfExact | 26962 | 2 | — | 0340-solid-from-a-profile.js |
| pfSurfaceExact | 26966 | 5 | — | 0340-solid-from-a-profile.js |
| pfDensityText | 26972 | 7 | — | 0340-solid-from-a-profile.js |
| pfDensity | 26980 | 13 | — | 0340-solid-from-a-profile.js |
| openProfileTool | 26993 | 202 | — | 0340-solid-from-a-profile.js |
| openStlSheet | 27198 | 50 | sheetResolve | 0340-solid-from-a-profile.js |

### sharing the graphs (1.12.0, D4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| shareApi | 27255 | 1 | — | 0350-sharing-the-graphs.js |
| legendWords | 27258 | 1 | — | 0350-sharing-the-graphs.js |
| shareMark | 27261 | 1 | — | 0350-sharing-the-graphs.js |
| shareFull | 27262 | 1 | — | 0350-sharing-the-graphs.js |
| graphPng | 27263 | 25 | — | 0350-sharing-the-graphs.js |
| drawMark | 27289 | 5 | — | 0350-sharing-the-graphs.js |
| wrapText | 27296 | 12 | — | 0350-sharing-the-graphs.js |
| cardCanvas | 27308 | 8 | — | 0350-sharing-the-graphs.js |
| answerPng | 27317 | 19 | — | 0350-sharing-the-graphs.js |
| tablePng | 27337 | 22 | — | 0350-sharing-the-graphs.js |
| shareData | 27360 | 6 | — | 0350-sharing-the-graphs.js |
| shareGraph2d | 27366 | 4 | — | 0350-sharing-the-graphs.js |
| shareGraph3d | 27370 | 16 | sheetResolve | 0350-sharing-the-graphs.js |
| gif3d | 27389 | 35 | — | 0350-sharing-the-graphs.js |
| gifEncode | 27427 | 43 | — | 0350-sharing-the-graphs.js |
| gifLzw | 27471 | 18 | — | 0350-sharing-the-graphs.js |

### STL for 3D printers (1.12.0, D3; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stlShow | 27505 | 1 | — | 0360-stl-for-3d-printers.js |
| meshNew | 27507 | 1 | — | 0360-stl-for-3d-printers.js |
| meshPt | 27508 | 6 | — | 0360-stl-for-3d-printers.js |
| meshTri | 27514 | 1 | — | 0360-stl-for-3d-printers.js |
| meshRevolve | 27516 | 10 | — | 0360-stl-for-3d-printers.js |
| meshLoft | 27528 | 12 | — | 0360-stl-for-3d-printers.js |
| meshDone | 27541 | 12 | — | 0360-stl-for-3d-printers.js |
| meshVolume | 27553 | 9 | — | 0360-stl-for-3d-printers.js |
| meshCheck | 27564 | 18 | — | 0360-stl-for-3d-printers.js |
| stlText | 27583 | 12 | — | 0360-stl-for-3d-printers.js |
| polySimplify | 27596 | 20 | — | 0360-stl-for-3d-printers.js |
| stlSamples | 27618 | 5 | — | 0360-stl-for-3d-printers.js |
| stlAt | 27625 | 11 | — | 0360-stl-for-3d-printers.js |
| stlGrid | 27637 | 1 | — | 0360-stl-for-3d-printers.js |
| stlMeridians | 27642 | 44 | — | 0360-stl-for-3d-printers.js |
| stlSections | 27687 | 25 | — | 0360-stl-for-3d-printers.js |
| stlProfilePoly | 27715 | 13 | — | 0360-stl-for-3d-printers.js |
| stlBuild | 27730 | 35 | — | 0360-stl-for-3d-printers.js |

### volume from measured values (1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSections | 27778 | 247 | — | 0370-volume-from-measured-values.js |
| showSphere | 28026 | 8 | — | 0370-volume-from-measured-values.js |

### user definitions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| userDefs | 28051 | 14 | — | 0380-user-definitions.js |
| noteNames | 28066 | 10 | — | 0380-user-definitions.js |
| saveDefinition | 28085 | 8 | — | 0380-user-definitions.js |
| noArgument | 28094 | 1 | — | 0380-user-definitions.js |
| savedForm | 28096 | 5 | — | 0380-user-definitions.js |
| defineAgain | 28101 | 30 | — | 0380-user-definitions.js |
| renameDef | 28135 | 9 | — | 0380-user-definitions.js |
| keepSaved | 28146 | 5 | — | 0380-user-definitions.js |
| defsNow | 28184 | 4 | — | 0380-user-definitions.js |
| definitionBack | 28190 | 16 | — | 0380-user-definitions.js |
| deletedNotSaved | 28206 | 1 | — | 0380-user-definitions.js |
| openDefs | 28207 | 154 | — | 0380-user-definitions.js |
| updateVarsBtn | 28362 | 7 | — | 0380-user-definitions.js |
| invalidateCatalogs | 28370 | 16 | sugData, sugLoading | 0380-user-definitions.js |

### exchange rates

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fmtTime | 28389 | 9 | — | 0390-exchange-rates.js |

### history: search, selection (1.12.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| histFiltered | 28417 | 1 | — | 0400-history-search-selection.js |
| foundLines | 28427 | 1 | — | 0400-history-search-selection.js |
| selectFound | 28428 | 5 | — | 0400-history-search-selection.js |
| openHistSearch | 28437 | 11 | histQuery | 0400-history-search-selection.js |
| closeHistSearch | 28448 | 10 | histQuery | 0400-history-search-selection.js |
| filterHistory | 28458 | 25 | — | 0400-history-search-selection.js |
| openHistSelect | 28502 | 21 | histSel, selLast | 0400-history-search-selection.js |
| closeHistSelect | 28523 | 12 | histSel | 0400-history-search-selection.js |
| toggleSelected | 28535 | 10 | selLast | 0400-history-search-selection.js |
| selectRange | 28548 | 11 | selLast | 0400-history-search-selection.js |
| selKindOf | 28561 | 1 | — | 0400-history-search-selection.js |
| updateSelected | 28562 | 28 | — | 0400-history-search-selection.js |
| selKey | 28595 | 1 | — | 0400-history-search-selection.js |
| selJudge | 28596 | 23 | — | 0400-history-search-selection.js |
| selUnitsWhy | 28620 | 18 | — | 0400-history-search-selection.js |
| lineDecimal | 28645 | 5 | — | 0400-history-search-selection.js |
| answerNumber | 28653 | 25 | — | 0400-history-search-selection.js |
| valueNumber | 28682 | 6 | — | 0400-history-search-selection.js |
| sameUnit | 28689 | 12 | — | 0400-history-search-selection.js |
| numbersOf | 28703 | 15 | — | 0400-history-search-selection.js |
| selMore | 28718 | 72 | — | 0400-history-search-selection.js |
| numbersTo | 28791 | 5 | — | 0400-history-search-selection.js |
| copySelected | 28796 | 6 | — | 0400-history-search-selection.js |
| sheetNumber | 28808 | 1 | — | 0400-history-search-selection.js |
| tableAnswer | 28809 | 13 | — | 0400-history-search-selection.js |
| tableExpr | 28825 | 9 | — | 0400-history-search-selection.js |
| copySelectedTable | 28834 | 24 | — | 0400-history-search-selection.js |

### memory keys

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildMemRow | 28864 | 12 | — | 0410-memory-keys.js |
| memDecimal | 28878 | 7 | — | 0410-memory-keys.js |
| showMemory | 28885 | 12 | — | 0410-memory-keys.js |
| memOp | 28903 | 19 | memory | 0410-memory-keys.js |
| unitNow | 28923 | 1 | — | 0410-memory-keys.js |
| memRecall | 28932 | 3 | — | 0410-memory-keys.js |
| memAdd | 28937 | 28 | memory | 0410-memory-keys.js |

### what is new

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| NEWS_232 | 29008 | 11 | — | 0420-what-is-new.js |
| NEWS_231 | 29019 | 14 | — | 0420-what-is-new.js |
| NEWS_23 | 29033 | 17 | — | 0420-what-is-new.js |
| NEWS_221 | 29050 | 5 | — | 0420-what-is-new.js |
| NEWS_22 | 29055 | 13 | — | 0420-what-is-new.js |
| NEWS_21 | 29072 | 9 | — | 0420-what-is-new.js |
| newsOlder | 29082 | 5 | — | 0420-what-is-new.js |
| CARDS | 29089 | 8 | — | 0420-what-is-new.js |
| tryTextbook | 29098 | 5 | — | 0420-what-is-new.js |
| closeNews | 29105 | 1 | newsCard | 0420-what-is-new.js |
| showNews | 29106 | 29 | newsCard, newsShown | 0420-what-is-new.js |

### display digits per screen (feature/screen-digits)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| DIGIT_SCREENS | 29150 | 19 | — | 0430-display-digits-per-screen.js |
| inGroup | 29173 | 1 | — | 0430-display-digits-per-screen.js |
| digitScreen | 29174 | 1 | — | 0430-display-digits-per-screen.js |
| digitsChosen | 29177 | 10 | — | 0430-display-digits-per-screen.js |
| digitsIsChanged | 29188 | 1 | — | 0430-display-digits-per-screen.js |
| digitsMax | 29190 | 4 | — | 0430-display-digits-per-screen.js |
| deviceRegion | 29218 | 4 | — | 0430-display-digits-per-screen.js |
| regionCurrency | 29224 | 7 | — | 0430-display-digits-per-screen.js |
| currencyDecimals | 29232 | 4 | — | 0430-display-digits-per-screen.js |
| MONEY | 29237 | 1 | moneyCur | 0430-display-digits-per-screen.js |
| roundDigits | 29246 | 48 | — | 0430-display-digits-per-screen.js |
| jsDigits | 29296 | 1 | — | 0430-display-digits-per-screen.js |
| groupedNum | 29298 | 12 | — | 0430-display-digits-per-screen.js |
| digitsRule | 29314 | 6 | — | 0430-display-digits-per-screen.js |
| ruleDigits | 29324 | 7 | — | 0430-display-digits-per-screen.js |
| digitsMark | 29334 | 1 | digitsSeen | 0430-display-digits-per-screen.js |
| leastWhy | 29342 | 1 | — | 0430-display-digits-per-screen.js |
| fmtDigits | 29344 | 13 | — | 0430-display-digits-per-screen.js |
| fmtDigitsDec | 29365 | 21 | — | 0430-display-digits-per-screen.js |
| decSmall | 29387 | 12 | — | 0430-display-digits-per-screen.js |
| shownBeforeValue | 29405 | 7 | — | 0430-display-digits-per-screen.js |
| shownBefore | 29414 | 15 | — | 0430-display-digits-per-screen.js |
| seenExact | 29431 | 1 | — | 0430-display-digits-per-screen.js |
| rowDigits | 29434 | 1 | — | 0430-display-digits-per-screen.js |
| decimalsOf | 29440 | 5 | — | 0430-display-digits-per-screen.js |
| digitsPrecision | 29449 | 9 | — | 0430-display-digits-per-screen.js |
| shownRule | 29459 | 5 | — | 0430-display-digits-per-screen.js |
| digitsText | 29470 | 22 | — | 0430-display-digits-per-screen.js |
| roundedResult | 29495 | 4 | — | 0430-display-digits-per-screen.js |
| roundedSigns | 29499 | 5 | — | 0430-display-digits-per-screen.js |
| digitsAuto | 29506 | 21 | — | 0430-display-digits-per-screen.js |
| digitsDesc | 29527 | 1 | — | 0430-display-digits-per-screen.js |
| digitsNow | 29528 | 13 | — | 0430-display-digits-per-screen.js |
| digitsClearAll | 29542 | 4 | — | 0430-display-digits-per-screen.js |
| screenDigitsChanged | 29548 | 5 | — | 0430-display-digits-per-screen.js |
| digitsButton | 29554 | 11 | — | 0430-display-digits-per-screen.js |
| digitsSheet | 29569 | 93 | sheetResolve | 0430-display-digits-per-screen.js |

### everyday calculations (1.12.0, C1)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rowExact | 29673 | 7 | — | 0440-everyday-calculations.js |
| fmtNum | 29680 | 8 | — | 0440-everyday-calculations.js |
| boxAmount | 29708 | 4 | — | 0440-everyday-calculations.js |
| readBox | 29714 | 4 | — | 0440-everyday-calculations.js |
| boxExpr | 29723 | 4 | — | 0440-everyday-calculations.js |
| boxDec | 29730 | 4 | — | 0440-everyday-calculations.js |
| monthsOf | 29737 | 1 | — | 0440-everyday-calculations.js |
| decOf | 29743 | 3 | — | 0440-everyday-calculations.js |
| decShown | 29748 | 1 | — | 0440-everyday-calculations.js |
| nfKey | 29753 | 1 | — | 0440-everyday-calculations.js |
| nfOf | 29754 | 1 | — | 0440-everyday-calculations.js |
| swapNumFmt | 29755 | 7 | — | 0440-everyday-calculations.js |
| numBox | 29764 | 1 | — | 0440-everyday-calculations.js |
| boxReading | 29769 | 10 | — | 0440-everyday-calculations.js |
| plainNum | 29780 | 1 | — | 0440-everyday-calculations.js |
| convertBox | 29787 | 23 | — | 0440-everyday-calculations.js |
| boxLines | 29811 | 1 | — | 0440-everyday-calculations.js |
| heldBox | 29814 | 12 | — | 0440-everyday-calculations.js |
| toolSaved | 29831 | 18 | — | 0440-everyday-calculations.js |
| approxExpr | 29862 | 1 | — | 0440-everyday-calculations.js |
| taxRates | 29872 | 1 | — | 0440-everyday-calculations.js |
| fmtMoney | 29877 | 1 | — | 0440-everyday-calculations.js |
| coreMoney | 29880 | 1 | — | 0440-everyday-calculations.js |
| settingsNow | 29883 | 1 | — | 0440-everyday-calculations.js |
| moneyStepText | 29887 | 1 | — | 0440-everyday-calculations.js |
| numFmtTools | 29898 | 19 | — | 0440-everyday-calculations.js |
| simpleTool | 29917 | 220 | — | 0440-everyday-calculations.js |
| showTable | 30139 | 15 | — | 0440-everyday-calculations.js |
| csvCell | 30156 | 1 | — | 0440-everyday-calculations.js |
| csvText | 30158 | 3 | — | 0440-everyday-calculations.js |
| csvRead | 30166 | 3 | — | 0440-everyday-calculations.js |
| linesOfCsv | 30170 | 7 | — | 0440-everyday-calculations.js |
| csvKeys | 30177 | 1 | — | 0440-everyday-calculations.js |
| csvAt | 30186 | 5 | — | 0440-everyday-calculations.js |
| tableCsvChecked | 30193 | 7 | — | 0440-everyday-calculations.js |
| saveTableCsv | 30200 | 14 | — | 0440-everyday-calculations.js |
| ROUNDING | 30223 | 1 | — | 0440-everyday-calculations.js |
| unitWord | 30224 | 1 | — | 0440-everyday-calculations.js |
| unitButtons | 30228 | 9 | — | 0440-everyday-calculations.js |
| addUnit | 30240 | 12 | — | 0440-everyday-calculations.js |
| openPriceTool | 30254 | 61 | — | 0440-everyday-calculations.js |
| openPercentTool | 30316 | 29 | — | 0440-everyday-calculations.js |
| openUnitPriceTool | 30349 | 79 | — | 0440-everyday-calculations.js |
| splitExact | 30436 | 13 | — | 0440-everyday-calculations.js |
| openSplitTool | 30449 | 32 | — | 0440-everyday-calculations.js |
| fxOf | 30486 | 1 | — | 0440-everyday-calculations.js |
| fxMul | 30488 | 1 | — | 0440-everyday-calculations.js |
| fxPow | 30490 | 1 | — | 0440-everyday-calculations.js |
| fxRoot12 | 30493 | 6 | — | 0440-everyday-calculations.js |
| bigMoney | 30500 | 1 | — | 0440-everyday-calculations.js |
| grown | 30503 | 1 | — | 0440-everyday-calculations.js |
| openLoanTool | 30505 | 76 | — | 0440-everyday-calculations.js |
| yearLabel | 30584 | 1 | — | 0440-everyday-calculations.js |
| openSavingsTool | 30586 | 33 | — | 0440-everyday-calculations.js |
| investLine | 30625 | 4 | — | 0445-everyday-calculations-2.js |
| priceAuto | 30632 | 1 | — | 0445-everyday-calculations-2.js |
| money | 30634 | 1 | — | 0445-everyday-calculations-2.js |
| signed | 30635 | 1 | — | 0445-everyday-calculations-2.js |
| moneyD | 30637 | 1 | — | 0445-everyday-calculations-2.js |
| signedD | 30637 | 1 | — | 0445-everyday-calculations-2.js |
| sharesD | 30639 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyE | 30641 | 1 | — | 0445-everyday-calculations-2.js |
| decExpr | 30644 | 1 | — | 0445-everyday-calculations-2.js |
| decAbs | 30648 | 1 | — | 0445-everyday-calculations-2.js |
| decPct | 30648 | 1 | — | 0445-everyday-calculations-2.js |
| decFrac | 30650 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyDec | 30651 | 1 | — | 0445-everyday-calculations-2.js |
| floorDivDec | 30652 | 1 | — | 0445-everyday-calculations-2.js |
| signedDecE | 30654 | 1 | — | 0445-everyday-calculations-2.js |
| feeOf | 30656 | 9 | — | 0445-everyday-calculations-2.js |
| shareCount | 30669 | 1 | — | 0445-everyday-calculations-2.js |
| countRatio | 30673 | 1 | — | 0445-everyday-calculations-2.js |
| countMsg | 30674 | 1 | — | 0445-everyday-calculations-2.js |
| openPnlTool | 30678 | 57 | — | 0445-everyday-calculations-2.js |
| buyLine | 30737 | 10 | — | 0445-everyday-calculations-2.js |
| buyLines | 30747 | 9 | — | 0445-everyday-calculations-2.js |
| openAvgCostTool | 30757 | 92 | — | 0445-everyday-calculations-2.js |
| openMarginTool | 30855 | 72 | — | 0445-everyday-calculations-2.js |
| openPosSizeTool | 30929 | 47 | — | 0445-everyday-calculations-2.js |
| openYieldTool | 30978 | 76 | — | 0445-everyday-calculations-2.js |
| openCarryTool | 31055 | 35 | — | 0445-everyday-calculations-2.js |
| fxRateText | 31099 | 10 | — | 0445-everyday-calculations-2.js |
| openFxStockTool | 31109 | 56 | — | 0445-everyday-calculations-2.js |
| eraOf | 31169 | 4 | — | 0445-everyday-calculations-2.js |
| isToday | 31176 | 1 | — | 0445-everyday-calculations-2.js |
| parseDate | 31178 | 20 | — | 0445-everyday-calculations-2.js |
| dayNum | 31198 | 1 | — | 0445-everyday-calculations-2.js |
| fromDay | 31199 | 1 | — | 0445-everyday-calculations-2.js |
| WEEK | 31200 | 1 | — | 0445-everyday-calculations-2.js |
| dateText | 31202 | 1 | — | 0445-everyday-calculations-2.js |
| dateIn | 31205 | 1 | — | 0445-everyday-calculations-2.js |
| openDateTool | 31206 | 45 | — | 0445-everyday-calculations-2.js |
| parseHM | 31252 | 15 | — | 0445-everyday-calculations-2.js |
| hmText | 31267 | 1 | — | 0445-everyday-calculations-2.js |
| ampm12 | 31271 | 5 | — | 0445-everyday-calculations-2.js |
| ampm12Ask | 31277 | 6 | — | 0445-everyday-calculations-2.js |
| openTimeTool | 31283 | 38 | — | 0445-everyday-calculations-2.js |

### conversion (1.12.0, C2)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| CONV_KINDS | 31330 | 6 | — | 0450-conversion.js |

### statistics (1.12.0, C4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| statTableOk | 31346 | 2 | — | 0460-statistics-1.js |
| STAT_EX | 31348 | 5 | — | 0460-statistics-1.js |
| statNum | 31354 | 12 | — | 0460-statistics-1.js |
| statNumAll | 31369 | 5 | — | 0460-statistics-1.js |
| statVal | 31378 | 4 | — | 0460-statistics-1.js |
| statPlain | 31390 | 3 | — | 0460-statistics-1.js |
| statTextTo | 31401 | 10 | — | 0460-statistics-1.js |
| statsTextsTo | 31413 | 10 | — | 0460-statistics-1.js |
| statsAmbiguous | 31425 | 10 | — | 0460-statistics-1.js |
| statCsvRows | 31438 | 3 | — | 0460-statistics-1.js |
| statCsvKeys | 31445 | 4 | — | 0460-statistics-1.js |
| statMedian | 31455 | 1 | — | 0460-statistics-1.js |
| statSum | 31459 | 5 | — | 0460-statistics-1.js |
| statOne | 31465 | 17 | — | 0460-statistics-1.js |
| allSame | 31485 | 1 | — | 0460-statistics-1.js |
| statLine | 31488 | 17 | — | 0460-statistics-1.js |
| statR2 | 31507 | 10 | — | 0460-statistics-1.js |
| statModels | 31518 | 104 | — | 0460-statistics-1.js |
| NOTE_EX | 31635 | 5 | — | 0460-statistics-1.js |
| noteAmount | 31649 | 1 | — | 0460-statistics-1.js |
| notePut | 31650 | 1 | — | 0460-statistics-1.js |
| noteSum | 31651 | 1 | — | 0460-statistics-1.js |
| cellPut | 31654 | 1 | — | 0460-statistics-1.js |
| cellSum | 31655 | 1 | — | 0460-statistics-1.js |
| noteExpand | 31656 | 21 | — | 0460-statistics-1.js |
| slipKey | 31705 | 1 | — | 0460-statistics-1.js |
| notePasteRead | 31707 | 155 | — | 0460-statistics-1.js |
| importDecode | 31879 | 16 | — | 0460-statistics-1.js |
| importCsvRows | 31897 | 18 | — | 0460-statistics-1.js |
| noteOwnTable | 31918 | 7 | — | 0460-statistics-1.js |
| importParse | 31926 | 33 | — | 0460-statistics-1.js |
| importFailText | 31959 | 12 | — | 0460-statistics-1.js |
| messageSheet | 31973 | 12 | sheetResolve | 0460-statistics-1.js |
| importArrived | 31988 | 74 | statImport | 0460-statistics-1.js |
| openImportFile | 32064 | 17 | importPicker | 0460-statistics-1.js |
| noteRenumber | 32088 | 1 | — | 0460-statistics-1.js |
| NOTE_TABLE_EX | 32094 | 2 | — | 0460-statistics-1.js |
| noteWord | 32098 | 1 | — | 0460-statistics-1.js |
| noteUses | 32100 | 9 | — | 0460-statistics-1.js |
| openNotesTool | 32114 | 685 | statImport | 0460-statistics-1.js |
| statLgamma | 32804 | 9 | — | 0470-statistics-2.js |
| DISTS | 32814 | 7 | — | 0470-statistics-2.js |
| distCheck | 32823 | 7 | — | 0470-statistics-2.js |
| distPdf | 32831 | 14 | — | 0470-statistics-2.js |
| distMoments | 32866 | 7 | — | 0470-statistics-2.js |
| distRange | 32873 | 8 | — | 0470-statistics-2.js |
| distExpr | 32887 | 14 | — | 0470-statistics-2.js |
| chisqQuantile | 32902 | 12 | — | 0470-statistics-2.js |
| distDiscreteQuantile | 32922 | 41 | — | 0470-statistics-2.js |
| binomExactAtLeast | 32965 | 27 | — | 0470-statistics-2.js |
| chartCanvas | 32993 | 15 | — | 0470-statistics-2.js |
| niceTicks | 33009 | 8 | — | 0470-statistics-2.js |
| tickNum | 33017 | 1 | — | 0470-statistics-2.js |
| binStep | 33021 | 10 | — | 0470-statistics-2.js |
| STAT_CURVE_SHORT | 33032 | 1 | — | 0470-statistics-2.js |
| fitLocked | 33034 | 1 | — | 0470-statistics-2.js |
| statsNow | 33040 | 1 | — | 0470-statistics-2.js |
| statsWith | 33047 | 7 | — | 0470-statistics-2.js |
| statOneDec | 33059 | 20 | — | 0470-statistics-2.js |
| statSqrt | 33082 | 14 | — | 0470-statistics-2.js |
| openStatsTool | 33096 | 750 | sheetResolve, statImport, statsFmtTo | 0470-statistics-2.js |
| fuelAsk | 33850 | 4 | — | 0470-statistics-2.js |
| fuelQuot | 33856 | 5 | — | 0470-statistics-2.js |
| unitKind | 33874 | 1 | — | 0470-statistics-2.js |
| convUnits | 33877 | 1 | — | 0470-statistics-2.js |
| unitShort | 33879 | 1 | — | 0470-statistics-2.js |
| unitName | 33881 | 1 | — | 0470-statistics-2.js |
| unitMeasures | 33883 | 1 | — | 0470-statistics-2.js |
| unitKindName | 33884 | 1 | — | 0470-statistics-2.js |
| unitGroup | 33886 | 1 | — | 0470-statistics-2.js |
| unitBeside | 33888 | 4 | — | 0470-statistics-2.js |
| plainText | 33898 | 1 | — | 0470-statistics-2.js |
| currencyPlaces | 33900 | 6 | — | 0470-statistics-2.js |
| currencySign | 33907 | 6 | — | 0470-statistics-2.js |
| currencyOtherSigns | 33914 | 5 | — | 0470-statistics-2.js |
| unitFlag | 33920 | 1 | — | 0470-statistics-2.js |
| usualUnits | 33922 | 2 | — | 0470-statistics-2.js |
| lastUnits | 33925 | 1 | — | 0470-statistics-2.js |
| unitParts | 33927 | 13 | — | 0470-statistics-2.js |
| unitWords | 33941 | 1 | — | 0470-statistics-2.js |
| unitFind | 33943 | 21 | — | 0470-statistics-2.js |
| pickUnit | 33965 | 33 | — | 0470-statistics-2.js |
| openConverter | 34000 | 5 | — | 0470-statistics-2.js |
| convertPane | 34012 | 6 | — | 0470-statistics-2.js |
| buildConverter | 34019 | 258 | — | 0470-statistics-2.js |

### tools

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| toolMatches | 34481 | 6 | — | 0480-tools-1.js |
| toolTexts | 34492 | 13 | toolTextsLoading | 0480-tools-1.js |
| loadIT | 34505 | 1 | — | 0480-tools-1.js |
| loadIT0 | 34514 | 4 | — | 0480-tools-1.js |
| toolMoment | 34523 | 1 | — | 0480-tools-1.js |
| toolCopy | 34524 | 1 | — | 0480-tools-1.js |
| toolKeep | 34525 | 1 | — | 0480-tools-1.js |
| toolMemo | 34527 | 1 | — | 0480-tools-1.js |
| toolMemoTable | 34528 | 1 | — | 0480-tools-1.js |
| itApi | 34529 | 8 | — | 0480-tools-1.js |
| loadCAD | 34538 | 1 | — | 0480-tools-1.js |
| loadCAD0 | 34544 | 4 | — | 0480-tools-1.js |
| cadApi | 34548 | 12 | — | 0480-tools-1.js |
| openCAD | 34560 | 4 | — | 0480-tools-1.js |
| pickCad | 34566 | 20 | cadPicker | 0480-tools-1.js |
| cadTool | 34591 | 8 | — | 0480-tools-1.js |
| cadArrived | 34599 | 26 | — | 0480-tools-1.js |
| loadAR | 34626 | 1 | — | 0480-tools-1.js |
| loadAR0 | 34629 | 4 | — | 0480-tools-1.js |
| arApi | 34635 | 7 | arDrawnLast | 0480-tools-1.js |
| openAR | 34642 | 3 | — | 0480-tools-1.js |
| loadTech | 34648 | 4 | — | 0480-tools-1.js |
| jsonOf | 34652 | 1 | — | 0480-tools-1.js |
| techApi | 34653 | 23 | — | 0480-tools-1.js |
| openTech | 34676 | 3 | — | 0480-tools-1.js |
| openToolLine | 34680 | 1 | — | 0480-tools-1.js |
| itKindOf | 34685 | 17 | — | 0480-tools-1.js |
| itWork | 34702 | 4 | — | 0480-tools-1.js |
| itPreview | 34707 | 8 | — | 0480-tools-1.js |
| itCommit | 34716 | 13 | — | 0480-tools-1.js |
| updateItBand | 34732 | 16 | itBand, itBandKind | 0480-tools-1.js |
| openIT | 34748 | 3 | — | 0480-tools-1.js |
| useTool | 34751 | 11 | — | 0480-tools-1.js |
| toolRow | 34762 | 5 | — | 0480-tools-1.js |
| openTools | 34768 | 59 | — | 0480-tools-1.js |
| PH_CATS | 34836 | 2 | — | 0480-tools-1.js |
| PV | 34839 | 23 | — | 0480-tools-1.js |
| PHYS | 34864 | 146 | — | 0480-tools-1.js |
| typedSig | 35012 | 8 | — | 0480-tools-1.js |
| sigRound | 35024 | 17 | — | 0480-tools-1.js |
| unitShow | 35042 | 1 | — | 0480-tools-1.js |
| supNum | 35043 | 1 | — | 0480-tools-1.js |
| unitDim | 35046 | 8 | — | 0480-tools-1.js |
| closedExpr | 35057 | 1 | — | 0480-tools-1.js |
| physValue | 35058 | 16 | — | 0480-tools-1.js |
| physParse | 35075 | 6 | — | 0480-tools-1.js |
| physAsk | 35094 | 1 | — | 0480-tools-1.js |
| physGate | 35096 | 21 | — | 0480-tools-1.js |
| physSolve | 35117 | 52 | — | 0480-tools-1.js |
| openPhysicsTool | 35169 | 189 | — | 0480-tools-1.js |
| PR_UNITS | 35366 | 1 | — | 0480-tools-1.js |
| PR_LEVELS | 35367 | 1 | — | 0480-tools-1.js |
| prRng | 35370 | 5 | — | 0480-tools-1.js |
| prGcd | 35375 | 1 | — | 0480-tools-1.js |
| prQ | 35376 | 1 | — | 0480-tools-1.js |
| prQtext | 35377 | 1 | — | 0480-tools-1.js |
| prPoly | 35380 | 9 | — | 0480-tools-1.js |
| prMake | 35390 | 75 | — | 0480-tools-1.js |
| prSteps | 35466 | 1 | — | 0480-tools-1.js |
| prAsk | 35467 | 6 | — | 0480-tools-1.js |
| prAnswer | 35474 | 8 | — | 0480-tools-1.js |
| prParts | 35483 | 7 | — | 0480-tools-1.js |
| prJudge | 35491 | 23 | — | 0480-tools-1.js |
| prHint | 35515 | 11 | — | 0480-tools-1.js |
| prRedo | 35526 | 1 | — | 0480-tools-1.js |
| prRedoAdd | 35527 | 1 | — | 0480-tools-1.js |
| prRedoDel | 35528 | 1 | — | 0480-tools-1.js |
| PR_IT_UNITS | 35532 | 2 | — | 0480-tools-1.js |
| prIsIT | 35534 | 1 | — | 0480-tools-1.js |
| prSub | 35535 | 1 | — | 0480-tools-1.js |
| prGroup4 | 35536 | 1 | — | 0480-tools-1.js |
| prMakeIT | 35537 | 76 | — | 0480-tools-1.js |
| prAskIT | 35613 | 26 | — | 0480-tools-1.js |
| prAnswerIT | 35639 | 12 | — | 0480-tools-1.js |
| prJudgeIT | 35651 | 18 | — | 0480-tools-1.js |
| prHintIT | 35670 | 25 | — | 0480-tools-1.js |
| IT_FIELDS | 35698 | 32 | — | 0480-tools-1.js |
| itGoName | 35846 | 6 | — | 0490-tools-2.js |
| itGo | 35852 | 4 | — | 0490-tools-2.js |
| itIndexInto | 35857 | 23 | — | 0490-tools-2.js |
| openITIndex | 35880 | 12 | — | 0490-tools-2.js |
| prPrintPage | 35894 | 13 | — | 0490-tools-2.js |
| prPrint | 35907 | 10 | prLastPrint | 0490-tools-2.js |
| openPracticeTool | 35917 | 107 | — | 0490-tools-2.js |
| LEARN_CARDS | 36027 | 74 | — | 0490-tools-2.js |
| LEARN_LEVELS | 36111 | 1 | — | 0490-tools-2.js |
| cardOf | 36120 | 1 | — | 0490-tools-2.js |
| levelName | 36121 | 1 | — | 0490-tools-2.js |
| openLearn | 36122 | 31 | — | 0490-tools-2.js |
| cardGraph | 36154 | 37 | — | 0490-tools-2.js |
| cardExample | 36195 | 18 | — | 0490-tools-2.js |
| cardSection | 36213 | 1 | — | 0490-tools-2.js |
| symLearned | 36230 | 1 | — | 0490-tools-2.js |
| symDictInto | 36231 | 25 | — | 0490-tools-2.js |
| symExample | 36260 | 7 | — | 0490-tools-2.js |
| symSlider | 36268 | 28 | — | 0490-tools-2.js |
| openSymCard | 36297 | 25 | — | 0490-tools-2.js |
| openSymPractice | 36324 | 33 | — | 0490-tools-2.js |
| openCard | 36358 | 34 | — | 0490-tools-2.js |
| autoArgs | 36393 | 1 | — | 0490-tools-2.js |
| openAutoCard | 36394 | 27 | — | 0490-tools-2.js |
| keyWhere | 36425 | 8 | — | 0490-tools-2.js |
| howShown | 36433 | 1 | — | 0490-tools-2.js |
| howGo | 36434 | 1 | — | 0490-tools-2.js |
| howRow | 36435 | 9 | — | 0490-tools-2.js |
| cardForLine | 36445 | 24 | — | 0490-tools-2.js |
| cardKeys | 36470 | 1 | — | 0490-tools-2.js |
| cardHow | 36475 | 7 | — | 0490-tools-2.js |
| lsE | 36483 | 1 | — | 0490-tools-2.js |
| lsS | 36484 | 1 | — | 0490-tools-2.js |
| ownText | 36486 | 1 | — | 0490-tools-2.js |
| lessonFill | 36497 | 10 | — | 0490-tools-2.js |
| prHow | 36509 | 1 | — | 0490-tools-2.js |
| unitSheet | 36512 | 10 | — | 0490-tools-2.js |
| newestLine | 36525 | 1 | — | 0490-tools-2.js |
| openToolId | 36526 | 1 | — | 0490-tools-2.js |
| open3dTry | 36534 | 7 | — | 0490-tools-2.js |
| needLine | 36541 | 1 | — | 0490-tools-2.js |
| APP_CARDS | 36542 | 36 | — | 0490-tools-2.js |
| openAppCard | 36578 | 9 | — | 0490-tools-2.js |
| ownFormulas | 36597 | 4 | — | 0490-tools-2.js |
| openAreaTool | 36602 | 7 | — | 0490-tools-2.js |
| openRevolutionTool | 36610 | 7 | — | 0490-tools-2.js |

### lists

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| listTabs | 36622 | 8 | — | 0500-lists.js |
| openLists | 36630 | 6 | — | 0500-lists.js |

### result actions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| beforeNote | 36654 | 2 | — | 0510-result-actions.js |
| copyActs | 36656 | 1 | — | 0510-result-actions.js |
| valueSheet | 36657 | 6 | — | 0510-result-actions.js |
| resultSheet | 36671 | 11 | — | 0510-result-actions.js |
| shownToEngine | 36684 | 7 | — | 0510-result-actions.js |
| keepResult | 36699 | 8 | — | 0510-result-actions.js |
| keepResultLine | 36709 | 51 | histPinned | 0510-result-actions.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSettings | 36885 | 208 | S, lastSaved | 0520-settings.js |
| settingsChanged | 37093 | 35 | groupShown, mathShown, page, page2, wrapShown | 0520-settings.js |
| chipNeeded | 37135 | 1 | — | 0520-settings.js |
| updateChips | 37136 | 12 | — | 0520-settings.js |
| fitBar | 37156 | 6 | — | 0520-settings.js |
| fitEntry | 37181 | 28 | — | 0520-settings.js |
| fieldInSight | 37211 | 6 | — | 0520-settings.js |
| setPrecisionNow | 37221 | 10 | — | 0520-settings.js |
| precisionOther | 37232 | 6 | — | 0520-settings.js |
| cycle | 37238 | 7 | — | 0520-settings.js |
| quickNow | 37249 | 1 | — | 0520-settings.js |
| quickSheet | 37250 | 21 | sheetResolve | 0520-settings.js |
| setQuick | 37272 | 6 | — | 0520-settings.js |
| saveSettings | 37283 | 7 | lastSaved | 0520-settings.js |

### about

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rateApp | 37301 | 5 | — | 0530-about.js |
| shareApp | 37307 | 6 | — | 0530-about.js |
| sendFeedback | 37315 | 9 | — | 0530-about.js |
| openAbout | 37324 | 53 | — | 0530-about.js |
| loadLicenses | 37378 | 10 | — | 0530-about.js |
| openLicenses | 37388 | 25 | — | 0530-about.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| TRY3D_LINE | 37417 | 1 | — | 0540-pro.js |
| proPrompt | 37423 | 36 | sheetResolve | 0540-pro.js |
| termsNotice | 37460 | 5 | — | 0540-pro.js |
| openTerms | 37468 | 1 | — | 0540-pro.js |
| cautionLine | 37474 | 4 | — | 0540-pro.js |
| joinSentences | 37479 | 4 | — | 0540-pro.js |
| PRO_FIXED | 37484 | 7 | — | 0540-pro.js |
| PRO_PHOTO_LANG | 37496 | 1 | — | 0540-pro.js |
| PRO_LINE | 37498 | 24 | — | 0540-pro.js |
| PRO_INFO | 37523 | 32 | — | 0540-pro.js |
| proFeatures | 37559 | 7 | — | 0540-pro.js |
| proIco | 37589 | 6 | — | 0540-pro.js |
| freeFeatures | 37596 | 6 | — | 0540-pro.js |
| openPro | 37602 | 7 | — | 0540-pro.js |
| proStrip | 37613 | 18 | — | 0540-pro.js |
| fillPro | 37631 | 78 | — | 0540-pro.js |
| buyPro | 37709 | 4 | — | 0540-pro.js |
| restorePro | 37713 | 5 | — | 0540-pro.js |
| proChanged | 37719 | 11 | PRO | 0540-pro.js |

### export

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| historyCsv | 37735 | 30 | — | 0550-export.js |
| plainNumber | 37770 | 4 | — | 0550-export.js |
| clearHistImport | 37782 | 4 | histImport | 0550-export.js |
| importHistory | 37786 | 6 | histImport | 0550-export.js |
| csvContext | 37807 | 6 | — | 0550-export.js |
| readContext | 37813 | 13 | — | 0550-export.js |
| mapSnapshot | 37826 | 1 | — | 0550-export.js |
| fitFormOk | 37831 | 1 | — | 0550-export.js |
| histArith | 37832 | 1 | — | 0550-export.js |
| histValueOk | 37833 | 1 | — | 0550-export.js |
| saysExact | 37836 | 1 | — | 0550-export.js |
| keptValueOk | 37837 | 1 | — | 0550-export.js |
| histDec | 37845 | 1 | — | 0550-export.js |
| histKindCell | 37853 | 1 | — | 0550-export.js |
| histValueCell | 37861 | 1 | — | 0550-export.js |
| histSolFits | 37864 | 9 | — | 0550-export.js |
| histValueFits | 37876 | 21 | — | 0550-export.js |
| histToolFromFile | 37901 | 15 | — | 0550-export.js |
| exprForm | 37920 | 1 | — | 0550-export.js |
| histKeyExpr | 37921 | 1 | — | 0550-export.js |
| histFromComma | 37923 | 7 | — | 0550-export.js |
| histFromFile | 37934 | 6 | — | 0550-export.js |
| histExprFromFile | 37943 | 4 | — | 0550-export.js |
| histMinute | 37949 | 1 | — | 0550-export.js |
| histFileSame | 37962 | 23 | — | 0550-export.js |
| histAnswerKey | 37988 | 6 | — | 0550-export.js |
| histSameLine | 37997 | 2 | — | 0550-export.js |
| renumberRead | 38003 | 14 | histNo | 0550-export.js |
| histTimeFromFile | 38018 | 6 | — | 0550-export.js |
| parseHistoryFile | 38025 | 98 | — | 0550-export.js |
| histCsvKey | 38148 | 1 | — | 0550-export.js |
| readHistoryFile | 38157 | 85 | histPinned | 0550-export.js |
| historyFileText | 38246 | 1 | — | 0550-export.js |
| exportHistory | 38249 | 18 | — | 0550-export.js |

### quick ways into the app (1.12.0, C3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| quickApi | 38273 | 5 | — | 0560-quick-ways-into-the.js |
| quickLabels | 38278 | 7 | — | 0560-quick-ways-into-the.js |
| syncWidget | 38286 | 9 | widgetSent | 0560-quick-ways-into-the.js |
| syncQuick | 38296 | 5 | — | 0560-quick-ways-into-the.js |
| quickRow | 38302 | 6 | — | 0560-quick-ways-into-the.js |
| quickMatches | 38311 | 5 | — | 0560-quick-ways-into-the.js |
| openQuickSheet | 38329 | 29 | sheetResolve | 0560-quick-ways-into-the.js |
| quickSteps | 38359 | 22 | sheetResolve | 0560-quick-ways-into-the.js |
| quickAnswer | 38382 | 7 | — | 0560-quick-ways-into-the.js |
| saveText | 38394 | 11 | savingWhat | 0560-quick-ways-into-the.js |
| fileSaved | 38405 | 15 | savingWhat | 0560-quick-ways-into-the.js |

### back/pause

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| RESET_PARTS | 38443 | 7 | — | 0570-back-pause.js |
| resetKeys | 38454 | 5 | — | 0570-back-pause.js |
| resetSheet | 38459 | 23 | sheetResolve | 0570-back-pause.js |
| undoKept | 38484 | 12 | — | 0570-back-pause.js |
| undoReady | 38498 | 4 | — | 0570-back-pause.js |
| UNDO_FULL | 38502 | 2 | — | 0570-back-pause.js |
| ENGINE_WAIT | 38504 | 1 | — | 0570-back-pause.js |
| undoAfterFailure | 38507 | 7 | — | 0570-back-pause.js |
| resetAll | 38514 | 29 | histNo | 0570-back-pause.js |
| deleteUserDefs | 38544 | 5 | — | 0570-back-pause.js |
| putBackDefs | 38553 | 23 | — | 0570-back-pause.js |
| defsOf | 38576 | 1 | — | 0570-back-pause.js |
| namesGone | 38578 | 10 | — | 0570-back-pause.js |
| putBackLater | 38591 | 7 | — | 0570-back-pause.js |
| lostSheet | 38600 | 10 | — | 0570-back-pause.js |
| resetUndo | 38610 | 19 | — | 0570-back-pause.js |
| BACKUP_PARTS | 38671 | 7 | — | 0570-back-pause.js |
| backupPartOf | 38680 | 4 | — | 0570-back-pause.js |
| plainObj | 38684 | 1 | — | 0570-back-pause.js |
| keptInner | 38686 | 1 | — | 0570-back-pause.js |
| nameOk | 38688 | 1 | — | 0570-back-pause.js |
| textOk | 38689 | 1 | — | 0570-back-pause.js |
| defVarOk | 38690 | 1 | — | 0570-back-pause.js |
| defFuncOk | 38691 | 1 | — | 0570-back-pause.js |
| symIdsOk | 38694 | 2 | — | 0570-back-pause.js |
| backupValue | 38697 | 57 | — | 0570-back-pause.js |
| backupCheck | 38757 | 45 | — | 0570-back-pause.js |
| backupDefsOf | 38806 | 4 | — | 0570-back-pause.js |
| utf8Size | 38831 | 10 | — | 0570-back-pause.js |
| megabytes | 38841 | 1 | — | 0570-back-pause.js |
| groupedInt | 38842 | 1 | — | 0570-back-pause.js |
| backupOver | 38844 | 35 | — | 0570-back-pause.js |
| backupData | 38880 | 24 | — | 0570-back-pause.js |
| backupExport | 38904 | 31 | — | 0570-back-pause.js |
| backupSaved | 38936 | 12 | — | 0570-back-pause.js |
| backupImportPick | 38950 | 18 | backupPicker | 0570-back-pause.js |
| backupFailText | 38968 | 13 | — | 0570-back-pause.js |
| backupArrived | 38982 | 7 | — | 0570-back-pause.js |
| backupSheet | 38990 | 25 | sheetResolve | 0570-back-pause.js |
| defineAll | 39020 | 1 | — | 0570-back-pause.js |
| defineEach | 39022 | 13 | — | 0570-back-pause.js |
| backupApply | 39035 | 47 | — | 0570-back-pause.js |
| closeBackupTip | 39086 | 1 | backupTip | 0570-back-pause.js |
| maybeBackupTip | 39087 | 21 | backupTip | 0570-back-pause.js |

### boot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SKINS | 39120 | 3 | — | 0580-boot.js |
| activeSkin | 39123 | 1 | — | 0580-boot.js |
| skinFace | 39125 | 6 | — | 0580-boot.js |
| openSettingAt | 39132 | 8 | — | 0580-boot.js |
| openThemes | 39141 | 5 | — | 0580-boot.js |
| closeSkinTip | 39151 | 1 | skinTip | 0580-boot.js |
| maybeSkinTip | 39152 | 21 | skinTip | 0580-boot.js |
| tellBars | 39176 | 8 | barsTold | 0580-boot.js |
| applyKeyHints | 39186 | 7 | — | 0580-boot.js |
| addKeyHint | 39194 | 4 | — | 0580-boot.js |
| syncKeyHints | 39198 | 6 | — | 0580-boot.js |
| fitKeyHints | 39206 | 13 | — | 0580-boot.js |
| applyTheme | 39220 | 23 | appearanceTold, skinShown | 0580-boot.js |
| autoUpdateRates | 39251 | 18 | ratesTime | 0580-boot.js |
| localizeStatic | 39276 | 19 | — | 0580-boot.js |
| chooseLanguage | 39298 | 5 | — | 0580-boot.js |
| langAutoLabel | 39304 | 5 | — | 0580-boot.js |
| langAutoNote | 39309 | 1 | — | 0580-boot.js |
| memosInSigns | 39313 | 18 | — | 0580-boot.js |
| setLanguage | 39331 | 27 | — | 0580-boot.js |
| laterScript | 39387 | 23 | — | 0580-boot.js |
| holdTaps | 39412 | 18 | — | 0580-boot.js |
| readKatex | 39431 | 19 | — | 0580-boot.js |
| afterStart | 39451 | 1 | — | 0580-boot.js |
| boot | 39452 | 33 | — | 0580-boot.js |
| startEngine | 39487 | 1 | engineTry | 0580-boot.js |
| tryEngine | 39489 | 45 | commitWaiting, engineError, engineName, engineReady, ratesTime | 0580-boot.js |
| bootInTwo | 39534 | 7 | — | 0580-boot.js |
