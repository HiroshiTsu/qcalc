# app.js の関数の地図（自動で作る：node core/tools/function-map.mjs）

R1（refactor-design.md 第 7 版 §6.1）。開発チャットは変更の前にここを読む。app.js の行数 39,567、ページの関数の一番上の関数 1,815、共有の変数（let）124。

- 「書く変数」は、その関数（中の関数も含む）が代入する共有の変数。同じ名前を中で宣言した関数の分は数えない（簡単な決まり）。
- 部分は app.js の「// ------- 名前」の区切り。行は今の app.js の行。

- R4 から app.js は page/app の部品をつないで作る（core/tools/build-app.mjs）。「ファイル」はその関数のある部品。

## 長い関数（上位 30）

| 関数 | 行 | 長さ | 部分 | ファイル |
|---|---|---|---|---|
| draw3d | 24924 | 786 | 3D plot | 0320-3d-plot-4.js |
| openStatsTool | 33117 | 750 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| openNotesTool | 32135 | 685 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openShapes | 26344 | 534 | shapes: area, length, volume | 0330-shapes-area-length-volume.js |
| commitWork | 5889 | 270 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| buildConverter | 34040 | 258 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| modelOverlay | 24668 | 251 | 3D plot | 0310-3d-plot-3.js |
| openSections | 27799 | 247 | volume from measured values (1.11.0) | 0370-volume-from-measured-values.js |
| simpleTool | 29938 | 220 | everyday calculations (1.12.0, C1) | 0440-everyday-calculations.js |
| openPlot | 14994 | 213 | sliders (1.15.0) | 0190-sliders.js |
| openSettings | 36906 | 208 | settings | 0520-settings.js |
| curveSolidShape | 18376 | 204 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| openProfileTool | 27014 | 202 | solid from a profile (1.12.0, D2; QCalc Pro) | 0340-solid-from-a-profile.js |
| liquidPaint | 23753 | 196 | 3D plot | 0310-3d-plot-3.js |
| openWhole | 9872 | 191 | next steps and details (1.15.0) | 0130-next-steps-and-details-1.js |
| build3d | 21059 | 189 | 3D plot | 0290-3d-plot-1.js |
| openPhysicsTool | 35190 | 189 | tools | 0480-tools-1.js |
| surfacePaint | 22746 | 177 | 3D plot | 0300-3d-plot-2.js |
| compute3d | 21831 | 170 | 3D plot | 0290-3d-plot-1.js |
| computeCurveSolid | 18599 | 163 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| applyHistEdit | 12396 | 161 | a line of the history edited in place (1.15.0) | 0150-a-line-of-the.js |
| liquidMesh | 23545 | 161 | 3D plot | 0300-3d-plot-2.js |
| notePasteRead | 31728 | 155 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openDefs | 28228 | 154 | user definitions | 0380-user-definitions.js |
| buildVolume3d | 19163 | 146 | volume (3D graph) | 0260-volume.js |
| PHYS | 34885 | 146 | tools | 0480-tools-1.js |
| revShells | 17855 | 145 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| buildRevolution | 18119 | 143 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| casTry | 5185 | 142 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| setupPlotGestures | 15698 | 134 | sliders (1.15.0) | 0190-sliders.js |

## 共有の変数（書く関数の多い順、上位 60）

| 変数 | 宣言の行 | 読む関数 | 書く関数 | 書く関数（10 まで） |
|---|---|---|---|---|
| sheetResolve | 12566 | 20 | 18 | backupSheet, closeSheet, digitsSheet, lineSizeSheet, messageSheet, openDetails, openQuickSheet, openStatsTool, openSteps, openStlSheet |
| histPinned | 1930 | 7 | 10 | addToolLine, commitWork, keepResultLine, keysBackAtEnd, openSteps, pinHistHere, readHistoryFile, renderHistory, revealCaret, revealHistLine |
| editTarget | 2925 | 17 | 9 | buildEquations, buildMatrixGrid, closeForm, focusBox, formCalculate, formClear, makeFormBox, openForm, setMatrixCells |
| histNo | 1751 | 10 | 4 | clearAllHistory, numberLines, renumberRead, resetAll |
| histEdit | 11614 | 40 | 3 | applyHistEdit, endHistEdit, startHistEdit |
| tapMarks | 1937 | 6 | 3 | dropTapMark, keepLine, pruneTapMarks |
| page2 | 2430 | 5 | 3 | applyDualKeys, setPage, settingsChanged |
| ratesTime | 28409 | 5 | 3 | autoUpdateRates, openRates, tryEngine |
| olderLeft | 8984 | 4 | 3 | commitWork, drawOlder, renderHistory |
| undoText | 2892 | 2 | 3 | dropUndo, offerUndo, remapRefsOutside |
| selLast | 28522 | 1 | 3 | openHistSelect, selectRange, toggleSelected |
| statImport | 32007 | 1 | 3 | importArrived, openNotesTool, openStatsTool |
| kept | 1934 | 60 | 2 | keepLine, releaseKept |
| histSel | 1911 | 13 | 2 | closeHistSelect, openHistSelect |
| liveCellOn | 1939 | 8 | 2 | liveCell, liveCellOff |
| page | 2221 | 8 | 2 | setPage, settingsChanged |
| sugData | 13734 | 6 | 2 | buildSugData, invalidateCatalogs |
| memory | 1913 | 5 | 2 | memAdd, memOp |
| backupTip | 39106 | 5 | 2 | closeBackupTip, maybeBackupTip |
| newsCard | 1911 | 4 | 2 | closeNews, showNews |
| fromBand | 1940 | 4 | 2 | hideFromBand, showFromBand |
| committing | 5811 | 4 | 2 | commit, commitWork |
| stopping | 5811 | 4 | 2 | commit, commitWork |
| ansLater | 582 | 3 | 2 | ansAgain, ansBack |
| skinTip | 39171 | 3 | 2 | closeSkinTip, maybeSkinTip |
| toastTimer | 352 | 2 | 2 | hideToast, toast |
| histQuery | 1911 | 2 | 2 | closeHistSearch, openHistSearch |
| liveComposing | 1939 | 2 | 2 | liveCell, liveCellOff |
| autoFolded | 2010 | 2 | 2 | autoFold, foldKeys |
| refitT | 902 | 1 | 2 | applyTextSize, refitLines |
| lastSaved | 988 | 1 | 2 | openSettings, saveSettings |
| livePending | 1938 | 1 | 2 | exprChanged, showPreview |
| previewAgain | 3695 | 1 | 2 | runPreview, stopPreview |
| commitWaiting | 5811 | 1 | 2 | commitWork, tryEngine |
| nextOpts | 13055 | 1 | 2 | runStarter, takeNextOpts |
| sugLoading | 13734 | 1 | 2 | invalidateCatalogs, loadSugData |
| histImport | 37800 | 1 | 2 | clearHistImport, importHistory |
| savingWhat | 38414 | 1 | 2 | fileSaved, saveText |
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
| digitsSeen | 29354 | 4 | 1 | digitsMark |
| histReveal | 1943 | 3 | 1 | revealHistLine |
| pinch | 2070 | 3 | 1 | bindPinch |
| engineName | 37312 | 3 | 1 | tryEngine |
| ansFromPage | 592 | 2 | 1 | setAnsFromPage |
| liveRes | 1938 | 2 | 1 | showPreview |
| progEl | 2602 | 2 | 1 | progBand |
| rpnEl | 2802 | 2 | 1 | rpnPaint |
| previewTimer | 3695 | 2 | 1 | exprChanged |
| busyTimer | 5811 | 2 | 1 | commitWork |
| flashTimer | 6182 | 2 | 1 | flashRecorded |
| iRad | 16109 | 2 | 1 | computeCurveSolid |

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
| syncTyping | 3747 | 1 | — | 0090-elements-2.js |
| exprChanged | 3748 | 19 | livePending, previewTimer | 0090-elements-2.js |
| withoutOpenTo | 3769 | 1 | — | 0090-elements-2.js |
| asRead | 3770 | 1 | — | 0090-elements-2.js |
| treeProblem | 3778 | 28 | — | 0090-elements-2.js |
| isOpen | 3807 | 1 | — | 0090-elements-2.js |
| updateMathView | 3811 | 32 | — | 0090-elements-2.js |
| sameAsNotation | 3844 | 9 | — | 0090-elements-2.js |
| mathMarks | 3856 | 9 | — | 0090-elements-2.js |
| naturalSource | 3871 | 8 | — | 0090-elements-2.js |
| revealAt | 3879 | 10 | — | 0090-elements-2.js |
| revealIn | 3890 | 5 | — | 0090-elements-2.js |
| inputNotes | 3941 | 72 | — | 0090-elements-2.js |
| withNotes | 4015 | 10 | — | 0090-elements-2.js |
| previewFor | 4027 | 24 | — | 0090-elements-2.js |
| previewAnswer | 4052 | 9 | — | 0090-elements-2.js |
| previewRefs | 4064 | 9 | — | 0090-elements-2.js |
| stopPreview | 4075 | 1 | previewAgain | 0090-elements-2.js |
| runPreview | 4076 | 32 | previewAgain, previewBusy | 0090-elements-2.js |
| displayText | 4115 | 17 | — | 0090-elements-2.js |
| resultOf | 4134 | 1 | — | 0090-elements-2.js |
| shownText | 4135 | 6 | — | 0090-elements-2.js |
| displayResult | 4141 | 7 | — | 0090-elements-2.js |
| typedAgain | 4152 | 5 | — | 0090-elements-2.js |
| copyResultText | 4157 | 5 | — | 0090-elements-2.js |
| latexOf | 4165 | 31 | — | 0090-elements-2.js |
| unitsTeX | 4199 | 20 | — | 0090-elements-2.js |
| ungroupText | 4221 | 6 | — | 0090-elements-2.js |
| copyDisplayResult | 4227 | 4 | — | 0090-elements-2.js |
| resultText | 4231 | 4 | — | 0090-elements-2.js |
| splitMatrices | 4242 | 40 | — | 0090-elements-2.js |
| supText | 4295 | 1 | — | 0090-elements-2.js |
| topApprox | 4297 | 13 | — | 0090-elements-2.js |
| answerWords | 4313 | 6 | — | 0090-elements-2.js |
| resultLines | 4320 | 7 | — | 0090-elements-2.js |
| hasUnits | 4328 | 1 | — | 0090-elements-2.js |
| noEndZeros | 4336 | 7 | — | 0090-elements-2.js |
| numberNodes | 4346 | 41 | — | 0090-elements-2.js |
| plainInto | 4388 | 14 | — | 0090-elements-2.js |
| groupText | 4408 | 14 | — | 0090-elements-2.js |
| mathWords | 4426 | 62 | mathWordsMade | 0090-elements-2.js |
| mathInto | 4490 | 8 | — | 0090-elements-2.js |
| mjRedraw | 4521 | 37 | mjChain | 0090-elements-2.js |
| resultLine | 4558 | 7 | — | 0090-elements-2.js |
| showResult | 4565 | 20 | — | 0090-elements-2.js |
| showReply | 4585 | 1 | — | 0090-elements-2.js |
| fitLines | 4588 | 34 | — | 0090-elements-2.js |
| isMathWord | 4625 | 1 | — | 0090-elements-2.js |
| mathResult | 4628 | 5 | — | 0090-elements-2.js |
| isMisplaced | 4842 | 1 | — | 0090-elements-2.js |
| ignoredNote | 4843 | 6 | — | 0090-elements-2.js |
| argName | 4929 | 8 | — | 0090-elements-2.js |
| argNames | 4937 | 1 | — | 0090-elements-2.js |
| kindText | 4938 | 7 | — | 0090-elements-2.js |
| localMessage | 4947 | 16 | — | 0090-elements-2.js |
| sayable | 4971 | 1 | — | 0090-elements-2.js |
| POLE | 4972 | 1 | — | 0090-elements-2.js |
| UNDEFINED | 4973 | 1 | — | 0090-elements-2.js |
| typedCall | 4975 | 4 | — | 0090-elements-2.js |
| TOO_LARGE | 4979 | 1 | — | 0090-elements-2.js |

