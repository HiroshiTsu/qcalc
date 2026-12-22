# app.js の関数の地図（自動で作る：node core/tools/function-map.mjs）

R1（refactor-design.md 第 7 版 §6.1）。開発チャットは変更の前にここを読む。app.js の行数 36,651、ページの関数の一番上の関数 1,598、共有の変数（let）124。

- 「書く変数」は、その関数（中の関数も含む）が代入する共有の変数。同じ名前を中で宣言した関数の分は数えない（簡単な決まり）。
- 部分は app.js の「// ------- 名前」の区切り。行は今の app.js の行。

- R4 から app.js は page/app の部品をつないで作る（core/tools/build-app.mjs）。「ファイル」はその関数のある部品。

## 長い関数（上位 30）

| 関数 | 行 | 長さ | 部分 | ファイル |
|---|---|---|---|---|
| draw3d | 22829 | 782 | 3D plot | 0320-3d-plot-4.js |
| openStatsTool | 30637 | 737 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| openNotesTool | 29666 | 671 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openShapes | 24215 | 520 | shapes: area, length, volume | 0330-shapes-area-length-volume.js |
| modelOverlay | 22573 | 251 | 3D plot | 0310-3d-plot-3.js |
| commitWork | 5170 | 250 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| simpleTool | 27524 | 217 | everyday calculations (1.12.0, C1) | 0440-everyday-calculations.js |
| openSections | 25643 | 212 | volume from measured values (1.11.0) | 0370-volume-from-measured-values.js |
| openSettings | 34146 | 205 | settings | 0520-settings.js |
| openPlot | 13461 | 204 | sliders (1.15.0) | 0190-sliders.js |
| curveSolidShape | 16379 | 204 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| openProfileTool | 24860 | 196 | solid from a profile (1.12.0, D2; QCalc Pro) | 0340-solid-from-a-profile.js |
| liquidPaint | 21659 | 195 | 3D plot | 0310-3d-plot-3.js |
| openPhysicsTool | 32395 | 193 | tools | 0480-tools-1.js |
| openWhole | 8899 | 189 | next steps and details (1.15.0) | 0130-next-steps-and-details-1.js |
| build3d | 18973 | 183 | 3D plot | 0290-3d-plot-1.js |
| openConverter | 31375 | 179 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| surfacePaint | 20652 | 177 | 3D plot | 0300-3d-plot-2.js |
| compute3d | 19739 | 170 | 3D plot | 0290-3d-plot-1.js |
| computeCurveSolid | 16602 | 163 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| liquidMesh | 21451 | 161 | 3D plot | 0300-3d-plot-2.js |
| notePasteRead | 29266 | 155 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| applyHistEdit | 11228 | 153 | a line of the history edited in place (1.15.0) | 0150-a-line-of-the.js |
| openDefs | 25952 | 146 | user definitions | 0380-user-definitions.js |
| PHYS | 32149 | 144 | tools | 0480-tools-1.js |
| buildVolume3d | 17167 | 143 | volume (3D graph) | 0260-volume.js |
| buildRevolution | 16124 | 141 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| revShells | 15878 | 137 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| setupPlotGestures | 14163 | 134 | sliders (1.15.0) | 0190-sliders.js |
| gl3dPaint | 21125 | 133 | 3D plot | 0300-3d-plot-2.js |

## 共有の変数（書く関数の多い順、上位 60）

| 変数 | 宣言の行 | 読む関数 | 書く関数 | 書く関数（10 まで） |
|---|---|---|---|---|
| sheetResolve | 11390 | 19 | 17 | backupSheet, closeSheet, digitsSheet, lineSizeSheet, messageSheet, openDetails, openQuickSheet, openStatsTool, openSteps, openStlSheet |
| histPinned | 1636 | 6 | 10 | addToolLine, commitWork, keepResult, keysBackAtEnd, openSteps, pinHistHere, readHistoryFile, renderHistory, revealCaret, revealHistLine |
| editTarget | 2627 | 20 | 9 | buildEquations, buildMatrixGrid, closeForm, focusBox, formCalculate, formClear, makeFormBox, openForm, setMatrixCells |
| savingWhat | 27758 | 1 | 5 | backupExport, fileSaved, openNotesTool, openStlSheet, saveTableCsv |
| histNo | 1510 | 12 | 4 | clearAllHistory, numberLines, renumberRead, resetAll |
| histEdit | 10651 | 35 | 3 | applyHistEdit, endHistEdit, startHistEdit |
| tapMarks | 1643 | 6 | 3 | dropTapMark, keepLine, pruneTapMarks |
| page2 | 2133 | 5 | 3 | applyDualKeys, setPage, settingsChanged |
| rpnBusy | 2368 | 5 | 3 | rpnEnter, rpnOp, rpnSwap |
| ratesTime | 26125 | 5 | 3 | autoUpdateRates, openRates, startEngine |
| olderLeft | 8033 | 4 | 3 | commitWork, drawOlder, renderHistory |
| undoText | 2592 | 2 | 3 | dropUndo, offerUndo, remapRefsOutside |
| selLast | 26253 | 1 | 3 | openHistSelect, selectRange, toggleSelected |
| statImport | 29539 | 1 | 3 | importArrived, openNotesTool, openStatsTool |
| kept | 1640 | 46 | 2 | keepLine, releaseKept |
| histSel | 1618 | 13 | 2 | closeHistSelect, openHistSelect |
| liveCellOn | 1645 | 7 | 2 | liveCell, liveCellOff |
| page | 1927 | 7 | 2 | setPage, settingsChanged |
| sugData | 12304 | 6 | 2 | buildSugData, invalidateCatalogs |
| backupTip | 36279 | 5 | 2 | closeBackupTip, maybeBackupTip |
| newsCard | 1618 | 4 | 2 | closeNews, showNews |
| memory | 1620 | 4 | 2 | memAdd, memOp |
| fromBand | 1646 | 4 | 2 | hideFromBand, showFromBand |
| ansLater | 526 | 3 | 2 | ansAgain, ansBack |
| committing | 5147 | 3 | 2 | commit, commitWork |
| stopping | 5147 | 3 | 2 | commit, commitWork |
| skinTip | 36344 | 3 | 2 | closeSkinTip, maybeSkinTip |
| histQuery | 1618 | 2 | 2 | closeHistSearch, openHistSearch |
| liveComposing | 1645 | 2 | 2 | liveCell, liveCellOff |
| autoFolded | 1716 | 2 | 2 | autoFold, foldKeys |
| refitT | 701 | 1 | 2 | applyTextSize, refitLines |
| lastSaved | 782 | 1 | 2 | openSettings, saveSettings |
| livePending | 1644 | 1 | 2 | exprChanged, showPreview |
| commitWaiting | 5147 | 1 | 2 | commitWork, startEngine |
| nextOpts | 11763 | 1 | 2 | runStarter, takeNextOpts |
| sugLoading | 12304 | 1 | 2 | invalidateCatalogs, loadSugData |
| histImport | 34966 | 1 | 2 | clearHistImport, importHistory |
| S | 750 | 79 | 1 | openSettings |
| NF | 821 | 45 | 1 | applyNumFmt |
| commaMode | 821 | 35 | 1 | applyNumFmt |
| engineReady | 3187 | 11 | 1 | startEngine |
| ansNos | 1527 | 8 | 1 | setAnsNos |
| PRO | 1077 | 6 | 1 | proChanged |
| keysFolded | 2177 | 6 | 1 | foldKeys |
| dualKeys | 2133 | 5 | 1 | applyDualKeys |
| histTouching | 1659 | 4 | 1 | histTouchEnd |
| rpnKeys | 2086 | 4 | 1 | buildKeypad |
| digitsSeen | 26968 | 4 | 1 | digitsMark |
| histReveal | 1649 | 3 | 1 | revealHistLine |
| pinch | 1776 | 3 | 1 | bindPinch |
| engineName | 34479 | 3 | 1 | startEngine |
| toastTimer | 345 | 2 | 1 | toast |
| ansFromPage | 536 | 2 | 1 | setAnsFromPage |
| liveRes | 1644 | 2 | 1 | showPreview |
| progEl | 2305 | 2 | 1 | progBand |
| previewTimer | 3187 | 2 | 1 | exprChanged |
| busyTimer | 5147 | 2 | 1 | commitWork |
| flashTimer | 5441 | 2 | 1 | flashRecorded |
| heldTimer | 360 | 1 | 1 | heldNote |
| fitScales | 701 | 1 | 1 | applyTextSize |

## 部分ごとの関数


### helpers

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| tr | 330 | 1 | — | 0020-helpers.js |
| trf | 333 | 1 | — | 0020-helpers.js |
| debounce | 338 | 1 | — | 0020-helpers.js |
| vibrate | 339 | 1 | — | 0020-helpers.js |
| own | 343 | 1 | — | 0020-helpers.js |
| toast | 348 | 10 | toastTimer | 0020-helpers.js |
| heldNote | 361 | 5 | heldTimer | 0020-helpers.js |
| hideToast | 366 | 4 | — | 0020-helpers.js |
| copyText | 372 | 4 | — | 0020-helpers.js |
| openUrl | 376 | 4 | — | 0020-helpers.js |
| manualLang | 390 | 1 | — | 0020-helpers.js |
| manualUrl | 391 | 1 | — | 0020-helpers.js |
| manualPdf | 392 | 1 | — | 0020-helpers.js |
| loadManual | 393 | 11 | — | 0020-helpers.js |
| openManualWeb | 405 | 4 | — | 0020-helpers.js |
| openManual | 410 | 13 | — | 0020-helpers.js |
| renderManual | 423 | 32 | — | 0020-helpers.js |
| manualGo | 455 | 6 | — | 0020-helpers.js |

### bridge

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| setAnsFromPage | 542 | 1 | ansFromPage | 0030-bridge.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| textMax | 679 | 1 | — | 0040-settings.js |
| clampText | 680 | 1 | — | 0040-settings.js |
| textFactor | 681 | 1 | — | 0040-settings.js |
| textScale | 682 | 1 | — | 0040-settings.js |
| histScale | 683 | 1 | — | 0040-settings.js |
| wrapMode | 691 | 1 | — | 0040-settings.js |
| wrapChars | 692 | 1 | — | 0040-settings.js |
| applyWrap | 693 | 5 | — | 0040-settings.js |
| applyTextSize | 702 | 16 | fitScales, refitT | 0040-settings.js |
| refitLines | 718 | 5 | refitT | 0040-settings.js |
| setTextFactor | 725 | 8 | — | 0040-settings.js |
| saveSettings | 783 | 7 | lastSaved | 0040-settings.js |

### number format

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| deviceLocale | 803 | 4 | — | 0050-number-format.js |
| localeFormat | 810 | 11 | — | 0050-number-format.js |
| groupLike | 828 | 14 | — | 0050-number-format.js |
| applyNumFmt | 843 | 5 | NF, commaMode | 0050-number-format.js |
| mapSeps | 873 | 13 | — | 0050-number-format.js |
| isDigit | 886 | 1 | — | 0050-number-format.js |
| ungroupDots | 892 | 4 | — | 0050-number-format.js |
| toInternal | 896 | 10 | — | 0050-number-format.js |
| toDisplay | 907 | 8 | — | 0050-number-format.js |
| mathSource | 931 | 13 | — | 0050-number-format.js |
| commaMath | 945 | 17 | — | 0050-number-format.js |
| decSign | 963 | 1 | — | 0050-number-format.js |
| digitSpaces | 975 | 22 | — | 0050-number-format.js |
| groupedRun | 1000 | 11 | — | 0050-number-format.js |
| inverseProblem | 1014 | 7 | — | 0050-number-format.js |
| treeProblem | 1023 | 9 | — | 0050-number-format.js |
| formatProblem | 1032 | 33 | — | 0050-number-format.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| readPro | 1078 | 8 | — | 0060-pro.js |
| proOffered | 1086 | 1 | — | 0060-pro.js |
| hasPro | 1087 | 1 | — | 0060-pro.js |
| proGate | 1158 | 6 | — | 0060-pro.js |
| maxPrecision | 1164 | 1 | — | 0060-pro.js |
| try3dLeft | 1174 | 4 | — | 0060-pro.js |
| can3d | 1178 | 1 | — | 0060-pro.js |
| may3d | 1180 | 1 | — | 0060-pro.js |
| open3dOk | 1182 | 6 | — | 0060-pro.js |
| startTry3d | 1188 | 6 | — | 0060-pro.js |
| endTry3d | 1195 | 7 | — | 0060-pro.js |
| showTry3d | 1202 | 1 | — | 0060-pro.js |
| trycadLeft | 1207 | 1 | — | 0060-pro.js |
| trycadMark | 1211 | 1 | — | 0060-pro.js |
| trycadWasOn | 1212 | 1 | — | 0060-pro.js |
| cadOk | 1213 | 12 | — | 0060-pro.js |
| endTrycad | 1225 | 6 | — | 0060-pro.js |
| left3d | 1233 | 6 | — | 0060-pro.js |
| reviewApi | 1263 | 4 | — | 0060-pro.js |
| reviewRec | 1267 | 1 | — | 0060-pro.js |
| installTime | 1275 | 6 | — | 0060-pro.js |
| reviewWhy | 1282 | 22 | — | 0060-pro.js |
| reviewMoment | 1305 | 6 | — | 0060-pro.js |
| askReview | 1311 | 6 | — | 0060-pro.js |
| reviewNote | 1317 | 1 | — | 0060-pro.js |
| noteUse | 1323 | 5 | — | 0060-pro.js |
| countGoodAnswer | 1328 | 9 | — | 0060-pro.js |
| reviewDone | 1338 | 7 | — | 0060-pro.js |
| decimalsOnly | 1352 | 1 | — | 0060-pro.js |
| optsFor | 1353 | 4 | — | 0060-pro.js |
| addNotes | 1360 | 4 | — | 0060-pro.js |
| exactBeside | 1367 | 4 | — | 0060-pro.js |
| plainerForms | 1371 | 16 | — | 0060-pro.js |
| engineOpts | 1387 | 7 | — | 0060-pro.js |
| timeLimit | 1417 | 3 | — | 0060-pro.js |

### history

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fitHistory | 1435 | 14 | — | 0070-history.js |
| histLineCheck | 1475 | 16 | — | 0070-history.js |
| validAnsNo | 1491 | 1 | — | 0070-history.js |
| histNoOf | 1509 | 1 | — | 0070-history.js |
| numberLines | 1512 | 6 | histNo | 0070-history.js |
| ansSkip | 1526 | 1 | — | 0070-history.js |
| setAnsNos | 1535 | 4 | ansNos | 0070-history.js |
| ansOf | 1541 | 13 | — | 0070-history.js |
| ansFollowHistory | 1556 | 12 | — | 0070-history.js |
| ansNowIndex | 1569 | 6 | — | 0070-history.js |
| toAsk | 1590 | 1 | — | 0070-history.js |
| askUses | 1591 | 16 | — | 0070-history.js |
| saveHistoryNow | 1608 | 1 | — | 0070-history.js |
| trimHistory | 1611 | 6 | — | 0070-history.js |

### elements

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stickEnd | 1670 | 6 | histStickT | 0080-elements-1.js |
| histToEnd | 1676 | 1 | — | 0080-elements-1.js |
| histUser | 1677 | 1 | — | 0080-elements-1.js |
| pinHistHere | 1678 | 1 | histPinned | 0080-elements-1.js |
| markHistScrolled | 1704 | 4 | histScrolled | 0080-elements-1.js |
| autoFold | 1719 | 10 | autoFolded | 0080-elements-1.js |
| keysBackAtEnd | 1730 | 5 | histPinned, histStickTill, histStickY | 0080-elements-1.js |
| histTouchEnd | 1752 | 1 | histDragged, histFlingTill, histTouching, histUserTill | 0080-elements-1.js |
| keepHistEnd | 1758 | 5 | — | 0080-elements-1.js |
| pinchBusy | 1777 | 1 | — | 0080-elements-1.js |
| pinchApply | 1780 | 9 | — | 0080-elements-1.js |
| freezeLong | 1793 | 9 | — | 0080-elements-1.js |
| thawLong | 1802 | 1 | — | 0080-elements-1.js |
| bindPinch | 1803 | 26 | pinch, pinchDone, pinchTipTimer | 0080-elements-1.js |
| varText | 1913 | 1 | — | 0080-elements-1.js |
| makeKey | 1952 | 44 | — | 0080-elements-1.js |
| bindPress | 1999 | 26 | — | 0080-elements-1.js |
| openVarPop | 2028 | 14 | — | 0080-elements-1.js |
| closeVarPop | 2042 | 1 | — | 0080-elements-1.js |
| symPage | 2046 | 23 | — | 0080-elements-1.js |
| symFields | 2070 | 13 | — | 0080-elements-1.js |
| buildKeypad | 2087 | 41 | naturalRow, rpnKeys | 0080-elements-1.js |
| applyDualKeys | 2135 | 17 | dualKeys, page2 | 0080-elements-1.js |
| compactKeys | 2158 | 1 | — | 0080-elements-1.js |
| applyCompactKeys | 2159 | 12 | — | 0080-elements-1.js |
| foldKeys | 2178 | 16 | autoFolded, keysFolded | 0080-elements-1.js |
| bindKeySwipes | 2194 | 35 | — | 0080-elements-1.js |
| setPage | 2229 | 13 | page, page2 | 0080-elements-1.js |
| renderPage | 2242 | 13 | — | 0080-elements-1.js |
| updateToolbar | 2255 | 9 | — | 0080-elements-1.js |
| progOn | 2275 | 1 | — | 0080-elements-1.js |
| progDigitOk | 2276 | 4 | — | 0080-elements-1.js |
| progType | 2281 | 7 | — | 0080-elements-1.js |
| progInt | 2289 | 5 | — | 0080-elements-1.js |
| progParts | 2294 | 11 | — | 0080-elements-1.js |
| progBand | 2306 | 10 | progEl | 0080-elements-1.js |
| progSave | 2316 | 1 | — | 0080-elements-1.js |
| rpnClean | 2332 | 9 | — | 0080-elements-1.js |
| rpnItem | 2342 | 8 | — | 0080-elements-1.js |
| rpnLine | 2351 | 1 | — | 0080-elements-1.js |
| rpnFill | 2353 | 6 | — | 0080-elements-1.js |
| rpnRenumber | 2360 | 7 | — | 0080-elements-1.js |
| rpnAllowed | 2367 | 1 | — | 0080-elements-1.js |
| rpnSave | 2369 | 1 | — | 0080-elements-1.js |
| rpnSnap | 2370 | 1 | — | 0080-elements-1.js |
| rpnKey | 2374 | 7 | — | 0080-elements-1.js |
| rpnArg | 2384 | 14 | — | 0080-elements-1.js |
| rpnWork | 2401 | 8 | commitUnc | 0080-elements-1.js |
| histEditing | 2411 | 1 | — | 0080-elements-1.js |
| rpnTake | 2412 | 15 | — | 0080-elements-1.js |
| rpnOp | 2427 | 25 | rpnBusy | 0080-elements-1.js |
| rpnEnter | 2452 | 11 | rpnBusy | 0080-elements-1.js |
| rpnSwap | 2463 | 11 | rpnBusy | 0080-elements-1.js |
| rpnDrop | 2474 | 6 | — | 0080-elements-1.js |
| rpnUndo | 2480 | 7 | — | 0080-elements-1.js |
| rpnShown | 2491 | 12 | — | 0080-elements-1.js |
| rpnPaint | 2504 | 29 | rpnEl | 0080-elements-1.js |
| openProgKeys | 2535 | 6 | — | 0080-elements-1.js |
| progRefresh | 2542 | 5 | progLast | 0080-elements-1.js |
| progPaint | 2547 | 37 | — | 0080-elements-1.js |
| offerUndo | 2593 | 5 | undoText | 0080-elements-1.js |
| dropUndo | 2598 | 5 | undoText | 0080-elements-1.js |
| setExpr | 2616 | 8 | — | 0080-elements-1.js |
| tgt | 2628 | 1 | — | 0080-elements-1.js |
| targetChanged | 2629 | 1 | — | 0080-elements-1.js |
| boxSelected | 2631 | 1 | — | 0080-elements-1.js |
| insert | 2632 | 32 | — | 0080-elements-1.js |
| naturalKey | 2669 | 17 | — | 0080-elements-1.js |
| naturalMove | 2688 | 11 | — | 0080-elements-1.js |
| mlOn | 2706 | 1 | — | 0080-elements-1.js |
| mlSetup | 2717 | 29 | — | 0080-elements-1.js |
| mlTakeFocus | 2746 | 1 | — | 0080-elements-1.js |
| mlFromField | 2749 | 12 | — | 0080-elements-1.js |
| mlChanged | 2762 | 12 | — | 0080-elements-1.js |
| mlWords | 2775 | 5 | — | 0080-elements-1.js |
| mlTeX | 2785 | 15 | — | 0080-elements-1.js |
| mlInsert | 2801 | 11 | — | 0080-elements-1.js |
| mlAction | 2813 | 9 | — | 0080-elements-1.js |
| action | 2822 | 89 | — | 0080-elements-1.js |
| toggleKeyboard | 2912 | 12 | kbdMinH, kbdW | 0080-elements-1.js |
| fitText | 3030 | 14 | — | 0080-elements-1.js |
| autosize | 3044 | 19 | — | 0080-elements-1.js |
| wrapScroll | 3066 | 7 | — | 0080-elements-1.js |
| wrapWidth | 3073 | 15 | — | 0080-elements-1.js |
| revealX | 3088 | 15 | — | 0080-elements-1.js |
| focusExpr | 3103 | 10 | — | 0080-elements-1.js |
| fitKeyTabs | 3121 | 20 | — | 0085-key-tabs-fit.js |
| normalizeJa | 3154 | 7 | — | 0090-elements-2.js |
| normalizeExpr | 3170 | 7 | — | 0090-elements-2.js |
| normalizeField | 3177 | 7 | — | 0090-elements-2.js |
| noteField | 3194 | 9 | — | 0090-elements-2.js |
| stepField | 3203 | 13 | — | 0090-elements-2.js |
| syncTyping | 3218 | 1 | — | 0090-elements-2.js |
| exprChanged | 3219 | 19 | livePending, previewTimer | 0090-elements-2.js |
| withoutOpenTo | 3240 | 1 | — | 0090-elements-2.js |
| updateMathView | 3244 | 29 | — | 0090-elements-2.js |
| sameAsNotation | 3274 | 8 | — | 0090-elements-2.js |
| mathMarks | 3285 | 9 | — | 0090-elements-2.js |
| naturalSource | 3297 | 8 | — | 0090-elements-2.js |
| revealAt | 3305 | 10 | — | 0090-elements-2.js |
| revealIn | 3316 | 5 | — | 0090-elements-2.js |
| inputNotes | 3356 | 82 | — | 0090-elements-2.js |
| withNotes | 3439 | 10 | — | 0090-elements-2.js |
| previewFor | 3451 | 26 | — | 0090-elements-2.js |
| previewAnswer | 3478 | 9 | — | 0090-elements-2.js |
| previewRefs | 3490 | 9 | — | 0090-elements-2.js |
| runPreview | 3499 | 30 | previewAgain, previewBusy | 0090-elements-2.js |
| displayText | 3535 | 16 | — | 0090-elements-2.js |
| shownText | 3552 | 6 | — | 0090-elements-2.js |
| displayResult | 3558 | 6 | — | 0090-elements-2.js |
| copyResultText | 3566 | 5 | — | 0090-elements-2.js |
| latexOf | 3574 | 31 | — | 0090-elements-2.js |
| unitsTeX | 3608 | 20 | — | 0090-elements-2.js |
| ungroupText | 3630 | 6 | — | 0090-elements-2.js |
| copyDisplayResult | 3636 | 4 | — | 0090-elements-2.js |
| resultText | 3640 | 4 | — | 0090-elements-2.js |
| splitMatrices | 3651 | 40 | — | 0090-elements-2.js |
| supText | 3704 | 1 | — | 0090-elements-2.js |
| topApprox | 3706 | 13 | — | 0090-elements-2.js |
| resultLines | 3720 | 7 | — | 0090-elements-2.js |
| hasUnits | 3728 | 1 | — | 0090-elements-2.js |
| noEndZeros | 3734 | 7 | — | 0090-elements-2.js |
| numberNodes | 3744 | 41 | — | 0090-elements-2.js |
| plainInto | 3786 | 14 | — | 0090-elements-2.js |
| groupText | 3806 | 14 | — | 0090-elements-2.js |
| mathWords | 3824 | 62 | mathWordsMade | 0090-elements-2.js |
| mathInto | 3888 | 8 | — | 0090-elements-2.js |
| mjRedraw | 3919 | 37 | mjChain | 0090-elements-2.js |
| resultLine | 3956 | 7 | — | 0090-elements-2.js |
| showResult | 3963 | 20 | — | 0090-elements-2.js |
| showReply | 3983 | 1 | — | 0090-elements-2.js |
| fitLines | 3986 | 27 | — | 0090-elements-2.js |
| isMathWord | 4016 | 1 | — | 0090-elements-2.js |
| mathResult | 4019 | 5 | — | 0090-elements-2.js |
| isMisplaced | 4160 | 1 | — | 0090-elements-2.js |
| ignoredNote | 4161 | 6 | — | 0090-elements-2.js |
| endsOpen | 4168 | 1 | — | 0090-elements-2.js |
| localMessage | 4169 | 13 | — | 0090-elements-2.js |
| sayable | 4190 | 1 | — | 0090-elements-2.js |
| POLE | 4191 | 1 | — | 0090-elements-2.js |
| UNDEFINED | 4192 | 1 | — | 0090-elements-2.js |
| typedCall | 4194 | 11 | — | 0090-elements-2.js |
| TOO_LARGE | 4205 | 1 | — | 0090-elements-2.js |