### Giac (2.1.0, feature/cas-giac, D-018 to D-020)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| casOn | 4990 | 1 | — | 0100-giac-1.js |
| casKind | 4994 | 4 | — | 0100-giac-1.js |
| lateReply | 4998 | 1 | — | 0100-giac-1.js |
| casUnsolved | 5000 | 10 | — | 0100-giac-1.js |
| typedDecimal | 5013 | 1 | — | 0100-giac-1.js |
| casApproxOnly | 5014 | 6 | — | 0100-giac-1.js |
| casAntiOdd | 5024 | 7 | — | 0100-giac-1.js |
| casHint | 5032 | 13 | — | 0100-giac-1.js |
| casLoad | 5048 | 4 | — | 0100-giac-1.js |
| CAS_FAIL | 5052 | 9 | — | 0100-giac-1.js |
| casFailText | 5063 | 1 | — | 0100-giac-1.js |
| casPlain | 5070 | 1 | — | 0100-giac-1.js |
| casShownPlain | 5071 | 1 | — | 0100-giac-1.js |
| casPlainReply | 5076 | 6 | — | 0100-giac-1.js |
| casChecks | 5085 | 1 | — | 0100-giac-1.js |
| casSame | 5086 | 1 | — | 0100-giac-1.js |
| casClose | 5086 | 1 | — | 0100-giac-1.js |
| casBoolNum | 5087 | 1 | — | 0100-giac-1.js |
| casCheck | 5087 | 1 | — | 0100-giac-1.js |
| casPoleFail | 5094 | 26 | — | 0100-giac-1.js |
| casSidesFail | 5124 | 21 | — | 0100-giac-1.js |
| casAngled | 5150 | 1 | — | 0100-giac-1.js |
| giacPairExact | 5156 | 16 | — | 0100-giac-1.js |
| casSigned | 5175 | 9 | — | 0100-giac-1.js |
| casTry | 5185 | 142 | casUsed | 0100-giac-1.js |
| withGiac | 5333 | 21 | — | 0100-giac-1.js |
| undoneMessage | 5356 | 65 | — | 0100-giac-1.js |
| whyNone | 5422 | 6 | — | 0100-giac-1.js |
| topArgs | 5429 | 10 | — | 0100-giac-1.js |
| orderNote | 5441 | 3 | — | 0100-giac-1.js |
| INFINITE_SUM | 5444 | 1 | — | 0100-giac-1.js |
| engineForm | 5445 | 1 | — | 0100-giac-1.js |
| exactAgain | 5456 | 11 | — | 0100-giac-1.js |
| fixIntegral | 5467 | 32 | — | 0100-giac-1.js |
| QUANTITY | 5505 | 15 | — | 0100-giac-1.js |
| quantityName | 5520 | 1 | — | 0100-giac-1.js |
| dimText | 5522 | 12 | — | 0100-giac-1.js |
| mismatchNote | 5534 | 4 | — | 0100-giac-1.js |
| unitsNamed | 5544 | 11 | — | 0100-giac-1.js |
| targetOf | 5556 | 19 | — | 0100-giac-1.js |
| dimSum | 5576 | 1 | — | 0100-giac-1.js |
| powersOf | 5577 | 1 | — | 0100-giac-1.js |
| sourceOf | 5579 | 17 | — | 0100-giac-1.js |
| KIND_NAME | 5598 | 1 | — | 0100-giac-1.js |
| oneOfKinds | 5599 | 1 | — | 0100-giac-1.js |
| otherKind | 5600 | 1 | — | 0100-giac-1.js |
| nearKind | 5603 | 2 | — | 0100-giac-1.js |
| showUnitLine | 5661 | 25 | — | 0100-giac-1.js |
| showPreview | 5694 | 8 | livePending, liveRes | 0100-giac-1.js |
| squashExpr | 5706 | 1 | — | 0100-giac-1.js |
| sameAsTyped | 5707 | 1 | — | 0100-giac-1.js |
| showPreviewIn | 5708 | 39 | — | 0100-giac-1.js |
| inchHint | 5750 | 10 | — | 0100-giac-1.js |
| zeroPowIn | 5764 | 1 | — | 0100-giac-1.js |
| symbolNote | 5767 | 21 | — | 0100-giac-1.js |
| inNote | 5789 | 4 | — | 0100-giac-1.js |
| inchNote | 5793 | 10 | — | 0100-giac-1.js |
| cutMessage | 5804 | 6 | — | 0100-giac-1.js |
| STARTING | 5811 | 1 | — | 0100-giac-1.js |
| fieldEnd | 5826 | 1 | — | 0100-giac-1.js |
| fieldStep | 5827 | 1 | — | 0100-giac-1.js |
| later | 5828 | 1 | — | 0100-giac-1.js |
| waits | 5829 | 1 | — | 0100-giac-1.js |
| commit | 5850 | 17 | committing, stopping | 0100-giac-1.js |
| sayNote | 5869 | 5 | — | 0100-giac-1.js |
| unanswered | 5876 | 7 | — | 0100-giac-1.js |
| exactCame | 5886 | 3 | — | 0100-giac-1.js |
| commitWork | 5889 | 270 | busyTimer, commitWaiting, committing, histPinned, olderLeft, stopping | 0100-giac-1.js |
| keptOpts | 6174 | 1 | — | 0100-giac-1.js |
| keptStale | 6175 | 1 | — | 0100-giac-1.js |
| keptGoesOn | 6179 | 1 | — | 0100-giac-1.js |
| flashRecorded | 6183 | 8 | flashTimer | 0100-giac-1.js |
| keptShow | 6194 | 11 | — | 0100-giac-1.js |
| keepLine | 6205 | 37 | kept, tapMarks | 0100-giac-1.js |
| keptFit | 6246 | 20 | — | 0100-giac-1.js |
| releaseKept | 6268 | 31 | kept | 0100-giac-1.js |
| keptRoom | 6300 | 1 | — | 0100-giac-1.js |
| keptCut | 6307 | 50 | — | 0100-giac-1.js |
| keptStillNewest | 6358 | 5 | — | 0100-giac-1.js |
| refreshDefined | 6383 | 15 | defCount | 0100-giac-1.js |
| saveArgs | 6416 | 16 | — | 0100-giac-1.js |
| definitionKept | 6434 | 23 | — | 0100-giac-1.js |
| definitionMade | 6457 | 11 | — | 0100-giac-1.js |
| setInput | 6468 | 12 | — | 0100-giac-1.js |
| hasAns | 6486 | 1 | — | 0110-giac-2.js |
| ansResolved | 6487 | 14 | — | 0110-giac-2.js |
| nativeFailed | 6508 | 7 | — | 0110-giac-2.js |
| announce | 6540 | 7 | — | 0110-giac-2.js |
| formBoxes | 6573 | 1 | — | 0110-giac-2.js |
| cfRow | 6575 | 1 | — | 0110-giac-2.js |
| cfCol | 6576 | 1 | — | 0110-giac-2.js |
| cfOp | 6577 | 1 | — | 0110-giac-2.js |
| cfBig | 6578 | 1 | — | 0110-giac-2.js |
| cfT | 6579 | 1 | — | 0110-giac-2.js |
| cfLbl | 6580 | 1 | — | 0110-giac-2.js |
| textWidth | 6680 | 1 | — | 0110-giac-2.js |
| cfTeX | 6682 | 1 | — | 0110-giac-2.js |
| renderTeX | 6683 | 4 | — | 0110-giac-2.js |
| scanBox | 6691 | 11 | — | 0110-giac-2.js |
| boxText | 6703 | 5 | — | 0110-giac-2.js |
| asUnknown | 6711 | 5 | — | 0110-giac-2.js |
| formUnknown | 6719 | 1 | — | 0110-giac-2.js |
| formDefinedVar | 6721 | 9 | — | 0110-giac-2.js |
| formVar | 6731 | 5 | — | 0110-giac-2.js |
| formValue | 6736 | 10 | — | 0110-giac-2.js |
| eqNames | 6747 | 4 | — | 0110-giac-2.js |
| countEq | 6751 | 1 | — | 0110-giac-2.js |
| formProblems | 6753 | 36 | — | 0110-giac-2.js |
| formMissing | 6790 | 9 | — | 0110-giac-2.js |
| openForm | 6800 | 123 | editTarget | 0110-giac-2.js |
| makeFormBox | 6923 | 47 | editTarget | 0110-giac-2.js |
| parseMatrix | 6985 | 24 | — | 0110-giac-2.js |
| matrixLayout | 7009 | 50 | — | 0110-giac-2.js |
| saveMatrixCells | 7059 | 3 | — | 0110-giac-2.js |
| buildMatrixGrid | 7063 | 34 | editTarget | 0110-giac-2.js |
| cellPos | 7098 | 7 | — | 0110-giac-2.js |
| showCellPos | 7105 | 5 | — | 0110-giac-2.js |
| matrixExpr | 7110 | 27 | — | 0110-giac-2.js |
| equationsLayout | 7139 | 10 | — | 0110-giac-2.js |
| saveEqCells | 7149 | 1 | — | 0110-giac-2.js |
| buildEquations | 7150 | 34 | editTarget | 0110-giac-2.js |
| eqHint | 7184 | 2 | — | 0110-giac-2.js |
| removeEquation | 7186 | 10 | — | 0110-giac-2.js |
| eqVarNames | 7197 | 6 | — | 0110-giac-2.js |
| eqSide | 7204 | 5 | — | 0110-giac-2.js |
| solveExpr | 7209 | 13 | — | 0110-giac-2.js |
| matrixProblem | 7223 | 4 | — | 0110-giac-2.js |
| closeForm | 7227 | 11 | editTarget | 0110-giac-2.js |
| formNext | 7239 | 4 | — | 0110-giac-2.js |
| focusBox | 7246 | 8 | editTarget | 0110-giac-2.js |
| formMove | 7255 | 11 | — | 0110-giac-2.js |
| formEnter | 7269 | 17 | — | 0110-giac-2.js |
| formChanged | 7286 | 68 | — | 0110-giac-2.js |
| revealResult | 7358 | 14 | — | 0110-giac-2.js |
| formInsert | 7373 | 17 | — | 0110-giac-2.js |
| formCalculate | 7390 | 16 | editTarget | 0110-giac-2.js |
| formSnapshot | 7423 | 8 | — | 0110-giac-2.js |
| formRestore | 7431 | 8 | — | 0110-giac-2.js |
| formRemember | 7440 | 19 | — | 0110-giac-2.js |
| keepDraft | 7462 | 5 | — | 0110-giac-2.js |
| updateFormBar | 7467 | 5 | — | 0110-giac-2.js |
| formStep | 7473 | 14 | — | 0110-giac-2.js |
| formClear | 7487 | 10 | editTarget | 0110-giac-2.js |
| formMenu | 7498 | 23 | — | 0110-giac-2.js |
| matrixCells | 7522 | 10 | — | 0110-giac-2.js |
| setMatrixCells | 7532 | 12 | editTarget | 0110-giac-2.js |
| matrixEdit | 7545 | 8 | — | 0110-giac-2.js |
| tableIn | 7562 | 18 | — | 0110-giac-2.js |
| splitRow | 7580 | 1 | — | 0110-giac-2.js |
| pasteValue | 7596 | 6 | — | 0110-giac-2.js |
| ungroupPasted | 7604 | 10 | — | 0110-giac-2.js |
| pastedValues | 7615 | 7 | — | 0110-giac-2.js |
| pastedCells | 7623 | 8 | — | 0110-giac-2.js |
| pasteText | 7633 | 6 | — | 0110-giac-2.js |
| clipApi | 7642 | 1 | — | 0110-giac-2.js |
| clipShow | 7645 | 4 | — | 0110-giac-2.js |
| clipLook | 7649 | 8 | — | 0110-giac-2.js |
| clipPaste | 7657 | 11 | — | 0110-giac-2.js |
| pasteChoice | 7670 | 62 | — | 0110-giac-2.js |
| pastedExpr | 7739 | 9 | — | 0110-giac-2.js |
| pasteToHistory | 7748 | 29 | — | 0110-giac-2.js |
| undoPasteToHistory | 7777 | 27 | — | 0110-giac-2.js |
| parseBlock | 7805 | 14 | — | 0110-giac-2.js |
| matrixPaste | 7819 | 21 | — | 0110-giac-2.js |
| formPaste | 7840 | 28 | — | 0110-giac-2.js |
| splitTop | 7870 | 11 | — | 0110-giac-2.js |
| formFromExpr | 7881 | 41 | — | 0110-giac-2.js |
| markFaultyBox | 7924 | 9 | — | 0110-giac-2.js |
| hasX | 7939 | 1 | — | 0110-giac-2.js |
| r6 | 7940 | 1 | — | 0110-giac-2.js |
| eqVars | 7941 | 4 | — | 0110-giac-2.js |
| formGraphable | 7945 | 19 | — | 0110-giac-2.js |
| resultNumbers | 7965 | 12 | — | 0110-giac-2.js |
| around | 7977 | 1 | — | 0110-giac-2.js |
| pairText | 7979 | 1 | — | 0110-giac-2.js |
| formGraph | 7980 | 83 | — | 0120-giac-3.js |
| plotMatrixRows | 8064 | 11 | — | 0120-giac-3.js |
| plotSystem | 8076 | 15 | — | 0120-giac-3.js |
| matrixRows | 8102 | 15 | — | 0120-giac-3.js |
| graphRoute | 8117 | 39 | — | 0120-giac-3.js |
| graphOf | 8156 | 23 | — | 0120-giac-3.js |
| graphLabel | 8180 | 2 | — | 0120-giac-3.js |
| plottable | 8187 | 3 | — | 0120-giac-3.js |
| updateNextBox | 8196 | 1 | — | 0120-giac-3.js |
| beforeClose | 8198 | 4 | — | 0120-giac-3.js |
| selectBox | 8204 | 17 | — | 0120-giac-3.js |
| firstPart | 8223 | 1 | — | 0120-giac-3.js |
| referenceParts | 8237 | 1 | — | 0120-giac-3.js |
| referenceText | 8238 | 1 | — | 0120-giac-3.js |
| replaceRefs | 8239 | 1 | — | 0120-giac-3.js |
| lineRefs | 8241 | 1 | — | 0120-giac-3.js |
| expandLineRefs | 8242 | 20 | — | 0120-giac-3.js |
| bareOfRefs | 8269 | 1 | — | 0120-giac-3.js |
| resolveRefs | 8291 | 1 | — | 0120-giac-3.js |
| asValue | 8294 | 1 | — | 0120-giac-3.js |
| refsPut | 8296 | 23 | — | 0120-giac-3.js |
| putAns | 8325 | 8 | — | 0120-giac-3.js |
| ansPutIn | 8336 | 1 | — | 0120-giac-3.js |
| isOwnName | 8347 | 1 | — | 0120-giac-3.js |
| ansApart | 8348 | 1 | — | 0120-giac-3.js |
| ansFixed | 8349 | 12 | — | 0120-giac-3.js |
| ansNot | 8361 | 4 | — | 0120-giac-3.js |
| expandHistRefs | 8375 | 1 | — | 0120-giac-3.js |
| hasConstant | 8408 | 4 | — | 0120-giac-3.js |
| rowValue | 8413 | 9 | — | 0120-giac-3.js |
| wrapValue | 8427 | 1 | — | 0120-giac-3.js |
| shownRoundNote | 8430 | 7 | — | 0120-giac-3.js |
| roundHowText | 8438 | 5 | — | 0120-giac-3.js |
| legacyInsertText | 8444 | 1 | — | 0120-giac-3.js |
| approxDecimal | 8450 | 1 | — | 0120-giac-3.js |
| sureZeros | 8455 | 6 | — | 0120-giac-3.js |
| endsOf | 8462 | 4 | — | 0120-giac-3.js |
| farFrom | 8467 | 8 | — | 0120-giac-3.js |
| halfUlp | 8476 | 1 | — | 0120-giac-3.js |
| keptValue | 8484 | 11 | — | 0120-giac-3.js |
| applyUnc | 8497 | 1 | — | 0120-giac-3.js |
| settlePM | 8502 | 1 | — | 0120-giac-3.js |
| settleUnc | 8507 | 24 | — | 0120-giac-3.js |
| pmRight | 8548 | 1 | — | 0120-giac-3.js |
| lossKind | 8549 | 14 | — | 0120-giac-3.js |
| decNoEndZeros | 8564 | 1 | — | 0120-giac-3.js |
| lossFound | 8568 | 18 | — | 0120-giac-3.js |
| settleLoss | 8588 | 35 | — | 0120-giac-3.js |
| lossPreview | 8625 | 6 | — | 0120-giac-3.js |
| decParts | 8633 | 1 | — | 0120-giac-3.js |
| sigDigits | 8635 | 1 | — | 0120-giac-3.js |
| roundSig | 8637 | 1 | — | 0120-giac-3.js |
| decAgree | 8639 | 1 | — | 0120-giac-3.js |
| curPrecision | 8641 | 1 | — | 0120-giac-3.js |
| ansPrecision | 8645 | 1 | — | 0120-giac-3.js |
| ansBack | 8661 | 10 | ansLater | 0120-giac-3.js |
| isSure | 8679 | 1 | — | 0120-giac-3.js |
| bigGet | 8685 | 1 | — | 0120-giac-3.js |
| forgetWorked | 8688 | 1 | — | 0120-giac-3.js |
| bigTried | 8689 | 1 | — | 0120-giac-3.js |
| hpGet | 8690 | 1 | — | 0120-giac-3.js |
| selUnc | 8694 | 5 | — | 0120-giac-3.js |
| lineUsable | 8700 | 1 | — | 0120-giac-3.js |
| refApprox | 8702 | 7 | — | 0120-giac-3.js |
| refineRefs | 8713 | 36 | — | 0120-giac-3.js |
| askExact | 8759 | 8 | — | 0120-giac-3.js |
| askValue | 8767 | 14 | — | 0120-giac-3.js |
| sameAsShown | 8783 | 23 | — | 0120-giac-3.js |
| knowSure | 8808 | 26 | — | 0120-giac-3.js |
| sureRefs | 8835 | 6 | — | 0120-giac-3.js |
| lineAgain | 8846 | 1 | — | 0120-giac-3.js |
| ungrouped | 8847 | 1 | — | 0120-giac-3.js |
| bigExact | 8848 | 28 | — | 0120-giac-3.js |
| endsWithValue | 8889 | 11 | — | 0120-giac-3.js |
| startsWithValue | 8901 | 6 | — | 0120-giac-3.js |
| isFunctionName | 8907 | 4 | — | 0120-giac-3.js |
| insertResult | 8912 | 37 | tapRef | 0120-giac-3.js |
| addTapMark | 8951 | 9 | — | 0120-giac-3.js |
| dropTapMark | 8960 | 1 | tapMarks | 0120-giac-3.js |
| pruneTapMarks | 8962 | 6 | tapMarks | 0120-giac-3.js |
| tapMarkOf | 8968 | 1 | — | 0120-giac-3.js |
| paintTapMark | 8969 | 8 | — | 0120-giac-3.js |
| paintTapMarks | 8977 | 1 | — | 0120-giac-3.js |
| renderHistory | 8985 | 39 | histPinned, olderLeft | 0120-giac-3.js |
| drawOlderLater | 9024 | 6 | — | 0120-giac-3.js |
| drawOlder | 9030 | 17 | olderLeft | 0120-giac-3.js |
| drawAllOlder | 9048 | 1 | — | 0120-giac-3.js |
| prettyExpr | 9052 | 12 | — | 0120-giac-3.js |
| historyItem | 9065 | 61 | — | 0120-giac-3.js |
| fitResultBox | 9128 | 21 | — | 0120-giac-3.js |
| fitMatrices | 9154 | 16 | — | 0120-giac-3.js |
| oneItems | 9177 | 1 | — | 0120-giac-3.js |
| oneLinesOff | 9178 | 1 | — | 0120-giac-3.js |
| oneLineMay | 9179 | 11 | — | 0120-giac-3.js |
| oneLines | 9190 | 14 | — | 0120-giac-3.js |
| edgeFade | 9206 | 6 | — | 0120-giac-3.js |
| fadeSel | 9216 | 1 | — | 0120-giac-3.js |
| fadesIn | 9217 | 6 | — | 0120-giac-3.js |
| dropStrayClick | 9230 | 9 | — | 0120-giac-3.js |
| bindLongPress | 9243 | 27 | — | 0120-giac-3.js |
| placeNumbers | 9274 | 46 | numQ | 0120-giac-3.js |
| lineFsMax | 9326 | 1 | — | 0120-giac-3.js |
| lineFsApply | 9327 | 8 | — | 0120-giac-3.js |
| lineSizeSheet | 9335 | 34 | sheetResolve | 0120-giac-3.js |
| menuName | 9370 | 1 | — | 0120-giac-3.js |
| historyMenu | 9371 | 93 | — | 0120-giac-3.js |
| functionOfX | 9466 | 8 | — | 0120-giac-3.js |
| outerParens | 9475 | 5 | — | 0120-giac-3.js |