### Giac (2.1.0, feature/cas-giac, D-018 to D-020)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| casOn | 4218 | 1 | — | 0100-giac-1.js |
| casKind | 4219 | 15 | — | 0100-giac-1.js |
| casRuleForm | 4238 | 11 | — | 0100-giac-1.js |
| casUnsolved | 4250 | 7 | — | 0100-giac-1.js |
| casApproxOnly | 4260 | 6 | — | 0100-giac-1.js |
| casAntiOdd | 4270 | 10 | — | 0100-giac-1.js |
| casHint | 4281 | 13 | — | 0100-giac-1.js |
| casLoad | 4297 | 4 | — | 0100-giac-1.js |
| CAS_FAIL | 4301 | 9 | — | 0100-giac-1.js |
| casFailText | 4312 | 1 | — | 0100-giac-1.js |
| casPlain | 4319 | 1 | — | 0100-giac-1.js |
| casShownPlain | 4320 | 1 | — | 0100-giac-1.js |
| casPlainReply | 4325 | 6 | — | 0100-giac-1.js |
| casSame | 4333 | 5 | — | 0100-giac-1.js |
| casNum | 4354 | 6 | — | 0100-giac-1.js |
| casClose | 4362 | 5 | — | 0100-giac-1.js |
| ckVerdict | 4367 | 1 | — | 0100-giac-1.js |
| listOf | 4368 | 1 | — | 0100-giac-1.js |
| casCheck | 4369 | 107 | — | 0100-giac-1.js |
| casBoolNum | 4477 | 5 | — | 0100-giac-1.js |
| casDefinite | 4487 | 46 | — | 0100-giac-1.js |
| casPoleFail | 4539 | 28 | — | 0100-giac-1.js |
| casSidesFail | 4571 | 23 | — | 0100-giac-1.js |
| topSplit | 4595 | 9 | — | 0100-giac-1.js |
| casAngled | 4610 | 1 | — | 0100-giac-1.js |
| giacPairExact | 4616 | 12 | — | 0100-giac-1.js |
| casTry | 4628 | 130 | casUsed | 0100-giac-1.js |
| withGiac | 4763 | 19 | — | 0100-giac-1.js |
| undoneMessage | 4782 | 68 | — | 0100-giac-1.js |
| topArgs | 4851 | 10 | — | 0100-giac-1.js |
| orderNote | 4865 | 3 | — | 0100-giac-1.js |
| INFINITE_SUM | 4868 | 1 | — | 0100-giac-1.js |
| engineForm | 4869 | 1 | — | 0100-giac-1.js |
| engineFormOld | 4870 | 1 | — | 0100-giac-1.js |
| engineFormOutside | 4871 | 44 | — | 0100-giac-1.js |
| exactAgain | 4926 | 11 | — | 0100-giac-1.js |
| fixIntegral | 4937 | 31 | — | 0100-giac-1.js |
| QUANTITY | 4974 | 15 | — | 0100-giac-1.js |
| quantityName | 4989 | 1 | — | 0100-giac-1.js |
| dimText | 4991 | 12 | — | 0100-giac-1.js |
| mismatchNote | 5003 | 4 | — | 0100-giac-1.js |
| showUnitLine | 5008 | 25 | — | 0100-giac-1.js |
| showPreview | 5041 | 8 | livePending, liveRes | 0100-giac-1.js |
| squashExpr | 5053 | 1 | — | 0100-giac-1.js |
| sameAsTyped | 5054 | 1 | — | 0100-giac-1.js |
| showPreviewIn | 5055 | 36 | — | 0100-giac-1.js |
| inchHint | 5094 | 7 | — | 0100-giac-1.js |
| zeroPowIn | 5105 | 1 | — | 0100-giac-1.js |
| symbolNote | 5108 | 20 | — | 0100-giac-1.js |
| inchNote | 5128 | 11 | — | 0100-giac-1.js |
| cutMessage | 5140 | 6 | — | 0100-giac-1.js |
| commit | 5158 | 12 | committing, stopping | 0100-giac-1.js |
| commitWork | 5170 | 250 | busyTimer, commitWaiting, committing, histPinned, olderLeft, stopping | 0100-giac-1.js |
| keptOpts | 5435 | 1 | — | 0100-giac-1.js |
| keptStale | 5436 | 1 | — | 0100-giac-1.js |
| keptGoesOn | 5438 | 1 | — | 0100-giac-1.js |
| flashRecorded | 5442 | 7 | flashTimer | 0100-giac-1.js |
| keepLine | 5449 | 40 | kept, tapMarks | 0100-giac-1.js |
| keptFit | 5493 | 19 | — | 0100-giac-1.js |
| releaseKept | 5514 | 31 | kept | 0100-giac-1.js |
| keptCut | 5551 | 47 | — | 0100-giac-1.js |
| keptStillNewest | 5599 | 5 | — | 0100-giac-1.js |
| refreshDefined | 5623 | 8 | defCount | 0100-giac-1.js |
| saveArgs | 5633 | 16 | — | 0100-giac-1.js |
| definitionMade | 5649 | 28 | — | 0100-giac-1.js |
| setInput | 5677 | 8 | — | 0100-giac-1.js |
| hasAns | 5691 | 1 | — | 0110-giac-2.js |
| ansResolved | 5692 | 13 | — | 0110-giac-2.js |
| ansAgain | 5710 | 22 | ansLater | 0110-giac-2.js |
| nativeFailed | 5734 | 7 | — | 0110-giac-2.js |
| announce | 5765 | 7 | — | 0110-giac-2.js |
| formBoxes | 5798 | 1 | — | 0110-giac-2.js |
| cfRow | 5800 | 1 | — | 0110-giac-2.js |
| cfCol | 5801 | 1 | — | 0110-giac-2.js |
| cfOp | 5802 | 1 | — | 0110-giac-2.js |
| cfBig | 5803 | 1 | — | 0110-giac-2.js |
| cfT | 5804 | 1 | — | 0110-giac-2.js |
| cfLbl | 5805 | 1 | — | 0110-giac-2.js |
| textWidth | 5905 | 1 | — | 0110-giac-2.js |
| cfTeX | 5907 | 1 | — | 0110-giac-2.js |
| renderTeX | 5908 | 4 | — | 0110-giac-2.js |
| scanBox | 5916 | 11 | — | 0110-giac-2.js |
| boxText | 5928 | 5 | — | 0110-giac-2.js |
| isName | 5933 | 1 | — | 0110-giac-2.js |
| asUnknown | 5936 | 5 | — | 0110-giac-2.js |
| formUnknown | 5944 | 1 | — | 0110-giac-2.js |
| formDefinedVar | 5946 | 9 | — | 0110-giac-2.js |
| formVar | 5956 | 5 | — | 0110-giac-2.js |
| formValue | 5961 | 10 | — | 0110-giac-2.js |
| eqNames | 5972 | 4 | — | 0110-giac-2.js |
| countEq | 5976 | 1 | — | 0110-giac-2.js |
| formProblems | 5978 | 36 | — | 0110-giac-2.js |
| formMissing | 6015 | 9 | — | 0110-giac-2.js |
| openForm | 6025 | 123 | editTarget | 0110-giac-2.js |
| makeFormBox | 6148 | 47 | editTarget | 0110-giac-2.js |
| parseMatrix | 6210 | 24 | — | 0110-giac-2.js |
| matrixLayout | 6234 | 50 | — | 0110-giac-2.js |
| saveMatrixCells | 6284 | 3 | — | 0110-giac-2.js |
| buildMatrixGrid | 6288 | 34 | editTarget | 0110-giac-2.js |
| cellPos | 6323 | 7 | — | 0110-giac-2.js |
| showCellPos | 6330 | 5 | — | 0110-giac-2.js |
| matrixExpr | 6335 | 26 | — | 0110-giac-2.js |
| equationsLayout | 6363 | 10 | — | 0110-giac-2.js |
| saveEqCells | 6373 | 1 | — | 0110-giac-2.js |
| buildEquations | 6374 | 34 | editTarget | 0110-giac-2.js |
| eqHint | 6408 | 2 | — | 0110-giac-2.js |
| removeEquation | 6410 | 10 | — | 0110-giac-2.js |
| eqVarNames | 6421 | 6 | — | 0110-giac-2.js |
| eqSide | 6428 | 5 | — | 0110-giac-2.js |
| solveExpr | 6433 | 13 | — | 0110-giac-2.js |
| matrixProblem | 6447 | 4 | — | 0110-giac-2.js |
| closeForm | 6451 | 11 | editTarget | 0110-giac-2.js |
| formNext | 6463 | 4 | — | 0110-giac-2.js |
| focusBox | 6470 | 8 | editTarget | 0110-giac-2.js |
| formMove | 6479 | 11 | — | 0110-giac-2.js |
| formEnter | 6493 | 17 | — | 0110-giac-2.js |
| formChanged | 6510 | 67 | — | 0110-giac-2.js |
| revealResult | 6581 | 14 | — | 0110-giac-2.js |
| formInsert | 6596 | 17 | — | 0110-giac-2.js |
| formCalculate | 6613 | 16 | editTarget | 0110-giac-2.js |
| formSnapshot | 6646 | 8 | — | 0110-giac-2.js |
| formRestore | 6654 | 8 | — | 0110-giac-2.js |
| formRemember | 6663 | 19 | — | 0110-giac-2.js |
| keepDraft | 6685 | 5 | — | 0110-giac-2.js |
| updateFormBar | 6690 | 5 | — | 0110-giac-2.js |
| formStep | 6696 | 14 | — | 0110-giac-2.js |
| formClear | 6710 | 10 | editTarget | 0110-giac-2.js |
| formMenu | 6721 | 23 | — | 0110-giac-2.js |
| matrixCells | 6745 | 10 | — | 0110-giac-2.js |
| setMatrixCells | 6755 | 12 | editTarget | 0110-giac-2.js |
| matrixEdit | 6768 | 8 | — | 0110-giac-2.js |
| pastedDecimals | 6785 | 11 | — | 0110-giac-2.js |
| pasteValue | 6798 | 6 | — | 0110-giac-2.js |
| ungroupPasted | 6806 | 10 | — | 0110-giac-2.js |
| pastedValues | 6817 | 12 | — | 0110-giac-2.js |
| pasteText | 6831 | 6 | — | 0110-giac-2.js |
| pasteChoice | 6837 | 60 | — | 0110-giac-2.js |
| pastedExpr | 6904 | 9 | — | 0110-giac-2.js |
| pasteToHistory | 6913 | 29 | — | 0110-giac-2.js |
| undoPasteToHistory | 6942 | 27 | — | 0110-giac-2.js |
| parseBlock | 6969 | 17 | — | 0110-giac-2.js |
| formPaste | 6986 | 42 | — | 0110-giac-2.js |
| splitTop | 7030 | 11 | — | 0110-giac-2.js |
| formFromExpr | 7041 | 41 | — | 0110-giac-2.js |
| markFaultyBox | 7084 | 8 | — | 0110-giac-2.js |
| hasX | 7098 | 1 | — | 0110-giac-2.js |
| r6 | 7099 | 1 | — | 0110-giac-2.js |
| eqVars | 7100 | 4 | — | 0110-giac-2.js |
| formGraphable | 7104 | 19 | — | 0110-giac-2.js |
| resultNumbers | 7124 | 11 | — | 0110-giac-2.js |
| around | 7135 | 1 | — | 0110-giac-2.js |
| pairText | 7136 | 1 | — | 0110-giac-2.js |
| formGraph | 7137 | 83 | — | 0120-giac-3.js |
| plotMatrixRows | 7221 | 11 | — | 0120-giac-3.js |
| plotSystem | 7233 | 15 | — | 0120-giac-3.js |
| matrixRows | 7259 | 15 | — | 0120-giac-3.js |
| graphRoute | 7274 | 32 | — | 0120-giac-3.js |
| graphOf | 7306 | 23 | — | 0120-giac-3.js |
| graphLabel | 7330 | 2 | — | 0120-giac-3.js |
| plottable | 7337 | 3 | — | 0120-giac-3.js |
| updateNextBox | 7346 | 1 | — | 0120-giac-3.js |
| beforeClose | 7348 | 4 | — | 0120-giac-3.js |
| selectBox | 7354 | 17 | — | 0120-giac-3.js |
| firstPart | 7373 | 5 | — | 0120-giac-3.js |
| referenceParts | 7391 | 1 | — | 0120-giac-3.js |
| referenceText | 7392 | 1 | — | 0120-giac-3.js |
| replaceRefs | 7393 | 1 | — | 0120-giac-3.js |
| lineRefs | 7395 | 1 | — | 0120-giac-3.js |
| expandLineRefs | 7396 | 20 | — | 0120-giac-3.js |
| expandHistRefs | 7418 | 16 | — | 0120-giac-3.js |
| rowValue | 7464 | 7 | — | 0120-giac-3.js |
| insertText | 7474 | 7 | — | 0120-giac-3.js |
| wrapValue | 7481 | 12 | — | 0120-giac-3.js |
| shownRoundNote | 7495 | 7 | — | 0120-giac-3.js |
| roundHowText | 7503 | 5 | — | 0120-giac-3.js |
| legacyInsertText | 7509 | 20 | — | 0120-giac-3.js |
| approxDecimal | 7534 | 4 | — | 0120-giac-3.js |
| halfUlp | 7539 | 6 | — | 0120-giac-3.js |
| keptValue | 7552 | 7 | — | 0120-giac-3.js |
| applyUnc | 7561 | 10 | — | 0120-giac-3.js |
| settlePM | 7575 | 1 | — | 0120-giac-3.js |
| settleUnc | 7580 | 21 | — | 0120-giac-3.js |
| pmRight | 7619 | 1 | — | 0120-giac-3.js |
| NUM_APPROXED | 7620 | 1 | — | 0120-giac-3.js |
| lossKind | 7621 | 14 | — | 0120-giac-3.js |
| decNoEndZeros | 7636 | 1 | — | 0120-giac-3.js |
| lossFound | 7639 | 17 | — | 0120-giac-3.js |
| settleLoss | 7658 | 31 | — | 0120-giac-3.js |
| lossPreview | 7691 | 6 | — | 0120-giac-3.js |
| decParts | 7699 | 6 | — | 0120-giac-3.js |
| sigDigits | 7706 | 1 | — | 0120-giac-3.js |
| roundSig | 7708 | 12 | — | 0120-giac-3.js |
| decAgree | 7721 | 7 | — | 0120-giac-3.js |
| curPrecision | 7729 | 1 | — | 0120-giac-3.js |
| ansPrecision | 7733 | 1 | — | 0120-giac-3.js |
| ansBack | 7749 | 10 | ansLater | 0120-giac-3.js |
| isSure | 7767 | 1 | — | 0120-giac-3.js |
| bigGet | 7773 | 1 | — | 0120-giac-3.js |
| forgetWorked | 7776 | 1 | — | 0120-giac-3.js |
| bigTried | 7777 | 1 | — | 0120-giac-3.js |
| hpGet | 7778 | 1 | — | 0120-giac-3.js |
| selUnc | 7782 | 5 | — | 0120-giac-3.js |
| lineUsable | 7788 | 1 | — | 0120-giac-3.js |
| bigDecimal | 7790 | 3 | — | 0120-giac-3.js |
| shownDecimal | 7794 | 5 | — | 0120-giac-3.js |
| refApprox | 7800 | 12 | — | 0120-giac-3.js |
| refineRefs | 7816 | 31 | — | 0120-giac-3.js |
| askExact | 7853 | 6 | — | 0120-giac-3.js |
| sameAsShown | 7860 | 10 | — | 0120-giac-3.js |
| knowSure | 7872 | 17 | — | 0120-giac-3.js |
| sureRefs | 7890 | 1 | — | 0120-giac-3.js |
| lineAgain | 7896 | 1 | — | 0120-giac-3.js |
| bigExact | 7897 | 29 | — | 0120-giac-3.js |
| endsWithValue | 7939 | 11 | — | 0120-giac-3.js |
| startsWithValue | 7951 | 6 | — | 0120-giac-3.js |
| isFunctionName | 7957 | 4 | — | 0120-giac-3.js |
| insertResult | 7962 | 36 | tapRef | 0120-giac-3.js |
| addTapMark | 8000 | 9 | — | 0120-giac-3.js |
| dropTapMark | 8009 | 1 | tapMarks | 0120-giac-3.js |
| pruneTapMarks | 8011 | 6 | tapMarks | 0120-giac-3.js |
| tapMarkOf | 8017 | 1 | — | 0120-giac-3.js |
| paintTapMark | 8018 | 8 | — | 0120-giac-3.js |
| paintTapMarks | 8026 | 1 | — | 0120-giac-3.js |
| renderHistory | 8034 | 39 | histPinned, olderLeft | 0120-giac-3.js |
| drawOlderLater | 8073 | 4 | — | 0120-giac-3.js |
| drawOlder | 8077 | 14 | olderLeft | 0120-giac-3.js |
| drawAllOlder | 8092 | 1 | — | 0120-giac-3.js |
| prettyExpr | 8096 | 12 | — | 0120-giac-3.js |
| historyItem | 8109 | 61 | — | 0120-giac-3.js |
| fitResultBox | 8172 | 21 | — | 0120-giac-3.js |
| fitMatrices | 8198 | 16 | — | 0120-giac-3.js |
| oneItems | 8220 | 1 | — | 0120-giac-3.js |
| oneLinesOff | 8221 | 1 | — | 0120-giac-3.js |
| oneLineMay | 8222 | 11 | — | 0120-giac-3.js |
| oneLines | 8233 | 14 | — | 0120-giac-3.js |
| edgeFade | 8249 | 6 | — | 0120-giac-3.js |
| fadeSel | 8259 | 1 | — | 0120-giac-3.js |
| fadesIn | 8260 | 6 | — | 0120-giac-3.js |
| dropStrayClick | 8273 | 9 | — | 0120-giac-3.js |
| bindLongPress | 8282 | 22 | — | 0120-giac-3.js |
| placeNumbers | 8308 | 45 | numQ | 0120-giac-3.js |
| lineFsMax | 8359 | 1 | — | 0120-giac-3.js |
| lineFsApply | 8360 | 8 | — | 0120-giac-3.js |
| lineSizeSheet | 8368 | 34 | sheetResolve | 0120-giac-3.js |
| historyMenu | 8402 | 92 | — | 0120-giac-3.js |
| functionOfX | 8497 | 8 | — | 0120-giac-3.js |
| outerParens | 8506 | 9 | — | 0120-giac-3.js |

### next steps and details (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| nextSteps | 8525 | 57 | — | 0130-next-steps-and-details-1.js |
| moneyOf | 8584 | 7 | — | 0130-next-steps-and-details-1.js |
| toolWith | 8594 | 9 | — | 0130-next-steps-and-details-1.js |
| convertWith | 8604 | 13 | — | 0130-next-steps-and-details-1.js |
| runStep | 8617 | 4 | — | 0130-next-steps-and-details-1.js |
| runStepOnly | 8621 | 11 | — | 0130-next-steps-and-details-1.js |
| keepWithOpts | 8633 | 10 | — | 0130-next-steps-and-details-1.js |
| refreshSteps | 8646 | 3 | — | 0130-next-steps-and-details-1.js |
| refreshStepsNow | 8649 | 13 | — | 0130-next-steps-and-details-1.js |
| vtDec | 8669 | 6 | — | 0130-next-steps-and-details-1.js |
| vtScale | 8675 | 1 | — | 0130-next-steps-and-details-1.js |
| vtText | 8676 | 6 | — | 0130-next-steps-and-details-1.js |
| vtXs | 8683 | 25 | — | 0130-next-steps-and-details-1.js |
| vtAsk | 8712 | 1 | — | 0130-next-steps-and-details-1.js |
| vtShown | 8713 | 4 | — | 0130-next-steps-and-details-1.js |
| vtValue | 8717 | 20 | — | 0130-next-steps-and-details-1.js |
| openValueTable | 8737 | 106 | — | 0130-next-steps-and-details-1.js |
| detailRows | 8852 | 40 | — | 0130-next-steps-and-details-1.js |
| openWhole | 8899 | 189 | wvCancel | 0130-next-steps-and-details-1.js |
| openDetails | 9088 | 64 | sheetResolve | 0130-next-steps-and-details-1.js |
| detailGraph | 9153 | 31 | — | 0130-next-steps-and-details-1.js |
| unitRows | 9185 | 21 | — | 0130-next-steps-and-details-1.js |
| rowActions | 9206 | 7 | — | 0130-next-steps-and-details-1.js |
| stepSplit | 10318 | 12 | — | 0140-next-steps-and-details-2.js |
| stepRaw | 10330 | 22 | — | 0140-next-steps-and-details-2.js |
| stepFits | 10353 | 2 | — | 0140-next-steps-and-details-2.js |
| factoredAnswer | 10356 | 1 | — | 0140-next-steps-and-details-2.js |
| stepJob | 10360 | 16 | — | 0140-next-steps-and-details-2.js |
| STEP_OPTS | 10377 | 1 | — | 0140-next-steps-and-details-2.js |
| stepKeepOpts | 10381 | 1 | — | 0140-next-steps-and-details-2.js |
| stepNum | 10382 | 12 | — | 0140-next-steps-and-details-2.js |
| stepValues | 10394 | 9 | — | 0140-next-steps-and-details-2.js |
| stepCheck | 10405 | 60 | — | 0140-next-steps-and-details-2.js |
| stepCheck2 | 10467 | 37 | — | 0140-next-steps-and-details-2.js |
| openSteps | 10506 | 128 | histPinned, sheetResolve | 0140-next-steps-and-details-2.js |
| historyChanged | 10635 | 7 | — | 0140-next-steps-and-details-2.js |

### a line of the history edited in place (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| showFromBand | 10677 | 7 | fromBand | 0150-a-line-of-the.js |
| hideFromBand | 10684 | 1 | fromBand | 0150-a-line-of-the.js |
| editFromBand | 10685 | 8 | — | 0150-a-line-of-the.js |
| ANGLE_NAME | 10698 | 1 | — | 0150-a-line-of-the.js |
| lineOpts | 10699 | 1 | — | 0150-a-line-of-the.js |
| angleNote | 10700 | 6 | — | 0150-a-line-of-the.js |
| startHistEdit | 10706 | 26 | histEdit | 0150-a-line-of-the.js |
| markEditing | 10732 | 1 | — | 0150-a-line-of-the.js |
| syncLiveRow | 10740 | 59 | — | 0150-a-line-of-the.js |
| liveCell | 10806 | 41 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| fromCell | 10848 | 7 | — | 0150-a-line-of-the.js |
| caretX | 10857 | 1 | — | 0150-a-line-of-the.js |
| liveCaret | 10866 | 9 | — | 0150-a-line-of-the.js |
| liveCellOff | 10875 | 7 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| cellSpot | 10885 | 14 | — | 0150-a-line-of-the.js |
| revealCaret | 10899 | 16 | histPinned | 0150-a-line-of-the.js |
| queueLive | 10915 | 1 | liveQ | 0150-a-line-of-the.js |
| endHistEdit | 10920 | 11 | histEdit | 0150-a-line-of-the.js |
| defName | 10932 | 1 | — | 0150-a-line-of-the.js |
| escRe | 10933 | 1 | — | 0150-a-line-of-the.js |
| ansUses | 10935 | 1 | — | 0150-a-line-of-the.js |
| keptUses | 10938 | 1 | — | 0150-a-line-of-the.js |
| askUsesOf | 10945 | 8 | — | 0150-a-line-of-the.js |
| mayHide | 10957 | 1 | — | 0150-a-line-of-the.js |
| fillUses | 10958 | 1 | — | 0150-a-line-of-the.js |
| usesNow | 10960 | 6 | — | 0150-a-line-of-the.js |
| refsAt | 10969 | 1 | — | 0150-a-line-of-the.js |
| ansGone | 10984 | 10 | — | 0150-a-line-of-the.js |
| ansIdx | 10995 | 1 | — | 0150-a-line-of-the.js |
| withAns | 10996 | 13 | — | 0150-a-line-of-the.js |
| editRefs | 11013 | 12 | — | 0150-a-line-of-the.js |
| ownAns | 11029 | 11 | — | 0150-a-line-of-the.js |
| memValue | 11044 | 7 | — | 0150-a-line-of-the.js |
| snapEntry | 11058 | 1 | — | 0150-a-line-of-the.js |
| putEntry | 11059 | 1 | — | 0150-a-line-of-the.js |
| recalcLine | 11061 | 42 | — | 0150-a-line-of-the.js |
| hasHistoryRoom | 11108 | 14 | — | 0150-a-line-of-the.js |
| editDependents | 11126 | 8 | — | 0150-a-line-of-the.js |
| dependentsOf | 11134 | 18 | — | 0150-a-line-of-the.js |
| isAnsNow | 11155 | 1 | — | 0150-a-line-of-the.js |
| engineAsHistory | 11156 | 11 | — | 0150-a-line-of-the.js |
| redrawEntries | 11167 | 9 | — | 0150-a-line-of-the.js |
| revealHistLine | 11180 | 33 | histPinned, histReveal | 0150-a-line-of-the.js |
| flashLines | 11214 | 11 | — | 0150-a-line-of-the.js |
| applyHistEdit | 11228 | 153 | histEdit | 0150-a-line-of-the.js |
| tapButton | 11382 | 6 | — | 0150-a-line-of-the.js |
| sheet | 11391 | 18 | sheetResolve | 0150-a-line-of-the.js |
| closeSheet | 11409 | 9 | sheetResolve | 0150-a-line-of-the.js |
| confirmSheet | 11418 | 3 | — | 0150-a-line-of-the.js |
| MOVED | 11439 | 6 | — | 0150-a-line-of-the.js |
| buildDrawer | 11445 | 21 | — | 0150-a-line-of-the.js |
| openDrawer | 11466 | 6 | — | 0150-a-line-of-the.js |
| closeDrawer | 11472 | 8 | — | 0150-a-line-of-the.js |
| historyActions | 11482 | 12 | — | 0150-a-line-of-the.js |
| menuAction | 11497 | 24 | — | 0150-a-line-of-the.js |
| emptyHistoryToast | 11529 | 5 | — | 0150-a-line-of-the.js |
| clearAllHistory | 11534 | 38 | clearUndo, histNo | 0150-a-line-of-the.js |
| remapRefsOutside | 11573 | 15 | undoText | 0150-a-line-of-the.js |
| layers | 11602 | 17 | — | 0150-a-line-of-the.js |
| panel | 11621 | 39 | — | 0150-a-line-of-the.js |
| pinAnswer | 11666 | 66 | — | 0150-a-line-of-the.js |
| fitTitle | 11735 | 7 | — | 0150-a-line-of-the.js |
| closePanel | 11743 | 13 | — | 0150-a-line-of-the.js |

### examples

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| takeNextOpts | 11764 | 1 | nextOpts | 0160-examples.js |
| STARTERS | 11769 | 14 | — | 0160-examples.js |
| runStarter | 11783 | 6 | nextOpts | 0160-examples.js |
| useExample | 11933 | 5 | — | 0160-examples.js |
| openExamples | 11938 | 31 | — | 0160-examples.js |

### catalogs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| loadCatalog | 11972 | 29 | — | 0170-catalogs.js |
| addRegionCurrency | 12007 | 7 | — | 0170-catalogs.js |
| catName | 12051 | 1 | — | 0170-catalogs.js |
| openCatalog | 12170 | 73 | — | 0170-catalogs.js |
| catalogRow | 12243 | 32 | — | 0170-catalogs.js |
| functionTemplate | 12277 | 11 | — | 0170-catalogs.js |
| useItem | 12288 | 5 | — | 0170-catalogs.js |
| unitText | 12330 | 5 | — | 0170-catalogs.js |
| loadSugData | 12335 | 7 | sugLoading | 0170-catalogs.js |
| buildSugData | 12342 | 26 | sugData | 0170-catalogs.js |
| sugContext | 12370 | 16 | — | 0170-catalogs.js |
| lookupUnit | 12386 | 15 | — | 0170-catalogs.js |
| unitsIn | 12403 | 14 | — | 0170-catalogs.js |
| unitNote | 12417 | 1 | — | 0170-catalogs.js |
| conversionChips | 12433 | 13 | — | 0170-catalogs.js |
| nameChips | 12448 | 40 | — | 0170-catalogs.js |
| unitCategory | 12489 | 4 | — | 0170-catalogs.js |
| showSuggest | 12493 | 11 | — | 0170-catalogs.js |
| applySuggest | 12505 | 16 | — | 0170-catalogs.js |
| ARG_WORDS | 12526 | 40 | — | 0170-catalogs.js |
| ARG_FUNCS | 12568 | 62 | — | 0170-catalogs.js |
| argContext | 12635 | 18 | — | 0170-catalogs.js |
| updateArgHint | 12653 | 32 | ahHidden, ahOpen | 0170-catalogs.js |
| updateSuggest | 12689 | 12 | — | 0170-catalogs.js |

### plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| kindName | 12717 | 1 | — | 0180-plot.js |
| topParts | 12719 | 12 | — | 0180-plot.js |
| topEquals | 12732 | 9 | — | 0180-plot.js |
| lineItems | 12744 | 28 | — | 0180-plot.js |
| equal2dKey | 12776 | 1 | — | 0180-plot.js |
| equal2dFor | 12777 | 9 | — | 0180-plot.js |
| plotItems | 12786 | 7 | — | 0180-plot.js |
| itemDefines | 12796 | 1 | — | 0180-plot.js |
| boxKind | 12810 | 1 | — | 0180-plot.js |
| tRange | 12812 | 1 | — | 0180-plot.js |
| sampleCurve | 12814 | 27 | — | 0180-plot.js |
| marchCells | 12843 | 48 | — | 0180-plot.js |
| gridAxis | 12891 | 1 | — | 0180-plot.js |
| computeImplicit | 12893 | 50 | — | 0180-plot.js |
| implicitWindow | 12944 | 8 | — | 0180-plot.js |
| shownExpr | 12955 | 1 | — | 0180-plot.js |
| setItems | 12956 | 29 | — | 0180-plot.js |

### sliders (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| slIsLetter | 12997 | 1 | — | 0190-sliders.js |
| sliderLetters | 12999 | 13 | — | 0190-sliders.js |
| withSliders | 13013 | 4 | — | 0190-sliders.js |
| sliderOf | 13020 | 9 | — | 0190-sliders.js |
| sliderSet | 13029 | 5 | — | 0190-sliders.js |
| sliderValues | 13034 | 5 | — | 0190-sliders.js |
| sliderShown | 13039 | 1 | — | 0190-sliders.js |
| sliderBox | 13042 | 125 | sheetResolve | 0190-sliders.js |
| sliderRedraw2d | 13168 | 22 | — | 0190-sliders.js |
| sliderGif | 13192 | 39 | — | 0190-sliders.js |
| frameWithBand | 13232 | 12 | — | 0190-sliders.js |
| closedCurve | 13246 | 6 | — | 0190-sliders.js |
| selfCrossings | 13258 | 35 | — | 0190-sliders.js |
| crossesItself | 13293 | 38 | — | 0190-sliders.js |
| overlapShare | 13334 | 36 | — | 0190-sliders.js |
| curvesBoxOf | 13370 | 1 | — | 0190-sliders.js |
| curveValue | 13371 | 16 | — | 0190-sliders.js |
| curveToolsChanged | 13387 | 23 | — | 0190-sliders.js |
| computeCurves | 13410 | 12 | — | 0190-sliders.js |
| curvesBox | 13423 | 8 | — | 0190-sliders.js |
| drawCurves | 13431 | 19 | — | 0190-sliders.js |
| nearestCurvePoint | 13451 | 10 | — | 0190-sliders.js |
| openPlot | 13461 | 204 | — | 0190-sliders.js |
| openPlotWith | 13673 | 30 | — | 0190-sliders.js |
| askEngine | 13709 | 4 | — | 0190-sliders.js |
| numValue | 13717 | 5 | — | 0190-sliders.js |
| exactText | 13723 | 4 | — | 0190-sliders.js |
| withoutC | 13730 | 8 | — | 0190-sliders.js |
| applyPending | 13739 | 45 | — | 0190-sliders.js |
| compute | 13784 | 98 | — | 0190-sliders.js |
| autoView | 13882 | 50 | — | 0190-sliders.js |
| ctlRoom | 13933 | 4 | — | 0190-sliders.js |
| withoutRoom | 13938 | 5 | — | 0190-sliders.js |
| gifRoom | 13944 | 5 | — | 0190-sliders.js |
| niceStep | 13949 | 6 | — | 0190-sliders.js |
| engineNum | 13956 | 3 | — | 0190-sliders.js |
| fmt | 13960 | 7 | — | 0190-sliders.js |
| gridValues | 13969 | 8 | — | 0190-sliders.js |
| viewOk | 13978 | 4 | — | 0190-sliders.js |
| draw | 13982 | 108 | — | 0190-sliders.js |
| drawAreaEdges | 14093 | 27 | — | 0190-sliders.js |
| shortValue | 14122 | 10 | — | 0190-sliders.js |
| zoom | 14132 | 11 | — | 0190-sliders.js |
| setupPlotGestures | 14163 | 134 | — | 0190-sliders.js |
| showPoint | 14297 | 22 | — | 0190-sliders.js |

### calculus in the 2D graph

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildCalc2d | 14323 | 45 | — | 0200-calculus-in-the-2d.js |
| measRound | 14371 | 1 | — | 0200-calculus-in-the-2d.js |
| measShow | 14372 | 4 | — | 0200-calculus-in-the-2d.js |
| measAnswer | 14377 | 13 | — | 0200-calculus-in-the-2d.js |
| measBegin | 14393 | 4 | — | 0200-calculus-in-the-2d.js |
| measSeen | 14397 | 1 | — | 0200-calculus-in-the-2d.js |
| buildMeasure2d | 14398 | 14 | — | 0200-calculus-in-the-2d.js |
| measTap | 14413 | 29 | — | 0200-calculus-in-the-2d.js |
| calcFunctionsChanged | 14442 | 6 | — | 0200-calculus-in-the-2d.js |
| drawTangent | 14452 | 17 | — | 0200-calculus-in-the-2d.js |
| markFeatures | 14473 | 42 | — | 0200-calculus-in-the-2d.js |

### integrals for lengths, areas, volumes and surfaces (exact or numeric)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| iOpts | 14525 | 1 | — | 0210-integrals-for-lengths-areas.js |
| sampleOpts | 14529 | 1 | — | 0210-integrals-for-lengths-areas.js |
| fullTurn | 14530 | 1 | — | 0210-integrals-for-lengths-areas.js |
| subXY | 14532 | 1 | — | 0210-integrals-for-lengths-areas.js |
| absBars | 14536 | 10 | — | 0210-integrals-for-lengths-areas.js |
| recipSqrt | 14547 | 10 | — | 0210-integrals-for-lengths-areas.js |
| symText | 14558 | 6 | — | 0210-integrals-for-lengths-areas.js |
| exactIntegral | 14569 | 23 | — | 0210-integrals-for-lengths-areas.js |
| sumVector | 14594 | 10 | — | 0210-integrals-for-lengths-areas.js |
| tsIntegral | 14609 | 19 | — | 0210-integrals-for-lengths-areas.js |
| tsResult | 14630 | 7 | — | 0210-integrals-for-lengths-areas.js |
| trustedDigits | 14637 | 1 | — | 0210-integrals-for-lengths-areas.js |
| gkParts | 14644 | 13 | — | 0210-integrals-for-lengths-areas.js |
| tsAnnulus | 14663 | 18 | — | 0210-integrals-for-lengths-areas.js |
| tsDisk | 14681 | 1 | — | 0210-integrals-for-lengths-areas.js |
| roundIntegrand | 14683 | 11 | — | 0210-integrals-for-lengths-areas.js |
| simpsonRect | 14696 | 27 | — | 0210-integrals-for-lengths-areas.js |
| fmtV | 14723 | 1 | — | 0210-integrals-for-lengths-areas.js |
| bestValue | 14725 | 4 | — | 0210-integrals-for-lengths-areas.js |
| sumValues | 14730 | 13 | — | 0210-integrals-for-lengths-areas.js |
| shownValue | 14743 | 1 | — | 0210-integrals-for-lengths-areas.js |
| valueShown | 14751 | 1 | — | 0210-integrals-for-lengths-areas.js |
| exactForm | 14753 | 6 | — | 0210-integrals-for-lengths-areas.js |

### only where the functions have real values (1.9.3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| simpleIn | 14772 | 22 | — | 0220-only-where-the-functions.js |
| realSamples | 14795 | 5 | — | 0220-only-where-the-functions.js |
| nonRealAt | 14801 | 6 | — | 0220-only-where-the-functions.js |
| realEdge | 14809 | 16 | — | 0220-only-where-the-functions.js |
| realIntervals | 14828 | 30 | — | 0220-only-where-the-functions.js |
| intersectParts | 14859 | 8 | — | 0220-only-where-the-functions.js |
| realParts | 14871 | 13 | — | 0220-only-where-the-functions.js |
| numberPartVec | 14884 | 1 | — | 0220-only-where-the-functions.js |
| limitNums | 14886 | 4 | — | 0220-only-where-the-functions.js |
| rangeNums | 14891 | 5 | — | 0220-only-where-the-functions.js |
| partsText | 14897 | 1 | — | 0220-only-where-the-functions.js |
| realNote | 14898 | 2 | — | 0220-only-where-the-functions.js |
| noRealText | 14900 | 1 | — | 0220-only-where-the-functions.js |
| infiniteText | 14901 | 1 | — | 0220-only-where-the-functions.js |
| symInfo | 14908 | 15 | — | 0220-only-where-the-functions.js |
| curveLength | 14926 | 24 | — | 0220-only-where-the-functions.js |
| computeLength | 14953 | 62 | — | 0220-only-where-the-functions.js |

### area (2D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildArea2d | 15021 | 62 | — | 0230-area.js |
| syncAreaBox | 15084 | 8 | — | 0230-area.js |
| setAreaOpen | 15094 | 11 | — | 0230-area.js |
| revToggled | 15107 | 11 | — | 0230-area.js |
| revFailed | 15126 | 6 | — | 0230-area.js |
| revLit | 15132 | 1 | — | 0230-area.js |
| revTo3d | 15133 | 25 | — | 0230-area.js |
| revHint | 15160 | 13 | — | 0230-area.js |
| revReady | 15175 | 7 | — | 0230-area.js |
| buildShapes | 15186 | 27 | — | 0230-area.js |
| buildShapes2d | 15213 | 1 | — | 0230-area.js |
| drawShape2d | 15216 | 10 | — | 0230-area.js |
| areaFunctionsChanged | 15227 | 23 | — | 0230-area.js |
| areaG | 15250 | 1 | — | 0230-area.js |
| areaTyped | 15254 | 1 | — | 0230-area.js |
| areaPairChanged | 15255 | 69 | — | 0230-area.js |
| areaEdgeMoved | 15327 | 16 | — | 0230-area.js |
| findCrossings | 15347 | 34 | — | 0230-area.js |
| crossingsOver | 15384 | 12 | — | 0230-area.js |
| niceNumber | 15398 | 14 | — | 0230-area.js |
| short | 15412 | 1 | — | 0230-area.js |
| numberPart | 15414 | 4 | — | 0230-area.js |
| splitRoots | 15419 | 8 | — | 0230-area.js |
| computeArea | 15430 | 11 | — | 0230-area.js |
| areaKey | 15442 | 4 | — | 0230-area.js |
| showAreaMode | 15446 | 7 | — | 0230-area.js |
| setAreaMode | 15453 | 11 | — | 0230-area.js |
| revealArea | 15465 | 9 | — | 0230-area.js |
| computeAreaOnly | 15475 | 75 | — | 0230-area.js |
| seriesY | 15552 | 11 | — | 0230-area.js |
| drawArea | 15563 | 88 | — | 0230-area.js |
| fmtK | 15652 | 5 | — | 0230-area.js |
| revState | 15658 | 4 | — | 0230-area.js |
| revUndoable | 15662 | 12 | — | 0230-area.js |
| revRestore | 15674 | 7 | — | 0230-area.js |
| revOpen | 15682 | 1 | — | 0230-area.js |