### next steps and details (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| nextSteps | 9490 | 57 | — | 0130-next-steps-and-details-1.js |
| moneyOf | 9549 | 7 | — | 0130-next-steps-and-details-1.js |
| toolWith | 9559 | 9 | — | 0130-next-steps-and-details-1.js |
| convertWith | 9569 | 13 | — | 0130-next-steps-and-details-1.js |
| runStep | 9582 | 5 | — | 0130-next-steps-and-details-1.js |
| runStepOnly | 9587 | 12 | — | 0130-next-steps-and-details-1.js |
| formSays | 9600 | 1 | — | 0130-next-steps-and-details-1.js |
| keepWithOpts | 9602 | 10 | — | 0130-next-steps-and-details-1.js |
| refreshSteps | 9615 | 3 | — | 0130-next-steps-and-details-1.js |
| refreshStepsNow | 9618 | 14 | — | 0130-next-steps-and-details-1.js |
| vtDec | 9639 | 6 | — | 0130-next-steps-and-details-1.js |
| vtScale | 9645 | 1 | — | 0130-next-steps-and-details-1.js |
| vtText | 9646 | 6 | — | 0130-next-steps-and-details-1.js |
| vtXs | 9653 | 26 | — | 0130-next-steps-and-details-1.js |
| vtAsk | 9683 | 1 | — | 0130-next-steps-and-details-1.js |
| vtShown | 9684 | 4 | — | 0130-next-steps-and-details-1.js |
| vtValue | 9688 | 18 | — | 0130-next-steps-and-details-1.js |
| openValueTable | 9706 | 109 | — | 0130-next-steps-and-details-1.js |
| detailRows | 9824 | 41 | — | 0130-next-steps-and-details-1.js |
| openWhole | 9872 | 191 | wvCancel | 0130-next-steps-and-details-1.js |
| openDetails | 10063 | 61 | sheetResolve | 0130-next-steps-and-details-1.js |
| detailGraph | 10125 | 34 | — | 0130-next-steps-and-details-1.js |
| unitRows | 10160 | 21 | — | 0130-next-steps-and-details-1.js |
| rowActions | 10181 | 7 | — | 0130-next-steps-and-details-1.js |
| stepRaw | 11295 | 13 | — | 0140-next-steps-and-details-2.js |
| stepFits | 11309 | 2 | — | 0140-next-steps-and-details-2.js |
| factoredAnswer | 11312 | 1 | — | 0140-next-steps-and-details-2.js |
| stepCommand | 11318 | 1 | — | 0140-next-steps-and-details-2.js |
| stepJob | 11319 | 16 | — | 0140-next-steps-and-details-2.js |
| STEP_OPTS | 11336 | 1 | — | 0140-next-steps-and-details-2.js |
| stepKeepOpts | 11340 | 1 | — | 0140-next-steps-and-details-2.js |
| stepNum | 11341 | 12 | — | 0140-next-steps-and-details-2.js |
| stepValues | 11353 | 8 | — | 0140-next-steps-and-details-2.js |
| stepCheck | 11363 | 60 | — | 0140-next-steps-and-details-2.js |
| stepCheck2 | 11425 | 38 | — | 0140-next-steps-and-details-2.js |
| openSteps | 11465 | 132 | histPinned, sheetResolve | 0140-next-steps-and-details-2.js |
| historyChanged | 11598 | 7 | — | 0140-next-steps-and-details-2.js |

### a line of the history edited in place (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| showFromBand | 11640 | 7 | fromBand | 0150-a-line-of-the.js |
| hideFromBand | 11647 | 1 | fromBand | 0150-a-line-of-the.js |
| editFromBand | 11648 | 8 | — | 0150-a-line-of-the.js |
| angleIn | 11660 | 1 | — | 0150-a-line-of-the.js |
| ANGLE_NAME | 11661 | 1 | — | 0150-a-line-of-the.js |
| lineOpts | 11662 | 1 | — | 0150-a-line-of-the.js |
| angleNote | 11663 | 6 | — | 0150-a-line-of-the.js |
| startHistEdit | 11669 | 26 | histEdit | 0150-a-line-of-the.js |
| markEditing | 11695 | 1 | — | 0150-a-line-of-the.js |
| toolLinePassed | 11709 | 7 | — | 0150-a-line-of-the.js |
| addToolLine | 11716 | 16 | histPinned | 0150-a-line-of-the.js |
| syncLiveRow | 11732 | 62 | — | 0150-a-line-of-the.js |
| liveCell | 11801 | 41 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| fromCell | 11843 | 7 | — | 0150-a-line-of-the.js |
| caretX | 11852 | 1 | — | 0150-a-line-of-the.js |
| liveCaret | 11861 | 9 | — | 0150-a-line-of-the.js |
| liveCellOff | 11870 | 7 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| cellSpot | 11880 | 14 | — | 0150-a-line-of-the.js |
| caretKept | 11896 | 7 | — | 0150-a-line-of-the.js |
| caretDown | 11904 | 5 | — | 0150-a-line-of-the.js |
| revealCaret | 11910 | 16 | histPinned | 0150-a-line-of-the.js |
| queueLive | 11926 | 1 | liveQ | 0150-a-line-of-the.js |
| endHistEdit | 11931 | 11 | histEdit | 0150-a-line-of-the.js |
| defName | 11943 | 1 | — | 0150-a-line-of-the.js |
| escRe | 11944 | 1 | — | 0150-a-line-of-the.js |
| ansUses | 11946 | 1 | — | 0150-a-line-of-the.js |
| keptUses | 11949 | 1 | — | 0150-a-line-of-the.js |
| askUsesOf | 11955 | 9 | — | 0150-a-line-of-the.js |
| mayHide | 11968 | 1 | — | 0150-a-line-of-the.js |
| fillUses | 11969 | 1 | — | 0150-a-line-of-the.js |
| usesNow | 11971 | 6 | — | 0150-a-line-of-the.js |
| noAnsYet | 11978 | 4 | — | 0150-a-line-of-the.js |
| ansGone | 11999 | 10 | — | 0150-a-line-of-the.js |
| ansIdx | 12010 | 1 | — | 0150-a-line-of-the.js |
| editRefs | 12021 | 17 | — | 0150-a-line-of-the.js |
| ownAns | 12042 | 9 | — | 0150-a-line-of-the.js |
| heldFor | 12052 | 6 | — | 0150-a-line-of-the.js |
| memValue | 12062 | 6 | — | 0150-a-line-of-the.js |
| memPut | 12069 | 1 | — | 0150-a-line-of-the.js |
| snapEntry | 12077 | 1 | — | 0150-a-line-of-the.js |
| putEntry | 12078 | 1 | — | 0150-a-line-of-the.js |
| usedBelow | 12127 | 1 | — | 0150-a-line-of-the.js |
| recalcLine | 12131 | 10 | — | 0150-a-line-of-the.js |
| recalcNamed | 12141 | 44 | — | 0150-a-line-of-the.js |
| hasHistoryRoom | 12190 | 14 | — | 0150-a-line-of-the.js |
| defAbove | 12208 | 1 | — | 0150-a-line-of-the.js |
| usedNames | 12209 | 1 | — | 0150-a-line-of-the.js |
| namesOf | 12210 | 1 | — | 0150-a-line-of-the.js |
| isFunction | 12211 | 1 | — | 0150-a-line-of-the.js |
| usedInDef | 12214 | 4 | — | 0150-a-line-of-the.js |
| namesAt | 12219 | 6 | — | 0150-a-line-of-the.js |
| namesPast | 12226 | 1 | — | 0150-a-line-of-the.js |
| giveLine | 12229 | 13 | — | 0150-a-line-of-the.js |
| giveNames | 12242 | 1 | — | 0150-a-line-of-the.js |
| namesBack | 12244 | 7 | — | 0150-a-line-of-the.js |
| editDependents | 12255 | 8 | — | 0150-a-line-of-the.js |
| dependentsOf | 12263 | 25 | — | 0150-a-line-of-the.js |
| isAnsNow | 12291 | 1 | — | 0150-a-line-of-the.js |
| engineAsHistory | 12293 | 14 | — | 0150-a-line-of-the.js |
| redrawEntries | 12307 | 12 | — | 0150-a-line-of-the.js |
| revealHistLine | 12323 | 33 | histPinned, histReveal | 0150-a-line-of-the.js |
| flashLines | 12357 | 11 | — | 0150-a-line-of-the.js |
| madeOf | 12371 | 6 | — | 0150-a-line-of-the.js |
| oneNumber | 12378 | 1 | — | 0150-a-line-of-the.js |
| readingNote | 12379 | 7 | — | 0150-a-line-of-the.js |
| heldHistEdit | 12391 | 5 | — | 0150-a-line-of-the.js |
| applyHistEdit | 12396 | 161 | histEdit | 0150-a-line-of-the.js |
| tapButton | 12558 | 6 | — | 0150-a-line-of-the.js |
| sheet | 12568 | 18 | sheetResolve | 0150-a-line-of-the.js |
| closeSheet | 12586 | 9 | sheetResolve | 0150-a-line-of-the.js |
| confirmSheet | 12595 | 3 | — | 0150-a-line-of-the.js |
| MOVED | 12616 | 6 | — | 0150-a-line-of-the.js |
| buildDrawer | 12622 | 21 | — | 0150-a-line-of-the.js |
| openDrawer | 12643 | 6 | — | 0150-a-line-of-the.js |
| closeDrawer | 12649 | 8 | — | 0150-a-line-of-the.js |
| historyActions | 12659 | 12 | — | 0150-a-line-of-the.js |
| menuAction | 12674 | 24 | — | 0150-a-line-of-the.js |
| emptyHistoryToast | 12706 | 5 | — | 0150-a-line-of-the.js |
| clearAllHistory | 12711 | 38 | clearUndo, histNo | 0150-a-line-of-the.js |
| remapRefsOutside | 12750 | 15 | undoText | 0150-a-line-of-the.js |
| sheetName | 12780 | 4 | — | 0150-a-line-of-the.js |
| layers | 12784 | 17 | — | 0150-a-line-of-the.js |
| panel | 12803 | 39 | — | 0150-a-line-of-the.js |
| pinAnswer | 12848 | 72 | — | 0150-a-line-of-the.js |
| fitTitle | 12923 | 7 | — | 0150-a-line-of-the.js |
| closePanel | 12931 | 13 | — | 0150-a-line-of-the.js |
| recalcWithDigits | 12948 | 50 | — | 0150-a-line-of-the.js |
| openRates | 12999 | 27 | ratesTime | 0150-a-line-of-the.js |
| promptSheet | 13029 | 20 | sheetResolve | 0150-a-line-of-the.js |

### examples

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| takeNextOpts | 13056 | 1 | nextOpts | 0160-examples.js |
| STARTERS | 13061 | 14 | — | 0160-examples.js |
| runStarter | 13075 | 6 | nextOpts | 0160-examples.js |
| inRadians | 13085 | 1 | — | 0160-examples.js |
| useExample | 13227 | 4 | — | 0160-examples.js |
| openExamples | 13231 | 31 | — | 0160-examples.js |

### catalogs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| loadCatalog | 13267 | 8 | — | 0170-catalogs.js |
| readCatalog | 13282 | 33 | — | 0170-catalogs.js |
| addPrefixed | 13348 | 8 | — | 0170-catalogs.js |
| addCurrencies | 13356 | 7 | — | 0170-catalogs.js |
| catName | 13404 | 1 | — | 0170-catalogs.js |
| openCatalog | 13574 | 67 | — | 0170-catalogs.js |
| localName | 13646 | 8 | — | 0170-catalogs.js |
| catalogRow | 13654 | 39 | — | 0170-catalogs.js |
| syntaxArgs | 13694 | 6 | — | 0170-catalogs.js |
| argSep | 13702 | 1 | — | 0170-catalogs.js |
| syntaxText | 13703 | 9 | — | 0170-catalogs.js |
| functionTemplate | 13714 | 4 | — | 0170-catalogs.js |
| useItem | 13718 | 5 | — | 0170-catalogs.js |
| unitText | 13761 | 5 | — | 0170-catalogs.js |
| loadSugData | 13766 | 7 | sugLoading | 0170-catalogs.js |
| buildSugData | 13773 | 26 | sugData | 0170-catalogs.js |
| sugContext | 13801 | 16 | — | 0170-catalogs.js |
| lookupUnit | 13817 | 15 | — | 0170-catalogs.js |
| unitsIn | 13834 | 14 | — | 0170-catalogs.js |
| unitNote | 13848 | 1 | — | 0170-catalogs.js |
| conversionChips | 13888 | 13 | — | 0170-catalogs.js |
| nameChips | 13903 | 40 | — | 0170-catalogs.js |
| unitCategory | 13944 | 4 | — | 0170-catalogs.js |
| showSuggest | 13948 | 11 | — | 0170-catalogs.js |
| applySuggest | 13960 | 22 | — | 0170-catalogs.js |
| ARG_WORDS | 13987 | 40 | — | 0170-catalogs.js |
| ARG_FUNCS | 14029 | 62 | — | 0170-catalogs.js |
| argContext | 14097 | 18 | — | 0170-catalogs.js |
| updateArgHint | 14115 | 32 | ahHidden, ahOpen | 0170-catalogs.js |
| updateSuggest | 14152 | 16 | — | 0170-catalogs.js |

### plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| kindName | 14184 | 1 | — | 0180-plot.js |
| topParts | 14186 | 12 | — | 0180-plot.js |
| topEquals | 14199 | 9 | — | 0180-plot.js |
| polarText | 14209 | 1 | — | 0180-plot.js |
| lineItems | 14211 | 28 | — | 0180-plot.js |
| equal2dKey | 14243 | 1 | — | 0180-plot.js |
| equal2dFor | 14244 | 9 | — | 0180-plot.js |
| plotItems | 14253 | 7 | — | 0180-plot.js |
| itemDefines | 14263 | 1 | — | 0180-plot.js |
| boxKind | 14278 | 1 | — | 0180-plot.js |
| tRange | 14280 | 1 | — | 0180-plot.js |
| sampleCurve | 14282 | 28 | — | 0180-plot.js |
| marchCells | 14312 | 48 | — | 0180-plot.js |
| gridAxis | 14360 | 1 | — | 0180-plot.js |
| computeImplicit | 14362 | 50 | — | 0180-plot.js |
| implicitWindow | 14413 | 8 | — | 0180-plot.js |
| shownExpr | 14424 | 1 | — | 0180-plot.js |

### sliders (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| slIsLetter | 14436 | 1 | — | 0190-sliders.js |
| fkLetters | 14439 | 4 | — | 0190-sliders.js |
| sliderLetters | 14443 | 10 | — | 0190-sliders.js |
| withSliders | 14454 | 4 | — | 0190-sliders.js |
| sliderOf | 14461 | 9 | — | 0190-sliders.js |
| sliderSet | 14470 | 5 | — | 0190-sliders.js |
| sliderValues | 14475 | 5 | — | 0190-sliders.js |
| sliderShown | 14480 | 1 | — | 0190-sliders.js |
| sliderBox | 14483 | 127 | sheetResolve | 0190-sliders.js |
| sliderRedraw2d | 14611 | 22 | — | 0190-sliders.js |
| sliderGif | 14635 | 39 | — | 0190-sliders.js |
| frameWithBand | 14675 | 12 | — | 0190-sliders.js |
| closedCurve | 14689 | 6 | — | 0190-sliders.js |
| selfCrossings | 14701 | 35 | — | 0190-sliders.js |
| crossesItself | 14736 | 40 | — | 0190-sliders.js |
| polarCover | 14785 | 42 | — | 0190-sliders.js |
| overlapShare | 14827 | 38 | — | 0190-sliders.js |
| polarAreaParts | 14867 | 31 | — | 0190-sliders.js |
| curvesBoxOf | 14898 | 1 | — | 0190-sliders.js |
| curveValue | 14899 | 21 | — | 0190-sliders.js |
| curveToolsChanged | 14920 | 23 | — | 0190-sliders.js |
| computeCurves | 14943 | 12 | — | 0190-sliders.js |
| curvesBox | 14956 | 8 | — | 0190-sliders.js |
| drawCurves | 14964 | 19 | — | 0190-sliders.js |
| nearestCurvePoint | 14984 | 10 | — | 0190-sliders.js |
| openPlot | 14994 | 213 | — | 0190-sliders.js |
| openPlotWith | 15215 | 30 | — | 0190-sliders.js |
| askEngine | 15250 | 4 | — | 0190-sliders.js |
| askNumber | 15259 | 4 | — | 0190-sliders.js |
| askText | 15265 | 1 | — | 0190-sliders.js |
| withoutC | 15269 | 8 | — | 0190-sliders.js |
| applyPending | 15278 | 45 | — | 0190-sliders.js |
| compute | 15323 | 98 | — | 0190-sliders.js |
| autoView | 15421 | 50 | — | 0190-sliders.js |
| ctlRoom | 15472 | 4 | — | 0190-sliders.js |
| withoutRoom | 15477 | 5 | — | 0190-sliders.js |
| gifRoom | 15483 | 5 | — | 0190-sliders.js |
| niceStep | 15488 | 6 | — | 0190-sliders.js |
| fmt | 15495 | 7 | — | 0190-sliders.js |
| gridValues | 15504 | 8 | — | 0190-sliders.js |
| viewOk | 15513 | 4 | — | 0190-sliders.js |
| draw | 15517 | 108 | — | 0190-sliders.js |
| drawAreaEdges | 15628 | 27 | — | 0190-sliders.js |
| shortValue | 15657 | 10 | — | 0190-sliders.js |
| zoom | 15667 | 11 | — | 0190-sliders.js |
| setupPlotGestures | 15698 | 134 | — | 0190-sliders.js |
| showPoint | 15832 | 22 | — | 0190-sliders.js |
| setItems | 15855 | 29 | — | 0190-sliders.js |