### solids of revolution (2D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| revParen | 15701 | 1 | — | 0240-solids-of-revolution.js |
| revMinus | 15702 | 1 | — | 0240-solids-of-revolution.js |
| revPretty | 15704 | 1 | — | 0240-solids-of-revolution.js |
| revArc | 15709 | 11 | — | 0240-solids-of-revolution.js |
| revAt | 15721 | 1 | — | 0240-solids-of-revolution.js |
| revSolve | 15724 | 10 | — | 0240-solids-of-revolution.js |
| revCuts | 15738 | 33 | — | 0240-solids-of-revolution.js |
| revSamplesOf | 15772 | 6 | — | 0240-solids-of-revolution.js |
| revPieces | 15779 | 5 | — | 0240-solids-of-revolution.js |
| revIntegral | 15787 | 19 | — | 0240-solids-of-revolution.js |
| revConst | 15807 | 5 | — | 0240-solids-of-revolution.js |
| revSolid | 15817 | 3 | — | 0240-solids-of-revolution.js |
| revWashers | 15821 | 54 | — | 0240-solids-of-revolution.js |
| pieceCuts | 15876 | 1 | — | 0240-solids-of-revolution.js |
| revShells | 15878 | 137 | — | 0240-solids-of-revolution.js |
| revSymmetric | 16016 | 13 | — | 0240-solids-of-revolution.js |
| computeSections | 16043 | 78 | — | 0240-solids-of-revolution.js |
| buildRevolution | 16124 | 141 | — | 0240-solids-of-revolution.js |
| revPappus | 16268 | 30 | — | 0240-solids-of-revolution.js |
| revRow | 16300 | 11 | — | 0240-solids-of-revolution.js |
| revShow | 16313 | 4 | — | 0240-solids-of-revolution.js |
| revCurves | 16329 | 1 | — | 0240-solids-of-revolution.js |
| canTurn | 16330 | 1 | — | 0240-solids-of-revolution.js |
| noFnReason | 16332 | 11 | — | 0240-solids-of-revolution.js |
| syncCurveMode | 16344 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidExprs | 16357 | 6 | — | 0240-solids-of-revolution.js |
| radValue | 16364 | 4 | — | 0240-solids-of-revolution.js |
| radText | 16368 | 5 | — | 0240-solids-of-revolution.js |
| curveSolidShape | 16379 | 204 | — | 0240-solids-of-revolution.js |
| curveEnd | 16585 | 16 | — | 0240-solids-of-revolution.js |
| computeCurveSolid | 16602 | 163 | iRad | 0240-solids-of-revolution.js |
| curveSurfRows | 16768 | 18 | — | 0240-solids-of-revolution.js |
| noSurfText | 16786 | 1 | — | 0240-solids-of-revolution.js |
| halfAngleSpeed | 16789 | 22 | — | 0240-solids-of-revolution.js |
| halfAnglePieces | 16813 | 18 | — | 0240-solids-of-revolution.js |
| curveSpeed | 16833 | 5 | — | 0240-solids-of-revolution.js |
| drawCurveSolid | 16840 | 23 | — | 0240-solids-of-revolution.js |
| curveSolid3d | 16865 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidModel | 16878 | 64 | — | 0240-solids-of-revolution.js |
| computeRevolution | 16944 | 112 | — | 0240-solids-of-revolution.js |
| drawRevAxis | 17058 | 28 | — | 0240-solids-of-revolution.js |

### partial derivatives (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| partialOf | 17093 | 13 | — | 0250-partial-derivatives.js |
| buildPartial3d | 17106 | 30 | — | 0250-partial-derivatives.js |
| partialSurfacesChanged | 17136 | 8 | — | 0250-partial-derivatives.js |

### volume (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SHAPES3D | 17158 | 1 | — | 0260-volume.js |
| shapeTo3d | 17160 | 7 | — | 0260-volume.js |
| buildVolume3d | 17167 | 143 | — | 0260-volume.js |
| volumeAuto | 17312 | 10 | — | 0260-volume.js |
| volumeAndSurface | 17324 | 6 | — | 0260-volume.js |
| drawSphere | 17332 | 25 | — | 0260-volume.js |
| clearVolume | 17358 | 8 | — | 0260-volume.js |
| setVolumeShade | 17368 | 15 | — | 0260-volume.js |
| solidNow | 17391 | 7 | — | 0260-volume.js |
| showSolidValues | 17398 | 17 | — | 0260-volume.js |
| solidRefresh | 17416 | 4 | — | 0260-volume.js |
| closeVolumeBox | 17421 | 6 | — | 0260-volume.js |
| volumeSurfacesChanged | 17428 | 30 | — | 0260-volume.js |
| volumeSetup | 17459 | 10 | — | 0260-volume.js |
| realRegion | 17479 | 10 | — | 0260-volume.js |
| findRealRegion | 17489 | 58 | — | 0260-volume.js |
| signChanges | 17548 | 9 | — | 0260-volume.js |
| polar | 17557 | 1 | — | 0260-volume.js |
| regionExpr | 17560 | 6 | — | 0260-volume.js |
| regionNumeric | 17568 | 10 | — | 0260-volume.js |
| regionDigits | 17579 | 1 | — | 0260-volume.js |
| regionExact | 17585 | 1 | — | 0260-volume.js |
| regionIntegral | 17588 | 9 | — | 0260-volume.js |
| aboutValue | 17598 | 1 | — | 0260-volume.js |
| computeVolume | 17601 | 32 | — | 0260-volume.js |
| encOffer | 17636 | 9 | — | 0260-volume.js |
| computeSurface | 17647 | 64 | — | 0260-volume.js |
| encD | 17734 | 1 | — | 0260-volume.js |
| encGrid | 17736 | 5 | — | 0260-volume.js |
| encParts | 17742 | 22 | — | 0260-volume.js |
| encEdge | 17766 | 14 | — | 0260-volume.js |
| nearSimples | 17781 | 12 | — | 0260-volume.js |
| nearSimple | 17793 | 1 | — | 0260-volume.js |
| shiftSq | 17795 | 1 | — | 0260-volume.js |
| encValues | 17797 | 1 | — | 0260-volume.js |
| encRound | 17799 | 39 | — | 0260-volume.js |
| encRect | 17840 | 33 | — | 0260-volume.js |
| encSum | 17875 | 28 | — | 0260-volume.js |
| encNumeric | 17905 | 6 | — | 0260-volume.js |
| encText | 17912 | 12 | — | 0260-volume.js |
| encExpr | 17926 | 13 | — | 0260-volume.js |
| encIntegral | 17941 | 20 | — | 0260-volume.js |
| encRegion | 17964 | 34 | — | 0260-volume.js |
| computeEnclosed | 17999 | 73 | — | 0260-volume.js |

### regions given by formulas (3D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| AND_WORD | 18089 | 1 | — | 0270-regions-given-by-formulas.js |
| CUS_DEF | 18090 | 2 | — | 0270-regions-given-by-formulas.js |
| splitAtE | 18103 | 10 | — | 0270-regions-given-by-formulas.js |
| parseIneqs | 18115 | 20 | — | 0270-regions-given-by-formulas.js |
| cusP | 18136 | 1 | — | 0270-regions-given-by-formulas.js |
| customRegion | 18138 | 97 | — | 0270-regions-given-by-formulas.js |
| ineqPieces | 18237 | 69 | — | 0270-regions-given-by-formulas.js |
| tsGrid | 18309 | 17 | — | 0270-regions-given-by-formulas.js |
| TS_T | 18326 | 1 | — | 0270-regions-given-by-formulas.js |
| TS_W | 18326 | 1 | — | 0270-regions-given-by-formulas.js |
| pieceExpr | 18328 | 7 | — | 0270-regions-given-by-formulas.js |
| pieceGrid | 18335 | 14 | — | 0270-regions-given-by-formulas.js |
| pieceText | 18350 | 7 | — | 0270-regions-given-by-formulas.js |
| cusBest | 18358 | 4 | — | 0270-regions-given-by-formulas.js |
| cusIntegral | 18364 | 32 | — | 0270-regions-given-by-formulas.js |
| cusGridIntegral | 18398 | 9 | — | 0270-regions-given-by-formulas.js |
| cusShade | 18408 | 11 | — | 0270-regions-given-by-formulas.js |
| computeCustom | 18420 | 80 | — | 0270-regions-given-by-formulas.js |
| encFits | 18504 | 1 | — | 0270-regions-given-by-formulas.js |
| plotExprs | 18510 | 8 | — | 0270-regions-given-by-formulas.js |
| plotNote | 18519 | 12 | — | 0270-regions-given-by-formulas.js |

### samples for the graphs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| sampleExprs | 18592 | 1 | — | 0280-samples-for-the-graphs.js |
| thumbContext | 18594 | 8 | — | 0280-samples-for-the-graphs.js |
| thumbCurve | 18603 | 25 | — | 0280-samples-for-the-graphs.js |
| thumb2d | 18628 | 29 | — | 0280-samples-for-the-graphs.js |
| thumb3d | 18659 | 65 | — | 0280-samples-for-the-graphs.js |
| buildSamples | 18725 | 17 | — | 0280-samples-for-the-graphs.js |
| seeGraphFrom | 18745 | 13 | — | 0280-samples-for-the-graphs.js |
| drawSample2d | 18758 | 4 | — | 0280-samples-for-the-graphs.js |
| lnum | 18769 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonDot | 18770 | 6 | — | 0280-samples-for-the-graphs.js |
| fact | 18776 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonKey | 18826 | 1 | — | 0280-samples-for-the-graphs.js |
| drawLesson2d | 18827 | 5 | — | 0280-samples-for-the-graphs.js |
| lessonUpdate | 18833 | 23 | — | 0280-samples-for-the-graphs.js |
| lessonKeep | 18857 | 9 | — | 0280-samples-for-the-graphs.js |
| drawSample3d | 18866 | 18 | — | 0280-samples-for-the-graphs.js |

### 3D plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| VIEWS3D | 18897 | 6 | — | 0290-3d-plot-1.js |
| resetView3d | 18904 | 1 | — | 0290-3d-plot-1.js |
| endTurn3d | 18907 | 6 | — | 0290-3d-plot-1.js |
| setView3d | 18914 | 17 | — | 0290-3d-plot-1.js |
| closeViewMenu3d | 18932 | 4 | — | 0290-3d-plot-1.js |
| toggleViewMenu3d | 18936 | 14 | — | 0290-3d-plot-1.js |
| keptLines | 18960 | 6 | — | 0290-3d-plot-1.js |
| viridis | 18967 | 5 | — | 0290-3d-plot-1.js |
| hexRgb | 18972 | 1 | — | 0290-3d-plot-1.js |
| build3d | 18973 | 183 | — | 0290-3d-plot-1.js |
| zRange3d | 19157 | 11 | — | 0290-3d-plot-1.js |
| openPlot3dWith | 19170 | 49 | — | 0290-3d-plot-1.js |
| endRev3d | 19220 | 6 | — | 0290-3d-plot-1.js |
| showBack3d | 19228 | 9 | — | 0290-3d-plot-1.js |
| openSolid3d | 19244 | 32 | — | 0290-3d-plot-1.js |
| showModel3d | 19278 | 16 | — | 0290-3d-plot-1.js |
| realHost | 19296 | 1 | — | 0290-3d-plot-1.js |
| syncRealRow | 19297 | 5 | — | 0290-3d-plot-1.js |
| loadReal | 19304 | 4 | — | 0290-3d-plot-1.js |
| realMesh | 19310 | 11 | — | 0290-3d-plot-1.js |
| realTexts | 19322 | 5 | — | 0290-3d-plot-1.js |
| openReal | 19327 | 11 | — | 0290-3d-plot-1.js |
| realArrived | 19342 | 18 | realLast | 0290-3d-plot-1.js |
| syncSecRow | 19361 | 16 | — | 0290-3d-plot-1.js |
| syncSeeRow | 19382 | 47 | — | 0290-3d-plot-1.js |
| seeSomething | 19432 | 10 | — | 0290-3d-plot-1.js |
| labText | 19443 | 1 | — | 0290-3d-plot-1.js |
| levelStep | 19446 | 1 | — | 0290-3d-plot-1.js |
| syncLevelRow | 19447 | 9 | — | 0290-3d-plot-1.js |
| setLevel3d | 19458 | 13 | — | 0290-3d-plot-1.js |
| modelValuesChanged | 19473 | 4 | — | 0290-3d-plot-1.js |
| startFill | 19478 | 17 | — | 0290-3d-plot-1.js |
| endModel3d | 19497 | 13 | — | 0290-3d-plot-1.js |
| nearLevel3d | 19512 | 16 | — | 0290-3d-plot-1.js |
| DIG_KINDS | 19541 | 1 | — | 0290-3d-plot-1.js |
| DIG_DEF | 19543 | 1 | — | 0290-3d-plot-1.js |
| digEngineMax | 19545 | 1 | — | 0290-3d-plot-1.js |
| digits | 19547 | 9 | — | 0290-3d-plot-1.js |
| digitsGroupChanged | 19557 | 1 | — | 0290-3d-plot-1.js |
| digSpecPic | 19561 | 5 | — | 0290-3d-plot-1.js |
| digRound | 19568 | 29 | — | 0290-3d-plot-1.js |
| digText | 19598 | 8 | — | 0290-3d-plot-1.js |
| digPic | 19607 | 1 | — | 0290-3d-plot-1.js |
| geoKind | 19609 | 1 | — | 0290-3d-plot-1.js |
| csvNum | 19611 | 1 | — | 0290-3d-plot-1.js |
| digitsChanged | 19615 | 8 | — | 0290-3d-plot-1.js |
| digitsGroupRows | 19627 | 79 | — | 0290-3d-plot-1.js |
| points3dData | 19707 | 7 | — | 0290-3d-plot-1.js |
| sliderRedraw3d | 19716 | 15 | — | 0290-3d-plot-1.js |
| frame3d | 19732 | 7 | — | 0290-3d-plot-1.js |
| compute3d | 19739 | 170 | — | 0290-3d-plot-1.js |
| legend3d | 19912 | 22 | — | 0290-3d-plot-1.js |
| joinedSolid | 19939 | 25 | — | 0290-3d-plot-1.js |
| mirroredPairs | 19968 | 18 | — | 0290-3d-plot-1.js |
| meetMirrored | 19989 | 11 | — | 0290-3d-plot-1.js |
| withPairs | 20001 | 10 | — | 0290-3d-plot-1.js |
| solidColors | 20014 | 5 | — | 0290-3d-plot-1.js |
| refineClips | 20027 | 56 | — | 0290-3d-plot-1.js |
| batchOf | 20087 | 1 | — | 0290-3d-plot-1.js |
| rimJobs | 20090 | 12 | — | 0290-3d-plot-1.js |
| specRims | 20119 | 73 | — | 0290-3d-plot-1.js |
| guessRims | 20197 | 25 | — | 0290-3d-plot-1.js |
| refineRims | 20228 | 35 | — | 0290-3d-plot-1.js |
| refineMirrored | 20270 | 38 | — | 0290-3d-plot-1.js |
| keepEqual3d | 20316 | 4 | — | 0290-3d-plot-1.js |
| keepRims3d | 20323 | 6 | — | 0290-3d-plot-1.js |
| rimsKept | 20329 | 9 | — | 0290-3d-plot-1.js |
| setEqual3d | 20338 | 5 | — | 0290-3d-plot-1.js |
| equal3dNow | 20343 | 6 | — | 0290-3d-plot-1.js |
| clearMark3d | 20349 | 1 | — | 0290-3d-plot-1.js |
| zoom3d | 20350 | 1 | — | 0290-3d-plot-1.js |
| requestDraw3d | 20351 | 1 | — | 0290-3d-plot-1.js |
| cssRgb | 20355 | 1 | — | 0290-3d-plot-1.js |
| mixRgb | 20356 | 1 | — | 0290-3d-plot-1.js |
| hslRgb | 20357 | 4 | — | 0290-3d-plot-1.js |
| volumeColor | 20365 | 31 | — | 0300-3d-plot-2.js |
| triBuf | 20417 | 12 | — | 0300-3d-plot-2.js |
| lampMap | 20441 | 50 | — | 0300-3d-plot-2.js |
| lampLit | 20498 | 28 | — | 0300-3d-plot-2.js |
| boxBlur | 20528 | 16 | — | 0300-3d-plot-2.js |
| floorShadow | 20559 | 23 | — | 0300-3d-plot-2.js |
| lampInBox | 20583 | 4 | — | 0300-3d-plot-2.js |
| floorLayer | 20590 | 54 | — | 0300-3d-plot-2.js |
| smoothStep | 20645 | 1 | — | 0300-3d-plot-2.js |
| surfacePaint | 20652 | 177 | — | 0300-3d-plot-2.js |
| matLook | 20863 | 9 | — | 0300-3d-plot-2.js |
| gl3dGroups | 20882 | 41 | — | 0300-3d-plot-2.js |
| gl3dWanted | 20925 | 1 | — | 0300-3d-plot-2.js |
| devFlag | 20928 | 1 | — | 0300-3d-plot-2.js |
| gl3dReady | 20929 | 1 | — | 0300-3d-plot-2.js |
| gl3dHide | 20931 | 1 | — | 0300-3d-plot-2.js |
| techBadgeText | 20935 | 6 | — | 0300-3d-plot-2.js |
| techBadge3d | 20941 | 14 | — | 0300-3d-plot-2.js |
| gl3dInit | 21056 | 48 | — | 0300-3d-plot-2.js |
| gl3dPeelTargets | 21105 | 11 | — | 0300-3d-plot-2.js |
| gl3dPaint | 21125 | 133 | — | 0300-3d-plot-2.js |
| parabolaSlope | 21260 | 9 | — | 0300-3d-plot-2.js |
| gridNormals | 21273 | 41 | — | 0300-3d-plot-2.js |
| rimModel | 21330 | 101 | — | 0300-3d-plot-2.js |
| liquidMesh | 21451 | 161 | — | 0300-3d-plot-2.js |
| rasterTri | 21616 | 34 | — | 0300-3d-plot-2.js |
| liquidPaint | 21659 | 195 | EXPT | 0310-3d-plot-3.js |
| startGrow | 21859 | 21 | — | 0310-3d-plot-3.js |
| showAngle3d | 21880 | 1 | — | 0310-3d-plot-3.js |
| setAngle3d | 21882 | 8 | — | 0310-3d-plot-3.js |
| shadowCrossFade | 21893 | 13 | — | 0310-3d-plot-3.js |
| turnShadow | 21912 | 16 | — | 0310-3d-plot-3.js |
| newMesh | 21943 | 1 | — | 0310-3d-plot-3.js |
| pp | 21945 | 1 | — | 0310-3d-plot-3.js |
| lineSeg | 21948 | 5 | — | 0310-3d-plot-3.js |
| curveSeg | 21955 | 8 | — | 0310-3d-plot-3.js |
| arcSeg | 21965 | 5 | — | 0310-3d-plot-3.js |
| earClip | 21972 | 32 | — | 0310-3d-plot-3.js |
| revolve | 22010 | 39 | — | 0310-3d-plot-3.js |
| profileOutline | 22050 | 7 | — | 0310-3d-plot-3.js |
| scaleMesh | 22058 | 5 | — | 0310-3d-plot-3.js |
| extrude | 22065 | 30 | — | 0310-3d-plot-3.js |
| rgbCss | 22095 | 1 | — | 0310-3d-plot-3.js |
| modelColors | 22097 | 5 | — | 0310-3d-plot-3.js |
| headPts | 22104 | 5 | — | 0310-3d-plot-3.js |
| pfSimplify | 22121 | 14 | — | 0310-3d-plot-3.js |
| profileModel | 22135 | 67 | — | 0310-3d-plot-3.js |
| shapeModel | 22210 | 110 | — | 0310-3d-plot-3.js |
| tankModel | 22325 | 69 | — | 0310-3d-plot-3.js |
| standingLiquid | 22395 | 26 | — | 0310-3d-plot-3.js |
| lyingLiquid | 22424 | 50 | — | 0310-3d-plot-3.js |
| meshToTris | 22477 | 20 | — | 0310-3d-plot-3.js |
| glassPaint | 22502 | 58 | — | 0310-3d-plot-3.js |
| seamPath | 22561 | 9 | — | 0310-3d-plot-3.js |
| modelOverlay | 22573 | 251 | — | 0310-3d-plot-3.js |
| modelData | 22825 | 4 | — | 0310-3d-plot-3.js |
| draw3d | 22829 | 782 | — | 0320-3d-plot-4.js |
| buildMeasure3d | 23612 | 13 | — | 0320-3d-plot-4.js |
| measTap3d | 23625 | 21 | — | 0320-3d-plot-4.js |
| pick3d | 23646 | 25 | — | 0320-3d-plot-4.js |
| setup3dGestures | 23677 | 102 | — | 0320-3d-plot-4.js |