### calculus in the 2D graph

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildCalc2d | 15887 | 45 | — | 0200-calculus-in-the-2d.js |
| measRound | 15935 | 1 | — | 0200-calculus-in-the-2d.js |
| measShow | 15936 | 4 | — | 0200-calculus-in-the-2d.js |
| measAnswer | 15941 | 13 | — | 0200-calculus-in-the-2d.js |
| measBegin | 15957 | 4 | — | 0200-calculus-in-the-2d.js |
| measSeen | 15961 | 1 | — | 0200-calculus-in-the-2d.js |
| buildMeasure2d | 15962 | 14 | — | 0200-calculus-in-the-2d.js |
| measTap | 15977 | 29 | — | 0200-calculus-in-the-2d.js |
| calcFunctionsChanged | 16006 | 10 | — | 0200-calculus-in-the-2d.js |
| drawTangent | 16020 | 21 | — | 0200-calculus-in-the-2d.js |
| markFeatures | 16045 | 52 | — | 0200-calculus-in-the-2d.js |

### integrals for lengths, areas, volumes and surfaces (exact or numeric)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| iOpts | 16107 | 1 | — | 0210-integrals-for-lengths-areas.js |
| sampleOpts | 16112 | 1 | — | 0210-integrals-for-lengths-areas.js |
| fullTurn | 16113 | 1 | — | 0210-integrals-for-lengths-areas.js |
| subXY | 16115 | 1 | — | 0210-integrals-for-lengths-areas.js |
| absBars | 16119 | 10 | — | 0210-integrals-for-lengths-areas.js |
| arcText | 16131 | 13 | — | 0210-integrals-for-lengths-areas.js |
| symText | 16145 | 5 | — | 0210-integrals-for-lengths-areas.js |
| surfaceText | 16151 | 4 | — | 0210-integrals-for-lengths-areas.js |
| exactIntegral | 16160 | 24 | — | 0210-integrals-for-lengths-areas.js |
| sumVector | 16186 | 11 | — | 0210-integrals-for-lengths-areas.js |
| tsIntegral | 16204 | 22 | — | 0210-integrals-for-lengths-areas.js |
| halved | 16228 | 10 | — | 0210-integrals-for-lengths-areas.js |
| tsResult | 16240 | 8 | — | 0210-integrals-for-lengths-areas.js |
| trustedDigits | 16249 | 1 | — | 0210-integrals-for-lengths-areas.js |
| nothing | 16252 | 1 | — | 0210-integrals-for-lengths-areas.js |
| trusted | 16254 | 1 | — | 0210-integrals-for-lengths-areas.js |
| gkParts | 16262 | 14 | — | 0210-integrals-for-lengths-areas.js |
| tsAnnulus | 16282 | 22 | — | 0210-integrals-for-lengths-areas.js |
| simpsonTurn | 16305 | 8 | — | 0210-integrals-for-lengths-areas.js |
| tsDisk | 16313 | 1 | — | 0210-integrals-for-lengths-areas.js |
| roundIntegrand | 16315 | 11 | — | 0210-integrals-for-lengths-areas.js |
| simpsonRect | 16329 | 26 | — | 0210-integrals-for-lengths-areas.js |
| fmtV | 16355 | 1 | — | 0210-integrals-for-lengths-areas.js |
| bestValue | 16357 | 5 | — | 0210-integrals-for-lengths-areas.js |
| sumValues | 16363 | 15 | — | 0210-integrals-for-lengths-areas.js |
| valueShown | 16385 | 1 | — | 0210-integrals-for-lengths-areas.js |
| exactForm | 16387 | 7 | — | 0210-integrals-for-lengths-areas.js |

### only where the functions have real values (1.9.3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| simpleIn | 16407 | 22 | — | 0220-only-where-the-functions.js |
| realSamples | 16430 | 5 | — | 0220-only-where-the-functions.js |
| nonRealAt | 16436 | 5 | — | 0220-only-where-the-functions.js |
| realEdge | 16443 | 19 | — | 0220-only-where-the-functions.js |
| realIntervals | 16465 | 30 | — | 0220-only-where-the-functions.js |
| fineSamples | 16496 | 4 | — | 0220-only-where-the-functions.js |
| endSamples | 16502 | 6 | — | 0220-only-where-the-functions.js |
| breakIn | 16512 | 31 | — | 0220-only-where-the-functions.js |
| breaksOf | 16544 | 19 | — | 0220-only-where-the-functions.js |
| valuesAt | 16564 | 1 | — | 0220-only-where-the-functions.js |
| smoothAt | 16566 | 9 | — | 0220-only-where-the-functions.js |
| cornerIn | 16576 | 16 | — | 0220-only-where-the-functions.js |
| topIn | 16594 | 7 | — | 0220-only-where-the-functions.js |
| partsAt | 16602 | 5 | — | 0220-only-where-the-functions.js |
| zerosTouched | 16609 | 14 | — | 0220-only-where-the-functions.js |
| intersectParts | 16626 | 8 | — | 0220-only-where-the-functions.js |
| realParts | 16638 | 13 | — | 0220-only-where-the-functions.js |
| numberPartVec | 16651 | 1 | — | 0220-only-where-the-functions.js |
| limitNums | 16653 | 4 | — | 0220-only-where-the-functions.js |
| rangeNums | 16658 | 5 | — | 0220-only-where-the-functions.js |
| partsText | 16664 | 1 | — | 0220-only-where-the-functions.js |
| realNote | 16665 | 2 | — | 0220-only-where-the-functions.js |
| noRealText | 16667 | 1 | — | 0220-only-where-the-functions.js |
| infiniteText | 16668 | 1 | — | 0220-only-where-the-functions.js |
| symInfo | 16675 | 8 | — | 0220-only-where-the-functions.js |
| curveRange | 16685 | 6 | — | 0220-only-where-the-functions.js |
| curveOwn | 16693 | 51 | — | 0220-only-where-the-functions.js |
| cuspsOf | 16745 | 19 | — | 0220-only-where-the-functions.js |
| arcByValues | 16766 | 4 | — | 0220-only-where-the-functions.js |
| roughly | 16771 | 7 | — | 0220-only-where-the-functions.js |
| integralInPieces | 16779 | 12 | — | 0220-only-where-the-functions.js |
| curveLength | 16794 | 29 | — | 0220-only-where-the-functions.js |
| computeLength | 16826 | 63 | — | 0220-only-where-the-functions.js |

### area (2D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildArea2d | 16895 | 65 | — | 0230-area.js |
| syncAreaBox | 16961 | 8 | — | 0230-area.js |
| setAreaOpen | 16971 | 11 | — | 0230-area.js |
| revToggled | 16984 | 11 | — | 0230-area.js |
| revFailed | 17003 | 6 | — | 0230-area.js |
| revLit | 17009 | 1 | — | 0230-area.js |
| revTo3d | 17010 | 25 | — | 0230-area.js |
| revHint | 17037 | 13 | — | 0230-area.js |
| revReady | 17052 | 7 | — | 0230-area.js |
| buildShapes | 17063 | 27 | — | 0230-area.js |
| buildShapes2d | 17090 | 1 | — | 0230-area.js |
| drawShape2d | 17093 | 11 | — | 0230-area.js |
| areaFunctionsChanged | 17105 | 23 | — | 0230-area.js |
| areaG | 17128 | 1 | — | 0230-area.js |
| areaTyped | 17132 | 1 | — | 0230-area.js |
| areaPairChanged | 17133 | 69 | — | 0230-area.js |
| areaEdgeMoved | 17205 | 16 | — | 0230-area.js |
| findCrossings | 17225 | 44 | — | 0230-area.js |
| crossingsOver | 17272 | 12 | — | 0230-area.js |
| short | 17285 | 1 | — | 0230-area.js |
| splitRoots | 17287 | 8 | — | 0230-area.js |
| computeArea | 17298 | 12 | — | 0230-area.js |
| areaNotDrawn | 17311 | 10 | — | 0230-area.js |
| areaKey | 17322 | 4 | — | 0230-area.js |
| showAreaMode | 17326 | 7 | — | 0230-area.js |
| setAreaMode | 17333 | 11 | — | 0230-area.js |
| revealArea | 17345 | 9 | — | 0230-area.js |
| computeAreaOnly | 17355 | 95 | — | 0230-area.js |
| seriesY | 17452 | 11 | — | 0230-area.js |
| drawArea | 17463 | 88 | — | 0230-area.js |
| fmtK | 17552 | 5 | — | 0230-area.js |
| revState | 17558 | 4 | — | 0230-area.js |
| revUndoable | 17562 | 12 | — | 0230-area.js |
| revRestore | 17574 | 7 | — | 0230-area.js |
| revOpen | 17582 | 1 | — | 0230-area.js |

### solids of revolution (2D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| revParen | 17601 | 1 | — | 0240-solids-of-revolution.js |
| revMinus | 17602 | 1 | — | 0240-solids-of-revolution.js |
| revPretty | 17604 | 1 | — | 0240-solids-of-revolution.js |
| revArc | 17609 | 11 | — | 0240-solids-of-revolution.js |
| revAt | 17621 | 1 | — | 0240-solids-of-revolution.js |
| revInside | 17624 | 11 | — | 0240-solids-of-revolution.js |
| revSolve | 17637 | 11 | — | 0240-solids-of-revolution.js |
| revCuts | 17652 | 48 | — | 0240-solids-of-revolution.js |
| revSamplesOf | 17701 | 6 | — | 0240-solids-of-revolution.js |
| revPieces | 17708 | 5 | — | 0240-solids-of-revolution.js |
| poleEndless | 17715 | 8 | — | 0240-solids-of-revolution.js |
| revIntegral | 17726 | 21 | — | 0240-solids-of-revolution.js |
| areaByPieces | 17749 | 20 | — | 0240-solids-of-revolution.js |
| areaAgrees | 17770 | 12 | — | 0240-solids-of-revolution.js |
| revConst | 17784 | 5 | — | 0240-solids-of-revolution.js |
| revSolid | 17794 | 3 | — | 0240-solids-of-revolution.js |
| revWashers | 17798 | 54 | — | 0240-solids-of-revolution.js |
| pieceCuts | 17853 | 1 | — | 0240-solids-of-revolution.js |
| revShells | 17855 | 145 | — | 0240-solids-of-revolution.js |
| revSymmetric | 18001 | 13 | — | 0240-solids-of-revolution.js |
| computeSections | 18028 | 88 | — | 0240-solids-of-revolution.js |
| buildRevolution | 18119 | 143 | — | 0240-solids-of-revolution.js |
| revPappus | 18265 | 30 | — | 0240-solids-of-revolution.js |
| revRow | 18297 | 11 | — | 0240-solids-of-revolution.js |
| revShow | 18310 | 4 | — | 0240-solids-of-revolution.js |
| revCurves | 18326 | 1 | — | 0240-solids-of-revolution.js |
| canTurn | 18327 | 1 | — | 0240-solids-of-revolution.js |
| noFnReason | 18329 | 11 | — | 0240-solids-of-revolution.js |
| syncCurveMode | 18341 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidExprs | 18354 | 6 | — | 0240-solids-of-revolution.js |
| radValue | 18361 | 4 | — | 0240-solids-of-revolution.js |
| radText | 18365 | 5 | — | 0240-solids-of-revolution.js |
| curveSolidShape | 18376 | 204 | — | 0240-solids-of-revolution.js |
| curveEnd | 18582 | 16 | — | 0240-solids-of-revolution.js |
| computeCurveSolid | 18599 | 163 | iRad | 0240-solids-of-revolution.js |
| curveSurfRows | 18765 | 18 | — | 0240-solids-of-revolution.js |
| noSurfText | 18783 | 1 | — | 0240-solids-of-revolution.js |
| halfAngleSpeed | 18786 | 22 | — | 0240-solids-of-revolution.js |
| halfAnglePieces | 18810 | 18 | — | 0240-solids-of-revolution.js |
| curveSpeed | 18830 | 5 | — | 0240-solids-of-revolution.js |
| drawCurveSolid | 18837 | 23 | — | 0240-solids-of-revolution.js |
| curveSolid3d | 18862 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidModel | 18875 | 64 | — | 0240-solids-of-revolution.js |
| computeRevolution | 18941 | 111 | — | 0240-solids-of-revolution.js |
| drawRevAxis | 19054 | 28 | — | 0240-solids-of-revolution.js |

### partial derivatives (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| partialOf | 19089 | 13 | — | 0250-partial-derivatives.js |
| buildPartial3d | 19102 | 30 | — | 0250-partial-derivatives.js |
| partialSurfacesChanged | 19132 | 8 | — | 0250-partial-derivatives.js |

### volume (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SHAPES3D | 19154 | 1 | — | 0260-volume.js |
| shapeTo3d | 19156 | 7 | — | 0260-volume.js |
| buildVolume3d | 19163 | 146 | — | 0260-volume.js |
| volumeAuto | 19311 | 10 | — | 0260-volume.js |
| volumeAndSurface | 19323 | 7 | — | 0260-volume.js |
| drawSphere | 19332 | 26 | — | 0260-volume.js |
| clearVolume | 19359 | 8 | — | 0260-volume.js |
| setVolumeShade | 19369 | 15 | — | 0260-volume.js |
| solidNow | 19392 | 7 | — | 0260-volume.js |
| showSolidValues | 19399 | 17 | — | 0260-volume.js |
| solidRefresh | 19417 | 4 | — | 0260-volume.js |
| closeVolumeBox | 19422 | 6 | — | 0260-volume.js |
| volumeSurfacesChanged | 19429 | 30 | — | 0260-volume.js |
| volumeSetup | 19460 | 10 | — | 0260-volume.js |
| realRegion | 19480 | 10 | — | 0260-volume.js |
| findRealRegion | 19490 | 58 | — | 0260-volume.js |
| signChanges | 19549 | 9 | — | 0260-volume.js |
| polar | 19558 | 1 | — | 0260-volume.js |
| regionExpr | 19561 | 6 | — | 0260-volume.js |
| regionNumeric | 19569 | 10 | — | 0260-volume.js |
| regionDigits | 19580 | 1 | — | 0260-volume.js |
| regionExact | 19586 | 1 | — | 0260-volume.js |
| regionIntegral | 19589 | 8 | — | 0260-volume.js |
| aboutValue | 19598 | 1 | — | 0260-volume.js |
| computeVolume | 19601 | 32 | — | 0260-volume.js |
| encOffer | 19636 | 9 | — | 0260-volume.js |
| computeSurface | 19647 | 71 | — | 0260-volume.js |
| encD | 19741 | 1 | — | 0260-volume.js |
| encGrid | 19743 | 5 | — | 0260-volume.js |
| encParts | 19749 | 22 | — | 0260-volume.js |
| encEdge | 19773 | 14 | — | 0260-volume.js |
| nearSimples | 19788 | 12 | — | 0260-volume.js |
| nearSimple | 19800 | 1 | — | 0260-volume.js |
| shiftSq | 19802 | 1 | — | 0260-volume.js |
| encValues | 19804 | 1 | — | 0260-volume.js |
| encRound | 19806 | 39 | — | 0260-volume.js |
| encRect | 19847 | 33 | — | 0260-volume.js |
| encSum | 19882 | 28 | — | 0260-volume.js |
| encNumeric | 19912 | 6 | — | 0260-volume.js |
| encText | 19919 | 12 | — | 0260-volume.js |
| encExpr | 19933 | 13 | — | 0260-volume.js |
| encIntegral | 19948 | 20 | — | 0260-volume.js |
| encRegion | 19971 | 34 | — | 0260-volume.js |
| computeEnclosed | 20006 | 73 | — | 0260-volume.js |

### regions given by formulas (3D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| AND_WORD | 20096 | 1 | — | 0270-regions-given-by-formulas.js |
| CUS_DEF | 20097 | 2 | — | 0270-regions-given-by-formulas.js |
| splitAtE | 20110 | 10 | — | 0270-regions-given-by-formulas.js |
| parseIneqs | 20122 | 20 | — | 0270-regions-given-by-formulas.js |
| cusP | 20143 | 1 | — | 0270-regions-given-by-formulas.js |
| customRegion | 20145 | 98 | — | 0270-regions-given-by-formulas.js |
| ineqPieces | 20245 | 70 | — | 0270-regions-given-by-formulas.js |
| tsGrid | 20318 | 17 | — | 0270-regions-given-by-formulas.js |
| TS_T | 20335 | 1 | — | 0270-regions-given-by-formulas.js |
| TS_W | 20335 | 1 | — | 0270-regions-given-by-formulas.js |
| pieceExpr | 20337 | 7 | — | 0270-regions-given-by-formulas.js |
| pieceGrid | 20345 | 14 | — | 0270-regions-given-by-formulas.js |
| pieceText | 20360 | 7 | — | 0270-regions-given-by-formulas.js |
| cusBest | 20368 | 4 | — | 0270-regions-given-by-formulas.js |
| cusIntegral | 20374 | 33 | — | 0270-regions-given-by-formulas.js |
| cusGridIntegral | 20409 | 9 | — | 0270-regions-given-by-formulas.js |
| cusShade | 20419 | 11 | — | 0270-regions-given-by-formulas.js |
| computeCustom | 20431 | 80 | — | 0270-regions-given-by-formulas.js |
| encFits | 20515 | 1 | — | 0270-regions-given-by-formulas.js |
| plotExprs | 20521 | 8 | — | 0270-regions-given-by-formulas.js |
| plotNote | 20530 | 12 | — | 0270-regions-given-by-formulas.js |

### samples for the graphs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| sampleExprs | 20609 | 1 | — | 0280-samples-for-the-graphs.js |
| thumbContext | 20611 | 8 | — | 0280-samples-for-the-graphs.js |
| thumbCurve | 20620 | 25 | — | 0280-samples-for-the-graphs.js |
| thumb2d | 20645 | 29 | — | 0280-samples-for-the-graphs.js |
| thumb3d | 20676 | 65 | — | 0280-samples-for-the-graphs.js |
| buildSamples | 20742 | 17 | — | 0280-samples-for-the-graphs.js |
| seeGraphFrom | 20762 | 13 | — | 0280-samples-for-the-graphs.js |
| drawSample2d | 20775 | 4 | — | 0280-samples-for-the-graphs.js |
| lnum | 20786 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonDot | 20787 | 6 | — | 0280-samples-for-the-graphs.js |
| fact | 20793 | 1 | — | 0280-samples-for-the-graphs.js |
| lifeNum | 20851 | 1 | — | 0280-samples-for-the-graphs.js |
| bigCash | 20852 | 1 | — | 0280-samples-for-the-graphs.js |
| smallCash | 20852 | 1 | — | 0280-samples-for-the-graphs.js |
| saved | 20853 | 1 | — | 0280-samples-for-the-graphs.js |
| monthly | 20854 | 1 | — | 0280-samples-for-the-graphs.js |
| braked | 20855 | 1 | — | 0280-samples-for-the-graphs.js |
| dayHours | 20856 | 1 | — | 0280-samples-for-the-graphs.js |
| graphCards | 20893 | 13 | — | 0280-samples-for-the-graphs.js |
| lessonKey | 20907 | 1 | — | 0280-samples-for-the-graphs.js |
| drawLesson2d | 20908 | 5 | — | 0280-samples-for-the-graphs.js |
| lessonUpdate | 20914 | 23 | — | 0280-samples-for-the-graphs.js |
| lessonKeep | 20938 | 9 | — | 0280-samples-for-the-graphs.js |
| drawSample3d | 20947 | 22 | — | 0280-samples-for-the-graphs.js |

### 3D plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| VIEWS3D | 20982 | 6 | — | 0290-3d-plot-1.js |
| resetView3d | 20989 | 1 | — | 0290-3d-plot-1.js |
| endTurn3d | 20992 | 6 | — | 0290-3d-plot-1.js |
| setView3d | 20999 | 17 | — | 0290-3d-plot-1.js |
| closeViewMenu3d | 21017 | 4 | — | 0290-3d-plot-1.js |
| toggleViewMenu3d | 21024 | 18 | — | 0290-3d-plot-1.js |
| keptLines | 21052 | 6 | — | 0290-3d-plot-1.js |
| hexRgb | 21058 | 1 | — | 0290-3d-plot-1.js |
| build3d | 21059 | 189 | — | 0290-3d-plot-1.js |
| zRange3d | 21249 | 11 | — | 0290-3d-plot-1.js |
| openPlot3dWith | 21262 | 49 | — | 0290-3d-plot-1.js |
| endRev3d | 21312 | 6 | — | 0290-3d-plot-1.js |
| showBack3d | 21320 | 9 | — | 0290-3d-plot-1.js |
| openSolid3d | 21336 | 32 | — | 0290-3d-plot-1.js |
| showModel3d | 21370 | 16 | — | 0290-3d-plot-1.js |
| realHost | 21388 | 1 | — | 0290-3d-plot-1.js |
| syncRealRow | 21389 | 5 | — | 0290-3d-plot-1.js |
| loadReal | 21396 | 4 | — | 0290-3d-plot-1.js |
| realMesh | 21402 | 11 | — | 0290-3d-plot-1.js |
| realTexts | 21414 | 5 | — | 0290-3d-plot-1.js |
| openReal | 21419 | 11 | — | 0290-3d-plot-1.js |
| realArrived | 21434 | 18 | realLast | 0290-3d-plot-1.js |
| syncSecRow | 21453 | 16 | — | 0290-3d-plot-1.js |
| syncSeeRow | 21474 | 47 | — | 0290-3d-plot-1.js |
| seeSomething | 21524 | 10 | — | 0290-3d-plot-1.js |
| labText | 21535 | 1 | — | 0290-3d-plot-1.js |
| levelStep | 21538 | 1 | — | 0290-3d-plot-1.js |
| syncLevelRow | 21539 | 9 | — | 0290-3d-plot-1.js |
| setLevel3d | 21550 | 13 | — | 0290-3d-plot-1.js |
| modelValuesChanged | 21565 | 4 | — | 0290-3d-plot-1.js |
| startFill | 21570 | 17 | — | 0290-3d-plot-1.js |
| endModel3d | 21589 | 13 | — | 0290-3d-plot-1.js |
| nearLevel3d | 21604 | 16 | — | 0290-3d-plot-1.js |
| DIG_KINDS | 21633 | 1 | — | 0290-3d-plot-1.js |
| DIG_DEF | 21635 | 1 | — | 0290-3d-plot-1.js |
| digEngineMax | 21637 | 1 | — | 0290-3d-plot-1.js |
| digits | 21639 | 9 | — | 0290-3d-plot-1.js |
| digitsGroupChanged | 21649 | 1 | — | 0290-3d-plot-1.js |
| digSpecPic | 21653 | 5 | — | 0290-3d-plot-1.js |
| digRound | 21660 | 29 | — | 0290-3d-plot-1.js |
| digText | 21690 | 8 | — | 0290-3d-plot-1.js |
| digPic | 21699 | 1 | — | 0290-3d-plot-1.js |
| geoKind | 21701 | 1 | — | 0290-3d-plot-1.js |
| csvNum | 21703 | 1 | — | 0290-3d-plot-1.js |
| digitsChanged | 21707 | 8 | — | 0290-3d-plot-1.js |
| digitsGroupRows | 21719 | 79 | — | 0290-3d-plot-1.js |
| points3dData | 21799 | 7 | — | 0290-3d-plot-1.js |
| sliderRedraw3d | 21808 | 15 | — | 0290-3d-plot-1.js |
| frame3d | 21824 | 7 | — | 0290-3d-plot-1.js |
| compute3d | 21831 | 170 | — | 0290-3d-plot-1.js |
| legend3d | 22004 | 22 | — | 0290-3d-plot-1.js |
| joinedSolid | 22031 | 25 | — | 0290-3d-plot-1.js |
| mirroredPairs | 22060 | 18 | — | 0290-3d-plot-1.js |
| meetMirrored | 22081 | 11 | — | 0290-3d-plot-1.js |
| withPairs | 22093 | 10 | — | 0290-3d-plot-1.js |
| solidColors | 22106 | 5 | — | 0290-3d-plot-1.js |
| refineClips | 22119 | 54 | — | 0290-3d-plot-1.js |
| batchOf | 22177 | 1 | — | 0290-3d-plot-1.js |
| rimJobs | 22180 | 12 | — | 0290-3d-plot-1.js |
| specRims | 22209 | 73 | — | 0290-3d-plot-1.js |
| guessRims | 22287 | 25 | — | 0290-3d-plot-1.js |
| refineRims | 22318 | 34 | — | 0290-3d-plot-1.js |
| refineMirrored | 22359 | 37 | — | 0290-3d-plot-1.js |
| keepEqual3d | 22404 | 4 | — | 0290-3d-plot-1.js |
| keepRims3d | 22411 | 6 | — | 0290-3d-plot-1.js |
| rimsKept | 22417 | 9 | — | 0290-3d-plot-1.js |
| setEqual3d | 22426 | 5 | — | 0290-3d-plot-1.js |
| equal3dNow | 22431 | 6 | — | 0290-3d-plot-1.js |
| clearMark3d | 22437 | 1 | — | 0290-3d-plot-1.js |
| zoom3d | 22438 | 1 | — | 0290-3d-plot-1.js |
| requestDraw3d | 22439 | 1 | — | 0290-3d-plot-1.js |
| cssRgb | 22443 | 1 | — | 0290-3d-plot-1.js |
| mixRgb | 22444 | 1 | — | 0290-3d-plot-1.js |
| hslRgb | 22445 | 4 | — | 0290-3d-plot-1.js |
| volumeColor | 22453 | 31 | — | 0300-3d-plot-2.js |
| triBuf | 22505 | 12 | — | 0300-3d-plot-2.js |
| lampMap | 22529 | 50 | — | 0300-3d-plot-2.js |
| lampLit | 22586 | 28 | — | 0300-3d-plot-2.js |
| boxBlur | 22616 | 16 | — | 0300-3d-plot-2.js |
| floorShadow | 22649 | 23 | — | 0300-3d-plot-2.js |
| lampInBox | 22673 | 4 | — | 0300-3d-plot-2.js |
| floorLayer | 22680 | 58 | — | 0300-3d-plot-2.js |
| smoothStep | 22739 | 1 | — | 0300-3d-plot-2.js |
| surfacePaint | 22746 | 177 | — | 0300-3d-plot-2.js |
| matLook | 22957 | 9 | — | 0300-3d-plot-2.js |
| gl3dGroups | 22976 | 41 | — | 0300-3d-plot-2.js |
| gl3dWanted | 23019 | 1 | — | 0300-3d-plot-2.js |
| devFlag | 23022 | 1 | — | 0300-3d-plot-2.js |
| gl3dReady | 23023 | 1 | — | 0300-3d-plot-2.js |
| gl3dHide | 23025 | 1 | — | 0300-3d-plot-2.js |
| techBadgeText | 23029 | 6 | — | 0300-3d-plot-2.js |
| techBadge3d | 23035 | 14 | — | 0300-3d-plot-2.js |
| gl3dInit | 23150 | 48 | — | 0300-3d-plot-2.js |
| gl3dPeelTargets | 23199 | 11 | — | 0300-3d-plot-2.js |
| gl3dPaint | 23219 | 133 | — | 0300-3d-plot-2.js |
| parabolaSlope | 23354 | 9 | — | 0300-3d-plot-2.js |
| gridNormals | 23367 | 41 | — | 0300-3d-plot-2.js |
| rimModel | 23424 | 101 | — | 0300-3d-plot-2.js |
| liquidMesh | 23545 | 161 | — | 0300-3d-plot-2.js |
| rasterTri | 23710 | 34 | — | 0300-3d-plot-2.js |
| liquidPaint | 23753 | 196 | EXPT | 0310-3d-plot-3.js |
| startGrow | 23954 | 21 | — | 0310-3d-plot-3.js |
| showAngle3d | 23975 | 1 | — | 0310-3d-plot-3.js |
| setAngle3d | 23977 | 8 | — | 0310-3d-plot-3.js |
| shadowCrossFade | 23988 | 13 | — | 0310-3d-plot-3.js |
| turnShadow | 24007 | 16 | — | 0310-3d-plot-3.js |
| newMesh | 24038 | 1 | — | 0310-3d-plot-3.js |
| pp | 24040 | 1 | — | 0310-3d-plot-3.js |
| lineSeg | 24043 | 5 | — | 0310-3d-plot-3.js |
| curveSeg | 24050 | 8 | — | 0310-3d-plot-3.js |
| arcSeg | 24060 | 5 | — | 0310-3d-plot-3.js |
| earClip | 24067 | 32 | — | 0310-3d-plot-3.js |
| revolve | 24105 | 39 | — | 0310-3d-plot-3.js |
| profileOutline | 24145 | 7 | — | 0310-3d-plot-3.js |
| scaleMesh | 24153 | 5 | — | 0310-3d-plot-3.js |
| extrude | 24160 | 30 | — | 0310-3d-plot-3.js |
| rgbCss | 24190 | 1 | — | 0310-3d-plot-3.js |
| modelColors | 24192 | 5 | — | 0310-3d-plot-3.js |
| headPts | 24199 | 5 | — | 0310-3d-plot-3.js |
| pfSimplify | 24216 | 14 | — | 0310-3d-plot-3.js |
| profileModel | 24230 | 67 | — | 0310-3d-plot-3.js |
| shapeModel | 24305 | 110 | — | 0310-3d-plot-3.js |
| tankModel | 24420 | 69 | — | 0310-3d-plot-3.js |
| standingLiquid | 24490 | 26 | — | 0310-3d-plot-3.js |
| lyingLiquid | 24519 | 50 | — | 0310-3d-plot-3.js |
| meshToTris | 24572 | 20 | — | 0310-3d-plot-3.js |
| glassPaint | 24597 | 58 | — | 0310-3d-plot-3.js |
| seamPath | 24656 | 9 | — | 0310-3d-plot-3.js |
| modelOverlay | 24668 | 251 | — | 0310-3d-plot-3.js |
| modelData | 24920 | 4 | — | 0310-3d-plot-3.js |
| draw3d | 24924 | 786 | — | 0320-3d-plot-4.js |
| buildMeasure3d | 25711 | 13 | — | 0320-3d-plot-4.js |
| measTap3d | 25724 | 21 | — | 0320-3d-plot-4.js |
| pick3d | 25745 | 25 | — | 0320-3d-plot-4.js |
| setup3dGestures | 25776 | 102 | — | 0320-3d-plot-4.js |