### shapes: area, length, volume

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| HEAD_TYPES | 23897 | 1 | — | 0330-shapes-area-length-volume.js |
| HEAD_MORE | 23898 | 1 | — | 0330-shapes-area-length-volume.js |
| headGeo | 23900 | 8 | — | 0330-shapes-area-length-volume.js |
| glPiece | 23909 | 1 | — | 0330-shapes-area-length-volume.js |
| glSum | 23910 | 1 | — | 0330-shapes-area-length-volume.js |
| circleSeg | 23912 | 1 | — | 0330-shapes-area-length-volume.js |
| headVolume | 23915 | 1 | — | 0330-shapes-area-length-volume.js |
| headStanding | 23916 | 6 | — | 0330-shapes-area-length-volume.js |
| headLying | 23922 | 10 | — | 0330-shapes-area-length-volume.js |
| headTank | 23933 | 1 | — | 0330-shapes-area-length-volume.js |
| headTankV | 23934 | 13 | — | 0330-shapes-area-length-volume.js |
| headTankTop | 23947 | 1 | — | 0330-shapes-area-length-volume.js |
| headSizes | 23980 | 14 | — | 0330-shapes-area-length-volume.js |
| headRow | 23994 | 19 | — | 0330-shapes-area-length-volume.js |
| tankHeadPic | 24014 | 19 | — | 0330-shapes-area-length-volume.js |
| tankPic | 24037 | 22 | — | 0330-shapes-area-length-volume.js |
| gaussLegendre | 24061 | 17 | — | 0330-shapes-area-length-volume.js |
| ellipsoidAreaNum | 24082 | 13 | — | 0330-shapes-area-length-volume.js |
| ellipsoidArea | 24097 | 13 | — | 0330-shapes-area-length-volume.js |
| tankTop | 24117 | 1 | — | 0330-shapes-area-length-volume.js |
| geoValue | 24143 | 7 | — | 0330-shapes-area-length-volume.js |
| geoSizeProblem | 24153 | 22 | — | 0330-shapes-area-length-volume.js |
| geoProblem | 24176 | 10 | — | 0330-shapes-area-length-volume.js |
| geoLimits | 24189 | 23 | — | 0330-shapes-area-length-volume.js |
| openShapes | 24215 | 520 | — | 0330-shapes-area-length-volume.js |

### solid from a profile (1.12.0, D2; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| PF_EX | 24745 | 5 | — | 0340-solid-from-a-profile.js |
| PF_ROWS200 | 24751 | 1 | — | 0340-solid-from-a-profile.js |
| pfPoints | 24753 | 18 | — | 0340-solid-from-a-profile.js |
| pfShape | 24772 | 57 | — | 0340-solid-from-a-profile.js |
| pfExact | 24830 | 2 | — | 0340-solid-from-a-profile.js |
| pfSurfaceExact | 24834 | 5 | — | 0340-solid-from-a-profile.js |
| pfDensityText | 24840 | 7 | — | 0340-solid-from-a-profile.js |
| pfDensity | 24848 | 12 | — | 0340-solid-from-a-profile.js |
| openProfileTool | 24860 | 196 | — | 0340-solid-from-a-profile.js |

### sharing the graphs (1.12.0, D4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| shareApi | 25063 | 1 | — | 0350-sharing-the-graphs.js |
| legendWords | 25066 | 1 | — | 0350-sharing-the-graphs.js |
| shareMark | 25069 | 1 | — | 0350-sharing-the-graphs.js |
| shareFull | 25070 | 1 | — | 0350-sharing-the-graphs.js |
| graphPng | 25071 | 25 | — | 0350-sharing-the-graphs.js |
| drawMark | 25097 | 5 | — | 0350-sharing-the-graphs.js |
| wrapText | 25104 | 12 | — | 0350-sharing-the-graphs.js |
| cardCanvas | 25116 | 8 | — | 0350-sharing-the-graphs.js |
| answerPng | 25125 | 19 | — | 0350-sharing-the-graphs.js |
| tablePng | 25145 | 22 | — | 0350-sharing-the-graphs.js |
| shareData | 25168 | 6 | — | 0350-sharing-the-graphs.js |
| shareGraph2d | 25174 | 4 | — | 0350-sharing-the-graphs.js |
| shareGraph3d | 25178 | 16 | sheetResolve | 0350-sharing-the-graphs.js |
| gif3d | 25197 | 35 | — | 0350-sharing-the-graphs.js |
| gifEncode | 25235 | 43 | — | 0350-sharing-the-graphs.js |
| gifLzw | 25279 | 18 | — | 0350-sharing-the-graphs.js |

### STL for 3D printers (1.12.0, D3; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stlShow | 25313 | 1 | — | 0360-stl-for-3d-printers.js |
| meshNew | 25315 | 1 | — | 0360-stl-for-3d-printers.js |
| meshPt | 25316 | 6 | — | 0360-stl-for-3d-printers.js |
| meshTri | 25322 | 1 | — | 0360-stl-for-3d-printers.js |
| meshRevolve | 25324 | 10 | — | 0360-stl-for-3d-printers.js |
| meshLoft | 25336 | 12 | — | 0360-stl-for-3d-printers.js |
| meshDone | 25349 | 12 | — | 0360-stl-for-3d-printers.js |
| meshVolume | 25361 | 9 | — | 0360-stl-for-3d-printers.js |
| meshCheck | 25372 | 18 | — | 0360-stl-for-3d-printers.js |
| stlText | 25391 | 12 | — | 0360-stl-for-3d-printers.js |
| polySimplify | 25404 | 20 | — | 0360-stl-for-3d-printers.js |
| stlSamples | 25426 | 5 | — | 0360-stl-for-3d-printers.js |
| stlAt | 25433 | 11 | — | 0360-stl-for-3d-printers.js |
| stlGrid | 25445 | 1 | — | 0360-stl-for-3d-printers.js |
| stlMeridians | 25450 | 44 | — | 0360-stl-for-3d-printers.js |
| stlSections | 25495 | 25 | — | 0360-stl-for-3d-printers.js |
| stlProfilePoly | 25523 | 13 | — | 0360-stl-for-3d-printers.js |
| stlBuild | 25538 | 35 | — | 0360-stl-for-3d-printers.js |
| openStlSheet | 25575 | 55 | savingWhat, sheetResolve | 0360-stl-for-3d-printers.js |

### volume from measured values (1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSections | 25643 | 212 | — | 0370-volume-from-measured-values.js |
| showSphere | 25856 | 8 | — | 0370-volume-from-measured-values.js |

### user definitions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| userDefs | 25881 | 14 | — | 0380-user-definitions.js |
| noteNames | 25896 | 10 | — | 0380-user-definitions.js |
| defineAgain | 25912 | 26 | — | 0380-user-definitions.js |
| renameDef | 25942 | 9 | — | 0380-user-definitions.js |
| deletedNotSaved | 25951 | 1 | — | 0380-user-definitions.js |
| openDefs | 25952 | 146 | — | 0380-user-definitions.js |
| updateVarsBtn | 26099 | 7 | — | 0380-user-definitions.js |
| invalidateCatalogs | 26107 | 16 | sugData, sugLoading | 0380-user-definitions.js |

### exchange rates

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fmtTime | 26126 | 9 | — | 0390-exchange-rates.js |
| openRates | 26135 | 27 | ratesTime | 0390-exchange-rates.js |

### history: search, selection (1.12.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| histFiltered | 26169 | 1 | — | 0400-history-search-selection.js |
| foundLines | 26179 | 1 | — | 0400-history-search-selection.js |
| selectFound | 26180 | 5 | — | 0400-history-search-selection.js |
| openHistSearch | 26189 | 11 | histQuery | 0400-history-search-selection.js |
| closeHistSearch | 26200 | 10 | histQuery | 0400-history-search-selection.js |
| filterHistory | 26210 | 25 | — | 0400-history-search-selection.js |
| openHistSelect | 26254 | 21 | histSel, selLast | 0400-history-search-selection.js |
| closeHistSelect | 26275 | 12 | histSel | 0400-history-search-selection.js |
| toggleSelected | 26287 | 10 | selLast | 0400-history-search-selection.js |
| selectRange | 26300 | 11 | selLast | 0400-history-search-selection.js |
| selKindOf | 26313 | 1 | — | 0400-history-search-selection.js |
| updateSelected | 26314 | 28 | — | 0400-history-search-selection.js |
| selKey | 26347 | 1 | — | 0400-history-search-selection.js |
| selJudge | 26348 | 23 | — | 0400-history-search-selection.js |
| selUnitsWhy | 26372 | 18 | — | 0400-history-search-selection.js |
| lineDecimal | 26397 | 5 | — | 0400-history-search-selection.js |
| answerNumber | 26405 | 24 | — | 0400-history-search-selection.js |
| valueNumber | 26433 | 6 | — | 0400-history-search-selection.js |
| numbersOf | 26441 | 12 | — | 0400-history-search-selection.js |
| selMore | 26453 | 72 | — | 0400-history-search-selection.js |
| numbersTo | 26526 | 5 | — | 0400-history-search-selection.js |
| copySelected | 26531 | 6 | — | 0400-history-search-selection.js |
| sheetNumber | 26543 | 1 | — | 0400-history-search-selection.js |
| tableAnswer | 26544 | 13 | — | 0400-history-search-selection.js |
| tableExpr | 26560 | 9 | — | 0400-history-search-selection.js |
| copySelectedTable | 26569 | 24 | — | 0400-history-search-selection.js |
| promptSheet | 26594 | 19 | sheetResolve | 0400-history-search-selection.js |

### memory keys

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildMemRow | 26619 | 12 | — | 0410-memory-keys.js |
| showMemory | 26631 | 6 | — | 0410-memory-keys.js |
| memOp | 26643 | 17 | memory | 0410-memory-keys.js |
| memRecall | 26660 | 3 | — | 0410-memory-keys.js |
| memAdd | 26663 | 14 | memory | 0410-memory-keys.js |

### what is new

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| NEWS | 26713 | 13 | — | 0420-what-is-new.js |
| NEWS_21 | 26730 | 9 | — | 0420-what-is-new.js |
| newsOlder | 26740 | 5 | — | 0420-what-is-new.js |
| tryTextbook | 26746 | 5 | — | 0420-what-is-new.js |
| closeNews | 26753 | 1 | newsCard | 0420-what-is-new.js |
| showNews | 26754 | 30 | newsCard, newsShown | 0420-what-is-new.js |

### display digits per screen (feature/screen-digits)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| DIGIT_SCREENS | 26799 | 19 | — | 0430-display-digits-per-screen.js |
| inGroup | 26822 | 1 | — | 0430-display-digits-per-screen.js |
| digitScreen | 26823 | 1 | — | 0430-display-digits-per-screen.js |
| digitsChosen | 26826 | 10 | — | 0430-display-digits-per-screen.js |
| digitsIsChanged | 26837 | 1 | — | 0430-display-digits-per-screen.js |
| digitsMax | 26839 | 4 | — | 0430-display-digits-per-screen.js |
| regionCurrency | 26868 | 9 | — | 0430-display-digits-per-screen.js |
| currencyDecimals | 26878 | 4 | — | 0430-display-digits-per-screen.js |
| MONEY | 26883 | 1 | moneyCur | 0430-display-digits-per-screen.js |
| roundDigits | 26892 | 48 | — | 0430-display-digits-per-screen.js |
| jsDigits | 26942 | 1 | — | 0430-display-digits-per-screen.js |
| groupedNum | 26944 | 12 | — | 0430-display-digits-per-screen.js |
| digitsRule | 26960 | 6 | — | 0430-display-digits-per-screen.js |
| digitsMark | 26969 | 1 | digitsSeen | 0430-display-digits-per-screen.js |
| fmtDigits | 26978 | 10 | — | 0430-display-digits-per-screen.js |
| fmtDigitsDec | 26996 | 21 | — | 0430-display-digits-per-screen.js |
| decSmall | 27018 | 12 | — | 0430-display-digits-per-screen.js |
| shownBeforeValue | 27036 | 7 | — | 0430-display-digits-per-screen.js |
| shownBefore | 27045 | 15 | — | 0430-display-digits-per-screen.js |
| seenExact | 27062 | 1 | — | 0430-display-digits-per-screen.js |
| rowDigits | 27065 | 1 | — | 0430-display-digits-per-screen.js |
| decimalsOf | 27071 | 5 | — | 0430-display-digits-per-screen.js |
| digitsPrecision | 27080 | 9 | — | 0430-display-digits-per-screen.js |
| shownRule | 27090 | 5 | — | 0430-display-digits-per-screen.js |
| digitsText | 27101 | 22 | — | 0430-display-digits-per-screen.js |
| digitsAuto | 27125 | 21 | — | 0430-display-digits-per-screen.js |
| digitsDesc | 27146 | 1 | — | 0430-display-digits-per-screen.js |
| digitsNow | 27147 | 13 | — | 0430-display-digits-per-screen.js |
| digitsClearAll | 27161 | 4 | — | 0430-display-digits-per-screen.js |
| screenDigitsChanged | 27167 | 5 | — | 0430-display-digits-per-screen.js |
| digitsButton | 27173 | 11 | — | 0430-display-digits-per-screen.js |
| digitsSheet | 27188 | 93 | sheetResolve | 0430-display-digits-per-screen.js |