### shapes: area, length, volume

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| HEAD_TYPES | 25996 | 1 | — | 0330-shapes-area-length-volume.js |
| HEAD_MORE | 25997 | 1 | — | 0330-shapes-area-length-volume.js |
| headGeo | 25999 | 8 | — | 0330-shapes-area-length-volume.js |
| glPiece | 26008 | 1 | — | 0330-shapes-area-length-volume.js |
| glSum | 26009 | 1 | — | 0330-shapes-area-length-volume.js |
| circleSeg | 26011 | 1 | — | 0330-shapes-area-length-volume.js |
| headVolume | 26014 | 1 | — | 0330-shapes-area-length-volume.js |
| headStanding | 26015 | 6 | — | 0330-shapes-area-length-volume.js |
| headLying | 26021 | 10 | — | 0330-shapes-area-length-volume.js |
| headTank | 26032 | 1 | — | 0330-shapes-area-length-volume.js |
| headTankV | 26033 | 13 | — | 0330-shapes-area-length-volume.js |
| headTankTop | 26046 | 1 | — | 0330-shapes-area-length-volume.js |
| headSizes | 26079 | 14 | — | 0330-shapes-area-length-volume.js |
| headRow | 26093 | 19 | — | 0330-shapes-area-length-volume.js |
| tankHeadPic | 26113 | 19 | — | 0330-shapes-area-length-volume.js |
| tankPic | 26136 | 22 | — | 0330-shapes-area-length-volume.js |
| gaussLegendre | 26160 | 17 | — | 0330-shapes-area-length-volume.js |
| carlsonG | 26180 | 16 | — | 0330-shapes-area-length-volume.js |
| ellipsoidAreaNum | 26197 | 4 | — | 0330-shapes-area-length-volume.js |
| geoNumber | 26202 | 4 | — | 0330-shapes-area-length-volume.js |
| ellipsoidArea | 26208 | 12 | — | 0330-shapes-area-length-volume.js |
| ellipsePerimeterNum | 26222 | 1 | — | 0330-shapes-area-length-volume.js |
| thinEllipse | 26223 | 10 | — | 0330-shapes-area-length-volume.js |
| tankTop | 26240 | 1 | — | 0330-shapes-area-length-volume.js |
| geoValue | 26266 | 11 | — | 0330-shapes-area-length-volume.js |
| geoSizeProblem | 26280 | 23 | — | 0330-shapes-area-length-volume.js |
| geoProblem | 26304 | 10 | — | 0330-shapes-area-length-volume.js |
| geoLimits | 26317 | 24 | — | 0330-shapes-area-length-volume.js |
| openShapes | 26344 | 534 | — | 0330-shapes-area-length-volume.js |

### solid from a profile (1.12.0, D2; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| PF_EX | 26888 | 5 | — | 0340-solid-from-a-profile.js |
| PF_ROWS200 | 26894 | 1 | — | 0340-solid-from-a-profile.js |
| pfRises | 26898 | 1 | — | 0340-solid-from-a-profile.js |
| pfDec | 26899 | 1 | — | 0340-solid-from-a-profile.js |
| pfFrom | 26900 | 5 | — | 0340-solid-from-a-profile.js |
| pfPoints | 26906 | 18 | — | 0340-solid-from-a-profile.js |
| pfShape | 26925 | 57 | — | 0340-solid-from-a-profile.js |
| pfExact | 26983 | 2 | — | 0340-solid-from-a-profile.js |
| pfSurfaceExact | 26987 | 5 | — | 0340-solid-from-a-profile.js |
| pfDensityText | 26993 | 7 | — | 0340-solid-from-a-profile.js |
| pfDensity | 27001 | 13 | — | 0340-solid-from-a-profile.js |
| openProfileTool | 27014 | 202 | — | 0340-solid-from-a-profile.js |
| openStlSheet | 27219 | 50 | sheetResolve | 0340-solid-from-a-profile.js |

### sharing the graphs (1.12.0, D4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| shareApi | 27276 | 1 | — | 0350-sharing-the-graphs.js |
| legendWords | 27279 | 1 | — | 0350-sharing-the-graphs.js |
| shareMark | 27282 | 1 | — | 0350-sharing-the-graphs.js |
| shareFull | 27283 | 1 | — | 0350-sharing-the-graphs.js |
| graphPng | 27284 | 25 | — | 0350-sharing-the-graphs.js |
| drawMark | 27310 | 5 | — | 0350-sharing-the-graphs.js |
| wrapText | 27317 | 12 | — | 0350-sharing-the-graphs.js |
| cardCanvas | 27329 | 8 | — | 0350-sharing-the-graphs.js |
| answerPng | 27338 | 19 | — | 0350-sharing-the-graphs.js |
| tablePng | 27358 | 22 | — | 0350-sharing-the-graphs.js |
| shareData | 27381 | 6 | — | 0350-sharing-the-graphs.js |
| shareGraph2d | 27387 | 4 | — | 0350-sharing-the-graphs.js |
| shareGraph3d | 27391 | 16 | sheetResolve | 0350-sharing-the-graphs.js |
| gif3d | 27410 | 35 | — | 0350-sharing-the-graphs.js |
| gifEncode | 27448 | 43 | — | 0350-sharing-the-graphs.js |
| gifLzw | 27492 | 18 | — | 0350-sharing-the-graphs.js |

### STL for 3D printers (1.12.0, D3; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stlShow | 27526 | 1 | — | 0360-stl-for-3d-printers.js |
| meshNew | 27528 | 1 | — | 0360-stl-for-3d-printers.js |
| meshPt | 27529 | 6 | — | 0360-stl-for-3d-printers.js |
| meshTri | 27535 | 1 | — | 0360-stl-for-3d-printers.js |
| meshRevolve | 27537 | 10 | — | 0360-stl-for-3d-printers.js |
| meshLoft | 27549 | 12 | — | 0360-stl-for-3d-printers.js |
| meshDone | 27562 | 12 | — | 0360-stl-for-3d-printers.js |
| meshVolume | 27574 | 9 | — | 0360-stl-for-3d-printers.js |
| meshCheck | 27585 | 18 | — | 0360-stl-for-3d-printers.js |
| stlText | 27604 | 12 | — | 0360-stl-for-3d-printers.js |
| polySimplify | 27617 | 20 | — | 0360-stl-for-3d-printers.js |
| stlSamples | 27639 | 5 | — | 0360-stl-for-3d-printers.js |
| stlAt | 27646 | 11 | — | 0360-stl-for-3d-printers.js |
| stlGrid | 27658 | 1 | — | 0360-stl-for-3d-printers.js |
| stlMeridians | 27663 | 44 | — | 0360-stl-for-3d-printers.js |
| stlSections | 27708 | 25 | — | 0360-stl-for-3d-printers.js |
| stlProfilePoly | 27736 | 13 | — | 0360-stl-for-3d-printers.js |
| stlBuild | 27751 | 35 | — | 0360-stl-for-3d-printers.js |

### volume from measured values (1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSections | 27799 | 247 | — | 0370-volume-from-measured-values.js |
| showSphere | 28047 | 8 | — | 0370-volume-from-measured-values.js |

### user definitions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| userDefs | 28072 | 14 | — | 0380-user-definitions.js |
| noteNames | 28087 | 10 | — | 0380-user-definitions.js |
| saveDefinition | 28106 | 8 | — | 0380-user-definitions.js |
| noArgument | 28115 | 1 | — | 0380-user-definitions.js |
| savedForm | 28117 | 5 | — | 0380-user-definitions.js |
| defineAgain | 28122 | 30 | — | 0380-user-definitions.js |
| renameDef | 28156 | 9 | — | 0380-user-definitions.js |
| keepSaved | 28167 | 5 | — | 0380-user-definitions.js |
| defsNow | 28205 | 4 | — | 0380-user-definitions.js |
| definitionBack | 28211 | 16 | — | 0380-user-definitions.js |
| deletedNotSaved | 28227 | 1 | — | 0380-user-definitions.js |
| openDefs | 28228 | 154 | — | 0380-user-definitions.js |
| updateVarsBtn | 28383 | 7 | — | 0380-user-definitions.js |
| invalidateCatalogs | 28391 | 16 | sugData, sugLoading | 0380-user-definitions.js |

### exchange rates

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fmtTime | 28410 | 9 | — | 0390-exchange-rates.js |

### history: search, selection (1.12.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| histFiltered | 28438 | 1 | — | 0400-history-search-selection.js |
| foundLines | 28448 | 1 | — | 0400-history-search-selection.js |
| selectFound | 28449 | 5 | — | 0400-history-search-selection.js |
| openHistSearch | 28458 | 11 | histQuery | 0400-history-search-selection.js |
| closeHistSearch | 28469 | 10 | histQuery | 0400-history-search-selection.js |
| filterHistory | 28479 | 25 | — | 0400-history-search-selection.js |
| openHistSelect | 28523 | 21 | histSel, selLast | 0400-history-search-selection.js |
| closeHistSelect | 28544 | 12 | histSel | 0400-history-search-selection.js |
| toggleSelected | 28556 | 10 | selLast | 0400-history-search-selection.js |
| selectRange | 28569 | 11 | selLast | 0400-history-search-selection.js |
| selKindOf | 28582 | 1 | — | 0400-history-search-selection.js |
| updateSelected | 28583 | 28 | — | 0400-history-search-selection.js |
| selKey | 28616 | 1 | — | 0400-history-search-selection.js |
| selJudge | 28617 | 23 | — | 0400-history-search-selection.js |
| selUnitsWhy | 28641 | 18 | — | 0400-history-search-selection.js |
| lineDecimal | 28666 | 5 | — | 0400-history-search-selection.js |
| answerNumber | 28674 | 25 | — | 0400-history-search-selection.js |
| valueNumber | 28703 | 6 | — | 0400-history-search-selection.js |
| sameUnit | 28710 | 12 | — | 0400-history-search-selection.js |
| numbersOf | 28724 | 15 | — | 0400-history-search-selection.js |
| selMore | 28739 | 72 | — | 0400-history-search-selection.js |
| numbersTo | 28812 | 5 | — | 0400-history-search-selection.js |
| copySelected | 28817 | 6 | — | 0400-history-search-selection.js |
| sheetNumber | 28829 | 1 | — | 0400-history-search-selection.js |
| tableAnswer | 28830 | 13 | — | 0400-history-search-selection.js |
| tableExpr | 28846 | 9 | — | 0400-history-search-selection.js |
| copySelectedTable | 28855 | 24 | — | 0400-history-search-selection.js |

### memory keys

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildMemRow | 28885 | 12 | — | 0410-memory-keys.js |
| memDecimal | 28899 | 7 | — | 0410-memory-keys.js |
| showMemory | 28906 | 12 | — | 0410-memory-keys.js |
| memOp | 28924 | 19 | memory | 0410-memory-keys.js |
| unitNow | 28944 | 1 | — | 0410-memory-keys.js |
| memRecall | 28953 | 3 | — | 0410-memory-keys.js |
| memAdd | 28958 | 28 | memory | 0410-memory-keys.js |

### what is new

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| NEWS_232 | 29029 | 11 | — | 0420-what-is-new.js |
| NEWS_231 | 29040 | 14 | — | 0420-what-is-new.js |
| NEWS_23 | 29054 | 17 | — | 0420-what-is-new.js |
| NEWS_221 | 29071 | 5 | — | 0420-what-is-new.js |
| NEWS_22 | 29076 | 13 | — | 0420-what-is-new.js |
| NEWS_21 | 29093 | 9 | — | 0420-what-is-new.js |
| newsOlder | 29103 | 5 | — | 0420-what-is-new.js |
| CARDS | 29110 | 8 | — | 0420-what-is-new.js |
| tryTextbook | 29119 | 5 | — | 0420-what-is-new.js |
| closeNews | 29126 | 1 | newsCard | 0420-what-is-new.js |
| showNews | 29127 | 29 | newsCard, newsShown | 0420-what-is-new.js |

### display digits per screen (feature/screen-digits)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| DIGIT_SCREENS | 29171 | 19 | — | 0430-display-digits-per-screen.js |
| inGroup | 29194 | 1 | — | 0430-display-digits-per-screen.js |
| digitScreen | 29195 | 1 | — | 0430-display-digits-per-screen.js |
| digitsChosen | 29198 | 10 | — | 0430-display-digits-per-screen.js |
| digitsIsChanged | 29209 | 1 | — | 0430-display-digits-per-screen.js |
| digitsMax | 29211 | 4 | — | 0430-display-digits-per-screen.js |
| deviceRegion | 29239 | 4 | — | 0430-display-digits-per-screen.js |
| regionCurrency | 29245 | 7 | — | 0430-display-digits-per-screen.js |
| currencyDecimals | 29253 | 4 | — | 0430-display-digits-per-screen.js |
| MONEY | 29258 | 1 | moneyCur | 0430-display-digits-per-screen.js |
| roundDigits | 29267 | 48 | — | 0430-display-digits-per-screen.js |
| jsDigits | 29317 | 1 | — | 0430-display-digits-per-screen.js |
| groupedNum | 29319 | 12 | — | 0430-display-digits-per-screen.js |
| digitsRule | 29335 | 6 | — | 0430-display-digits-per-screen.js |
| ruleDigits | 29345 | 7 | — | 0430-display-digits-per-screen.js |
| digitsMark | 29355 | 1 | digitsSeen | 0430-display-digits-per-screen.js |
| leastWhy | 29363 | 1 | — | 0430-display-digits-per-screen.js |
| fmtDigits | 29365 | 13 | — | 0430-display-digits-per-screen.js |
| fmtDigitsDec | 29386 | 21 | — | 0430-display-digits-per-screen.js |
| decSmall | 29408 | 12 | — | 0430-display-digits-per-screen.js |
| shownBeforeValue | 29426 | 7 | — | 0430-display-digits-per-screen.js |
| shownBefore | 29435 | 15 | — | 0430-display-digits-per-screen.js |
| seenExact | 29452 | 1 | — | 0430-display-digits-per-screen.js |
| rowDigits | 29455 | 1 | — | 0430-display-digits-per-screen.js |
| decimalsOf | 29461 | 5 | — | 0430-display-digits-per-screen.js |
| digitsPrecision | 29470 | 9 | — | 0430-display-digits-per-screen.js |
| shownRule | 29480 | 5 | — | 0430-display-digits-per-screen.js |
| digitsText | 29491 | 22 | — | 0430-display-digits-per-screen.js |
| roundedResult | 29516 | 4 | — | 0430-display-digits-per-screen.js |
| roundedSigns | 29520 | 5 | — | 0430-display-digits-per-screen.js |
| digitsAuto | 29527 | 21 | — | 0430-display-digits-per-screen.js |
| digitsDesc | 29548 | 1 | — | 0430-display-digits-per-screen.js |
| digitsNow | 29549 | 13 | — | 0430-display-digits-per-screen.js |
| digitsClearAll | 29563 | 4 | — | 0430-display-digits-per-screen.js |
| screenDigitsChanged | 29569 | 5 | — | 0430-display-digits-per-screen.js |
| digitsButton | 29575 | 11 | — | 0430-display-digits-per-screen.js |
| digitsSheet | 29590 | 93 | sheetResolve | 0430-display-digits-per-screen.js |

### everyday calculations (1.12.0, C1)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rowExact | 29694 | 7 | — | 0440-everyday-calculations.js |
| fmtNum | 29701 | 8 | — | 0440-everyday-calculations.js |
| boxAmount | 29729 | 4 | — | 0440-everyday-calculations.js |
| readBox | 29735 | 4 | — | 0440-everyday-calculations.js |
| boxExpr | 29744 | 4 | — | 0440-everyday-calculations.js |
| boxDec | 29751 | 4 | — | 0440-everyday-calculations.js |
| monthsOf | 29758 | 1 | — | 0440-everyday-calculations.js |
| decOf | 29764 | 3 | — | 0440-everyday-calculations.js |
| decShown | 29769 | 1 | — | 0440-everyday-calculations.js |
| nfKey | 29774 | 1 | — | 0440-everyday-calculations.js |
| nfOf | 29775 | 1 | — | 0440-everyday-calculations.js |
| swapNumFmt | 29776 | 7 | — | 0440-everyday-calculations.js |
| numBox | 29785 | 1 | — | 0440-everyday-calculations.js |
| boxReading | 29790 | 10 | — | 0440-everyday-calculations.js |
| plainNum | 29801 | 1 | — | 0440-everyday-calculations.js |
| convertBox | 29808 | 23 | — | 0440-everyday-calculations.js |
| boxLines | 29832 | 1 | — | 0440-everyday-calculations.js |
| heldBox | 29835 | 12 | — | 0440-everyday-calculations.js |
| toolSaved | 29852 | 18 | — | 0440-everyday-calculations.js |
| approxExpr | 29883 | 1 | — | 0440-everyday-calculations.js |
| taxRates | 29893 | 1 | — | 0440-everyday-calculations.js |
| fmtMoney | 29898 | 1 | — | 0440-everyday-calculations.js |
| coreMoney | 29901 | 1 | — | 0440-everyday-calculations.js |
| settingsNow | 29904 | 1 | — | 0440-everyday-calculations.js |
| moneyStepText | 29908 | 1 | — | 0440-everyday-calculations.js |
| numFmtTools | 29919 | 19 | — | 0440-everyday-calculations.js |
| simpleTool | 29938 | 220 | — | 0440-everyday-calculations.js |
| showTable | 30160 | 15 | — | 0440-everyday-calculations.js |
| csvCell | 30177 | 1 | — | 0440-everyday-calculations.js |
| csvText | 30179 | 3 | — | 0440-everyday-calculations.js |
| csvRead | 30187 | 3 | — | 0440-everyday-calculations.js |
| linesOfCsv | 30191 | 7 | — | 0440-everyday-calculations.js |
| csvKeys | 30198 | 1 | — | 0440-everyday-calculations.js |
| csvAt | 30207 | 5 | — | 0440-everyday-calculations.js |
| tableCsvChecked | 30214 | 7 | — | 0440-everyday-calculations.js |
| saveTableCsv | 30221 | 14 | — | 0440-everyday-calculations.js |
| ROUNDING | 30244 | 1 | — | 0440-everyday-calculations.js |
| unitWord | 30245 | 1 | — | 0440-everyday-calculations.js |
| unitButtons | 30249 | 9 | — | 0440-everyday-calculations.js |
| addUnit | 30261 | 12 | — | 0440-everyday-calculations.js |
| openPriceTool | 30275 | 61 | — | 0440-everyday-calculations.js |
| openPercentTool | 30337 | 29 | — | 0440-everyday-calculations.js |
| openUnitPriceTool | 30370 | 79 | — | 0440-everyday-calculations.js |
| splitExact | 30457 | 13 | — | 0440-everyday-calculations.js |
| openSplitTool | 30470 | 32 | — | 0440-everyday-calculations.js |
| fxOf | 30507 | 1 | — | 0440-everyday-calculations.js |
| fxMul | 30509 | 1 | — | 0440-everyday-calculations.js |
| fxPow | 30511 | 1 | — | 0440-everyday-calculations.js |
| fxRoot12 | 30514 | 6 | — | 0440-everyday-calculations.js |
| bigMoney | 30521 | 1 | — | 0440-everyday-calculations.js |
| grown | 30524 | 1 | — | 0440-everyday-calculations.js |
| openLoanTool | 30526 | 76 | — | 0440-everyday-calculations.js |
| yearLabel | 30605 | 1 | — | 0440-everyday-calculations.js |
| openSavingsTool | 30607 | 33 | — | 0440-everyday-calculations.js |
| investLine | 30646 | 4 | — | 0445-everyday-calculations-2.js |
| priceAuto | 30653 | 1 | — | 0445-everyday-calculations-2.js |
| money | 30655 | 1 | — | 0445-everyday-calculations-2.js |
| signed | 30656 | 1 | — | 0445-everyday-calculations-2.js |
| moneyD | 30658 | 1 | — | 0445-everyday-calculations-2.js |
| signedD | 30658 | 1 | — | 0445-everyday-calculations-2.js |
| sharesD | 30660 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyE | 30662 | 1 | — | 0445-everyday-calculations-2.js |
| decExpr | 30665 | 1 | — | 0445-everyday-calculations-2.js |
| decAbs | 30669 | 1 | — | 0445-everyday-calculations-2.js |
| decPct | 30669 | 1 | — | 0445-everyday-calculations-2.js |
| decFrac | 30671 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyDec | 30672 | 1 | — | 0445-everyday-calculations-2.js |
| floorDivDec | 30673 | 1 | — | 0445-everyday-calculations-2.js |
| signedDecE | 30675 | 1 | — | 0445-everyday-calculations-2.js |
| feeOf | 30677 | 9 | — | 0445-everyday-calculations-2.js |
| shareCount | 30690 | 1 | — | 0445-everyday-calculations-2.js |
| countRatio | 30694 | 1 | — | 0445-everyday-calculations-2.js |
| countMsg | 30695 | 1 | — | 0445-everyday-calculations-2.js |
| openPnlTool | 30699 | 57 | — | 0445-everyday-calculations-2.js |
| buyLine | 30758 | 10 | — | 0445-everyday-calculations-2.js |
| buyLines | 30768 | 9 | — | 0445-everyday-calculations-2.js |
| openAvgCostTool | 30778 | 92 | — | 0445-everyday-calculations-2.js |
| openMarginTool | 30876 | 72 | — | 0445-everyday-calculations-2.js |
| openPosSizeTool | 30950 | 47 | — | 0445-everyday-calculations-2.js |
| openYieldTool | 30999 | 76 | — | 0445-everyday-calculations-2.js |
| openCarryTool | 31076 | 35 | — | 0445-everyday-calculations-2.js |
| fxRateText | 31120 | 10 | — | 0445-everyday-calculations-2.js |
| openFxStockTool | 31130 | 56 | — | 0445-everyday-calculations-2.js |
| eraOf | 31190 | 4 | — | 0445-everyday-calculations-2.js |
| isToday | 31197 | 1 | — | 0445-everyday-calculations-2.js |
| parseDate | 31199 | 20 | — | 0445-everyday-calculations-2.js |
| dayNum | 31219 | 1 | — | 0445-everyday-calculations-2.js |
| fromDay | 31220 | 1 | — | 0445-everyday-calculations-2.js |
| WEEK | 31221 | 1 | — | 0445-everyday-calculations-2.js |
| dateText | 31223 | 1 | — | 0445-everyday-calculations-2.js |
| dateIn | 31226 | 1 | — | 0445-everyday-calculations-2.js |
| openDateTool | 31227 | 45 | — | 0445-everyday-calculations-2.js |
| parseHM | 31273 | 15 | — | 0445-everyday-calculations-2.js |
| hmText | 31288 | 1 | — | 0445-everyday-calculations-2.js |
| ampm12 | 31292 | 5 | — | 0445-everyday-calculations-2.js |
| ampm12Ask | 31298 | 6 | — | 0445-everyday-calculations-2.js |
| openTimeTool | 31304 | 38 | — | 0445-everyday-calculations-2.js |

### conversion (1.12.0, C2)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| CONV_KINDS | 31351 | 6 | — | 0450-conversion.js |

### statistics (1.12.0, C4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| statTableOk | 31367 | 2 | — | 0460-statistics-1.js |
| STAT_EX | 31369 | 5 | — | 0460-statistics-1.js |
| statNum | 31375 | 12 | — | 0460-statistics-1.js |
| statNumAll | 31390 | 5 | — | 0460-statistics-1.js |
| statVal | 31399 | 4 | — | 0460-statistics-1.js |
| statPlain | 31411 | 3 | — | 0460-statistics-1.js |
| statTextTo | 31422 | 10 | — | 0460-statistics-1.js |
| statsTextsTo | 31434 | 10 | — | 0460-statistics-1.js |
| statsAmbiguous | 31446 | 10 | — | 0460-statistics-1.js |
| statCsvRows | 31459 | 3 | — | 0460-statistics-1.js |
| statCsvKeys | 31466 | 4 | — | 0460-statistics-1.js |
| statMedian | 31476 | 1 | — | 0460-statistics-1.js |
| statSum | 31480 | 5 | — | 0460-statistics-1.js |
| statOne | 31486 | 17 | — | 0460-statistics-1.js |
| allSame | 31506 | 1 | — | 0460-statistics-1.js |
| statLine | 31509 | 17 | — | 0460-statistics-1.js |
| statR2 | 31528 | 10 | — | 0460-statistics-1.js |
| statModels | 31539 | 104 | — | 0460-statistics-1.js |
| NOTE_EX | 31656 | 5 | — | 0460-statistics-1.js |
| noteAmount | 31670 | 1 | — | 0460-statistics-1.js |
| notePut | 31671 | 1 | — | 0460-statistics-1.js |
| noteSum | 31672 | 1 | — | 0460-statistics-1.js |
| cellPut | 31675 | 1 | — | 0460-statistics-1.js |
| cellSum | 31676 | 1 | — | 0460-statistics-1.js |
| noteExpand | 31677 | 21 | — | 0460-statistics-1.js |
| slipKey | 31726 | 1 | — | 0460-statistics-1.js |
| notePasteRead | 31728 | 155 | — | 0460-statistics-1.js |
| importDecode | 31900 | 16 | — | 0460-statistics-1.js |
| importCsvRows | 31918 | 18 | — | 0460-statistics-1.js |
| noteOwnTable | 31939 | 7 | — | 0460-statistics-1.js |
| importParse | 31947 | 33 | — | 0460-statistics-1.js |
| importFailText | 31980 | 12 | — | 0460-statistics-1.js |
| messageSheet | 31994 | 12 | sheetResolve | 0460-statistics-1.js |
| importArrived | 32009 | 74 | statImport | 0460-statistics-1.js |
| openImportFile | 32085 | 17 | importPicker | 0460-statistics-1.js |
| noteRenumber | 32109 | 1 | — | 0460-statistics-1.js |
| NOTE_TABLE_EX | 32115 | 2 | — | 0460-statistics-1.js |
| noteWord | 32119 | 1 | — | 0460-statistics-1.js |
| noteUses | 32121 | 9 | — | 0460-statistics-1.js |
| openNotesTool | 32135 | 685 | statImport | 0460-statistics-1.js |
| statLgamma | 32825 | 9 | — | 0470-statistics-2.js |
| DISTS | 32835 | 7 | — | 0470-statistics-2.js |
| distCheck | 32844 | 7 | — | 0470-statistics-2.js |
| distPdf | 32852 | 14 | — | 0470-statistics-2.js |
| distMoments | 32887 | 7 | — | 0470-statistics-2.js |
| distRange | 32894 | 8 | — | 0470-statistics-2.js |
| distExpr | 32908 | 14 | — | 0470-statistics-2.js |
| chisqQuantile | 32923 | 12 | — | 0470-statistics-2.js |
| distDiscreteQuantile | 32943 | 41 | — | 0470-statistics-2.js |
| binomExactAtLeast | 32986 | 27 | — | 0470-statistics-2.js |
| chartCanvas | 33014 | 15 | — | 0470-statistics-2.js |
| niceTicks | 33030 | 8 | — | 0470-statistics-2.js |
| tickNum | 33038 | 1 | — | 0470-statistics-2.js |
| binStep | 33042 | 10 | — | 0470-statistics-2.js |
| STAT_CURVE_SHORT | 33053 | 1 | — | 0470-statistics-2.js |
| fitLocked | 33055 | 1 | — | 0470-statistics-2.js |
| statsNow | 33061 | 1 | — | 0470-statistics-2.js |
| statsWith | 33068 | 7 | — | 0470-statistics-2.js |
| statOneDec | 33080 | 20 | — | 0470-statistics-2.js |
| statSqrt | 33103 | 14 | — | 0470-statistics-2.js |
| openStatsTool | 33117 | 750 | sheetResolve, statImport, statsFmtTo | 0470-statistics-2.js |
| fuelAsk | 33871 | 4 | — | 0470-statistics-2.js |
| fuelQuot | 33877 | 5 | — | 0470-statistics-2.js |
| unitKind | 33895 | 1 | — | 0470-statistics-2.js |
| convUnits | 33898 | 1 | — | 0470-statistics-2.js |
| unitShort | 33900 | 1 | — | 0470-statistics-2.js |
| unitName | 33902 | 1 | — | 0470-statistics-2.js |
| unitMeasures | 33904 | 1 | — | 0470-statistics-2.js |
| unitKindName | 33905 | 1 | — | 0470-statistics-2.js |
| unitGroup | 33907 | 1 | — | 0470-statistics-2.js |
| unitBeside | 33909 | 4 | — | 0470-statistics-2.js |
| plainText | 33919 | 1 | — | 0470-statistics-2.js |
| currencyPlaces | 33921 | 6 | — | 0470-statistics-2.js |
| currencySign | 33928 | 6 | — | 0470-statistics-2.js |
| currencyOtherSigns | 33935 | 5 | — | 0470-statistics-2.js |
| unitFlag | 33941 | 1 | — | 0470-statistics-2.js |
| usualUnits | 33943 | 2 | — | 0470-statistics-2.js |
| lastUnits | 33946 | 1 | — | 0470-statistics-2.js |
| unitParts | 33948 | 13 | — | 0470-statistics-2.js |
| unitWords | 33962 | 1 | — | 0470-statistics-2.js |
| unitFind | 33964 | 21 | — | 0470-statistics-2.js |
| pickUnit | 33986 | 33 | — | 0470-statistics-2.js |
| openConverter | 34021 | 5 | — | 0470-statistics-2.js |
| convertPane | 34033 | 6 | — | 0470-statistics-2.js |
| buildConverter | 34040 | 258 | — | 0470-statistics-2.js |

### tools

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| toolMatches | 34502 | 6 | — | 0480-tools-1.js |
| toolTexts | 34513 | 13 | toolTextsLoading | 0480-tools-1.js |
| loadIT | 34526 | 1 | — | 0480-tools-1.js |
| loadIT0 | 34535 | 4 | — | 0480-tools-1.js |
| toolMoment | 34544 | 1 | — | 0480-tools-1.js |
| toolCopy | 34545 | 1 | — | 0480-tools-1.js |
| toolKeep | 34546 | 1 | — | 0480-tools-1.js |
| toolMemo | 34548 | 1 | — | 0480-tools-1.js |
| toolMemoTable | 34549 | 1 | — | 0480-tools-1.js |
| itApi | 34550 | 8 | — | 0480-tools-1.js |
| loadCAD | 34559 | 1 | — | 0480-tools-1.js |
| loadCAD0 | 34565 | 4 | — | 0480-tools-1.js |
| cadApi | 34569 | 12 | — | 0480-tools-1.js |
| openCAD | 34581 | 4 | — | 0480-tools-1.js |
| pickCad | 34587 | 20 | cadPicker | 0480-tools-1.js |
| cadTool | 34612 | 8 | — | 0480-tools-1.js |
| cadArrived | 34620 | 26 | — | 0480-tools-1.js |
| loadAR | 34647 | 1 | — | 0480-tools-1.js |
| loadAR0 | 34650 | 4 | — | 0480-tools-1.js |
| arApi | 34656 | 7 | arDrawnLast | 0480-tools-1.js |
| openAR | 34663 | 3 | — | 0480-tools-1.js |
| loadTech | 34669 | 4 | — | 0480-tools-1.js |
| jsonOf | 34673 | 1 | — | 0480-tools-1.js |
| techApi | 34674 | 23 | — | 0480-tools-1.js |
| openTech | 34697 | 3 | — | 0480-tools-1.js |
| openToolLine | 34701 | 1 | — | 0480-tools-1.js |
| itKindOf | 34706 | 17 | — | 0480-tools-1.js |
| itWork | 34723 | 4 | — | 0480-tools-1.js |
| itPreview | 34728 | 8 | — | 0480-tools-1.js |
| itCommit | 34737 | 13 | — | 0480-tools-1.js |
| updateItBand | 34753 | 16 | itBand, itBandKind | 0480-tools-1.js |
| openIT | 34769 | 3 | — | 0480-tools-1.js |
| useTool | 34772 | 11 | — | 0480-tools-1.js |
| toolRow | 34783 | 5 | — | 0480-tools-1.js |
| openTools | 34789 | 59 | — | 0480-tools-1.js |
| PH_CATS | 34857 | 2 | — | 0480-tools-1.js |
| PV | 34860 | 23 | — | 0480-tools-1.js |
| PHYS | 34885 | 146 | — | 0480-tools-1.js |
| typedSig | 35033 | 8 | — | 0480-tools-1.js |
| sigRound | 35045 | 17 | — | 0480-tools-1.js |
| unitShow | 35063 | 1 | — | 0480-tools-1.js |
| supNum | 35064 | 1 | — | 0480-tools-1.js |
| unitDim | 35067 | 8 | — | 0480-tools-1.js |
| closedExpr | 35078 | 1 | — | 0480-tools-1.js |
| physValue | 35079 | 16 | — | 0480-tools-1.js |
| physParse | 35096 | 6 | — | 0480-tools-1.js |
| physAsk | 35115 | 1 | — | 0480-tools-1.js |
| physGate | 35117 | 21 | — | 0480-tools-1.js |
| physSolve | 35138 | 52 | — | 0480-tools-1.js |
| openPhysicsTool | 35190 | 189 | — | 0480-tools-1.js |
| PR_UNITS | 35387 | 1 | — | 0480-tools-1.js |
| PR_LEVELS | 35388 | 1 | — | 0480-tools-1.js |
| prRng | 35391 | 5 | — | 0480-tools-1.js |
| prGcd | 35396 | 1 | — | 0480-tools-1.js |
| prQ | 35397 | 1 | — | 0480-tools-1.js |
| prQtext | 35398 | 1 | — | 0480-tools-1.js |
| prPoly | 35401 | 9 | — | 0480-tools-1.js |
| prMake | 35411 | 75 | — | 0480-tools-1.js |
| prSteps | 35487 | 1 | — | 0480-tools-1.js |
| prAsk | 35488 | 6 | — | 0480-tools-1.js |
| prAnswer | 35495 | 8 | — | 0480-tools-1.js |
| prParts | 35504 | 7 | — | 0480-tools-1.js |
| prJudge | 35512 | 23 | — | 0480-tools-1.js |
| prHint | 35536 | 11 | — | 0480-tools-1.js |
| prRedo | 35547 | 1 | — | 0480-tools-1.js |
| prRedoAdd | 35548 | 1 | — | 0480-tools-1.js |
| prRedoDel | 35549 | 1 | — | 0480-tools-1.js |
| PR_IT_UNITS | 35553 | 2 | — | 0480-tools-1.js |
| prIsIT | 35555 | 1 | — | 0480-tools-1.js |
| prSub | 35556 | 1 | — | 0480-tools-1.js |
| prGroup4 | 35557 | 1 | — | 0480-tools-1.js |
| prMakeIT | 35558 | 76 | — | 0480-tools-1.js |
| prAskIT | 35634 | 26 | — | 0480-tools-1.js |
| prAnswerIT | 35660 | 12 | — | 0480-tools-1.js |
| prJudgeIT | 35672 | 18 | — | 0480-tools-1.js |
| prHintIT | 35691 | 25 | — | 0480-tools-1.js |
| IT_FIELDS | 35719 | 32 | — | 0480-tools-1.js |
| itGoName | 35867 | 6 | — | 0490-tools-2.js |
| itGo | 35873 | 4 | — | 0490-tools-2.js |
| itIndexInto | 35878 | 23 | — | 0490-tools-2.js |
| openITIndex | 35901 | 12 | — | 0490-tools-2.js |
| prPrintPage | 35915 | 13 | — | 0490-tools-2.js |
| prPrint | 35928 | 10 | prLastPrint | 0490-tools-2.js |
| openPracticeTool | 35938 | 107 | — | 0490-tools-2.js |
| LEARN_CARDS | 36048 | 74 | — | 0490-tools-2.js |
| LEARN_LEVELS | 36132 | 1 | — | 0490-tools-2.js |
| cardOf | 36141 | 1 | — | 0490-tools-2.js |
| levelName | 36142 | 1 | — | 0490-tools-2.js |
| openLearn | 36143 | 31 | — | 0490-tools-2.js |
| cardGraph | 36175 | 37 | — | 0490-tools-2.js |
| cardExample | 36216 | 18 | — | 0490-tools-2.js |
| cardSection | 36234 | 1 | — | 0490-tools-2.js |
| symLearned | 36251 | 1 | — | 0490-tools-2.js |
| symDictInto | 36252 | 25 | — | 0490-tools-2.js |
| symExample | 36281 | 7 | — | 0490-tools-2.js |
| symSlider | 36289 | 28 | — | 0490-tools-2.js |
| openSymCard | 36318 | 25 | — | 0490-tools-2.js |
| openSymPractice | 36345 | 33 | — | 0490-tools-2.js |
| openCard | 36379 | 34 | — | 0490-tools-2.js |
| autoArgs | 36414 | 1 | — | 0490-tools-2.js |
| openAutoCard | 36415 | 27 | — | 0490-tools-2.js |
| keyWhere | 36446 | 8 | — | 0490-tools-2.js |
| howShown | 36454 | 1 | — | 0490-tools-2.js |
| howGo | 36455 | 1 | — | 0490-tools-2.js |
| howRow | 36456 | 9 | — | 0490-tools-2.js |
| cardForLine | 36466 | 24 | — | 0490-tools-2.js |
| cardKeys | 36491 | 1 | — | 0490-tools-2.js |
| cardHow | 36496 | 7 | — | 0490-tools-2.js |
| lsE | 36504 | 1 | — | 0490-tools-2.js |
| lsS | 36505 | 1 | — | 0490-tools-2.js |
| ownText | 36507 | 1 | — | 0490-tools-2.js |
| lessonFill | 36518 | 10 | — | 0490-tools-2.js |
| prHow | 36530 | 1 | — | 0490-tools-2.js |
| unitSheet | 36533 | 10 | — | 0490-tools-2.js |
| newestLine | 36546 | 1 | — | 0490-tools-2.js |
| openToolId | 36547 | 1 | — | 0490-tools-2.js |
| open3dTry | 36555 | 7 | — | 0490-tools-2.js |
| needLine | 36562 | 1 | — | 0490-tools-2.js |
| APP_CARDS | 36563 | 36 | — | 0490-tools-2.js |
| openAppCard | 36599 | 9 | — | 0490-tools-2.js |
| ownFormulas | 36618 | 4 | — | 0490-tools-2.js |
| openAreaTool | 36623 | 7 | — | 0490-tools-2.js |
| openRevolutionTool | 36631 | 7 | — | 0490-tools-2.js |