### everyday calculations (1.12.0, C1)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rowExact | 27292 | 7 | — | 0440-everyday-calculations.js |
| fmtNum | 27299 | 8 | — | 0440-everyday-calculations.js |
| boxAmount | 27327 | 4 | — | 0440-everyday-calculations.js |
| readBox | 27333 | 4 | — | 0440-everyday-calculations.js |
| boxExpr | 27342 | 4 | — | 0440-everyday-calculations.js |
| boxDec | 27349 | 4 | — | 0440-everyday-calculations.js |
| decOf | 27358 | 3 | — | 0440-everyday-calculations.js |
| decShown | 27363 | 1 | — | 0440-everyday-calculations.js |
| nfKey | 27368 | 1 | — | 0440-everyday-calculations.js |
| nfOf | 27369 | 1 | — | 0440-everyday-calculations.js |
| swapNumFmt | 27370 | 7 | — | 0440-everyday-calculations.js |
| numBox | 27379 | 1 | — | 0440-everyday-calculations.js |
| boxReading | 27384 | 10 | — | 0440-everyday-calculations.js |
| plainNum | 27395 | 1 | — | 0440-everyday-calculations.js |
| convertBox | 27402 | 23 | — | 0440-everyday-calculations.js |
| boxLines | 27426 | 1 | — | 0440-everyday-calculations.js |
| heldBox | 27429 | 12 | — | 0440-everyday-calculations.js |
| toolSaved | 27446 | 18 | — | 0440-everyday-calculations.js |
| approxExpr | 27477 | 1 | — | 0440-everyday-calculations.js |
| fmtMoney | 27484 | 1 | — | 0440-everyday-calculations.js |
| coreMoney | 27487 | 1 | — | 0440-everyday-calculations.js |
| settingsNow | 27490 | 1 | — | 0440-everyday-calculations.js |
| moneyStepText | 27494 | 1 | — | 0440-everyday-calculations.js |
| numFmtTools | 27505 | 19 | — | 0440-everyday-calculations.js |
| simpleTool | 27524 | 217 | — | 0440-everyday-calculations.js |
| showTable | 27743 | 15 | — | 0440-everyday-calculations.js |
| csvCell | 27761 | 1 | — | 0440-everyday-calculations.js |
| csvText | 27763 | 3 | — | 0440-everyday-calculations.js |
| csvRead | 27771 | 3 | — | 0440-everyday-calculations.js |
| csvKeys | 27774 | 1 | — | 0440-everyday-calculations.js |
| csvAt | 27783 | 5 | — | 0440-everyday-calculations.js |
| tableCsvChecked | 27790 | 7 | — | 0440-everyday-calculations.js |
| saveTableCsv | 27797 | 19 | savingWhat | 0440-everyday-calculations.js |
| ROUNDING | 27825 | 1 | — | 0440-everyday-calculations.js |
| unitWord | 27826 | 1 | — | 0440-everyday-calculations.js |
| unitButtons | 27830 | 9 | — | 0440-everyday-calculations.js |
| addUnit | 27842 | 12 | — | 0440-everyday-calculations.js |
| openPriceTool | 27856 | 61 | — | 0440-everyday-calculations.js |
| openPercentTool | 27918 | 29 | — | 0440-everyday-calculations.js |
| openUnitPriceTool | 27951 | 81 | — | 0440-everyday-calculations.js |
| splitExact | 28040 | 13 | — | 0440-everyday-calculations.js |
| openSplitTool | 28053 | 32 | — | 0440-everyday-calculations.js |
| openLoanTool | 28086 | 60 | — | 0440-everyday-calculations.js |
| yearLabel | 28149 | 1 | — | 0440-everyday-calculations.js |
| openSavingsTool | 28151 | 30 | — | 0440-everyday-calculations.js |
| investLine | 28187 | 4 | — | 0445-everyday-calculations-2.js |
| priceAuto | 28194 | 1 | — | 0445-everyday-calculations-2.js |
| money | 28196 | 1 | — | 0445-everyday-calculations-2.js |
| signed | 28197 | 1 | — | 0445-everyday-calculations-2.js |
| moneyD | 28199 | 1 | — | 0445-everyday-calculations-2.js |
| signedD | 28199 | 1 | — | 0445-everyday-calculations-2.js |
| shares | 28200 | 1 | — | 0445-everyday-calculations-2.js |
| sharesD | 28202 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyE | 28204 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoney | 28205 | 1 | — | 0445-everyday-calculations-2.js |
| decExpr | 28208 | 1 | — | 0445-everyday-calculations-2.js |
| decAbs | 28212 | 1 | — | 0445-everyday-calculations-2.js |
| decPct | 28212 | 1 | — | 0445-everyday-calculations-2.js |
| decFrac | 28214 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyDec | 28215 | 1 | — | 0445-everyday-calculations-2.js |
| floorDivDec | 28216 | 1 | — | 0445-everyday-calculations-2.js |
| signedDecE | 28218 | 1 | — | 0445-everyday-calculations-2.js |
| feeOf | 28220 | 9 | — | 0445-everyday-calculations-2.js |
| countExact | 28233 | 6 | — | 0445-everyday-calculations-2.js |
| shareCount | 28239 | 1 | — | 0445-everyday-calculations-2.js |
| countRatio | 28242 | 1 | — | 0445-everyday-calculations-2.js |
| countMsg | 28243 | 1 | — | 0445-everyday-calculations-2.js |
| openPnlTool | 28247 | 59 | — | 0445-everyday-calculations-2.js |
| buyLine | 28308 | 10 | — | 0445-everyday-calculations-2.js |
| buyLines | 28318 | 9 | — | 0445-everyday-calculations-2.js |
| openAvgCostTool | 28328 | 97 | — | 0445-everyday-calculations-2.js |
| openMarginTool | 28431 | 73 | — | 0445-everyday-calculations-2.js |
| openPosSizeTool | 28506 | 48 | — | 0445-everyday-calculations-2.js |
| openYieldTool | 28556 | 72 | — | 0445-everyday-calculations-2.js |
| openCarryTool | 28629 | 36 | — | 0445-everyday-calculations-2.js |
| fxRate | 28669 | 4 | — | 0445-everyday-calculations-2.js |
| fxRateText | 28674 | 6 | — | 0445-everyday-calculations-2.js |
| openFxStockTool | 28680 | 54 | — | 0445-everyday-calculations-2.js |
| eraOf | 28738 | 4 | — | 0445-everyday-calculations-2.js |
| isToday | 28745 | 1 | — | 0445-everyday-calculations-2.js |
| parseDate | 28747 | 20 | — | 0445-everyday-calculations-2.js |
| dayNum | 28767 | 1 | — | 0445-everyday-calculations-2.js |
| fromDay | 28768 | 1 | — | 0445-everyday-calculations-2.js |
| WEEK | 28769 | 1 | — | 0445-everyday-calculations-2.js |
| dateText | 28771 | 1 | — | 0445-everyday-calculations-2.js |
| dateIn | 28774 | 1 | — | 0445-everyday-calculations-2.js |
| openDateTool | 28775 | 45 | — | 0445-everyday-calculations-2.js |
| parseHM | 28821 | 15 | — | 0445-everyday-calculations-2.js |
| hmText | 28836 | 1 | — | 0445-everyday-calculations-2.js |
| ampm12 | 28840 | 5 | — | 0445-everyday-calculations-2.js |
| ampm12Ask | 28846 | 6 | — | 0445-everyday-calculations-2.js |
| openTimeTool | 28852 | 38 | — | 0445-everyday-calculations-2.js |

### conversion (1.12.0, C2)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fuelTo | 28898 | 1 | — | 0450-conversion.js |
| fuelFrom | 28899 | 1 | — | 0450-conversion.js |
| CONV_KINDS | 28902 | 6 | — | 0450-conversion.js |

### statistics (1.12.0, C4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| statTableOk | 28921 | 2 | — | 0460-statistics-1.js |
| STAT_EX | 28923 | 5 | — | 0460-statistics-1.js |
| statNum | 28929 | 12 | — | 0460-statistics-1.js |
| statNumAll | 28944 | 5 | — | 0460-statistics-1.js |
| statVal | 28953 | 4 | — | 0460-statistics-1.js |
| statPlain | 28965 | 3 | — | 0460-statistics-1.js |
| statTextTo | 28976 | 10 | — | 0460-statistics-1.js |
| statsTextsTo | 28988 | 10 | — | 0460-statistics-1.js |
| statsAmbiguous | 29000 | 10 | — | 0460-statistics-1.js |
| statCsvRows | 29013 | 3 | — | 0460-statistics-1.js |
| statCsvKeys | 29020 | 4 | — | 0460-statistics-1.js |
| statMedian | 29030 | 1 | — | 0460-statistics-1.js |
| statSum | 29034 | 5 | — | 0460-statistics-1.js |
| statOne | 29040 | 17 | — | 0460-statistics-1.js |
| allSame | 29060 | 1 | — | 0460-statistics-1.js |
| statLine | 29063 | 17 | — | 0460-statistics-1.js |
| statR2 | 29082 | 10 | — | 0460-statistics-1.js |
| statModels | 29093 | 104 | — | 0460-statistics-1.js |
| NOTE_EX | 29212 | 5 | — | 0460-statistics-1.js |
| noteExpand | 29222 | 14 | — | 0460-statistics-1.js |
| slipKey | 29264 | 1 | — | 0460-statistics-1.js |
| notePasteRead | 29266 | 155 | — | 0460-statistics-1.js |
| importDecode | 29436 | 16 | — | 0460-statistics-1.js |
| importCsvRows | 29453 | 18 | — | 0460-statistics-1.js |
| noteOwnTable | 29474 | 7 | — | 0460-statistics-1.js |
| importParse | 29482 | 33 | — | 0460-statistics-1.js |
| importFailText | 29515 | 9 | — | 0460-statistics-1.js |
| messageSheet | 29526 | 12 | sheetResolve | 0460-statistics-1.js |
| importArrived | 29541 | 73 | statImport | 0460-statistics-1.js |
| openImportFile | 29616 | 17 | importPicker | 0460-statistics-1.js |
| noteRenumber | 29640 | 1 | — | 0460-statistics-1.js |
| NOTE_TABLE_EX | 29646 | 2 | — | 0460-statistics-1.js |
| noteWord | 29650 | 1 | — | 0460-statistics-1.js |
| noteUses | 29652 | 9 | — | 0460-statistics-1.js |
| openNotesTool | 29666 | 671 | savingWhat, statImport | 0460-statistics-1.js |
| statLgamma | 30342 | 9 | — | 0460-statistics-1.js |
| DISTS | 30352 | 7 | — | 0460-statistics-1.js |
| distCheck | 30361 | 7 | — | 0460-statistics-1.js |
| distPdf | 30369 | 14 | — | 0460-statistics-1.js |
| distMoments | 30404 | 7 | — | 0470-statistics-2.js |
| distRange | 30411 | 8 | — | 0470-statistics-2.js |
| distExpr | 30425 | 9 | — | 0470-statistics-2.js |
| distDiscreteQuantile | 30442 | 41 | — | 0470-statistics-2.js |
| binomExactAtLeast | 30485 | 27 | — | 0470-statistics-2.js |
| chartCanvas | 30513 | 15 | — | 0470-statistics-2.js |
| niceTicks | 30529 | 8 | — | 0470-statistics-2.js |
| tickNum | 30537 | 1 | — | 0470-statistics-2.js |
| binStep | 30541 | 10 | — | 0470-statistics-2.js |
| statPoly | 30552 | 20 | — | 0470-statistics-2.js |
| STAT_CURVE_SHORT | 30573 | 1 | — | 0470-statistics-2.js |
| fitLocked | 30575 | 1 | — | 0470-statistics-2.js |
| statsNow | 30581 | 1 | — | 0470-statistics-2.js |
| statsWith | 30588 | 7 | — | 0470-statistics-2.js |
| statOneDec | 30600 | 20 | — | 0470-statistics-2.js |
| statSqrt | 30623 | 14 | — | 0470-statistics-2.js |
| openStatsTool | 30637 | 737 | sheetResolve, statImport, statsFmtTo | 0470-statistics-2.js |
| openConverter | 31375 | 179 | — | 0470-statistics-2.js |