### lists

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| listTabs | 36643 | 8 | — | 0500-lists.js |
| openLists | 36651 | 6 | — | 0500-lists.js |

### result actions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| beforeNote | 36675 | 2 | — | 0510-result-actions.js |
| copyActs | 36677 | 1 | — | 0510-result-actions.js |
| valueSheet | 36678 | 6 | — | 0510-result-actions.js |
| resultSheet | 36692 | 11 | — | 0510-result-actions.js |
| shownToEngine | 36705 | 7 | — | 0510-result-actions.js |
| keepResult | 36720 | 8 | — | 0510-result-actions.js |
| keepResultLine | 36730 | 51 | histPinned | 0510-result-actions.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSettings | 36906 | 208 | S, lastSaved | 0520-settings.js |
| settingsChanged | 37114 | 35 | groupShown, mathShown, page, page2, wrapShown | 0520-settings.js |
| chipNeeded | 37156 | 1 | — | 0520-settings.js |
| updateChips | 37157 | 12 | — | 0520-settings.js |
| fitBar | 37177 | 6 | — | 0520-settings.js |
| fitEntry | 37202 | 28 | — | 0520-settings.js |
| fieldInSight | 37232 | 6 | — | 0520-settings.js |
| setPrecisionNow | 37242 | 10 | — | 0520-settings.js |
| precisionOther | 37253 | 6 | — | 0520-settings.js |
| cycle | 37259 | 7 | — | 0520-settings.js |
| quickNow | 37270 | 1 | — | 0520-settings.js |
| quickSheet | 37271 | 21 | sheetResolve | 0520-settings.js |
| setQuick | 37293 | 6 | — | 0520-settings.js |
| saveSettings | 37304 | 7 | lastSaved | 0520-settings.js |

### about

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rateApp | 37322 | 5 | — | 0530-about.js |
| shareApp | 37328 | 6 | — | 0530-about.js |
| sendFeedback | 37336 | 9 | — | 0530-about.js |
| openAbout | 37345 | 53 | — | 0530-about.js |
| loadLicenses | 37399 | 10 | — | 0530-about.js |
| openLicenses | 37409 | 25 | — | 0530-about.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| TRY3D_LINE | 37438 | 1 | — | 0540-pro.js |
| proPrompt | 37444 | 36 | sheetResolve | 0540-pro.js |
| termsNotice | 37481 | 5 | — | 0540-pro.js |
| openTerms | 37489 | 1 | — | 0540-pro.js |
| cautionLine | 37495 | 4 | — | 0540-pro.js |
| joinSentences | 37500 | 4 | — | 0540-pro.js |
| PRO_FIXED | 37505 | 7 | — | 0540-pro.js |
| PRO_PHOTO_LANG | 37517 | 1 | — | 0540-pro.js |
| PRO_LINE | 37519 | 24 | — | 0540-pro.js |
| PRO_INFO | 37544 | 32 | — | 0540-pro.js |
| proFeatures | 37580 | 7 | — | 0540-pro.js |
| proIco | 37610 | 6 | — | 0540-pro.js |
| freeFeatures | 37617 | 6 | — | 0540-pro.js |
| openPro | 37623 | 7 | — | 0540-pro.js |
| proStrip | 37634 | 18 | — | 0540-pro.js |
| fillPro | 37652 | 78 | — | 0540-pro.js |
| buyPro | 37730 | 4 | — | 0540-pro.js |
| restorePro | 37734 | 5 | — | 0540-pro.js |
| proChanged | 37740 | 11 | PRO | 0540-pro.js |

### export

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| historyCsv | 37756 | 30 | — | 0550-export.js |
| plainNumber | 37791 | 4 | — | 0550-export.js |
| clearHistImport | 37803 | 4 | histImport | 0550-export.js |
| importHistory | 37807 | 6 | histImport | 0550-export.js |
| csvContext | 37828 | 6 | — | 0550-export.js |
| readContext | 37834 | 13 | — | 0550-export.js |
| mapSnapshot | 37847 | 1 | — | 0550-export.js |
| fitFormOk | 37852 | 1 | — | 0550-export.js |
| histArith | 37853 | 1 | — | 0550-export.js |
| histValueOk | 37854 | 1 | — | 0550-export.js |
| saysExact | 37857 | 1 | — | 0550-export.js |
| keptValueOk | 37858 | 1 | — | 0550-export.js |
| histDec | 37866 | 1 | — | 0550-export.js |
| histKindCell | 37874 | 1 | — | 0550-export.js |
| histValueCell | 37882 | 1 | — | 0550-export.js |
| histSolFits | 37885 | 9 | — | 0550-export.js |
| histValueFits | 37897 | 21 | — | 0550-export.js |
| histToolFromFile | 37922 | 15 | — | 0550-export.js |
| exprForm | 37941 | 1 | — | 0550-export.js |
| histKeyExpr | 37942 | 1 | — | 0550-export.js |
| histFromComma | 37944 | 7 | — | 0550-export.js |
| histFromFile | 37955 | 6 | — | 0550-export.js |
| histExprFromFile | 37964 | 4 | — | 0550-export.js |
| histMinute | 37970 | 1 | — | 0550-export.js |
| histFileSame | 37983 | 23 | — | 0550-export.js |
| histAnswerKey | 38009 | 6 | — | 0550-export.js |
| histSameLine | 38018 | 2 | — | 0550-export.js |
| renumberRead | 38024 | 14 | histNo | 0550-export.js |
| histTimeFromFile | 38039 | 6 | — | 0550-export.js |
| parseHistoryFile | 38046 | 98 | — | 0550-export.js |
| histCsvKey | 38169 | 1 | — | 0550-export.js |
| readHistoryFile | 38178 | 85 | histPinned | 0550-export.js |
| historyFileText | 38267 | 1 | — | 0550-export.js |
| exportHistory | 38270 | 18 | — | 0550-export.js |

### quick ways into the app (1.12.0, C3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| quickApi | 38294 | 5 | — | 0560-quick-ways-into-the.js |
| quickLabels | 38299 | 7 | — | 0560-quick-ways-into-the.js |
| syncWidget | 38307 | 9 | widgetSent | 0560-quick-ways-into-the.js |
| syncQuick | 38317 | 5 | — | 0560-quick-ways-into-the.js |
| quickRow | 38323 | 6 | — | 0560-quick-ways-into-the.js |
| quickMatches | 38332 | 5 | — | 0560-quick-ways-into-the.js |
| openQuickSheet | 38350 | 29 | sheetResolve | 0560-quick-ways-into-the.js |
| quickSteps | 38380 | 22 | sheetResolve | 0560-quick-ways-into-the.js |
| quickAnswer | 38403 | 7 | — | 0560-quick-ways-into-the.js |
| saveText | 38415 | 11 | savingWhat | 0560-quick-ways-into-the.js |
| fileSaved | 38426 | 15 | savingWhat | 0560-quick-ways-into-the.js |

### back/pause

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| RESET_PARTS | 38464 | 7 | — | 0570-back-pause.js |
| resetKeys | 38475 | 5 | — | 0570-back-pause.js |
| resetSheet | 38480 | 23 | sheetResolve | 0570-back-pause.js |
| undoKept | 38505 | 12 | — | 0570-back-pause.js |
| undoReady | 38519 | 4 | — | 0570-back-pause.js |
| UNDO_FULL | 38523 | 2 | — | 0570-back-pause.js |
| ENGINE_WAIT | 38525 | 1 | — | 0570-back-pause.js |
| undoAfterFailure | 38528 | 7 | — | 0570-back-pause.js |
| resetAll | 38535 | 29 | histNo | 0570-back-pause.js |
| deleteUserDefs | 38565 | 5 | — | 0570-back-pause.js |
| putBackDefs | 38574 | 23 | — | 0570-back-pause.js |
| defsOf | 38597 | 1 | — | 0570-back-pause.js |
| namesGone | 38599 | 10 | — | 0570-back-pause.js |
| putBackLater | 38612 | 7 | — | 0570-back-pause.js |
| lostSheet | 38621 | 10 | — | 0570-back-pause.js |
| resetUndo | 38631 | 19 | — | 0570-back-pause.js |
| BACKUP_PARTS | 38692 | 7 | — | 0570-back-pause.js |
| backupPartOf | 38701 | 4 | — | 0570-back-pause.js |
| plainObj | 38705 | 1 | — | 0570-back-pause.js |
| keptInner | 38707 | 1 | — | 0570-back-pause.js |
| nameOk | 38709 | 1 | — | 0570-back-pause.js |
| textOk | 38710 | 1 | — | 0570-back-pause.js |
| defVarOk | 38711 | 1 | — | 0570-back-pause.js |
| defFuncOk | 38712 | 1 | — | 0570-back-pause.js |
| symIdsOk | 38715 | 2 | — | 0570-back-pause.js |
| backupValue | 38718 | 57 | — | 0570-back-pause.js |
| backupCheck | 38778 | 45 | — | 0570-back-pause.js |
| backupDefsOf | 38827 | 4 | — | 0570-back-pause.js |
| utf8Size | 38852 | 10 | — | 0570-back-pause.js |
| megabytes | 38862 | 1 | — | 0570-back-pause.js |
| groupedInt | 38863 | 1 | — | 0570-back-pause.js |
| backupOver | 38865 | 35 | — | 0570-back-pause.js |
| backupData | 38901 | 24 | — | 0570-back-pause.js |
| backupExport | 38925 | 31 | — | 0570-back-pause.js |
| backupSaved | 38957 | 12 | — | 0570-back-pause.js |
| backupImportPick | 38971 | 18 | backupPicker | 0570-back-pause.js |
| backupFailText | 38989 | 13 | — | 0570-back-pause.js |
| backupArrived | 39003 | 7 | — | 0570-back-pause.js |
| backupSheet | 39011 | 25 | sheetResolve | 0570-back-pause.js |
| defineAll | 39041 | 1 | — | 0570-back-pause.js |
| defineEach | 39043 | 13 | — | 0570-back-pause.js |
| backupApply | 39056 | 47 | — | 0570-back-pause.js |
| closeBackupTip | 39107 | 1 | backupTip | 0570-back-pause.js |
| maybeBackupTip | 39108 | 21 | backupTip | 0570-back-pause.js |

### boot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SKINS | 39141 | 3 | — | 0580-boot.js |
| activeSkin | 39144 | 1 | — | 0580-boot.js |
| skinFace | 39146 | 6 | — | 0580-boot.js |
| openSettingAt | 39153 | 8 | — | 0580-boot.js |
| openThemes | 39162 | 5 | — | 0580-boot.js |
| closeSkinTip | 39172 | 1 | skinTip | 0580-boot.js |
| maybeSkinTip | 39173 | 21 | skinTip | 0580-boot.js |
| tellBars | 39197 | 8 | barsTold | 0580-boot.js |
| applyKeyHints | 39207 | 7 | — | 0580-boot.js |
| addKeyHint | 39215 | 4 | — | 0580-boot.js |
| syncKeyHints | 39219 | 6 | — | 0580-boot.js |
| fitKeyHints | 39227 | 13 | — | 0580-boot.js |
| applyTheme | 39241 | 23 | appearanceTold, skinShown | 0580-boot.js |
| autoUpdateRates | 39272 | 18 | ratesTime | 0580-boot.js |
| localizeStatic | 39297 | 19 | — | 0580-boot.js |
| chooseLanguage | 39319 | 5 | — | 0580-boot.js |
| langAutoLabel | 39325 | 5 | — | 0580-boot.js |
| langAutoNote | 39330 | 1 | — | 0580-boot.js |
| setLanguage | 39331 | 27 | — | 0580-boot.js |
| laterScript | 39387 | 23 | — | 0580-boot.js |
| holdTaps | 39412 | 18 | — | 0580-boot.js |
| readKatex | 39431 | 19 | — | 0580-boot.js |
| afterStart | 39451 | 1 | — | 0580-boot.js |
| boot | 39452 | 33 | — | 0580-boot.js |
| startEngine | 39487 | 1 | engineTry | 0580-boot.js |
| tryEngine | 39489 | 45 | commitWaiting, engineError, engineName, engineReady, ratesTime | 0580-boot.js |
| bootInTwo | 39534 | 7 | — | 0580-boot.js |