### tools

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| toolNorm | 31760 | 1 | — | 0480-tools-1.js |
| toolMatches | 31761 | 6 | — | 0480-tools-1.js |
| toolTexts | 31772 | 13 | toolTextsLoading | 0480-tools-1.js |
| loadIT | 31785 | 1 | — | 0480-tools-1.js |
| loadIT0 | 31794 | 4 | — | 0480-tools-1.js |
| toolMoment | 31803 | 1 | — | 0480-tools-1.js |
| toolCopy | 31804 | 1 | — | 0480-tools-1.js |
| toolKeep | 31805 | 1 | — | 0480-tools-1.js |
| toolMemo | 31807 | 1 | — | 0480-tools-1.js |
| toolMemoTable | 31808 | 1 | — | 0480-tools-1.js |
| itApi | 31809 | 8 | — | 0480-tools-1.js |
| loadCAD | 31818 | 1 | — | 0480-tools-1.js |
| loadCAD0 | 31824 | 4 | — | 0480-tools-1.js |
| cadApi | 31828 | 12 | — | 0480-tools-1.js |
| openCAD | 31840 | 4 | — | 0480-tools-1.js |
| pickCad | 31846 | 20 | cadPicker | 0480-tools-1.js |
| cadTool | 31871 | 8 | — | 0480-tools-1.js |
| cadArrived | 31879 | 26 | — | 0480-tools-1.js |
| loadAR | 31906 | 1 | — | 0480-tools-1.js |
| loadAR0 | 31909 | 4 | — | 0480-tools-1.js |
| arApi | 31915 | 7 | arDrawnLast | 0480-tools-1.js |
| openAR | 31922 | 3 | — | 0480-tools-1.js |
| loadTech | 31928 | 4 | — | 0480-tools-1.js |
| jsonOf | 31932 | 1 | — | 0480-tools-1.js |
| techApi | 31933 | 23 | — | 0480-tools-1.js |
| openTech | 31956 | 3 | — | 0480-tools-1.js |
| addToolLine | 31961 | 13 | histPinned | 0480-tools-1.js |
| openToolLine | 31975 | 1 | — | 0480-tools-1.js |
| itKindOf | 31980 | 15 | — | 0480-tools-1.js |
| itWork | 31995 | 4 | — | 0480-tools-1.js |
| itPreview | 32000 | 8 | — | 0480-tools-1.js |
| itCommit | 32009 | 8 | — | 0480-tools-1.js |
| updateItBand | 32020 | 16 | itBand, itBandKind | 0480-tools-1.js |
| openIT | 32036 | 3 | — | 0480-tools-1.js |
| useTool | 32039 | 11 | — | 0480-tools-1.js |
| toolRow | 32050 | 5 | — | 0480-tools-1.js |
| openTools | 32055 | 57 | — | 0480-tools-1.js |
| PH_CATS | 32121 | 2 | — | 0480-tools-1.js |
| PV | 32124 | 23 | — | 0480-tools-1.js |
| PHYS | 32149 | 144 | — | 0480-tools-1.js |
| sigDigits | 32294 | 8 | — | 0480-tools-1.js |
| sigRound | 32304 | 13 | — | 0480-tools-1.js |
| unitShow | 32318 | 1 | — | 0480-tools-1.js |
| supNum | 32319 | 1 | — | 0480-tools-1.js |
| unitDim | 32322 | 8 | — | 0480-tools-1.js |
| physValue | 32332 | 14 | — | 0480-tools-1.js |
| physParse | 32347 | 6 | — | 0480-tools-1.js |
| physSolve | 32354 | 41 | — | 0480-tools-1.js |
| openPhysicsTool | 32395 | 193 | — | 0480-tools-1.js |
| PR_UNITS | 32596 | 1 | — | 0480-tools-1.js |
| PR_LEVELS | 32597 | 1 | — | 0480-tools-1.js |
| prRng | 32600 | 5 | — | 0480-tools-1.js |
| prGcd | 32605 | 1 | — | 0480-tools-1.js |
| prQ | 32606 | 1 | — | 0480-tools-1.js |
| prQtext | 32607 | 1 | — | 0480-tools-1.js |
| prPoly | 32610 | 9 | — | 0480-tools-1.js |
| prMake | 32620 | 75 | — | 0480-tools-1.js |
| prSteps | 32696 | 1 | — | 0480-tools-1.js |
| prAsk | 32697 | 6 | — | 0480-tools-1.js |
| prAnswer | 32704 | 8 | — | 0480-tools-1.js |
| prParts | 32713 | 7 | — | 0480-tools-1.js |
| prJudge | 32721 | 23 | — | 0480-tools-1.js |
| prHint | 32745 | 11 | — | 0480-tools-1.js |
| prRedo | 32756 | 1 | — | 0480-tools-1.js |
| prRedoAdd | 32757 | 1 | — | 0480-tools-1.js |
| prRedoDel | 32758 | 1 | — | 0480-tools-1.js |
| PR_IT_UNITS | 32762 | 2 | — | 0480-tools-1.js |
| prIsIT | 32764 | 1 | — | 0480-tools-1.js |
| prSub | 32765 | 1 | — | 0480-tools-1.js |
| prGroup4 | 32766 | 1 | — | 0480-tools-1.js |
| prMakeIT | 32767 | 76 | — | 0480-tools-1.js |
| prAskIT | 32843 | 26 | — | 0480-tools-1.js |
| prAnswerIT | 32869 | 12 | — | 0480-tools-1.js |
| prJudgeIT | 32881 | 18 | — | 0480-tools-1.js |
| prHintIT | 32900 | 25 | — | 0480-tools-1.js |
| IT_FIELDS | 32928 | 32 | — | 0480-tools-1.js |
| itGoName | 33076 | 6 | — | 0490-tools-2.js |
| itGo | 33082 | 4 | — | 0490-tools-2.js |
| itIndexInto | 33087 | 23 | — | 0490-tools-2.js |
| openITIndex | 33110 | 12 | — | 0490-tools-2.js |
| prPrintPage | 33124 | 13 | — | 0490-tools-2.js |
| prPrint | 33137 | 10 | prLastPrint | 0490-tools-2.js |
| openPracticeTool | 33147 | 107 | — | 0490-tools-2.js |
| LEARN_CARDS | 33257 | 74 | — | 0490-tools-2.js |
| LEARN_LEVELS | 33341 | 1 | — | 0490-tools-2.js |
| cardOf | 33350 | 1 | — | 0490-tools-2.js |
| levelName | 33351 | 1 | — | 0490-tools-2.js |
| openLearn | 33352 | 30 | — | 0490-tools-2.js |
| cardGraph | 33383 | 34 | — | 0490-tools-2.js |
| cardExample | 33421 | 18 | — | 0490-tools-2.js |
| cardSection | 33439 | 1 | — | 0490-tools-2.js |
| symLearned | 33456 | 1 | — | 0490-tools-2.js |
| symDictInto | 33457 | 26 | — | 0490-tools-2.js |
| symExample | 33487 | 7 | — | 0490-tools-2.js |
| symSlider | 33495 | 25 | — | 0490-tools-2.js |
| openSymCard | 33521 | 25 | — | 0490-tools-2.js |
| openSymPractice | 33548 | 33 | — | 0490-tools-2.js |
| openCard | 33582 | 34 | — | 0490-tools-2.js |
| autoArgs | 33617 | 10 | — | 0490-tools-2.js |
| openAutoCard | 33627 | 27 | — | 0490-tools-2.js |
| keyWhere | 33658 | 8 | — | 0490-tools-2.js |
| howShown | 33666 | 1 | — | 0490-tools-2.js |
| howGo | 33667 | 1 | — | 0490-tools-2.js |
| howRow | 33668 | 9 | — | 0490-tools-2.js |
| cardForLine | 33678 | 24 | — | 0490-tools-2.js |
| cardKeys | 33703 | 1 | — | 0490-tools-2.js |
| cardHow | 33708 | 7 | — | 0490-tools-2.js |
| lsE | 33716 | 1 | — | 0490-tools-2.js |
| lsS | 33717 | 1 | — | 0490-tools-2.js |
| lessonFill | 33728 | 10 | — | 0490-tools-2.js |
| prHow | 33739 | 1 | — | 0490-tools-2.js |
| unitSheet | 33742 | 10 | — | 0490-tools-2.js |
| newestLine | 33755 | 1 | — | 0490-tools-2.js |
| openToolId | 33756 | 1 | — | 0490-tools-2.js |
| open3dTry | 33757 | 7 | — | 0490-tools-2.js |
| needLine | 33764 | 1 | — | 0490-tools-2.js |
| APP_CARDS | 33765 | 36 | — | 0490-tools-2.js |
| openAppCard | 33801 | 9 | — | 0490-tools-2.js |
| ownFormulas | 33820 | 4 | — | 0490-tools-2.js |
| openAreaTool | 33825 | 7 | — | 0490-tools-2.js |
| openRevolutionTool | 33833 | 7 | — | 0490-tools-2.js |

### lists

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| listTabs | 33845 | 8 | — | 0500-lists.js |
| openLists | 33853 | 6 | — | 0500-lists.js |
| recalcWithDigits | 33863 | 49 | — | 0500-lists.js |

### result actions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| beforeNote | 33929 | 2 | — | 0510-result-actions.js |
| copyActs | 33931 | 1 | — | 0510-result-actions.js |
| valueSheet | 33932 | 6 | — | 0510-result-actions.js |
| resultSheet | 33946 | 11 | — | 0510-result-actions.js |
| shownToEngine | 33959 | 7 | — | 0510-result-actions.js |
| keepResult | 33973 | 51 | histPinned | 0510-result-actions.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSettings | 34146 | 205 | S, lastSaved | 0520-settings.js |
| settingsChanged | 34351 | 35 | groupShown, mathShown, page, page2, wrapShown | 0520-settings.js |
| updateChips | 34388 | 10 | — | 0520-settings.js |
| fitBar | 34404 | 8 | — | 0520-settings.js |
| fitEntry | 34422 | 12 | — | 0520-settings.js |
| setPrecisionNow | 34438 | 10 | — | 0520-settings.js |
| precisionSheet | 34449 | 14 | — | 0520-settings.js |
| cycle | 34463 | 7 | — | 0520-settings.js |

### about

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rateApp | 34489 | 5 | — | 0530-about.js |
| shareApp | 34495 | 6 | — | 0530-about.js |
| sendFeedback | 34503 | 9 | — | 0530-about.js |
| openAbout | 34512 | 51 | — | 0530-about.js |
| loadLicenses | 34564 | 10 | — | 0530-about.js |
| openLicenses | 34574 | 26 | — | 0530-about.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| TRY3D_LINE | 34604 | 1 | — | 0540-pro.js |
| proPrompt | 34610 | 36 | sheetResolve | 0540-pro.js |
| termsNotice | 34647 | 5 | — | 0540-pro.js |
| openTerms | 34655 | 1 | — | 0540-pro.js |
| cautionLine | 34661 | 4 | — | 0540-pro.js |
| joinSentences | 34666 | 4 | — | 0540-pro.js |
| PRO_FIXED | 34671 | 7 | — | 0540-pro.js |
| PRO_PHOTO_LANG | 34683 | 1 | — | 0540-pro.js |
| PRO_LINE | 34685 | 24 | — | 0540-pro.js |
| PRO_INFO | 34710 | 32 | — | 0540-pro.js |
| proFeatures | 34746 | 7 | — | 0540-pro.js |
| proIco | 34776 | 6 | — | 0540-pro.js |
| freeFeatures | 34783 | 6 | — | 0540-pro.js |
| openPro | 34789 | 7 | — | 0540-pro.js |
| proStrip | 34800 | 18 | — | 0540-pro.js |
| fillPro | 34818 | 78 | — | 0540-pro.js |
| buyPro | 34896 | 4 | — | 0540-pro.js |
| restorePro | 34900 | 5 | — | 0540-pro.js |
| proChanged | 34906 | 11 | PRO | 0540-pro.js |

### export

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| historyCsv | 34922 | 30 | — | 0550-export.js |
| plainNumber | 34957 | 4 | — | 0550-export.js |
| clearHistImport | 34969 | 4 | histImport | 0550-export.js |
| importHistory | 34973 | 6 | histImport | 0550-export.js |
| csvContext | 34994 | 6 | — | 0550-export.js |
| readContext | 35000 | 13 | — | 0550-export.js |
| mapSnapshot | 35013 | 1 | — | 0550-export.js |
| fitFormOk | 35018 | 1 | — | 0550-export.js |
| histArith | 35024 | 28 | — | 0550-export.js |
| histValueOk | 35052 | 1 | — | 0550-export.js |
| histDec | 35060 | 1 | — | 0550-export.js |
| histKindCell | 35068 | 1 | — | 0550-export.js |
| histValueCell | 35075 | 1 | — | 0550-export.js |
| histSolFits | 35078 | 9 | — | 0550-export.js |
| histValueFits | 35090 | 21 | — | 0550-export.js |
| histToolFromFile | 35115 | 15 | — | 0550-export.js |
| histKeyExpr | 35131 | 1 | — | 0550-export.js |
| histFromComma | 35133 | 7 | — | 0550-export.js |
| histFromFile | 35144 | 6 | — | 0550-export.js |
| histExprFromFile | 35153 | 4 | — | 0550-export.js |
| histMinute | 35159 | 1 | — | 0550-export.js |
| histFileSame | 35172 | 23 | — | 0550-export.js |
| histAnswerKey | 35198 | 6 | — | 0550-export.js |
| histSameLine | 35207 | 2 | — | 0550-export.js |
| renumberRead | 35213 | 14 | histNo | 0550-export.js |
| histTimeFromFile | 35228 | 6 | — | 0550-export.js |
| parseHistoryFile | 35235 | 91 | — | 0550-export.js |
| histCsvKey | 35351 | 1 | — | 0550-export.js |
| readHistoryFile | 35360 | 85 | histPinned | 0550-export.js |
| historyFileText | 35449 | 1 | — | 0550-export.js |
| exportHistory | 35452 | 25 | — | 0550-export.js |

### quick ways into the app (1.12.0, C3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| quickApi | 35483 | 5 | — | 0560-quick-ways-into-the.js |
| quickLabels | 35488 | 7 | — | 0560-quick-ways-into-the.js |
| syncWidget | 35496 | 9 | widgetSent | 0560-quick-ways-into-the.js |
| syncQuick | 35506 | 5 | — | 0560-quick-ways-into-the.js |
| quickRow | 35512 | 6 | — | 0560-quick-ways-into-the.js |
| quickMatches | 35521 | 5 | — | 0560-quick-ways-into-the.js |
| openQuickSheet | 35539 | 29 | sheetResolve | 0560-quick-ways-into-the.js |
| quickSteps | 35569 | 22 | sheetResolve | 0560-quick-ways-into-the.js |
| quickAnswer | 35592 | 7 | — | 0560-quick-ways-into-the.js |
| fileSaved | 35599 | 14 | savingWhat | 0560-quick-ways-into-the.js |

### back/pause

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| RESET_PARTS | 35634 | 7 | — | 0570-back-pause.js |
| resetKeys | 35645 | 5 | — | 0570-back-pause.js |
| resetSheet | 35650 | 23 | sheetResolve | 0570-back-pause.js |
| undoKept | 35675 | 12 | — | 0570-back-pause.js |
| undoReady | 35689 | 4 | — | 0570-back-pause.js |
| UNDO_FULL | 35693 | 2 | — | 0570-back-pause.js |
| ENGINE_WAIT | 35695 | 1 | — | 0570-back-pause.js |
| undoAfterFailure | 35698 | 7 | — | 0570-back-pause.js |
| resetAll | 35705 | 29 | histNo | 0570-back-pause.js |
| deleteUserDefs | 35735 | 5 | — | 0570-back-pause.js |
| putBackDefs | 35744 | 23 | — | 0570-back-pause.js |
| defsOf | 35767 | 1 | — | 0570-back-pause.js |
| namesGone | 35769 | 10 | — | 0570-back-pause.js |
| putBackLater | 35782 | 7 | — | 0570-back-pause.js |
| lostSheet | 35791 | 10 | — | 0570-back-pause.js |
| resetUndo | 35801 | 19 | — | 0570-back-pause.js |
| BACKUP_PARTS | 35862 | 7 | — | 0570-back-pause.js |
| backupPartOf | 35871 | 4 | — | 0570-back-pause.js |
| plainObj | 35875 | 1 | — | 0570-back-pause.js |
| keptInner | 35877 | 1 | — | 0570-back-pause.js |
| nameOk | 35879 | 1 | — | 0570-back-pause.js |
| textOk | 35880 | 1 | — | 0570-back-pause.js |
| defVarOk | 35881 | 1 | — | 0570-back-pause.js |
| defFuncOk | 35882 | 1 | — | 0570-back-pause.js |
| symIdsOk | 35885 | 2 | — | 0570-back-pause.js |
| backupValue | 35888 | 56 | — | 0570-back-pause.js |
| backupCheck | 35947 | 45 | — | 0570-back-pause.js |
| backupDefsOf | 35996 | 4 | — | 0570-back-pause.js |
| utf8Size | 36021 | 10 | — | 0570-back-pause.js |
| megabytes | 36031 | 1 | — | 0570-back-pause.js |
| groupedInt | 36032 | 1 | — | 0570-back-pause.js |
| backupOver | 36034 | 35 | — | 0570-back-pause.js |
| backupData | 36070 | 24 | — | 0570-back-pause.js |
| backupExport | 36094 | 36 | savingWhat | 0570-back-pause.js |
| backupSaved | 36131 | 12 | — | 0570-back-pause.js |
| backupImportPick | 36145 | 18 | backupPicker | 0570-back-pause.js |
| backupFailText | 36163 | 13 | — | 0570-back-pause.js |
| backupArrived | 36177 | 7 | — | 0570-back-pause.js |
| backupSheet | 36185 | 25 | sheetResolve | 0570-back-pause.js |
| defineAll | 36215 | 1 | — | 0570-back-pause.js |
| defineEach | 36217 | 12 | — | 0570-back-pause.js |
| backupApply | 36229 | 47 | — | 0570-back-pause.js |
| closeBackupTip | 36280 | 1 | backupTip | 0570-back-pause.js |
| maybeBackupTip | 36281 | 21 | backupTip | 0570-back-pause.js |

### boot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SKINS | 36314 | 3 | — | 0580-boot.js |
| activeSkin | 36317 | 1 | — | 0580-boot.js |
| skinFace | 36319 | 6 | — | 0580-boot.js |
| openSettingAt | 36326 | 8 | — | 0580-boot.js |
| openThemes | 36335 | 5 | — | 0580-boot.js |
| closeSkinTip | 36345 | 1 | skinTip | 0580-boot.js |
| maybeSkinTip | 36346 | 21 | skinTip | 0580-boot.js |
| tellBars | 36370 | 8 | barsTold | 0580-boot.js |
| applyKeyHints | 36380 | 7 | — | 0580-boot.js |
| addKeyHint | 36388 | 4 | — | 0580-boot.js |
| syncKeyHints | 36392 | 6 | — | 0580-boot.js |
| fitKeyHints | 36400 | 13 | — | 0580-boot.js |
| applyTheme | 36414 | 23 | appearanceTold, skinShown | 0580-boot.js |
| autoUpdateRates | 36445 | 17 | ratesTime | 0580-boot.js |
| localizeStatic | 36469 | 20 | — | 0580-boot.js |
| chooseLanguage | 36492 | 5 | — | 0580-boot.js |
| langAutoLabel | 36498 | 5 | — | 0580-boot.js |
| langAutoNote | 36503 | 1 | — | 0580-boot.js |
| setLanguage | 36504 | 25 | — | 0580-boot.js |
| boot | 36553 | 28 | — | 0580-boot.js |
| startupMark | 36586 | 8 | — | 0580-boot.js |
| startEngine | 36594 | 41 | commitWaiting, engineError, engineName, engineReady, ratesTime | 0580-boot.js |
