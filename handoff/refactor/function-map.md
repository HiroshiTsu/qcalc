# app.js の関数の地図（自動で作る：node core/tools/function-map.mjs）

R1（refactor-design.md 第 7 版 §6.1）。開発チャットは変更の前にここを読む。app.js の行数 36,222、ページの関数の一番上の関数 1,584、共有の変数（let）124。

- 「書く変数」は、その関数（中の関数も含む）が代入する共有の変数。同じ名前を中で宣言した関数の分は数えない（簡単な決まり）。
- 部分は app.js の「// ------- 名前」の区切り。行は今の app.js の行。

- R4 から app.js は page/app の部品をつないで作る（core/tools/build-app.mjs）。「ファイル」はその関数のある部品。

## 長い関数（上位 30）

| 関数 | 行 | 長さ | 部分 | ファイル |
|---|---|---|---|---|
| draw3d | 22504 | 782 | 3D plot | 0320-3d-plot-4.js |
| openStatsTool | 30282 | 737 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| openNotesTool | 29317 | 665 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openShapes | 23877 | 514 | shapes: area, length, volume | 0330-shapes-area-length-volume.js |
| modelOverlay | 22248 | 251 | 3D plot | 0310-3d-plot-3.js |
| commitWork | 5098 | 250 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| simpleTool | 27176 | 216 | everyday calculations (1.12.0, C1) | 0440-everyday-calculations.js |
| openSections | 25298 | 210 | volume from measured values (1.11.0) | 0370-volume-from-measured-values.js |
| curveSolidShape | 16068 | 204 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| openSettings | 33740 | 202 | settings | 0520-settings.js |
| openPlot | 13229 | 197 | sliders (1.15.0) | 0190-sliders.js |
| liquidPaint | 21334 | 195 | 3D plot | 0310-3d-plot-3.js |
| openProfileTool | 24516 | 195 | solid from a profile (1.12.0, D2; QCalc Pro) | 0340-solid-from-a-profile.js |
| openPhysicsTool | 32014 | 193 | tools | 0480-tools-1.js |
| openWhole | 8724 | 189 | next steps and details (1.15.0) | 0130-next-steps-and-details-1.js |
| build3d | 18654 | 182 | 3D plot | 0290-3d-plot-1.js |
| surfacePaint | 20328 | 177 | 3D plot | 0300-3d-plot-2.js |
| compute3d | 19419 | 166 | 3D plot | 0290-3d-plot-1.js |
| computeCurveSolid | 16291 | 163 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| liquidMesh | 21126 | 161 | 3D plot | 0300-3d-plot-2.js |
| openConverter | 31019 | 159 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| notePasteRead | 28917 | 155 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| applyHistEdit | 11014 | 153 | a line of the history edited in place (1.15.0) | 0150-a-line-of-the.js |
| openDefs | 25605 | 146 | user definitions | 0380-user-definitions.js |
| PHYS | 31772 | 144 | tools | 0480-tools-1.js |
| buildVolume3d | 16856 | 143 | volume (3D graph) | 0260-volume.js |
| buildRevolution | 15813 | 141 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| revShells | 15568 | 137 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| setupPlotGestures | 13906 | 134 | sliders (1.15.0) | 0190-sliders.js |
| gl3dPaint | 20800 | 133 | 3D plot | 0300-3d-plot-2.js |

## 共有の変数（書く関数の多い順、上位 60）

| 変数 | 宣言の行 | 読む関数 | 書く関数 | 書く関数（10 まで） |
|---|---|---|---|---|
| sheetResolve | 11176 | 19 | 17 | backupSheet, closeSheet, digitsSheet, lineSizeSheet, messageSheet, openDetails, openQuickSheet, openStatsTool, openSteps, openStlSheet |
| histPinned | 1533 | 6 | 10 | addToolLine, commitWork, keepResult, keysBackAtEnd, openSteps, pinHistHere, readHistoryFile, renderHistory, revealCaret, revealHistLine |
| editTarget | 2524 | 20 | 9 | buildEquations, buildMatrixGrid, closeForm, focusBox, formCalculate, formClear, makeFormBox, openForm, setMatrixCells |
| savingWhat | 27409 | 1 | 5 | backupExport, fileSaved, openNotesTool, openStlSheet, saveTableCsv |
| histNo | 1405 | 12 | 4 | clearAllHistory, numberLines, renumberRead, resetAll |
| histEdit | 10464 | 35 | 3 | applyHistEdit, endHistEdit, startHistEdit |
| tapMarks | 1540 | 6 | 3 | dropTapMark, keepLine, pruneTapMarks |
| page2 | 2030 | 5 | 3 | applyDualKeys, setPage, settingsChanged |
| rpnBusy | 2265 | 5 | 3 | rpnEnter, rpnOp, rpnSwap |
| ratesTime | 25778 | 5 | 3 | autoUpdateRates, openRates, startEngine |
| olderLeft | 7871 | 4 | 3 | commitWork, drawOlder, renderHistory |
| undoText | 2489 | 2 | 3 | dropUndo, offerUndo, remapRefsOutside |
| selLast | 25906 | 1 | 3 | openHistSelect, selectRange, toggleSelected |
| statImport | 29190 | 1 | 3 | importArrived, openNotesTool, openStatsTool |
| kept | 1537 | 46 | 2 | keepLine, releaseKept |
| histSel | 1513 | 13 | 2 | closeHistSelect, openHistSelect |
| liveCellOn | 1542 | 7 | 2 | liveCell, liveCellOff |
| page | 1824 | 7 | 2 | setPage, settingsChanged |
| sugData | 12086 | 6 | 2 | buildSugData, invalidateCatalogs |
| backupTip | 35850 | 5 | 2 | closeBackupTip, maybeBackupTip |
| newsCard | 1513 | 4 | 2 | closeNews, showNews |
| memory | 1515 | 4 | 2 | memAdd, memOp |
| fromBand | 1543 | 4 | 2 | hideFromBand, showFromBand |
| ansLater | 494 | 3 | 2 | ansAgain, ansBack |
| committing | 5075 | 3 | 2 | commit, commitWork |
| stopping | 5075 | 3 | 2 | commit, commitWork |
| skinTip | 35915 | 3 | 2 | closeSkinTip, maybeSkinTip |
| histQuery | 1513 | 2 | 2 | closeHistSearch, openHistSearch |
| liveComposing | 1542 | 2 | 2 | liveCell, liveCellOff |
| autoFolded | 1613 | 2 | 2 | autoFold, foldKeys |
| refitT | 650 | 1 | 2 | applyTextSize, refitLines |
| lastSaved | 731 | 1 | 2 | openSettings, saveSettings |
| livePending | 1541 | 1 | 2 | exprChanged, showPreview |
| commitWaiting | 5075 | 1 | 2 | commitWork, startEngine |
| nextOpts | 11546 | 1 | 2 | runStarter, takeNextOpts |
| sugLoading | 12086 | 1 | 2 | invalidateCatalogs, loadSugData |
| histImport | 34557 | 1 | 2 | clearHistImport, importHistory |
| S | 699 | 79 | 1 | openSettings |
| NF | 770 | 45 | 1 | applyNumFmt |
| commaMode | 770 | 36 | 1 | applyNumFmt |
| engineReady | 3092 | 11 | 1 | startEngine |
| ansNos | 1422 | 8 | 1 | setAnsNos |
| PRO | 992 | 6 | 1 | proChanged |
| keysFolded | 2074 | 6 | 1 | foldKeys |
| dualKeys | 2030 | 5 | 1 | applyDualKeys |
| histTouching | 1556 | 4 | 1 | histTouchEnd |
| rpnKeys | 1983 | 4 | 1 | buildKeypad |
| digitsSeen | 26621 | 4 | 1 | digitsMark |
| histReveal | 1546 | 3 | 1 | revealHistLine |
| pinch | 1673 | 3 | 1 | bindPinch |
| engineName | 34070 | 3 | 1 | startEngine |
| toastTimer | 331 | 2 | 1 | toast |
| ansFromPage | 504 | 2 | 1 | setAnsFromPage |
| liveRes | 1541 | 2 | 1 | showPreview |
| progEl | 2202 | 2 | 1 | progBand |
| previewTimer | 3092 | 2 | 1 | exprChanged |
| busyTimer | 5075 | 2 | 1 | commitWork |
| flashTimer | 5369 | 2 | 1 | flashRecorded |
| heldTimer | 346 | 1 | 1 | heldNote |
| fitScales | 650 | 1 | 1 | applyTextSize |

## 部分ごとの関数


### helpers

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| tr | 316 | 1 | — | 0020-helpers.js |
| trf | 319 | 1 | — | 0020-helpers.js |
| debounce | 324 | 1 | — | 0020-helpers.js |
| vibrate | 325 | 1 | — | 0020-helpers.js |
| own | 329 | 1 | — | 0020-helpers.js |
| toast | 334 | 10 | toastTimer | 0020-helpers.js |
| heldNote | 347 | 5 | heldTimer | 0020-helpers.js |
| hideToast | 352 | 4 | — | 0020-helpers.js |
| copyText | 358 | 4 | — | 0020-helpers.js |
| openUrl | 362 | 4 | — | 0020-helpers.js |
| manualLang | 376 | 1 | — | 0020-helpers.js |
| manualUrl | 377 | 1 | — | 0020-helpers.js |
| manualPdf | 378 | 1 | — | 0020-helpers.js |
| loadManual | 379 | 11 | — | 0020-helpers.js |
| openManualWeb | 391 | 4 | — | 0020-helpers.js |
| openManual | 396 | 13 | — | 0020-helpers.js |
| renderManual | 409 | 32 | — | 0020-helpers.js |
| manualGo | 441 | 6 | — | 0020-helpers.js |

### bridge

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| setAnsFromPage | 510 | 1 | ansFromPage | 0030-bridge.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| textMax | 628 | 1 | — | 0040-settings.js |
| clampText | 629 | 1 | — | 0040-settings.js |
| textFactor | 630 | 1 | — | 0040-settings.js |
| textScale | 631 | 1 | — | 0040-settings.js |
| histScale | 632 | 1 | — | 0040-settings.js |
| wrapMode | 640 | 1 | — | 0040-settings.js |
| wrapChars | 641 | 1 | — | 0040-settings.js |
| applyWrap | 642 | 5 | — | 0040-settings.js |
| applyTextSize | 651 | 16 | fitScales, refitT | 0040-settings.js |
| refitLines | 667 | 5 | refitT | 0040-settings.js |
| setTextFactor | 674 | 8 | — | 0040-settings.js |
| saveSettings | 732 | 7 | lastSaved | 0040-settings.js |

### number format

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| deviceLocale | 752 | 4 | — | 0050-number-format.js |
| localeFormat | 759 | 11 | — | 0050-number-format.js |
| groupLike | 777 | 14 | — | 0050-number-format.js |
| applyNumFmt | 792 | 5 | NF, commaMode | 0050-number-format.js |
| mapSeps | 814 | 13 | — | 0050-number-format.js |
| isDigit | 827 | 1 | — | 0050-number-format.js |
| ungroupDots | 833 | 4 | — | 0050-number-format.js |
| toInternal | 837 | 10 | — | 0050-number-format.js |
| toDisplay | 848 | 8 | — | 0050-number-format.js |
| mathSource | 871 | 13 | — | 0050-number-format.js |
| commaMath | 885 | 17 | — | 0050-number-format.js |
| decSign | 903 | 1 | — | 0050-number-format.js |
| digitSpaces | 915 | 21 | — | 0050-number-format.js |
| groupedRun | 939 | 11 | — | 0050-number-format.js |
| formatProblem | 951 | 29 | — | 0050-number-format.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| readPro | 993 | 8 | — | 0060-pro.js |
| proOffered | 1001 | 1 | — | 0060-pro.js |
| hasPro | 1002 | 1 | — | 0060-pro.js |
| proGate | 1073 | 6 | — | 0060-pro.js |
| maxPrecision | 1079 | 1 | — | 0060-pro.js |
| try3dLeft | 1089 | 4 | — | 0060-pro.js |
| can3d | 1093 | 1 | — | 0060-pro.js |
| may3d | 1095 | 1 | — | 0060-pro.js |
| open3dOk | 1097 | 6 | — | 0060-pro.js |
| startTry3d | 1103 | 6 | — | 0060-pro.js |
| endTry3d | 1110 | 7 | — | 0060-pro.js |
| showTry3d | 1117 | 1 | — | 0060-pro.js |
| trycadLeft | 1122 | 1 | — | 0060-pro.js |
| trycadMark | 1126 | 1 | — | 0060-pro.js |
| trycadWasOn | 1127 | 1 | — | 0060-pro.js |
| cadOk | 1128 | 12 | — | 0060-pro.js |
| endTrycad | 1140 | 6 | — | 0060-pro.js |
| left3d | 1148 | 6 | — | 0060-pro.js |
| reviewApi | 1178 | 4 | — | 0060-pro.js |
| reviewRec | 1182 | 1 | — | 0060-pro.js |
| installTime | 1190 | 6 | — | 0060-pro.js |
| reviewWhy | 1197 | 22 | — | 0060-pro.js |
| reviewMoment | 1220 | 6 | — | 0060-pro.js |
| askReview | 1226 | 6 | — | 0060-pro.js |
| reviewNote | 1232 | 1 | — | 0060-pro.js |
| noteUse | 1238 | 5 | — | 0060-pro.js |
| countGoodAnswer | 1243 | 9 | — | 0060-pro.js |
| reviewDone | 1253 | 7 | — | 0060-pro.js |
| decimalsOnly | 1267 | 1 | — | 0060-pro.js |
| optsFor | 1268 | 4 | — | 0060-pro.js |
| addNotes | 1275 | 4 | — | 0060-pro.js |
| exactBeside | 1282 | 4 | — | 0060-pro.js |
| plainerForms | 1286 | 16 | — | 0060-pro.js |
| engineOpts | 1302 | 7 | — | 0060-pro.js |
| timeLimit | 1312 | 3 | — | 0060-pro.js |

### history

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fitHistory | 1330 | 14 | — | 0070-history.js |
| histLineCheck | 1370 | 16 | — | 0070-history.js |
| validAnsNo | 1386 | 1 | — | 0070-history.js |
| histNoOf | 1404 | 1 | — | 0070-history.js |
| numberLines | 1407 | 6 | histNo | 0070-history.js |
| ansSkip | 1421 | 1 | — | 0070-history.js |
| setAnsNos | 1430 | 4 | ansNos | 0070-history.js |
| ansOf | 1436 | 13 | — | 0070-history.js |
| ansFollowHistory | 1451 | 12 | — | 0070-history.js |
| ansNowIndex | 1464 | 6 | — | 0070-history.js |
| toAsk | 1485 | 1 | — | 0070-history.js |
| askUses | 1486 | 16 | — | 0070-history.js |
| saveHistoryNow | 1503 | 1 | — | 0070-history.js |
| trimHistory | 1506 | 6 | — | 0070-history.js |
| clip | 1518 | 1 | — | 0070-history.js |

### elements

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stickEnd | 1567 | 6 | histStickT | 0080-elements-1.js |
| histToEnd | 1573 | 1 | — | 0080-elements-1.js |
| histUser | 1574 | 1 | — | 0080-elements-1.js |
| pinHistHere | 1575 | 1 | histPinned | 0080-elements-1.js |
| markHistScrolled | 1601 | 4 | histScrolled | 0080-elements-1.js |
| autoFold | 1616 | 10 | autoFolded | 0080-elements-1.js |
| keysBackAtEnd | 1627 | 5 | histPinned, histStickTill, histStickY | 0080-elements-1.js |
| histTouchEnd | 1649 | 1 | histDragged, histFlingTill, histTouching, histUserTill | 0080-elements-1.js |
| keepHistEnd | 1655 | 5 | — | 0080-elements-1.js |
| pinchBusy | 1674 | 1 | — | 0080-elements-1.js |
| pinchApply | 1677 | 9 | — | 0080-elements-1.js |
| freezeLong | 1690 | 9 | — | 0080-elements-1.js |
| thawLong | 1699 | 1 | — | 0080-elements-1.js |
| bindPinch | 1700 | 26 | pinch, pinchDone, pinchTipTimer | 0080-elements-1.js |
| varText | 1810 | 1 | — | 0080-elements-1.js |
| makeKey | 1849 | 44 | — | 0080-elements-1.js |
| bindPress | 1896 | 26 | — | 0080-elements-1.js |
| openVarPop | 1925 | 14 | — | 0080-elements-1.js |
| closeVarPop | 1939 | 1 | — | 0080-elements-1.js |
| symPage | 1943 | 23 | — | 0080-elements-1.js |
| symFields | 1967 | 13 | — | 0080-elements-1.js |
| buildKeypad | 1984 | 41 | naturalRow, rpnKeys | 0080-elements-1.js |
| applyDualKeys | 2032 | 17 | dualKeys, page2 | 0080-elements-1.js |
| compactKeys | 2055 | 1 | — | 0080-elements-1.js |
| applyCompactKeys | 2056 | 12 | — | 0080-elements-1.js |
| foldKeys | 2075 | 16 | autoFolded, keysFolded | 0080-elements-1.js |
| bindKeySwipes | 2091 | 35 | — | 0080-elements-1.js |
| setPage | 2126 | 13 | page, page2 | 0080-elements-1.js |
| renderPage | 2139 | 13 | — | 0080-elements-1.js |
| updateToolbar | 2152 | 9 | — | 0080-elements-1.js |
| progOn | 2172 | 1 | — | 0080-elements-1.js |
| progDigitOk | 2173 | 4 | — | 0080-elements-1.js |
| progType | 2178 | 7 | — | 0080-elements-1.js |
| progInt | 2186 | 5 | — | 0080-elements-1.js |
| progParts | 2191 | 11 | — | 0080-elements-1.js |
| progBand | 2203 | 10 | progEl | 0080-elements-1.js |
| progSave | 2213 | 1 | — | 0080-elements-1.js |
| rpnClean | 2229 | 9 | — | 0080-elements-1.js |
| rpnItem | 2239 | 8 | — | 0080-elements-1.js |
| rpnLine | 2248 | 1 | — | 0080-elements-1.js |
| rpnFill | 2250 | 6 | — | 0080-elements-1.js |
| rpnRenumber | 2257 | 7 | — | 0080-elements-1.js |
| rpnAllowed | 2264 | 1 | — | 0080-elements-1.js |
| rpnSave | 2266 | 1 | — | 0080-elements-1.js |
| rpnSnap | 2267 | 1 | — | 0080-elements-1.js |
| rpnKey | 2271 | 7 | — | 0080-elements-1.js |
| rpnArg | 2281 | 14 | — | 0080-elements-1.js |
| rpnWork | 2298 | 8 | commitUnc | 0080-elements-1.js |
| histEditing | 2308 | 1 | — | 0080-elements-1.js |
| rpnTake | 2309 | 15 | — | 0080-elements-1.js |
| rpnOp | 2324 | 25 | rpnBusy | 0080-elements-1.js |
| rpnEnter | 2349 | 11 | rpnBusy | 0080-elements-1.js |
| rpnSwap | 2360 | 11 | rpnBusy | 0080-elements-1.js |
| rpnDrop | 2371 | 6 | — | 0080-elements-1.js |
| rpnUndo | 2377 | 7 | — | 0080-elements-1.js |
| rpnShown | 2388 | 12 | — | 0080-elements-1.js |
| rpnPaint | 2401 | 29 | rpnEl | 0080-elements-1.js |
| openProgKeys | 2432 | 6 | — | 0080-elements-1.js |
| progRefresh | 2439 | 5 | progLast | 0080-elements-1.js |
| progPaint | 2444 | 37 | — | 0080-elements-1.js |
| offerUndo | 2490 | 5 | undoText | 0080-elements-1.js |
| dropUndo | 2495 | 5 | undoText | 0080-elements-1.js |
| setExpr | 2513 | 8 | — | 0080-elements-1.js |
| tgt | 2525 | 1 | — | 0080-elements-1.js |
| targetChanged | 2526 | 1 | — | 0080-elements-1.js |
| boxSelected | 2528 | 1 | — | 0080-elements-1.js |
| insert | 2529 | 32 | — | 0080-elements-1.js |
| naturalKey | 2566 | 17 | — | 0080-elements-1.js |
| naturalMove | 2585 | 11 | — | 0080-elements-1.js |
| mlOn | 2603 | 1 | — | 0080-elements-1.js |
| mlLoad | 2604 | 10 | — | 0080-elements-1.js |
| mlSetup | 2615 | 29 | — | 0080-elements-1.js |
| mlTakeFocus | 2644 | 1 | — | 0080-elements-1.js |
| mlFromField | 2647 | 12 | — | 0080-elements-1.js |
| mlChanged | 2660 | 12 | — | 0080-elements-1.js |
| mlTidy | 2675 | 5 | — | 0080-elements-1.js |
| mlWords | 2681 | 5 | — | 0080-elements-1.js |
| mlTeX | 2691 | 15 | — | 0080-elements-1.js |
| mlInsert | 2707 | 11 | — | 0080-elements-1.js |
| mlAction | 2719 | 9 | — | 0080-elements-1.js |
| action | 2728 | 89 | — | 0080-elements-1.js |
| toggleKeyboard | 2818 | 12 | kbdMinH, kbdW | 0080-elements-1.js |
| fitText | 2936 | 14 | — | 0080-elements-1.js |
| autosize | 2950 | 19 | — | 0080-elements-1.js |
| wrapScroll | 2972 | 7 | — | 0080-elements-1.js |
| wrapWidth | 2979 | 15 | — | 0080-elements-1.js |
| revealX | 2994 | 15 | — | 0080-elements-1.js |
| focusExpr | 3009 | 10 | — | 0080-elements-1.js |
| fitKeyTabs | 3027 | 19 | — | 0085-key-tabs-fit.js |
| normalizeJa | 3059 | 7 | — | 0090-elements-2.js |
| normalizeExpr | 3075 | 7 | — | 0090-elements-2.js |
| normalizeField | 3082 | 7 | — | 0090-elements-2.js |
| noteField | 3099 | 9 | — | 0090-elements-2.js |
| stepField | 3108 | 13 | — | 0090-elements-2.js |
| syncTyping | 3123 | 1 | — | 0090-elements-2.js |
| exprChanged | 3124 | 19 | livePending, previewTimer | 0090-elements-2.js |
| withoutOpenTo | 3145 | 1 | — | 0090-elements-2.js |
| updateMathView | 3149 | 29 | — | 0090-elements-2.js |
| sameAsNotation | 3179 | 8 | — | 0090-elements-2.js |
| mathMarks | 3190 | 9 | — | 0090-elements-2.js |
| naturalSource | 3202 | 8 | — | 0090-elements-2.js |
| revealAt | 3210 | 10 | — | 0090-elements-2.js |
| revealIn | 3221 | 5 | — | 0090-elements-2.js |
| inputNotes | 3259 | 84 | — | 0090-elements-2.js |
| withNotes | 3344 | 10 | — | 0090-elements-2.js |
| previewFor | 3356 | 25 | — | 0090-elements-2.js |
| previewAnswer | 3382 | 9 | — | 0090-elements-2.js |
| previewRefs | 3394 | 9 | — | 0090-elements-2.js |
| runPreview | 3403 | 29 | previewAgain, previewBusy | 0090-elements-2.js |
| displayText | 3438 | 16 | — | 0090-elements-2.js |
| shownText | 3455 | 6 | — | 0090-elements-2.js |
| displayResult | 3461 | 6 | — | 0090-elements-2.js |
| copyResultText | 3469 | 5 | — | 0090-elements-2.js |
| latexOf | 3477 | 31 | — | 0090-elements-2.js |
| unitsTeX | 3511 | 20 | — | 0090-elements-2.js |
| ungroupText | 3533 | 6 | — | 0090-elements-2.js |
| copyDisplayResult | 3539 | 4 | — | 0090-elements-2.js |
| resultText | 3543 | 4 | — | 0090-elements-2.js |
| splitMatrices | 3554 | 40 | — | 0090-elements-2.js |
| supText | 3607 | 1 | — | 0090-elements-2.js |
| topApprox | 3609 | 13 | — | 0090-elements-2.js |
| resultLines | 3623 | 7 | — | 0090-elements-2.js |
| hasUnits | 3631 | 1 | — | 0090-elements-2.js |
| noEndZeros | 3636 | 7 | — | 0090-elements-2.js |
| numberNodes | 3646 | 41 | — | 0090-elements-2.js |
| plainInto | 3688 | 13 | — | 0090-elements-2.js |
| groupText | 3707 | 14 | — | 0090-elements-2.js |
| mathWords | 3725 | 62 | mathWordsMade | 0090-elements-2.js |
| mathInto | 3789 | 8 | — | 0090-elements-2.js |
| mjLoad | 3803 | 18 | — | 0090-elements-2.js |
| mjRedraw | 3823 | 37 | mjChain | 0090-elements-2.js |
| resultLine | 3860 | 7 | — | 0090-elements-2.js |
| showResult | 3867 | 20 | — | 0090-elements-2.js |
| showReply | 3887 | 1 | — | 0090-elements-2.js |
| fitLines | 3890 | 27 | — | 0090-elements-2.js |
| mathResult | 3923 | 5 | — | 0090-elements-2.js |
| isMisplaced | 4063 | 1 | — | 0090-elements-2.js |
| ignoredNote | 4064 | 6 | — | 0090-elements-2.js |
| endsOpen | 4071 | 1 | — | 0090-elements-2.js |
| localMessage | 4072 | 13 | — | 0090-elements-2.js |
| sayable | 4093 | 1 | — | 0090-elements-2.js |
| POLE | 4094 | 1 | — | 0090-elements-2.js |
| UNDEFINED | 4095 | 1 | — | 0090-elements-2.js |
| typedCall | 4097 | 11 | — | 0090-elements-2.js |
| TOO_LARGE | 4108 | 1 | — | 0090-elements-2.js |

### Giac (2.1.0, feature/cas-giac, D-018 to D-020)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| casOn | 4121 | 1 | — | 0100-giac-1.js |
| casKind | 4122 | 15 | — | 0100-giac-1.js |
| casRuleForm | 4141 | 11 | — | 0100-giac-1.js |
| casUnsolved | 4153 | 7 | — | 0100-giac-1.js |
| casApproxOnly | 4163 | 6 | — | 0100-giac-1.js |
| casAntiOdd | 4173 | 10 | — | 0100-giac-1.js |
| casHint | 4184 | 13 | — | 0100-giac-1.js |
| casLoad | 4200 | 4 | — | 0100-giac-1.js |
| CAS_FAIL | 4204 | 9 | — | 0100-giac-1.js |
| casFailText | 4215 | 1 | — | 0100-giac-1.js |
| casPlain | 4222 | 1 | — | 0100-giac-1.js |
| casShownPlain | 4223 | 1 | — | 0100-giac-1.js |
| casPlainReply | 4228 | 6 | — | 0100-giac-1.js |
| casSame | 4236 | 5 | — | 0100-giac-1.js |
| casNum | 4257 | 6 | — | 0100-giac-1.js |
| casClose | 4265 | 5 | — | 0100-giac-1.js |
| ckVerdict | 4270 | 1 | — | 0100-giac-1.js |
| listOf | 4271 | 1 | — | 0100-giac-1.js |
| casCheck | 4272 | 107 | — | 0100-giac-1.js |
| casBoolNum | 4380 | 5 | — | 0100-giac-1.js |
| casDefinite | 4390 | 46 | — | 0100-giac-1.js |
| casPoleFail | 4442 | 28 | — | 0100-giac-1.js |
| casSidesFail | 4474 | 23 | — | 0100-giac-1.js |
| topSplit | 4498 | 9 | — | 0100-giac-1.js |
| casAngled | 4513 | 1 | — | 0100-giac-1.js |
| giacPairExact | 4519 | 12 | — | 0100-giac-1.js |
| casTry | 4531 | 130 | casUsed | 0100-giac-1.js |
| withGiac | 4666 | 19 | — | 0100-giac-1.js |
| undoneMessage | 4685 | 65 | — | 0100-giac-1.js |
| topArgs | 4751 | 10 | — | 0100-giac-1.js |
| engineForm | 4765 | 1 | — | 0100-giac-1.js |
| engineFormOutside | 4766 | 77 | — | 0100-giac-1.js |
| exactAgain | 4854 | 11 | — | 0100-giac-1.js |
| fixIntegral | 4865 | 31 | — | 0100-giac-1.js |
| QUANTITY | 4902 | 15 | — | 0100-giac-1.js |
| quantityName | 4917 | 1 | — | 0100-giac-1.js |
| dimText | 4919 | 12 | — | 0100-giac-1.js |
| mismatchNote | 4931 | 4 | — | 0100-giac-1.js |
| showUnitLine | 4936 | 25 | — | 0100-giac-1.js |
| showPreview | 4969 | 8 | livePending, liveRes | 0100-giac-1.js |
| squashExpr | 4981 | 1 | — | 0100-giac-1.js |
| sameAsTyped | 4982 | 1 | — | 0100-giac-1.js |
| showPreviewIn | 4983 | 36 | — | 0100-giac-1.js |
| inchHint | 5022 | 7 | — | 0100-giac-1.js |
| zeroPowIn | 5033 | 1 | — | 0100-giac-1.js |
| symbolNote | 5036 | 20 | — | 0100-giac-1.js |
| inchNote | 5056 | 11 | — | 0100-giac-1.js |
| cutMessage | 5068 | 6 | — | 0100-giac-1.js |
| commit | 5086 | 12 | committing, stopping | 0100-giac-1.js |
| commitWork | 5098 | 250 | busyTimer, commitWaiting, committing, histPinned, olderLeft, stopping | 0100-giac-1.js |
| keptOpts | 5363 | 1 | — | 0100-giac-1.js |
| keptStale | 5364 | 1 | — | 0100-giac-1.js |
| keptGoesOn | 5366 | 1 | — | 0100-giac-1.js |
| flashRecorded | 5370 | 7 | flashTimer | 0100-giac-1.js |
| keepLine | 5377 | 40 | kept, tapMarks | 0100-giac-1.js |
| keptFit | 5421 | 19 | — | 0100-giac-1.js |
| releaseKept | 5442 | 31 | kept | 0100-giac-1.js |
| keptCut | 5478 | 47 | — | 0100-giac-1.js |
| keptStillNewest | 5526 | 5 | — | 0100-giac-1.js |
| refreshDefined | 5549 | 8 | defCount | 0100-giac-1.js |
| saveArgs | 5559 | 16 | — | 0100-giac-1.js |
| definitionMade | 5575 | 27 | — | 0100-giac-1.js |
| setInput | 5602 | 8 | — | 0100-giac-1.js |
| hasAns | 5616 | 1 | — | 0110-giac-2.js |
| ansResolved | 5617 | 13 | — | 0110-giac-2.js |
| ansAgain | 5635 | 22 | ansLater | 0110-giac-2.js |
| announce | 5680 | 7 | — | 0110-giac-2.js |
| formBoxes | 5713 | 1 | — | 0110-giac-2.js |
| cfRow | 5715 | 1 | — | 0110-giac-2.js |
| cfCol | 5716 | 1 | — | 0110-giac-2.js |
| cfOp | 5717 | 1 | — | 0110-giac-2.js |
| cfBig | 5718 | 1 | — | 0110-giac-2.js |
| cfT | 5719 | 1 | — | 0110-giac-2.js |
| cfLbl | 5720 | 1 | — | 0110-giac-2.js |
| textWidth | 5820 | 1 | — | 0110-giac-2.js |
| cfTeX | 5822 | 1 | — | 0110-giac-2.js |
| renderTeX | 5823 | 4 | — | 0110-giac-2.js |
| scanBox | 5831 | 11 | — | 0110-giac-2.js |
| boxText | 5843 | 5 | — | 0110-giac-2.js |
| isName | 5848 | 1 | — | 0110-giac-2.js |
| asUnknown | 5851 | 5 | — | 0110-giac-2.js |
| formUnknown | 5859 | 1 | — | 0110-giac-2.js |
| formDefinedVar | 5861 | 9 | — | 0110-giac-2.js |
| formVar | 5871 | 5 | — | 0110-giac-2.js |
| formValue | 5876 | 10 | — | 0110-giac-2.js |
| eqNames | 5887 | 4 | — | 0110-giac-2.js |
| countEq | 5891 | 1 | — | 0110-giac-2.js |
| formProblems | 5893 | 36 | — | 0110-giac-2.js |
| formMissing | 5930 | 9 | — | 0110-giac-2.js |
| openForm | 5940 | 123 | editTarget | 0110-giac-2.js |
| makeFormBox | 6063 | 47 | editTarget | 0110-giac-2.js |
| parseMatrix | 6125 | 24 | — | 0110-giac-2.js |
| matrixLayout | 6149 | 50 | — | 0110-giac-2.js |
| saveMatrixCells | 6199 | 3 | — | 0110-giac-2.js |
| buildMatrixGrid | 6203 | 34 | editTarget | 0110-giac-2.js |
| cellPos | 6238 | 7 | — | 0110-giac-2.js |
| showCellPos | 6245 | 5 | — | 0110-giac-2.js |
| matrixExpr | 6250 | 26 | — | 0110-giac-2.js |
| equationsLayout | 6278 | 10 | — | 0110-giac-2.js |
| saveEqCells | 6288 | 1 | — | 0110-giac-2.js |
| buildEquations | 6289 | 34 | editTarget | 0110-giac-2.js |
| eqHint | 6323 | 2 | — | 0110-giac-2.js |
| removeEquation | 6325 | 10 | — | 0110-giac-2.js |
| eqVarNames | 6336 | 6 | — | 0110-giac-2.js |
| eqSide | 6343 | 5 | — | 0110-giac-2.js |
| solveExpr | 6348 | 13 | — | 0110-giac-2.js |
| matrixProblem | 6362 | 4 | — | 0110-giac-2.js |
| closeForm | 6366 | 11 | editTarget | 0110-giac-2.js |
| formNext | 6378 | 4 | — | 0110-giac-2.js |
| focusBox | 6385 | 8 | editTarget | 0110-giac-2.js |
| formMove | 6394 | 11 | — | 0110-giac-2.js |
| formEnter | 6408 | 17 | — | 0110-giac-2.js |
| formChanged | 6425 | 67 | — | 0110-giac-2.js |
| revealResult | 6496 | 14 | — | 0110-giac-2.js |
| formInsert | 6511 | 17 | — | 0110-giac-2.js |
| formCalculate | 6528 | 16 | editTarget | 0110-giac-2.js |
| formSnapshot | 6561 | 8 | — | 0110-giac-2.js |
| formRestore | 6569 | 8 | — | 0110-giac-2.js |
| formRemember | 6578 | 19 | — | 0110-giac-2.js |
| keepDraft | 6600 | 5 | — | 0110-giac-2.js |
| updateFormBar | 6605 | 5 | — | 0110-giac-2.js |
| formStep | 6611 | 14 | — | 0110-giac-2.js |
| formClear | 6625 | 10 | editTarget | 0110-giac-2.js |
| formMenu | 6636 | 23 | — | 0110-giac-2.js |
| matrixCells | 6660 | 10 | — | 0110-giac-2.js |
| setMatrixCells | 6670 | 12 | editTarget | 0110-giac-2.js |
| matrixEdit | 6683 | 8 | — | 0110-giac-2.js |
| pastedDecimals | 6700 | 11 | — | 0110-giac-2.js |
| pasteValue | 6713 | 6 | — | 0110-giac-2.js |
| ungroupPasted | 6721 | 10 | — | 0110-giac-2.js |
| pastedValues | 6732 | 12 | — | 0110-giac-2.js |
| pasteText | 6746 | 6 | — | 0110-giac-2.js |
| pasteChoice | 6752 | 60 | — | 0110-giac-2.js |
| pastedExpr | 6819 | 9 | — | 0110-giac-2.js |
| pasteToHistory | 6828 | 29 | — | 0110-giac-2.js |
| undoPasteToHistory | 6857 | 27 | — | 0110-giac-2.js |
| parseBlock | 6884 | 17 | — | 0110-giac-2.js |
| formPaste | 6901 | 42 | — | 0110-giac-2.js |
| splitTop | 6945 | 11 | — | 0110-giac-2.js |
| formFromExpr | 6956 | 41 | — | 0110-giac-2.js |
| markFaultyBox | 6999 | 8 | — | 0110-giac-2.js |
| hasX | 7013 | 1 | — | 0110-giac-2.js |
| hasVar | 7014 | 1 | — | 0110-giac-2.js |
| r6 | 7015 | 1 | — | 0110-giac-2.js |
| eqVars | 7016 | 4 | — | 0110-giac-2.js |
| formGraphable | 7020 | 19 | — | 0110-giac-2.js |
| resultNumbers | 7040 | 11 | — | 0110-giac-2.js |
| around | 7051 | 1 | — | 0110-giac-2.js |
| pairText | 7052 | 1 | — | 0110-giac-2.js |
| formGraph | 7053 | 83 | — | 0120-giac-3.js |
| plotMatrixRows | 7137 | 11 | — | 0120-giac-3.js |
| plotSystem | 7149 | 15 | — | 0120-giac-3.js |
| matrixRows | 7175 | 15 | — | 0120-giac-3.js |
| graphRoute | 7190 | 32 | — | 0120-giac-3.js |
| graphOf | 7222 | 23 | — | 0120-giac-3.js |
| graphLabel | 7246 | 2 | — | 0120-giac-3.js |
| plottable | 7253 | 3 | — | 0120-giac-3.js |
| updateNextBox | 7262 | 1 | — | 0120-giac-3.js |
| beforeClose | 7264 | 4 | — | 0120-giac-3.js |
| selectBox | 7270 | 17 | — | 0120-giac-3.js |
| firstPart | 7289 | 5 | — | 0120-giac-3.js |
| referenceParts | 7307 | 1 | — | 0120-giac-3.js |
| referenceText | 7308 | 1 | — | 0120-giac-3.js |
| replaceRefs | 7309 | 1 | — | 0120-giac-3.js |
| lineRefs | 7311 | 1 | — | 0120-giac-3.js |
| expandLineRefs | 7312 | 20 | — | 0120-giac-3.js |
| expandHistRefs | 7334 | 16 | — | 0120-giac-3.js |
| rowValue | 7355 | 7 | — | 0120-giac-3.js |
| insertText | 7365 | 7 | — | 0120-giac-3.js |
| wrapValue | 7372 | 12 | — | 0120-giac-3.js |
| shownRoundNote | 7386 | 7 | — | 0120-giac-3.js |
| roundHowText | 7394 | 5 | — | 0120-giac-3.js |
| legacyInsertText | 7400 | 20 | — | 0120-giac-3.js |
| approxDecimal | 7425 | 4 | — | 0120-giac-3.js |
| halfUlp | 7430 | 5 | — | 0120-giac-3.js |
| keptValue | 7442 | 7 | — | 0120-giac-3.js |
| applyUnc | 7451 | 10 | — | 0120-giac-3.js |
| settlePM | 7465 | 1 | — | 0120-giac-3.js |
| settleUnc | 7470 | 21 | — | 0120-giac-3.js |
| pmRight | 7509 | 1 | — | 0120-giac-3.js |
| NUM_APPROXED | 7510 | 1 | — | 0120-giac-3.js |
| lossKind | 7511 | 14 | — | 0120-giac-3.js |
| decNoEndZeros | 7526 | 1 | — | 0120-giac-3.js |
| lossFound | 7529 | 17 | — | 0120-giac-3.js |
| settleLoss | 7548 | 31 | — | 0120-giac-3.js |
| lossPreview | 7581 | 6 | — | 0120-giac-3.js |
| decParts | 7589 | 6 | — | 0120-giac-3.js |
| sigDigits | 7596 | 1 | — | 0120-giac-3.js |
| roundSig | 7598 | 12 | — | 0120-giac-3.js |
| decAgree | 7611 | 7 | — | 0120-giac-3.js |
| curPrecision | 7619 | 1 | — | 0120-giac-3.js |
| ansPrecision | 7623 | 1 | — | 0120-giac-3.js |
| ansBack | 7639 | 10 | ansLater | 0120-giac-3.js |
| bigGet | 7658 | 1 | — | 0120-giac-3.js |
| forgetWorked | 7661 | 1 | — | 0120-giac-3.js |
| bigTried | 7662 | 1 | — | 0120-giac-3.js |
| hpGet | 7663 | 1 | — | 0120-giac-3.js |
| selUnc | 7667 | 5 | — | 0120-giac-3.js |
| lineUsable | 7673 | 1 | — | 0120-giac-3.js |
| bigDecimal | 7675 | 3 | — | 0120-giac-3.js |
| shownDecimal | 7679 | 5 | — | 0120-giac-3.js |
| refApprox | 7685 | 10 | — | 0120-giac-3.js |
| refineRefs | 7699 | 30 | — | 0120-giac-3.js |
| lineAgain | 7734 | 1 | — | 0120-giac-3.js |
| bigExact | 7735 | 29 | — | 0120-giac-3.js |
| endsWithValue | 7777 | 11 | — | 0120-giac-3.js |
| startsWithValue | 7789 | 6 | — | 0120-giac-3.js |
| isFunctionName | 7795 | 4 | — | 0120-giac-3.js |
| insertResult | 7800 | 36 | tapRef | 0120-giac-3.js |
| addTapMark | 7838 | 9 | — | 0120-giac-3.js |
| dropTapMark | 7847 | 1 | tapMarks | 0120-giac-3.js |
| pruneTapMarks | 7849 | 6 | tapMarks | 0120-giac-3.js |
| tapMarkOf | 7855 | 1 | — | 0120-giac-3.js |
| paintTapMark | 7856 | 8 | — | 0120-giac-3.js |
| paintTapMarks | 7864 | 1 | — | 0120-giac-3.js |
| renderHistory | 7872 | 39 | histPinned, olderLeft | 0120-giac-3.js |
| drawOlderLater | 7911 | 4 | — | 0120-giac-3.js |
| drawOlder | 7915 | 14 | olderLeft | 0120-giac-3.js |
| drawAllOlder | 7930 | 1 | — | 0120-giac-3.js |
| prettyExpr | 7934 | 12 | — | 0120-giac-3.js |
| historyItem | 7947 | 61 | — | 0120-giac-3.js |
| fitResultBox | 8010 | 21 | — | 0120-giac-3.js |
| fitMatrices | 8036 | 16 | — | 0120-giac-3.js |
| oneItems | 8058 | 1 | — | 0120-giac-3.js |
| oneLinesOff | 8059 | 1 | — | 0120-giac-3.js |
| oneLineMay | 8060 | 11 | — | 0120-giac-3.js |
| oneLines | 8071 | 14 | — | 0120-giac-3.js |
| edgeFade | 8087 | 6 | — | 0120-giac-3.js |
| fadeSel | 8097 | 1 | — | 0120-giac-3.js |
| fadesIn | 8098 | 6 | — | 0120-giac-3.js |
| dropStrayClick | 8111 | 9 | — | 0120-giac-3.js |
| bindLongPress | 8120 | 22 | — | 0120-giac-3.js |
| placeNumbers | 8146 | 45 | numQ | 0120-giac-3.js |
| lineFsMax | 8197 | 1 | — | 0120-giac-3.js |
| lineFsApply | 8198 | 8 | — | 0120-giac-3.js |
| lineSizeSheet | 8206 | 34 | sheetResolve | 0120-giac-3.js |
| historyMenu | 8240 | 89 | — | 0120-giac-3.js |
| functionOfX | 8332 | 8 | — | 0120-giac-3.js |
| outerParens | 8341 | 9 | — | 0120-giac-3.js |

### next steps and details (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| nextSteps | 8360 | 57 | — | 0130-next-steps-and-details-1.js |
| moneyOf | 8419 | 7 | — | 0130-next-steps-and-details-1.js |
| toolWith | 8429 | 9 | — | 0130-next-steps-and-details-1.js |
| convertWith | 8439 | 13 | — | 0130-next-steps-and-details-1.js |
| runStep | 8452 | 4 | — | 0130-next-steps-and-details-1.js |
| runStepOnly | 8456 | 11 | — | 0130-next-steps-and-details-1.js |
| keepWithOpts | 8468 | 9 | — | 0130-next-steps-and-details-1.js |
| refreshSteps | 8480 | 3 | — | 0130-next-steps-and-details-1.js |
| refreshStepsNow | 8483 | 13 | — | 0130-next-steps-and-details-1.js |
| vtDec | 8503 | 6 | — | 0130-next-steps-and-details-1.js |
| vtScale | 8509 | 1 | — | 0130-next-steps-and-details-1.js |
| vtText | 8510 | 6 | — | 0130-next-steps-and-details-1.js |
| vtXs | 8517 | 25 | — | 0130-next-steps-and-details-1.js |
| vtValue | 8544 | 20 | — | 0130-next-steps-and-details-1.js |
| openValueTable | 8564 | 104 | — | 0130-next-steps-and-details-1.js |
| detailRows | 8677 | 40 | — | 0130-next-steps-and-details-1.js |
| openWhole | 8724 | 189 | wvCancel | 0130-next-steps-and-details-1.js |
| openDetails | 8913 | 64 | sheetResolve | 0130-next-steps-and-details-1.js |
| detailGraph | 8978 | 31 | — | 0130-next-steps-and-details-1.js |
| unitRows | 9010 | 20 | — | 0130-next-steps-and-details-1.js |
| rowActions | 9030 | 7 | — | 0130-next-steps-and-details-1.js |
| stepSplit | 10142 | 12 | — | 0140-next-steps-and-details-2.js |
| stepRaw | 10154 | 22 | — | 0140-next-steps-and-details-2.js |
| stepFits | 10177 | 2 | — | 0140-next-steps-and-details-2.js |
| factoredAnswer | 10180 | 1 | — | 0140-next-steps-and-details-2.js |
| stepJob | 10184 | 16 | — | 0140-next-steps-and-details-2.js |
| STEP_OPTS | 10201 | 1 | — | 0140-next-steps-and-details-2.js |
| stepKeepOpts | 10205 | 1 | — | 0140-next-steps-and-details-2.js |
| stepNum | 10206 | 12 | — | 0140-next-steps-and-details-2.js |
| stepValues | 10218 | 9 | — | 0140-next-steps-and-details-2.js |
| stepCheck | 10229 | 60 | — | 0140-next-steps-and-details-2.js |
| stepCheck2 | 10291 | 37 | — | 0140-next-steps-and-details-2.js |
| openSteps | 10330 | 117 | histPinned, sheetResolve | 0140-next-steps-and-details-2.js |
| historyChanged | 10448 | 7 | — | 0140-next-steps-and-details-2.js |

### a line of the history edited in place (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| showFromBand | 10490 | 7 | fromBand | 0150-a-line-of-the.js |
| hideFromBand | 10497 | 1 | fromBand | 0150-a-line-of-the.js |
| editFromBand | 10498 | 8 | — | 0150-a-line-of-the.js |
| ANGLE_NAME | 10511 | 1 | — | 0150-a-line-of-the.js |
| lineOpts | 10512 | 1 | — | 0150-a-line-of-the.js |
| angleNote | 10513 | 6 | — | 0150-a-line-of-the.js |
| startHistEdit | 10519 | 26 | histEdit | 0150-a-line-of-the.js |
| markEditing | 10545 | 1 | — | 0150-a-line-of-the.js |
| syncLiveRow | 10553 | 59 | — | 0150-a-line-of-the.js |
| liveCell | 10619 | 41 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| fromCell | 10661 | 7 | — | 0150-a-line-of-the.js |
| caretX | 10670 | 1 | — | 0150-a-line-of-the.js |
| liveCaret | 10679 | 9 | — | 0150-a-line-of-the.js |
| liveCellOff | 10688 | 7 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| cellSpot | 10698 | 14 | — | 0150-a-line-of-the.js |
| revealCaret | 10712 | 16 | histPinned | 0150-a-line-of-the.js |
| queueLive | 10728 | 1 | liveQ | 0150-a-line-of-the.js |
| endHistEdit | 10733 | 11 | histEdit | 0150-a-line-of-the.js |
| defName | 10745 | 1 | — | 0150-a-line-of-the.js |
| escRe | 10746 | 1 | — | 0150-a-line-of-the.js |
| usesName | 10747 | 1 | — | 0150-a-line-of-the.js |
| ansUses | 10749 | 1 | — | 0150-a-line-of-the.js |
| keptUses | 10752 | 1 | — | 0150-a-line-of-the.js |
| askUsesOf | 10759 | 8 | — | 0150-a-line-of-the.js |
| mayHide | 10771 | 1 | — | 0150-a-line-of-the.js |
| fillUses | 10772 | 1 | — | 0150-a-line-of-the.js |
| usesNow | 10774 | 6 | — | 0150-a-line-of-the.js |
| refsAt | 10783 | 1 | — | 0150-a-line-of-the.js |
| ansGone | 10786 | 10 | — | 0150-a-line-of-the.js |
| ansIdx | 10797 | 1 | — | 0150-a-line-of-the.js |
| withAns | 10798 | 13 | — | 0150-a-line-of-the.js |
| editRefs | 10815 | 11 | — | 0150-a-line-of-the.js |
| memValue | 10830 | 7 | — | 0150-a-line-of-the.js |
| snapEntry | 10844 | 1 | — | 0150-a-line-of-the.js |
| putEntry | 10845 | 1 | — | 0150-a-line-of-the.js |
| recalcLine | 10847 | 42 | — | 0150-a-line-of-the.js |
| hasHistoryRoom | 10894 | 14 | — | 0150-a-line-of-the.js |
| editDependents | 10912 | 8 | — | 0150-a-line-of-the.js |
| dependentsOf | 10920 | 18 | — | 0150-a-line-of-the.js |
| isAnsNow | 10941 | 1 | — | 0150-a-line-of-the.js |
| engineAsHistory | 10942 | 11 | — | 0150-a-line-of-the.js |
| redrawEntries | 10953 | 9 | — | 0150-a-line-of-the.js |
| revealHistLine | 10966 | 33 | histPinned, histReveal | 0150-a-line-of-the.js |
| flashLines | 11000 | 11 | — | 0150-a-line-of-the.js |
| applyHistEdit | 11014 | 153 | histEdit | 0150-a-line-of-the.js |
| tapButton | 11168 | 6 | — | 0150-a-line-of-the.js |
| sheet | 11177 | 18 | sheetResolve | 0150-a-line-of-the.js |
| closeSheet | 11195 | 9 | sheetResolve | 0150-a-line-of-the.js |
| confirmSheet | 11204 | 3 | — | 0150-a-line-of-the.js |
| MOVED | 11225 | 6 | — | 0150-a-line-of-the.js |
| buildDrawer | 11231 | 21 | — | 0150-a-line-of-the.js |
| openDrawer | 11252 | 6 | — | 0150-a-line-of-the.js |
| closeDrawer | 11258 | 8 | — | 0150-a-line-of-the.js |
| historyActions | 11268 | 12 | — | 0150-a-line-of-the.js |
| menuAction | 11283 | 24 | — | 0150-a-line-of-the.js |
| emptyHistoryToast | 11315 | 5 | — | 0150-a-line-of-the.js |
| clearAllHistory | 11320 | 38 | clearUndo, histNo | 0150-a-line-of-the.js |
| remapRefsOutside | 11359 | 15 | undoText | 0150-a-line-of-the.js |
| layers | 11387 | 17 | — | 0150-a-line-of-the.js |
| panel | 11406 | 39 | — | 0150-a-line-of-the.js |
| pinAnswer | 11451 | 64 | — | 0150-a-line-of-the.js |
| fitTitle | 11518 | 7 | — | 0150-a-line-of-the.js |
| closePanel | 11526 | 13 | — | 0150-a-line-of-the.js |

### examples

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| takeNextOpts | 11547 | 1 | nextOpts | 0160-examples.js |
| STARTERS | 11552 | 14 | — | 0160-examples.js |
| runStarter | 11566 | 6 | nextOpts | 0160-examples.js |
| useExample | 11716 | 5 | — | 0160-examples.js |
| openExamples | 11721 | 31 | — | 0160-examples.js |

### catalogs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| loadCatalog | 11755 | 29 | — | 0170-catalogs.js |
| addRegionCurrency | 11790 | 7 | — | 0170-catalogs.js |
| catName | 11834 | 1 | — | 0170-catalogs.js |
| openCatalog | 11953 | 73 | — | 0170-catalogs.js |
| catalogRow | 12026 | 31 | — | 0170-catalogs.js |
| functionTemplate | 12059 | 11 | — | 0170-catalogs.js |
| useItem | 12070 | 5 | — | 0170-catalogs.js |
| unitText | 12112 | 5 | — | 0170-catalogs.js |
| loadSugData | 12117 | 7 | sugLoading | 0170-catalogs.js |
| buildSugData | 12124 | 26 | sugData | 0170-catalogs.js |
| sugContext | 12152 | 16 | — | 0170-catalogs.js |
| lookupUnit | 12168 | 15 | — | 0170-catalogs.js |
| unitsIn | 12185 | 14 | — | 0170-catalogs.js |
| unitNote | 12199 | 1 | — | 0170-catalogs.js |
| conversionChips | 12201 | 13 | — | 0170-catalogs.js |
| nameChips | 12216 | 40 | — | 0170-catalogs.js |
| unitCategory | 12257 | 4 | — | 0170-catalogs.js |
| showSuggest | 12261 | 11 | — | 0170-catalogs.js |
| applySuggest | 12273 | 16 | — | 0170-catalogs.js |
| ARG_WORDS | 12294 | 40 | — | 0170-catalogs.js |
| ARG_FUNCS | 12336 | 62 | — | 0170-catalogs.js |
| argContext | 12403 | 18 | — | 0170-catalogs.js |
| updateArgHint | 12421 | 32 | ahHidden, ahOpen | 0170-catalogs.js |
| updateSuggest | 12457 | 12 | — | 0170-catalogs.js |

### plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| kindName | 12485 | 1 | — | 0180-plot.js |
| topParts | 12487 | 12 | — | 0180-plot.js |
| topEquals | 12500 | 9 | — | 0180-plot.js |
| lineItems | 12512 | 28 | — | 0180-plot.js |
| equal2dKey | 12544 | 1 | — | 0180-plot.js |
| equal2dFor | 12545 | 9 | — | 0180-plot.js |
| plotItems | 12554 | 7 | — | 0180-plot.js |
| itemDefines | 12564 | 1 | — | 0180-plot.js |
| boxKind | 12578 | 1 | — | 0180-plot.js |
| tRange | 12580 | 1 | — | 0180-plot.js |
| sampleCurve | 12582 | 27 | — | 0180-plot.js |
| marchCells | 12611 | 48 | — | 0180-plot.js |
| gridAxis | 12659 | 1 | — | 0180-plot.js |
| computeImplicit | 12661 | 50 | — | 0180-plot.js |
| implicitWindow | 12712 | 8 | — | 0180-plot.js |
| shownExpr | 12723 | 1 | — | 0180-plot.js |
| setItems | 12724 | 28 | — | 0180-plot.js |

### sliders (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| slIsLetter | 12764 | 1 | — | 0190-sliders.js |
| sliderLetters | 12766 | 13 | — | 0190-sliders.js |
| withSliders | 12780 | 4 | — | 0190-sliders.js |
| sliderOf | 12787 | 9 | — | 0190-sliders.js |
| sliderSet | 12796 | 5 | — | 0190-sliders.js |
| sliderNum | 12802 | 5 | — | 0190-sliders.js |
| sliderValues | 12807 | 5 | — | 0190-sliders.js |
| sliderShown | 12812 | 1 | — | 0190-sliders.js |
| sliderBox | 12815 | 125 | sheetResolve | 0190-sliders.js |
| sliderRedraw2d | 12941 | 22 | — | 0190-sliders.js |
| sliderGif | 12965 | 39 | — | 0190-sliders.js |
| frameWithBand | 13005 | 12 | — | 0190-sliders.js |
| closedCurve | 13019 | 6 | — | 0190-sliders.js |
| selfCrossings | 13031 | 35 | — | 0190-sliders.js |
| crossesItself | 13066 | 38 | — | 0190-sliders.js |
| overlapShare | 13107 | 36 | — | 0190-sliders.js |
| curvesBoxOf | 13143 | 1 | — | 0190-sliders.js |
| curveValue | 13144 | 14 | — | 0190-sliders.js |
| curveToolsChanged | 13158 | 23 | — | 0190-sliders.js |
| computeCurves | 13181 | 9 | — | 0190-sliders.js |
| curvesBox | 13191 | 8 | — | 0190-sliders.js |
| drawCurves | 13199 | 19 | — | 0190-sliders.js |
| nearestCurvePoint | 13219 | 10 | — | 0190-sliders.js |
| openPlot | 13229 | 197 | — | 0190-sliders.js |
| openPlotWith | 13434 | 30 | — | 0190-sliders.js |
| askEngine | 13470 | 4 | — | 0190-sliders.js |
| numValue | 13478 | 4 | — | 0190-sliders.js |
| exactText | 13483 | 4 | — | 0190-sliders.js |
| applyPending | 13488 | 45 | — | 0190-sliders.js |
| compute | 13533 | 92 | — | 0190-sliders.js |
| autoView | 13625 | 50 | — | 0190-sliders.js |
| ctlRoom | 13676 | 4 | — | 0190-sliders.js |
| withoutRoom | 13681 | 5 | — | 0190-sliders.js |
| gifRoom | 13687 | 5 | — | 0190-sliders.js |
| niceStep | 13692 | 6 | — | 0190-sliders.js |
| engineNum | 13699 | 3 | — | 0190-sliders.js |
| fmt | 13703 | 7 | — | 0190-sliders.js |
| gridValues | 13712 | 8 | — | 0190-sliders.js |
| viewOk | 13721 | 4 | — | 0190-sliders.js |
| draw | 13725 | 108 | — | 0190-sliders.js |
| drawAreaEdges | 13836 | 27 | — | 0190-sliders.js |
| shortValue | 13865 | 10 | — | 0190-sliders.js |
| zoom | 13875 | 11 | — | 0190-sliders.js |
| setupPlotGestures | 13906 | 134 | — | 0190-sliders.js |
| showPoint | 14040 | 22 | — | 0190-sliders.js |

### calculus in the 2D graph

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildCalc2d | 14066 | 45 | — | 0200-calculus-in-the-2d.js |
| measRound | 14115 | 1 | — | 0200-calculus-in-the-2d.js |
| measShow | 14116 | 4 | — | 0200-calculus-in-the-2d.js |
| measAnswer | 14121 | 13 | — | 0200-calculus-in-the-2d.js |
| measBegin | 14137 | 4 | — | 0200-calculus-in-the-2d.js |
| measSeen | 14141 | 1 | — | 0200-calculus-in-the-2d.js |
| buildMeasure2d | 14142 | 14 | — | 0200-calculus-in-the-2d.js |
| measTap | 14157 | 27 | — | 0200-calculus-in-the-2d.js |
| calcFunctionsChanged | 14184 | 6 | — | 0200-calculus-in-the-2d.js |
| drawTangent | 14194 | 17 | — | 0200-calculus-in-the-2d.js |
| markFeatures | 14215 | 42 | — | 0200-calculus-in-the-2d.js |

### integrals for lengths, areas, volumes and surfaces (exact or numeric)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| iOpts | 14267 | 1 | — | 0210-integrals-for-lengths-areas.js |
| sampleOpts | 14271 | 1 | — | 0210-integrals-for-lengths-areas.js |
| fullTurn | 14272 | 1 | — | 0210-integrals-for-lengths-areas.js |
| subXY | 14274 | 6 | — | 0210-integrals-for-lengths-areas.js |
| absBars | 14283 | 10 | — | 0210-integrals-for-lengths-areas.js |
| recipSqrt | 14294 | 10 | — | 0210-integrals-for-lengths-areas.js |
| symText | 14305 | 6 | — | 0210-integrals-for-lengths-areas.js |
| exactIntegral | 14316 | 22 | — | 0210-integrals-for-lengths-areas.js |
| sumVector | 14340 | 8 | — | 0210-integrals-for-lengths-areas.js |
| tsIntegral | 14353 | 19 | — | 0210-integrals-for-lengths-areas.js |
| tsResult | 14374 | 7 | — | 0210-integrals-for-lengths-areas.js |
| trustedDigits | 14381 | 1 | — | 0210-integrals-for-lengths-areas.js |
| gkParts | 14388 | 13 | — | 0210-integrals-for-lengths-areas.js |
| tsAnnulus | 14407 | 18 | — | 0210-integrals-for-lengths-areas.js |
| tsDisk | 14425 | 1 | — | 0210-integrals-for-lengths-areas.js |
| roundIntegrand | 14427 | 11 | — | 0210-integrals-for-lengths-areas.js |
| simpsonRect | 14440 | 27 | — | 0210-integrals-for-lengths-areas.js |
| fmtV | 14467 | 1 | — | 0210-integrals-for-lengths-areas.js |
| bestValue | 14469 | 4 | — | 0210-integrals-for-lengths-areas.js |
| sumValues | 14474 | 13 | — | 0210-integrals-for-lengths-areas.js |
| shownValue | 14487 | 1 | — | 0210-integrals-for-lengths-areas.js |
| valueShown | 14495 | 1 | — | 0210-integrals-for-lengths-areas.js |
| exactForm | 14497 | 6 | — | 0210-integrals-for-lengths-areas.js |

### only where the functions have real values (1.9.3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| simpleIn | 14516 | 22 | — | 0220-only-where-the-functions.js |
| realSamples | 14539 | 5 | — | 0220-only-where-the-functions.js |
| nonRealAt | 14545 | 5 | — | 0220-only-where-the-functions.js |
| realEdge | 14552 | 16 | — | 0220-only-where-the-functions.js |
| realIntervals | 14571 | 25 | — | 0220-only-where-the-functions.js |
| intersectParts | 14597 | 8 | — | 0220-only-where-the-functions.js |
| realParts | 14609 | 12 | — | 0220-only-where-the-functions.js |
| rangeNums | 14622 | 6 | — | 0220-only-where-the-functions.js |
| partsText | 14629 | 1 | — | 0220-only-where-the-functions.js |
| realNote | 14630 | 2 | — | 0220-only-where-the-functions.js |
| noRealText | 14632 | 1 | — | 0220-only-where-the-functions.js |
| infiniteText | 14633 | 1 | — | 0220-only-where-the-functions.js |
| symInfo | 14639 | 14 | — | 0220-only-where-the-functions.js |
| curveLength | 14656 | 24 | — | 0220-only-where-the-functions.js |
| computeLength | 14683 | 62 | — | 0220-only-where-the-functions.js |

### area (2D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildArea2d | 14751 | 56 | — | 0230-area.js |
| syncAreaBox | 14808 | 8 | — | 0230-area.js |
| setAreaOpen | 14818 | 11 | — | 0230-area.js |
| revToggled | 14831 | 11 | — | 0230-area.js |
| revFailed | 14850 | 6 | — | 0230-area.js |
| revLit | 14856 | 1 | — | 0230-area.js |
| revTo3d | 14857 | 25 | — | 0230-area.js |
| revHint | 14884 | 13 | — | 0230-area.js |
| revReady | 14899 | 7 | — | 0230-area.js |
| buildShapes | 14910 | 27 | — | 0230-area.js |
| buildShapes2d | 14937 | 1 | — | 0230-area.js |
| drawShape2d | 14940 | 10 | — | 0230-area.js |
| areaFunctionsChanged | 14951 | 19 | — | 0230-area.js |
| areaG | 14970 | 1 | — | 0230-area.js |
| areaTyped | 14974 | 1 | — | 0230-area.js |
| areaPairChanged | 14975 | 64 | — | 0230-area.js |
| areaEdgeMoved | 15042 | 16 | — | 0230-area.js |
| findCrossings | 15060 | 32 | — | 0230-area.js |
| niceNumber | 15094 | 14 | — | 0230-area.js |
| short | 15108 | 1 | — | 0230-area.js |
| numberPart | 15110 | 4 | — | 0230-area.js |
| splitRoots | 15115 | 8 | — | 0230-area.js |
| computeArea | 15126 | 10 | — | 0230-area.js |
| areaKey | 15137 | 4 | — | 0230-area.js |
| showAreaMode | 15141 | 7 | — | 0230-area.js |
| setAreaMode | 15148 | 11 | — | 0230-area.js |
| revealArea | 15160 | 9 | — | 0230-area.js |
| computeAreaOnly | 15170 | 72 | — | 0230-area.js |
| numberPartVec | 15242 | 1 | — | 0230-area.js |
| seriesY | 15245 | 11 | — | 0230-area.js |
| drawArea | 15256 | 88 | — | 0230-area.js |
| fmtK | 15345 | 5 | — | 0230-area.js |
| revState | 15351 | 4 | — | 0230-area.js |
| revUndoable | 15355 | 12 | — | 0230-area.js |
| revRestore | 15367 | 7 | — | 0230-area.js |
| revOpen | 15375 | 1 | — | 0230-area.js |

### solids of revolution (2D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| revParen | 15394 | 1 | — | 0240-solids-of-revolution.js |
| revMinus | 15395 | 1 | — | 0240-solids-of-revolution.js |
| revPretty | 15397 | 1 | — | 0240-solids-of-revolution.js |
| revArc | 15402 | 9 | — | 0240-solids-of-revolution.js |
| revAt | 15412 | 1 | — | 0240-solids-of-revolution.js |
| revSolve | 15415 | 9 | — | 0240-solids-of-revolution.js |
| revCuts | 15428 | 33 | — | 0240-solids-of-revolution.js |
| revSamplesOf | 15462 | 6 | — | 0240-solids-of-revolution.js |
| revPieces | 15469 | 5 | — | 0240-solids-of-revolution.js |
| revIntegral | 15477 | 19 | — | 0240-solids-of-revolution.js |
| revConst | 15497 | 5 | — | 0240-solids-of-revolution.js |
| revSolid | 15507 | 3 | — | 0240-solids-of-revolution.js |
| revWashers | 15511 | 54 | — | 0240-solids-of-revolution.js |
| pieceCuts | 15566 | 1 | — | 0240-solids-of-revolution.js |
| revShells | 15568 | 137 | — | 0240-solids-of-revolution.js |
| revSymmetric | 15706 | 13 | — | 0240-solids-of-revolution.js |
| computeSections | 15733 | 77 | — | 0240-solids-of-revolution.js |
| buildRevolution | 15813 | 141 | — | 0240-solids-of-revolution.js |
| revPappus | 15957 | 30 | — | 0240-solids-of-revolution.js |
| revRow | 15989 | 11 | — | 0240-solids-of-revolution.js |
| revShow | 16002 | 4 | — | 0240-solids-of-revolution.js |
| revCurves | 16018 | 1 | — | 0240-solids-of-revolution.js |
| canTurn | 16019 | 1 | — | 0240-solids-of-revolution.js |
| noFnReason | 16021 | 11 | — | 0240-solids-of-revolution.js |
| syncCurveMode | 16033 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidExprs | 16046 | 6 | — | 0240-solids-of-revolution.js |
| radValue | 16053 | 4 | — | 0240-solids-of-revolution.js |
| radText | 16057 | 5 | — | 0240-solids-of-revolution.js |
| curveSolidShape | 16068 | 204 | — | 0240-solids-of-revolution.js |
| curveEnd | 16274 | 16 | — | 0240-solids-of-revolution.js |
| computeCurveSolid | 16291 | 163 | iRad | 0240-solids-of-revolution.js |
| curveSurfRows | 16457 | 18 | — | 0240-solids-of-revolution.js |
| noSurfText | 16475 | 1 | — | 0240-solids-of-revolution.js |
| halfAngleSpeed | 16478 | 22 | — | 0240-solids-of-revolution.js |
| halfAnglePieces | 16502 | 18 | — | 0240-solids-of-revolution.js |
| curveSpeed | 16522 | 5 | — | 0240-solids-of-revolution.js |
| drawCurveSolid | 16529 | 23 | — | 0240-solids-of-revolution.js |
| curveSolid3d | 16554 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidModel | 16567 | 64 | — | 0240-solids-of-revolution.js |
| computeRevolution | 16633 | 112 | — | 0240-solids-of-revolution.js |
| drawRevAxis | 16747 | 28 | — | 0240-solids-of-revolution.js |

### partial derivatives (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| partialOf | 16782 | 13 | — | 0250-partial-derivatives.js |
| buildPartial3d | 16795 | 30 | — | 0250-partial-derivatives.js |
| partialSurfacesChanged | 16825 | 8 | — | 0250-partial-derivatives.js |

### volume (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SHAPES3D | 16847 | 1 | — | 0260-volume.js |
| shapeTo3d | 16849 | 7 | — | 0260-volume.js |
| buildVolume3d | 16856 | 143 | — | 0260-volume.js |
| volumeAuto | 17001 | 10 | — | 0260-volume.js |
| volumeAndSurface | 17013 | 6 | — | 0260-volume.js |
| drawSphere | 17021 | 25 | — | 0260-volume.js |
| clearVolume | 17047 | 8 | — | 0260-volume.js |
| setVolumeShade | 17057 | 15 | — | 0260-volume.js |
| solidNow | 17080 | 7 | — | 0260-volume.js |
| showSolidValues | 17087 | 17 | — | 0260-volume.js |
| solidRefresh | 17105 | 4 | — | 0260-volume.js |
| closeVolumeBox | 17110 | 6 | — | 0260-volume.js |
| volumeSurfacesChanged | 17117 | 30 | — | 0260-volume.js |
| volumeSetup | 17148 | 10 | — | 0260-volume.js |
| realRegion | 17168 | 9 | — | 0260-volume.js |
| findRealRegion | 17177 | 58 | — | 0260-volume.js |
| signChanges | 17236 | 9 | — | 0260-volume.js |
| polar | 17245 | 1 | — | 0260-volume.js |
| regionExpr | 17248 | 6 | — | 0260-volume.js |
| regionNumeric | 17256 | 10 | — | 0260-volume.js |
| regionDigits | 17267 | 1 | — | 0260-volume.js |
| regionExact | 17273 | 1 | — | 0260-volume.js |
| regionIntegral | 17276 | 9 | — | 0260-volume.js |
| aboutValue | 17286 | 1 | — | 0260-volume.js |
| computeVolume | 17289 | 32 | — | 0260-volume.js |
| encOffer | 17324 | 9 | — | 0260-volume.js |
| computeSurface | 17335 | 64 | — | 0260-volume.js |
| encD | 17422 | 1 | — | 0260-volume.js |
| encGrid | 17424 | 5 | — | 0260-volume.js |
| encParts | 17430 | 22 | — | 0260-volume.js |
| encEdge | 17454 | 14 | — | 0260-volume.js |
| nearSimples | 17469 | 12 | — | 0260-volume.js |
| nearSimple | 17481 | 1 | — | 0260-volume.js |
| shiftSq | 17483 | 1 | — | 0260-volume.js |
| encValues | 17485 | 1 | — | 0260-volume.js |
| encRound | 17487 | 39 | — | 0260-volume.js |
| encRect | 17528 | 33 | — | 0260-volume.js |
| encSum | 17563 | 28 | — | 0260-volume.js |
| encNumeric | 17593 | 6 | — | 0260-volume.js |
| encText | 17600 | 12 | — | 0260-volume.js |
| encExpr | 17614 | 13 | — | 0260-volume.js |
| encIntegral | 17629 | 20 | — | 0260-volume.js |
| encRegion | 17652 | 34 | — | 0260-volume.js |
| computeEnclosed | 17687 | 73 | — | 0260-volume.js |

### regions given by formulas (3D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| AND_WORD | 17777 | 1 | — | 0270-regions-given-by-formulas.js |
| CUS_DEF | 17778 | 2 | — | 0270-regions-given-by-formulas.js |
| parseIneqs | 17792 | 16 | — | 0270-regions-given-by-formulas.js |
| cusP | 17809 | 1 | — | 0270-regions-given-by-formulas.js |
| customRegion | 17811 | 97 | — | 0270-regions-given-by-formulas.js |
| ineqPieces | 17910 | 69 | — | 0270-regions-given-by-formulas.js |
| tsGrid | 17982 | 17 | — | 0270-regions-given-by-formulas.js |
| TS_T | 17999 | 1 | — | 0270-regions-given-by-formulas.js |
| TS_W | 17999 | 1 | — | 0270-regions-given-by-formulas.js |
| pieceExpr | 18001 | 7 | — | 0270-regions-given-by-formulas.js |
| pieceGrid | 18008 | 14 | — | 0270-regions-given-by-formulas.js |
| pieceText | 18023 | 7 | — | 0270-regions-given-by-formulas.js |
| cusBest | 18031 | 4 | — | 0270-regions-given-by-formulas.js |
| cusIntegral | 18037 | 32 | — | 0270-regions-given-by-formulas.js |
| cusGridIntegral | 18071 | 9 | — | 0270-regions-given-by-formulas.js |
| cusShade | 18081 | 11 | — | 0270-regions-given-by-formulas.js |
| computeCustom | 18093 | 80 | — | 0270-regions-given-by-formulas.js |
| encFits | 18177 | 1 | — | 0270-regions-given-by-formulas.js |
| plotExprs | 18183 | 17 | — | 0270-regions-given-by-formulas.js |
| plotNote | 18201 | 12 | — | 0270-regions-given-by-formulas.js |

### samples for the graphs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| sampleExprs | 18274 | 1 | — | 0280-samples-for-the-graphs.js |
| thumbContext | 18276 | 8 | — | 0280-samples-for-the-graphs.js |
| thumbCurve | 18285 | 25 | — | 0280-samples-for-the-graphs.js |
| thumb2d | 18310 | 29 | — | 0280-samples-for-the-graphs.js |
| thumb3d | 18341 | 65 | — | 0280-samples-for-the-graphs.js |
| buildSamples | 18407 | 17 | — | 0280-samples-for-the-graphs.js |
| seeGraphFrom | 18427 | 13 | — | 0280-samples-for-the-graphs.js |
| drawSample2d | 18440 | 4 | — | 0280-samples-for-the-graphs.js |
| lnum | 18451 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonDot | 18452 | 6 | — | 0280-samples-for-the-graphs.js |
| fact | 18458 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonKey | 18508 | 1 | — | 0280-samples-for-the-graphs.js |
| drawLesson2d | 18509 | 5 | — | 0280-samples-for-the-graphs.js |
| lessonUpdate | 18515 | 23 | — | 0280-samples-for-the-graphs.js |
| lessonKeep | 18539 | 9 | — | 0280-samples-for-the-graphs.js |
| drawSample3d | 18548 | 18 | — | 0280-samples-for-the-graphs.js |

### 3D plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| VIEWS3D | 18579 | 6 | — | 0290-3d-plot-1.js |
| resetView3d | 18586 | 1 | — | 0290-3d-plot-1.js |
| endTurn3d | 18589 | 6 | — | 0290-3d-plot-1.js |
| setView3d | 18596 | 17 | — | 0290-3d-plot-1.js |
| closeViewMenu3d | 18614 | 4 | — | 0290-3d-plot-1.js |
| toggleViewMenu3d | 18618 | 13 | — | 0290-3d-plot-1.js |
| keptLines | 18641 | 6 | — | 0290-3d-plot-1.js |
| viridis | 18648 | 5 | — | 0290-3d-plot-1.js |
| hexRgb | 18653 | 1 | — | 0290-3d-plot-1.js |
| build3d | 18654 | 182 | — | 0290-3d-plot-1.js |
| zRange3d | 18837 | 11 | — | 0290-3d-plot-1.js |
| openPlot3dWith | 18850 | 49 | — | 0290-3d-plot-1.js |
| endRev3d | 18900 | 6 | — | 0290-3d-plot-1.js |
| showBack3d | 18908 | 9 | — | 0290-3d-plot-1.js |
| openSolid3d | 18924 | 32 | — | 0290-3d-plot-1.js |
| showModel3d | 18958 | 16 | — | 0290-3d-plot-1.js |
| realHost | 18976 | 1 | — | 0290-3d-plot-1.js |
| syncRealRow | 18977 | 5 | — | 0290-3d-plot-1.js |
| loadReal | 18984 | 4 | — | 0290-3d-plot-1.js |
| realMesh | 18990 | 11 | — | 0290-3d-plot-1.js |
| realTexts | 19002 | 5 | — | 0290-3d-plot-1.js |
| openReal | 19007 | 11 | — | 0290-3d-plot-1.js |
| realArrived | 19022 | 18 | realLast | 0290-3d-plot-1.js |
| syncSecRow | 19041 | 16 | — | 0290-3d-plot-1.js |
| syncSeeRow | 19062 | 47 | — | 0290-3d-plot-1.js |
| seeSomething | 19112 | 10 | — | 0290-3d-plot-1.js |
| labText | 19123 | 1 | — | 0290-3d-plot-1.js |
| levelStep | 19126 | 1 | — | 0290-3d-plot-1.js |
| syncLevelRow | 19127 | 9 | — | 0290-3d-plot-1.js |
| setLevel3d | 19138 | 13 | — | 0290-3d-plot-1.js |
| modelValuesChanged | 19153 | 4 | — | 0290-3d-plot-1.js |
| startFill | 19158 | 17 | — | 0290-3d-plot-1.js |
| endModel3d | 19177 | 13 | — | 0290-3d-plot-1.js |
| nearLevel3d | 19192 | 16 | — | 0290-3d-plot-1.js |
| DIG_KINDS | 19221 | 1 | — | 0290-3d-plot-1.js |
| DIG_DEF | 19223 | 1 | — | 0290-3d-plot-1.js |
| digEngineMax | 19225 | 1 | — | 0290-3d-plot-1.js |
| digits | 19227 | 9 | — | 0290-3d-plot-1.js |
| digitsGroupChanged | 19237 | 1 | — | 0290-3d-plot-1.js |
| digSpecPic | 19241 | 5 | — | 0290-3d-plot-1.js |
| digRound | 19248 | 29 | — | 0290-3d-plot-1.js |
| digText | 19278 | 8 | — | 0290-3d-plot-1.js |
| digPic | 19287 | 1 | — | 0290-3d-plot-1.js |
| geoKind | 19289 | 1 | — | 0290-3d-plot-1.js |
| csvNum | 19291 | 1 | — | 0290-3d-plot-1.js |
| digitsChanged | 19295 | 8 | — | 0290-3d-plot-1.js |
| digitsGroupRows | 19307 | 79 | — | 0290-3d-plot-1.js |
| points3dData | 19387 | 7 | — | 0290-3d-plot-1.js |
| sliderRedraw3d | 19396 | 15 | — | 0290-3d-plot-1.js |
| frame3d | 19412 | 7 | — | 0290-3d-plot-1.js |
| compute3d | 19419 | 166 | — | 0290-3d-plot-1.js |
| legend3d | 19588 | 22 | — | 0290-3d-plot-1.js |
| joinedSolid | 19615 | 25 | — | 0290-3d-plot-1.js |
| mirroredPairs | 19644 | 18 | — | 0290-3d-plot-1.js |
| meetMirrored | 19665 | 11 | — | 0290-3d-plot-1.js |
| withPairs | 19677 | 10 | — | 0290-3d-plot-1.js |
| solidColors | 19690 | 5 | — | 0290-3d-plot-1.js |
| refineClips | 19703 | 56 | — | 0290-3d-plot-1.js |
| batchOf | 19763 | 1 | — | 0290-3d-plot-1.js |
| rimJobs | 19766 | 12 | — | 0290-3d-plot-1.js |
| specRims | 19795 | 73 | — | 0290-3d-plot-1.js |
| guessRims | 19873 | 25 | — | 0290-3d-plot-1.js |
| refineRims | 19904 | 35 | — | 0290-3d-plot-1.js |
| refineMirrored | 19946 | 38 | — | 0290-3d-plot-1.js |
| keepEqual3d | 19992 | 4 | — | 0290-3d-plot-1.js |
| keepRims3d | 19999 | 6 | — | 0290-3d-plot-1.js |
| rimsKept | 20005 | 9 | — | 0290-3d-plot-1.js |
| setEqual3d | 20014 | 5 | — | 0290-3d-plot-1.js |
| equal3dNow | 20019 | 6 | — | 0290-3d-plot-1.js |
| clearMark3d | 20025 | 1 | — | 0290-3d-plot-1.js |
| zoom3d | 20026 | 1 | — | 0290-3d-plot-1.js |
| requestDraw3d | 20027 | 1 | — | 0290-3d-plot-1.js |
| cssRgb | 20031 | 1 | — | 0290-3d-plot-1.js |
| mixRgb | 20032 | 1 | — | 0290-3d-plot-1.js |
| hslRgb | 20033 | 4 | — | 0290-3d-plot-1.js |
| volumeColor | 20041 | 31 | — | 0300-3d-plot-2.js |
| triBuf | 20093 | 12 | — | 0300-3d-plot-2.js |
| lampMap | 20117 | 50 | — | 0300-3d-plot-2.js |
| lampLit | 20174 | 28 | — | 0300-3d-plot-2.js |
| boxBlur | 20204 | 16 | — | 0300-3d-plot-2.js |
| floorShadow | 20235 | 23 | — | 0300-3d-plot-2.js |
| lampInBox | 20259 | 4 | — | 0300-3d-plot-2.js |
| floorLayer | 20266 | 54 | — | 0300-3d-plot-2.js |
| smoothStep | 20321 | 1 | — | 0300-3d-plot-2.js |
| surfacePaint | 20328 | 177 | — | 0300-3d-plot-2.js |
| matLook | 20539 | 9 | — | 0300-3d-plot-2.js |
| gl3dGroups | 20558 | 41 | — | 0300-3d-plot-2.js |
| gl3dWanted | 20601 | 1 | — | 0300-3d-plot-2.js |
| devFlag | 20604 | 1 | — | 0300-3d-plot-2.js |
| gl3dReady | 20605 | 1 | — | 0300-3d-plot-2.js |
| gl3dHide | 20607 | 1 | — | 0300-3d-plot-2.js |
| techBadgeText | 20611 | 6 | — | 0300-3d-plot-2.js |
| techBadge3d | 20617 | 14 | — | 0300-3d-plot-2.js |
| gl3dInit | 20732 | 47 | — | 0300-3d-plot-2.js |
| gl3dPeelTargets | 20780 | 11 | — | 0300-3d-plot-2.js |
| gl3dPaint | 20800 | 133 | — | 0300-3d-plot-2.js |
| parabolaSlope | 20935 | 9 | — | 0300-3d-plot-2.js |
| gridNormals | 20948 | 41 | — | 0300-3d-plot-2.js |
| rimModel | 21005 | 101 | — | 0300-3d-plot-2.js |
| liquidMesh | 21126 | 161 | — | 0300-3d-plot-2.js |
| rasterTri | 21291 | 34 | — | 0300-3d-plot-2.js |
| liquidPaint | 21334 | 195 | EXPT | 0310-3d-plot-3.js |
| startGrow | 21534 | 21 | — | 0310-3d-plot-3.js |
| showAngle3d | 21555 | 1 | — | 0310-3d-plot-3.js |
| setAngle3d | 21557 | 8 | — | 0310-3d-plot-3.js |
| shadowCrossFade | 21568 | 13 | — | 0310-3d-plot-3.js |
| turnShadow | 21587 | 16 | — | 0310-3d-plot-3.js |
| newMesh | 21618 | 1 | — | 0310-3d-plot-3.js |
| pp | 21620 | 1 | — | 0310-3d-plot-3.js |
| lineSeg | 21623 | 5 | — | 0310-3d-plot-3.js |
| curveSeg | 21630 | 8 | — | 0310-3d-plot-3.js |
| arcSeg | 21640 | 5 | — | 0310-3d-plot-3.js |
| earClip | 21647 | 32 | — | 0310-3d-plot-3.js |
| revolve | 21685 | 39 | — | 0310-3d-plot-3.js |
| profileOutline | 21725 | 7 | — | 0310-3d-plot-3.js |
| scaleMesh | 21733 | 5 | — | 0310-3d-plot-3.js |
| extrude | 21740 | 30 | — | 0310-3d-plot-3.js |
| rgbCss | 21770 | 1 | — | 0310-3d-plot-3.js |
| modelColors | 21772 | 5 | — | 0310-3d-plot-3.js |
| headPts | 21779 | 5 | — | 0310-3d-plot-3.js |
| pfSimplify | 21796 | 14 | — | 0310-3d-plot-3.js |
| profileModel | 21810 | 67 | — | 0310-3d-plot-3.js |
| shapeModel | 21885 | 110 | — | 0310-3d-plot-3.js |
| tankModel | 22000 | 69 | — | 0310-3d-plot-3.js |
| standingLiquid | 22070 | 26 | — | 0310-3d-plot-3.js |
| lyingLiquid | 22099 | 50 | — | 0310-3d-plot-3.js |
| meshToTris | 22152 | 20 | — | 0310-3d-plot-3.js |
| glassPaint | 22177 | 58 | — | 0310-3d-plot-3.js |
| seamPath | 22236 | 9 | — | 0310-3d-plot-3.js |
| modelOverlay | 22248 | 251 | — | 0310-3d-plot-3.js |
| modelData | 22500 | 4 | — | 0310-3d-plot-3.js |
| draw3d | 22504 | 782 | — | 0320-3d-plot-4.js |
| buildMeasure3d | 23287 | 13 | — | 0320-3d-plot-4.js |
| measTap3d | 23300 | 21 | — | 0320-3d-plot-4.js |
| pick3d | 23321 | 25 | — | 0320-3d-plot-4.js |
| setup3dGestures | 23352 | 102 | — | 0320-3d-plot-4.js |

### shapes: area, length, volume

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| HEAD_TYPES | 23572 | 1 | — | 0330-shapes-area-length-volume.js |
| HEAD_MORE | 23573 | 1 | — | 0330-shapes-area-length-volume.js |
| headGeo | 23575 | 8 | — | 0330-shapes-area-length-volume.js |
| glPiece | 23584 | 1 | — | 0330-shapes-area-length-volume.js |
| glSum | 23585 | 1 | — | 0330-shapes-area-length-volume.js |
| circleSeg | 23587 | 1 | — | 0330-shapes-area-length-volume.js |
| headVolume | 23590 | 1 | — | 0330-shapes-area-length-volume.js |
| headStanding | 23591 | 6 | — | 0330-shapes-area-length-volume.js |
| headLying | 23597 | 10 | — | 0330-shapes-area-length-volume.js |
| headTank | 23608 | 1 | — | 0330-shapes-area-length-volume.js |
| headTankV | 23609 | 13 | — | 0330-shapes-area-length-volume.js |
| headTankTop | 23622 | 1 | — | 0330-shapes-area-length-volume.js |
| headSizes | 23655 | 12 | — | 0330-shapes-area-length-volume.js |
| headRow | 23667 | 19 | — | 0330-shapes-area-length-volume.js |
| tankHeadPic | 23687 | 19 | — | 0330-shapes-area-length-volume.js |
| tankPic | 23710 | 22 | — | 0330-shapes-area-length-volume.js |
| gaussLegendre | 23734 | 17 | — | 0330-shapes-area-length-volume.js |
| ellipsoidAreaNum | 23755 | 13 | — | 0330-shapes-area-length-volume.js |
| ellipsoidArea | 23770 | 13 | — | 0330-shapes-area-length-volume.js |
| tankTop | 23790 | 1 | — | 0330-shapes-area-length-volume.js |
| geoValue | 23815 | 7 | — | 0330-shapes-area-length-volume.js |
| geoSizeProblem | 23825 | 22 | — | 0330-shapes-area-length-volume.js |
| geoProblem | 23848 | 26 | — | 0330-shapes-area-length-volume.js |
| openShapes | 23877 | 514 | — | 0330-shapes-area-length-volume.js |

### solid from a profile (1.12.0, D2; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| PF_EX | 24401 | 5 | — | 0340-solid-from-a-profile.js |
| PF_ROWS200 | 24407 | 1 | — | 0340-solid-from-a-profile.js |
| pfPoints | 24409 | 18 | — | 0340-solid-from-a-profile.js |
| pfShape | 24428 | 57 | — | 0340-solid-from-a-profile.js |
| pfExact | 24486 | 2 | — | 0340-solid-from-a-profile.js |
| pfSurfaceExact | 24490 | 5 | — | 0340-solid-from-a-profile.js |
| pfDensityText | 24496 | 7 | — | 0340-solid-from-a-profile.js |
| pfDensity | 24504 | 12 | — | 0340-solid-from-a-profile.js |
| openProfileTool | 24516 | 195 | — | 0340-solid-from-a-profile.js |

### sharing the graphs (1.12.0, D4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| shareApi | 24718 | 1 | — | 0350-sharing-the-graphs.js |
| legendWords | 24721 | 1 | — | 0350-sharing-the-graphs.js |
| shareMark | 24724 | 1 | — | 0350-sharing-the-graphs.js |
| shareFull | 24725 | 1 | — | 0350-sharing-the-graphs.js |
| graphPng | 24726 | 25 | — | 0350-sharing-the-graphs.js |
| drawMark | 24752 | 5 | — | 0350-sharing-the-graphs.js |
| wrapText | 24759 | 12 | — | 0350-sharing-the-graphs.js |
| cardCanvas | 24771 | 8 | — | 0350-sharing-the-graphs.js |
| answerPng | 24780 | 19 | — | 0350-sharing-the-graphs.js |
| tablePng | 24800 | 22 | — | 0350-sharing-the-graphs.js |
| shareData | 24823 | 6 | — | 0350-sharing-the-graphs.js |
| shareGraph2d | 24829 | 4 | — | 0350-sharing-the-graphs.js |
| shareGraph3d | 24833 | 16 | sheetResolve | 0350-sharing-the-graphs.js |
| gif3d | 24852 | 35 | — | 0350-sharing-the-graphs.js |
| gifEncode | 24890 | 43 | — | 0350-sharing-the-graphs.js |
| gifLzw | 24934 | 18 | — | 0350-sharing-the-graphs.js |

### STL for 3D printers (1.12.0, D3; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stlShow | 24968 | 1 | — | 0360-stl-for-3d-printers.js |
| meshNew | 24970 | 1 | — | 0360-stl-for-3d-printers.js |
| meshPt | 24971 | 6 | — | 0360-stl-for-3d-printers.js |
| meshTri | 24977 | 1 | — | 0360-stl-for-3d-printers.js |
| meshRevolve | 24979 | 10 | — | 0360-stl-for-3d-printers.js |
| meshLoft | 24991 | 12 | — | 0360-stl-for-3d-printers.js |
| meshDone | 25004 | 12 | — | 0360-stl-for-3d-printers.js |
| meshVolume | 25016 | 9 | — | 0360-stl-for-3d-printers.js |
| meshCheck | 25027 | 18 | — | 0360-stl-for-3d-printers.js |
| stlText | 25046 | 12 | — | 0360-stl-for-3d-printers.js |
| polySimplify | 25059 | 20 | — | 0360-stl-for-3d-printers.js |
| stlSamples | 25081 | 5 | — | 0360-stl-for-3d-printers.js |
| stlAt | 25088 | 11 | — | 0360-stl-for-3d-printers.js |
| stlGrid | 25100 | 1 | — | 0360-stl-for-3d-printers.js |
| stlMeridians | 25105 | 44 | — | 0360-stl-for-3d-printers.js |
| stlSections | 25150 | 25 | — | 0360-stl-for-3d-printers.js |
| stlProfilePoly | 25178 | 13 | — | 0360-stl-for-3d-printers.js |
| stlBuild | 25193 | 35 | — | 0360-stl-for-3d-printers.js |
| openStlSheet | 25230 | 55 | savingWhat, sheetResolve | 0360-stl-for-3d-printers.js |

### volume from measured values (1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSections | 25298 | 210 | — | 0370-volume-from-measured-values.js |
| showSphere | 25509 | 8 | — | 0370-volume-from-measured-values.js |

### user definitions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| userDefs | 25534 | 14 | — | 0380-user-definitions.js |
| noteNames | 25549 | 10 | — | 0380-user-definitions.js |
| defineAgain | 25565 | 26 | — | 0380-user-definitions.js |
| renameDef | 25595 | 9 | — | 0380-user-definitions.js |
| deletedNotSaved | 25604 | 1 | — | 0380-user-definitions.js |
| openDefs | 25605 | 146 | — | 0380-user-definitions.js |
| updateVarsBtn | 25752 | 7 | — | 0380-user-definitions.js |
| invalidateCatalogs | 25760 | 16 | sugData, sugLoading | 0380-user-definitions.js |

### exchange rates

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fmtTime | 25779 | 9 | — | 0390-exchange-rates.js |
| openRates | 25788 | 27 | ratesTime | 0390-exchange-rates.js |

### history: search, selection (1.12.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| histFiltered | 25822 | 1 | — | 0400-history-search-selection.js |
| foundLines | 25832 | 1 | — | 0400-history-search-selection.js |
| selectFound | 25833 | 5 | — | 0400-history-search-selection.js |
| openHistSearch | 25842 | 11 | histQuery | 0400-history-search-selection.js |
| closeHistSearch | 25853 | 10 | histQuery | 0400-history-search-selection.js |
| filterHistory | 25863 | 25 | — | 0400-history-search-selection.js |
| openHistSelect | 25907 | 21 | histSel, selLast | 0400-history-search-selection.js |
| closeHistSelect | 25928 | 12 | histSel | 0400-history-search-selection.js |
| toggleSelected | 25940 | 10 | selLast | 0400-history-search-selection.js |
| selectRange | 25953 | 11 | selLast | 0400-history-search-selection.js |
| selKindOf | 25966 | 1 | — | 0400-history-search-selection.js |
| updateSelected | 25967 | 28 | — | 0400-history-search-selection.js |
| selKey | 26000 | 1 | — | 0400-history-search-selection.js |
| selJudge | 26001 | 23 | — | 0400-history-search-selection.js |
| selUnitsWhy | 26025 | 18 | — | 0400-history-search-selection.js |
| lineDecimal | 26050 | 5 | — | 0400-history-search-selection.js |
| answerNumber | 26058 | 24 | — | 0400-history-search-selection.js |
| valueNumber | 26086 | 6 | — | 0400-history-search-selection.js |
| numbersOf | 26094 | 12 | — | 0400-history-search-selection.js |
| selMore | 26106 | 72 | — | 0400-history-search-selection.js |
| numbersTo | 26179 | 5 | — | 0400-history-search-selection.js |
| copySelected | 26184 | 6 | — | 0400-history-search-selection.js |
| sheetNumber | 26196 | 1 | — | 0400-history-search-selection.js |
| tableAnswer | 26197 | 13 | — | 0400-history-search-selection.js |
| tableExpr | 26213 | 9 | — | 0400-history-search-selection.js |
| copySelectedTable | 26222 | 24 | — | 0400-history-search-selection.js |
| promptSheet | 26247 | 19 | sheetResolve | 0400-history-search-selection.js |

### memory keys

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildMemRow | 26272 | 12 | — | 0410-memory-keys.js |
| showMemory | 26284 | 6 | — | 0410-memory-keys.js |
| memOp | 26296 | 17 | memory | 0410-memory-keys.js |
| memRecall | 26313 | 3 | — | 0410-memory-keys.js |
| memAdd | 26316 | 14 | memory | 0410-memory-keys.js |

### what is new

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| NEWS | 26366 | 13 | — | 0420-what-is-new.js |
| NEWS_21 | 26383 | 9 | — | 0420-what-is-new.js |
| newsOlder | 26393 | 5 | — | 0420-what-is-new.js |
| tryTextbook | 26399 | 5 | — | 0420-what-is-new.js |
| closeNews | 26406 | 1 | newsCard | 0420-what-is-new.js |
| showNews | 26407 | 30 | newsCard, newsShown | 0420-what-is-new.js |

### display digits per screen (feature/screen-digits)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| DIGIT_SCREENS | 26452 | 19 | — | 0430-display-digits-per-screen.js |
| inGroup | 26475 | 1 | — | 0430-display-digits-per-screen.js |
| digitScreen | 26476 | 1 | — | 0430-display-digits-per-screen.js |
| digitsChosen | 26479 | 10 | — | 0430-display-digits-per-screen.js |
| digitsIsChanged | 26490 | 1 | — | 0430-display-digits-per-screen.js |
| digitsMax | 26492 | 4 | — | 0430-display-digits-per-screen.js |
| regionCurrency | 26521 | 9 | — | 0430-display-digits-per-screen.js |
| currencyDecimals | 26531 | 4 | — | 0430-display-digits-per-screen.js |
| MONEY | 26536 | 1 | moneyCur | 0430-display-digits-per-screen.js |
| roundDigits | 26545 | 48 | — | 0430-display-digits-per-screen.js |
| jsDigits | 26595 | 1 | — | 0430-display-digits-per-screen.js |
| groupedNum | 26597 | 12 | — | 0430-display-digits-per-screen.js |
| digitsRule | 26613 | 6 | — | 0430-display-digits-per-screen.js |
| digitsMark | 26622 | 1 | digitsSeen | 0430-display-digits-per-screen.js |
| fmtDigits | 26631 | 10 | — | 0430-display-digits-per-screen.js |
| fmtDigitsDec | 26649 | 21 | — | 0430-display-digits-per-screen.js |
| decSmall | 26671 | 12 | — | 0430-display-digits-per-screen.js |
| shownBeforeValue | 26689 | 7 | — | 0430-display-digits-per-screen.js |
| shownBefore | 26698 | 15 | — | 0430-display-digits-per-screen.js |
| seenExact | 26715 | 1 | — | 0430-display-digits-per-screen.js |
| rowDigits | 26718 | 1 | — | 0430-display-digits-per-screen.js |
| decimalsOf | 26724 | 5 | — | 0430-display-digits-per-screen.js |
| digitsPrecision | 26733 | 9 | — | 0430-display-digits-per-screen.js |
| shownRule | 26743 | 5 | — | 0430-display-digits-per-screen.js |
| digitsText | 26754 | 21 | — | 0430-display-digits-per-screen.js |
| digitsAuto | 26777 | 21 | — | 0430-display-digits-per-screen.js |
| digitsDesc | 26798 | 1 | — | 0430-display-digits-per-screen.js |
| digitsNow | 26799 | 13 | — | 0430-display-digits-per-screen.js |
| digitsClearAll | 26813 | 4 | — | 0430-display-digits-per-screen.js |
| screenDigitsChanged | 26819 | 5 | — | 0430-display-digits-per-screen.js |
| digitsButton | 26825 | 11 | — | 0430-display-digits-per-screen.js |
| digitsSheet | 26840 | 93 | sheetResolve | 0430-display-digits-per-screen.js |

### everyday calculations (1.12.0, C1)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rowExact | 26944 | 7 | — | 0440-everyday-calculations.js |
| fmtNum | 26951 | 8 | — | 0440-everyday-calculations.js |
| boxAmount | 26979 | 4 | — | 0440-everyday-calculations.js |
| readBox | 26985 | 4 | — | 0440-everyday-calculations.js |
| boxExpr | 26994 | 4 | — | 0440-everyday-calculations.js |
| boxDec | 27001 | 4 | — | 0440-everyday-calculations.js |
| decOf | 27010 | 3 | — | 0440-everyday-calculations.js |
| decShown | 27015 | 1 | — | 0440-everyday-calculations.js |
| nfKey | 27020 | 1 | — | 0440-everyday-calculations.js |
| nfOf | 27021 | 1 | — | 0440-everyday-calculations.js |
| swapNumFmt | 27022 | 7 | — | 0440-everyday-calculations.js |
| numBox | 27031 | 1 | — | 0440-everyday-calculations.js |
| boxReading | 27036 | 10 | — | 0440-everyday-calculations.js |
| plainNum | 27047 | 1 | — | 0440-everyday-calculations.js |
| convertBox | 27054 | 23 | — | 0440-everyday-calculations.js |
| boxLines | 27078 | 1 | — | 0440-everyday-calculations.js |
| heldBox | 27081 | 12 | — | 0440-everyday-calculations.js |
| toolSaved | 27098 | 18 | — | 0440-everyday-calculations.js |
| approxExpr | 27129 | 1 | — | 0440-everyday-calculations.js |
| fmtMoney | 27136 | 1 | — | 0440-everyday-calculations.js |
| coreMoney | 27139 | 1 | — | 0440-everyday-calculations.js |
| settingsNow | 27142 | 1 | — | 0440-everyday-calculations.js |
| moneyStepText | 27146 | 1 | — | 0440-everyday-calculations.js |
| numFmtTools | 27157 | 19 | — | 0440-everyday-calculations.js |
| simpleTool | 27176 | 216 | — | 0440-everyday-calculations.js |
| showTable | 27394 | 15 | — | 0440-everyday-calculations.js |
| csvCell | 27412 | 1 | — | 0440-everyday-calculations.js |
| csvText | 27414 | 3 | — | 0440-everyday-calculations.js |
| csvRead | 27422 | 3 | — | 0440-everyday-calculations.js |
| csvKeys | 27425 | 1 | — | 0440-everyday-calculations.js |
| csvAt | 27434 | 5 | — | 0440-everyday-calculations.js |
| tableCsvChecked | 27441 | 7 | — | 0440-everyday-calculations.js |
| saveTableCsv | 27448 | 19 | savingWhat | 0440-everyday-calculations.js |
| ROUNDING | 27476 | 1 | — | 0440-everyday-calculations.js |
| unitWord | 27477 | 1 | — | 0440-everyday-calculations.js |
| unitButtons | 27481 | 9 | — | 0440-everyday-calculations.js |
| addUnit | 27493 | 12 | — | 0440-everyday-calculations.js |
| openPriceTool | 27507 | 61 | — | 0440-everyday-calculations.js |
| openPercentTool | 27569 | 29 | — | 0440-everyday-calculations.js |
| openUnitPriceTool | 27602 | 81 | — | 0440-everyday-calculations.js |
| splitExact | 27691 | 13 | — | 0440-everyday-calculations.js |
| openSplitTool | 27704 | 32 | — | 0440-everyday-calculations.js |
| openLoanTool | 27737 | 60 | — | 0440-everyday-calculations.js |
| yearLabel | 27800 | 1 | — | 0440-everyday-calculations.js |
| openSavingsTool | 27802 | 30 | — | 0440-everyday-calculations.js |
| investLine | 27838 | 4 | — | 0445-everyday-calculations-2.js |
| priceAuto | 27845 | 1 | — | 0445-everyday-calculations-2.js |
| money | 27847 | 1 | — | 0445-everyday-calculations-2.js |
| signed | 27848 | 1 | — | 0445-everyday-calculations-2.js |
| moneyD | 27850 | 1 | — | 0445-everyday-calculations-2.js |
| signedD | 27850 | 1 | — | 0445-everyday-calculations-2.js |
| shares | 27851 | 1 | — | 0445-everyday-calculations-2.js |
| sharesD | 27853 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyE | 27855 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoney | 27856 | 1 | — | 0445-everyday-calculations-2.js |
| decExpr | 27859 | 1 | — | 0445-everyday-calculations-2.js |
| decAbs | 27863 | 1 | — | 0445-everyday-calculations-2.js |
| decPct | 27863 | 1 | — | 0445-everyday-calculations-2.js |
| decFrac | 27865 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyDec | 27866 | 1 | — | 0445-everyday-calculations-2.js |
| floorDivDec | 27867 | 1 | — | 0445-everyday-calculations-2.js |
| signedDecE | 27869 | 1 | — | 0445-everyday-calculations-2.js |
| feeOf | 27871 | 9 | — | 0445-everyday-calculations-2.js |
| countExact | 27884 | 6 | — | 0445-everyday-calculations-2.js |
| shareCount | 27890 | 1 | — | 0445-everyday-calculations-2.js |
| countRatio | 27893 | 1 | — | 0445-everyday-calculations-2.js |
| countMsg | 27894 | 1 | — | 0445-everyday-calculations-2.js |
| openPnlTool | 27898 | 59 | — | 0445-everyday-calculations-2.js |
| buyLine | 27959 | 10 | — | 0445-everyday-calculations-2.js |
| buyLines | 27969 | 9 | — | 0445-everyday-calculations-2.js |
| openAvgCostTool | 27979 | 97 | — | 0445-everyday-calculations-2.js |
| openMarginTool | 28082 | 73 | — | 0445-everyday-calculations-2.js |
| openPosSizeTool | 28157 | 48 | — | 0445-everyday-calculations-2.js |
| openYieldTool | 28207 | 72 | — | 0445-everyday-calculations-2.js |
| openCarryTool | 28280 | 36 | — | 0445-everyday-calculations-2.js |
| fxRate | 28320 | 4 | — | 0445-everyday-calculations-2.js |
| fxRateText | 28325 | 6 | — | 0445-everyday-calculations-2.js |
| openFxStockTool | 28331 | 54 | — | 0445-everyday-calculations-2.js |
| eraOf | 28389 | 4 | — | 0445-everyday-calculations-2.js |
| isToday | 28396 | 1 | — | 0445-everyday-calculations-2.js |
| parseDate | 28398 | 20 | — | 0445-everyday-calculations-2.js |
| dayNum | 28418 | 1 | — | 0445-everyday-calculations-2.js |
| fromDay | 28419 | 1 | — | 0445-everyday-calculations-2.js |
| WEEK | 28420 | 1 | — | 0445-everyday-calculations-2.js |
| dateText | 28422 | 1 | — | 0445-everyday-calculations-2.js |
| dateIn | 28425 | 1 | — | 0445-everyday-calculations-2.js |
| openDateTool | 28426 | 45 | — | 0445-everyday-calculations-2.js |
| parseHM | 28472 | 15 | — | 0445-everyday-calculations-2.js |
| hmText | 28487 | 1 | — | 0445-everyday-calculations-2.js |
| ampm12 | 28491 | 5 | — | 0445-everyday-calculations-2.js |
| ampm12Ask | 28497 | 6 | — | 0445-everyday-calculations-2.js |
| openTimeTool | 28503 | 38 | — | 0445-everyday-calculations-2.js |

### conversion (1.12.0, C2)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fuelTo | 28549 | 1 | — | 0450-conversion.js |
| fuelFrom | 28550 | 1 | — | 0450-conversion.js |
| CONV_KINDS | 28553 | 6 | — | 0450-conversion.js |

### statistics (1.12.0, C4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| statTableOk | 28572 | 2 | — | 0460-statistics-1.js |
| STAT_EX | 28574 | 5 | — | 0460-statistics-1.js |
| statNum | 28580 | 12 | — | 0460-statistics-1.js |
| statNumAll | 28595 | 5 | — | 0460-statistics-1.js |
| statVal | 28604 | 4 | — | 0460-statistics-1.js |
| statPlain | 28616 | 3 | — | 0460-statistics-1.js |
| statTextTo | 28627 | 10 | — | 0460-statistics-1.js |
| statsTextsTo | 28639 | 10 | — | 0460-statistics-1.js |
| statsAmbiguous | 28651 | 10 | — | 0460-statistics-1.js |
| statCsvRows | 28664 | 3 | — | 0460-statistics-1.js |
| statCsvKeys | 28671 | 4 | — | 0460-statistics-1.js |
| statMedian | 28681 | 1 | — | 0460-statistics-1.js |
| statSum | 28685 | 5 | — | 0460-statistics-1.js |
| statOne | 28691 | 17 | — | 0460-statistics-1.js |
| allSame | 28711 | 1 | — | 0460-statistics-1.js |
| statLine | 28714 | 17 | — | 0460-statistics-1.js |
| statR2 | 28733 | 10 | — | 0460-statistics-1.js |
| statModels | 28744 | 104 | — | 0460-statistics-1.js |
| NOTE_EX | 28863 | 5 | — | 0460-statistics-1.js |
| noteExpand | 28873 | 14 | — | 0460-statistics-1.js |
| slipKey | 28915 | 1 | — | 0460-statistics-1.js |
| notePasteRead | 28917 | 155 | — | 0460-statistics-1.js |
| importDecode | 29087 | 16 | — | 0460-statistics-1.js |
| importCsvRows | 29104 | 18 | — | 0460-statistics-1.js |
| noteOwnTable | 29125 | 7 | — | 0460-statistics-1.js |
| importParse | 29133 | 33 | — | 0460-statistics-1.js |
| importFailText | 29166 | 9 | — | 0460-statistics-1.js |
| messageSheet | 29177 | 12 | sheetResolve | 0460-statistics-1.js |
| importArrived | 29192 | 73 | statImport | 0460-statistics-1.js |
| openImportFile | 29267 | 17 | importPicker | 0460-statistics-1.js |
| noteRenumber | 29291 | 1 | — | 0460-statistics-1.js |
| NOTE_TABLE_EX | 29297 | 2 | — | 0460-statistics-1.js |
| noteWord | 29301 | 1 | — | 0460-statistics-1.js |
| noteUses | 29303 | 9 | — | 0460-statistics-1.js |
| openNotesTool | 29317 | 665 | savingWhat, statImport | 0460-statistics-1.js |
| statLgamma | 29987 | 9 | — | 0460-statistics-1.js |
| DISTS | 29997 | 7 | — | 0460-statistics-1.js |
| distCheck | 30006 | 7 | — | 0460-statistics-1.js |
| distPdf | 30014 | 14 | — | 0460-statistics-1.js |
| distMoments | 30049 | 7 | — | 0470-statistics-2.js |
| distRange | 30056 | 8 | — | 0470-statistics-2.js |
| distExpr | 30070 | 9 | — | 0470-statistics-2.js |
| distDiscreteQuantile | 30087 | 41 | — | 0470-statistics-2.js |
| binomExactAtLeast | 30130 | 27 | — | 0470-statistics-2.js |
| chartCanvas | 30158 | 15 | — | 0470-statistics-2.js |
| niceTicks | 30174 | 8 | — | 0470-statistics-2.js |
| tickNum | 30182 | 1 | — | 0470-statistics-2.js |
| binStep | 30186 | 10 | — | 0470-statistics-2.js |
| statPoly | 30197 | 20 | — | 0470-statistics-2.js |
| STAT_CURVE_SHORT | 30218 | 1 | — | 0470-statistics-2.js |
| fitLocked | 30220 | 1 | — | 0470-statistics-2.js |
| statsNow | 30226 | 1 | — | 0470-statistics-2.js |
| statsWith | 30233 | 7 | — | 0470-statistics-2.js |
| statOneDec | 30245 | 20 | — | 0470-statistics-2.js |
| statSqrt | 30268 | 14 | — | 0470-statistics-2.js |
| openStatsTool | 30282 | 737 | sheetResolve, statImport, statsFmtTo | 0470-statistics-2.js |
| openConverter | 31019 | 159 | — | 0470-statistics-2.js |

### tools

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| toolNorm | 31384 | 1 | — | 0480-tools-1.js |
| toolMatches | 31385 | 6 | — | 0480-tools-1.js |
| toolTexts | 31396 | 13 | toolTextsLoading | 0480-tools-1.js |
| loadIT | 31409 | 1 | — | 0480-tools-1.js |
| loadIT0 | 31418 | 4 | — | 0480-tools-1.js |
| toolMoment | 31427 | 1 | — | 0480-tools-1.js |
| toolCopy | 31428 | 1 | — | 0480-tools-1.js |
| toolKeep | 31429 | 1 | — | 0480-tools-1.js |
| toolMemo | 31431 | 1 | — | 0480-tools-1.js |
| toolMemoTable | 31432 | 1 | — | 0480-tools-1.js |
| itApi | 31433 | 8 | — | 0480-tools-1.js |
| loadCAD | 31442 | 1 | — | 0480-tools-1.js |
| loadCAD0 | 31448 | 4 | — | 0480-tools-1.js |
| cadApi | 31452 | 12 | — | 0480-tools-1.js |
| openCAD | 31464 | 4 | — | 0480-tools-1.js |
| pickCad | 31470 | 20 | cadPicker | 0480-tools-1.js |
| cadTool | 31495 | 8 | — | 0480-tools-1.js |
| cadArrived | 31503 | 26 | — | 0480-tools-1.js |
| loadAR | 31530 | 1 | — | 0480-tools-1.js |
| loadAR0 | 31533 | 4 | — | 0480-tools-1.js |
| arApi | 31539 | 7 | arDrawnLast | 0480-tools-1.js |
| openAR | 31546 | 3 | — | 0480-tools-1.js |
| loadTech | 31552 | 4 | — | 0480-tools-1.js |
| jsonOf | 31556 | 1 | — | 0480-tools-1.js |
| techApi | 31557 | 23 | — | 0480-tools-1.js |
| openTech | 31580 | 3 | — | 0480-tools-1.js |
| addToolLine | 31585 | 13 | histPinned | 0480-tools-1.js |
| openToolLine | 31598 | 1 | — | 0480-tools-1.js |
| itKindOf | 31603 | 15 | — | 0480-tools-1.js |
| itWork | 31618 | 4 | — | 0480-tools-1.js |
| itPreview | 31623 | 8 | — | 0480-tools-1.js |
| itCommit | 31632 | 8 | — | 0480-tools-1.js |
| updateItBand | 31643 | 16 | itBand, itBandKind | 0480-tools-1.js |
| openIT | 31659 | 3 | — | 0480-tools-1.js |
| useTool | 31662 | 11 | — | 0480-tools-1.js |
| toolRow | 31673 | 5 | — | 0480-tools-1.js |
| openTools | 31678 | 57 | — | 0480-tools-1.js |
| PH_CATS | 31744 | 2 | — | 0480-tools-1.js |
| PV | 31747 | 23 | — | 0480-tools-1.js |
| PHYS | 31772 | 144 | — | 0480-tools-1.js |
| sigDigits | 31917 | 8 | — | 0480-tools-1.js |
| sigRound | 31927 | 13 | — | 0480-tools-1.js |
| unitShow | 31941 | 1 | — | 0480-tools-1.js |
| supNum | 31942 | 1 | — | 0480-tools-1.js |
| unitDim | 31945 | 8 | — | 0480-tools-1.js |
| physValue | 31955 | 11 | — | 0480-tools-1.js |
| physParse | 31967 | 6 | — | 0480-tools-1.js |
| physSolve | 31974 | 40 | — | 0480-tools-1.js |
| openPhysicsTool | 32014 | 193 | — | 0480-tools-1.js |
| PR_UNITS | 32215 | 1 | — | 0480-tools-1.js |
| PR_LEVELS | 32216 | 1 | — | 0480-tools-1.js |
| prRng | 32219 | 5 | — | 0480-tools-1.js |
| prGcd | 32224 | 1 | — | 0480-tools-1.js |
| prQ | 32225 | 1 | — | 0480-tools-1.js |
| prQtext | 32226 | 1 | — | 0480-tools-1.js |
| prPoly | 32229 | 9 | — | 0480-tools-1.js |
| prMake | 32239 | 75 | — | 0480-tools-1.js |
| prSteps | 32315 | 1 | — | 0480-tools-1.js |
| prAsk | 32316 | 6 | — | 0480-tools-1.js |
| prAnswer | 32323 | 8 | — | 0480-tools-1.js |
| prParts | 32332 | 7 | — | 0480-tools-1.js |
| prJudge | 32340 | 23 | — | 0480-tools-1.js |
| prHint | 32364 | 11 | — | 0480-tools-1.js |
| prRedo | 32375 | 1 | — | 0480-tools-1.js |
| prRedoAdd | 32376 | 1 | — | 0480-tools-1.js |
| prRedoDel | 32377 | 1 | — | 0480-tools-1.js |
| PR_IT_UNITS | 32381 | 2 | — | 0480-tools-1.js |
| prIsIT | 32383 | 1 | — | 0480-tools-1.js |
| prSub | 32384 | 1 | — | 0480-tools-1.js |
| prGroup4 | 32385 | 1 | — | 0480-tools-1.js |
| prMakeIT | 32386 | 76 | — | 0480-tools-1.js |
| prAskIT | 32462 | 26 | — | 0480-tools-1.js |
| prAnswerIT | 32488 | 12 | — | 0480-tools-1.js |
| prJudgeIT | 32500 | 18 | — | 0480-tools-1.js |
| prHintIT | 32519 | 25 | — | 0480-tools-1.js |
| IT_FIELDS | 32547 | 32 | — | 0480-tools-1.js |
| itGoName | 32695 | 6 | — | 0490-tools-2.js |
| itGo | 32701 | 4 | — | 0490-tools-2.js |
| itIndexInto | 32706 | 23 | — | 0490-tools-2.js |
| openITIndex | 32729 | 12 | — | 0490-tools-2.js |
| prPrintPage | 32743 | 13 | — | 0490-tools-2.js |
| prPrint | 32756 | 10 | prLastPrint | 0490-tools-2.js |
| openPracticeTool | 32766 | 107 | — | 0490-tools-2.js |
| LEARN_CARDS | 32876 | 74 | — | 0490-tools-2.js |
| LEARN_LEVELS | 32960 | 1 | — | 0490-tools-2.js |
| cardOf | 32969 | 1 | — | 0490-tools-2.js |
| levelName | 32970 | 1 | — | 0490-tools-2.js |
| openLearn | 32971 | 30 | — | 0490-tools-2.js |
| cardGraph | 33002 | 34 | — | 0490-tools-2.js |
| cardExample | 33039 | 18 | — | 0490-tools-2.js |
| cardSection | 33057 | 1 | — | 0490-tools-2.js |
| symLearned | 33074 | 1 | — | 0490-tools-2.js |
| symDictInto | 33075 | 26 | — | 0490-tools-2.js |
| symExample | 33103 | 5 | — | 0490-tools-2.js |
| symSlider | 33109 | 25 | — | 0490-tools-2.js |
| openSymCard | 33135 | 25 | — | 0490-tools-2.js |
| openSymPractice | 33162 | 33 | — | 0490-tools-2.js |
| openCard | 33196 | 34 | — | 0490-tools-2.js |
| autoArgs | 33231 | 10 | — | 0490-tools-2.js |
| openAutoCard | 33241 | 27 | — | 0490-tools-2.js |
| keyWhere | 33272 | 8 | — | 0490-tools-2.js |
| howShown | 33280 | 1 | — | 0490-tools-2.js |
| howGo | 33281 | 1 | — | 0490-tools-2.js |
| howRow | 33282 | 9 | — | 0490-tools-2.js |
| cardForLine | 33292 | 24 | — | 0490-tools-2.js |
| cardKeys | 33317 | 1 | — | 0490-tools-2.js |
| cardHow | 33322 | 7 | — | 0490-tools-2.js |
| lsE | 33330 | 1 | — | 0490-tools-2.js |
| lsS | 33331 | 1 | — | 0490-tools-2.js |
| lessonFill | 33342 | 10 | — | 0490-tools-2.js |
| prHow | 33353 | 1 | — | 0490-tools-2.js |
| unitSheet | 33356 | 10 | — | 0490-tools-2.js |
| newestLine | 33369 | 1 | — | 0490-tools-2.js |
| openToolId | 33370 | 1 | — | 0490-tools-2.js |
| open3dTry | 33371 | 7 | — | 0490-tools-2.js |
| needLine | 33378 | 1 | — | 0490-tools-2.js |
| APP_CARDS | 33379 | 36 | — | 0490-tools-2.js |
| openAppCard | 33415 | 9 | — | 0490-tools-2.js |
| ownFormulas | 33434 | 4 | — | 0490-tools-2.js |
| openAreaTool | 33439 | 7 | — | 0490-tools-2.js |
| openRevolutionTool | 33447 | 7 | — | 0490-tools-2.js |

### lists

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| listTabs | 33459 | 8 | — | 0500-lists.js |
| openLists | 33467 | 6 | — | 0500-lists.js |
| recalcWithDigits | 33477 | 42 | — | 0500-lists.js |

### result actions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| beforeNote | 33536 | 2 | — | 0510-result-actions.js |
| copyActs | 33538 | 1 | — | 0510-result-actions.js |
| valueSheet | 33539 | 6 | — | 0510-result-actions.js |
| resultSheet | 33547 | 12 | — | 0510-result-actions.js |
| shownToEngine | 33561 | 7 | — | 0510-result-actions.js |
| keepResult | 33573 | 45 | histPinned | 0510-result-actions.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSettings | 33740 | 202 | S, lastSaved | 0520-settings.js |
| settingsChanged | 33942 | 35 | groupShown, mathShown, page, page2, wrapShown | 0520-settings.js |
| updateChips | 33979 | 10 | — | 0520-settings.js |
| fitBar | 33995 | 8 | — | 0520-settings.js |
| fitEntry | 34013 | 12 | — | 0520-settings.js |
| setPrecisionNow | 34029 | 10 | — | 0520-settings.js |
| precisionSheet | 34040 | 14 | — | 0520-settings.js |
| cycle | 34054 | 7 | — | 0520-settings.js |

### about

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rateApp | 34080 | 5 | — | 0530-about.js |
| shareApp | 34086 | 6 | — | 0530-about.js |
| sendFeedback | 34094 | 9 | — | 0530-about.js |
| openAbout | 34103 | 51 | — | 0530-about.js |
| loadLicenses | 34155 | 10 | — | 0530-about.js |
| openLicenses | 34165 | 26 | — | 0530-about.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| TRY3D_LINE | 34195 | 1 | — | 0540-pro.js |
| proPrompt | 34201 | 36 | sheetResolve | 0540-pro.js |
| termsNotice | 34238 | 5 | — | 0540-pro.js |
| openTerms | 34246 | 1 | — | 0540-pro.js |
| cautionLine | 34252 | 4 | — | 0540-pro.js |
| joinSentences | 34257 | 4 | — | 0540-pro.js |
| PRO_FIXED | 34262 | 7 | — | 0540-pro.js |
| PRO_PHOTO_LANG | 34274 | 1 | — | 0540-pro.js |
| PRO_LINE | 34276 | 24 | — | 0540-pro.js |
| PRO_INFO | 34301 | 32 | — | 0540-pro.js |
| proFeatures | 34337 | 7 | — | 0540-pro.js |
| proIco | 34367 | 6 | — | 0540-pro.js |
| freeFeatures | 34374 | 6 | — | 0540-pro.js |
| openPro | 34380 | 7 | — | 0540-pro.js |
| proStrip | 34391 | 18 | — | 0540-pro.js |
| fillPro | 34409 | 78 | — | 0540-pro.js |
| buyPro | 34487 | 4 | — | 0540-pro.js |
| restorePro | 34491 | 5 | — | 0540-pro.js |
| proChanged | 34497 | 11 | PRO | 0540-pro.js |

### export

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| historyCsv | 34513 | 30 | — | 0550-export.js |
| plainNumber | 34548 | 4 | — | 0550-export.js |
| clearHistImport | 34560 | 4 | histImport | 0550-export.js |
| importHistory | 34564 | 6 | histImport | 0550-export.js |
| csvContext | 34585 | 6 | — | 0550-export.js |
| readContext | 34591 | 13 | — | 0550-export.js |
| mapSnapshot | 34604 | 1 | — | 0550-export.js |
| fitFormOk | 34609 | 1 | — | 0550-export.js |
| histArith | 34615 | 28 | — | 0550-export.js |
| histValueOk | 34643 | 1 | — | 0550-export.js |
| histDec | 34651 | 1 | — | 0550-export.js |
| histKindCell | 34659 | 1 | — | 0550-export.js |
| histValueCell | 34666 | 1 | — | 0550-export.js |
| histSolFits | 34669 | 9 | — | 0550-export.js |
| histValueFits | 34681 | 21 | — | 0550-export.js |
| histToolFromFile | 34706 | 15 | — | 0550-export.js |
| histKeyExpr | 34722 | 1 | — | 0550-export.js |
| histFromComma | 34724 | 7 | — | 0550-export.js |
| histFromFile | 34735 | 6 | — | 0550-export.js |
| histExprFromFile | 34744 | 4 | — | 0550-export.js |
| histMinute | 34750 | 1 | — | 0550-export.js |
| histFileSame | 34763 | 23 | — | 0550-export.js |
| histAnswerKey | 34789 | 6 | — | 0550-export.js |
| histSameLine | 34798 | 2 | — | 0550-export.js |
| renumberRead | 34804 | 14 | histNo | 0550-export.js |
| histTimeFromFile | 34819 | 6 | — | 0550-export.js |
| parseHistoryFile | 34826 | 91 | — | 0550-export.js |
| histCsvKey | 34942 | 1 | — | 0550-export.js |
| readHistoryFile | 34951 | 85 | histPinned | 0550-export.js |
| historyFileText | 35040 | 1 | — | 0550-export.js |
| exportHistory | 35043 | 25 | — | 0550-export.js |

### quick ways into the app (1.12.0, C3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| quickApi | 35074 | 5 | — | 0560-quick-ways-into-the.js |
| quickLabels | 35079 | 7 | — | 0560-quick-ways-into-the.js |
| syncWidget | 35087 | 9 | widgetSent | 0560-quick-ways-into-the.js |
| syncQuick | 35097 | 5 | — | 0560-quick-ways-into-the.js |
| quickRow | 35103 | 6 | — | 0560-quick-ways-into-the.js |
| quickMatches | 35112 | 5 | — | 0560-quick-ways-into-the.js |
| openQuickSheet | 35130 | 29 | sheetResolve | 0560-quick-ways-into-the.js |
| quickSteps | 35160 | 22 | sheetResolve | 0560-quick-ways-into-the.js |
| quickAnswer | 35183 | 7 | — | 0560-quick-ways-into-the.js |
| fileSaved | 35190 | 14 | savingWhat | 0560-quick-ways-into-the.js |

### back/pause

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| RESET_PARTS | 35225 | 7 | — | 0570-back-pause.js |
| resetKeys | 35236 | 5 | — | 0570-back-pause.js |
| resetSheet | 35241 | 23 | sheetResolve | 0570-back-pause.js |
| undoKept | 35266 | 12 | — | 0570-back-pause.js |
| undoReady | 35280 | 4 | — | 0570-back-pause.js |
| UNDO_FULL | 35284 | 2 | — | 0570-back-pause.js |
| ENGINE_WAIT | 35286 | 1 | — | 0570-back-pause.js |
| undoAfterFailure | 35289 | 6 | — | 0570-back-pause.js |
| resetAll | 35295 | 29 | histNo | 0570-back-pause.js |
| deleteUserDefs | 35325 | 5 | — | 0570-back-pause.js |
| putBackDefs | 35334 | 23 | — | 0570-back-pause.js |
| defsOf | 35357 | 1 | — | 0570-back-pause.js |
| namesGone | 35359 | 10 | — | 0570-back-pause.js |
| putBackLater | 35371 | 7 | — | 0570-back-pause.js |
| resetUndo | 35378 | 19 | — | 0570-back-pause.js |
| BACKUP_PARTS | 35439 | 7 | — | 0570-back-pause.js |
| backupPartOf | 35448 | 4 | — | 0570-back-pause.js |
| plainObj | 35452 | 1 | — | 0570-back-pause.js |
| keptInner | 35454 | 1 | — | 0570-back-pause.js |
| nameOk | 35456 | 1 | — | 0570-back-pause.js |
| textOk | 35457 | 1 | — | 0570-back-pause.js |
| defVarOk | 35458 | 1 | — | 0570-back-pause.js |
| defFuncOk | 35459 | 1 | — | 0570-back-pause.js |
| symIdsOk | 35462 | 2 | — | 0570-back-pause.js |
| backupValue | 35465 | 53 | — | 0570-back-pause.js |
| backupCheck | 35521 | 45 | — | 0570-back-pause.js |
| backupDefsOf | 35570 | 4 | — | 0570-back-pause.js |
| utf8Size | 35595 | 10 | — | 0570-back-pause.js |
| megabytes | 35605 | 1 | — | 0570-back-pause.js |
| groupedInt | 35606 | 1 | — | 0570-back-pause.js |
| backupOver | 35608 | 35 | — | 0570-back-pause.js |
| backupData | 35644 | 23 | — | 0570-back-pause.js |
| backupExport | 35667 | 36 | savingWhat | 0570-back-pause.js |
| backupSaved | 35704 | 12 | — | 0570-back-pause.js |
| backupImportPick | 35718 | 18 | backupPicker | 0570-back-pause.js |
| backupFailText | 35736 | 13 | — | 0570-back-pause.js |
| backupArrived | 35750 | 7 | — | 0570-back-pause.js |
| backupSheet | 35758 | 25 | sheetResolve | 0570-back-pause.js |
| defineAll | 35788 | 1 | — | 0570-back-pause.js |
| defineEach | 35790 | 12 | — | 0570-back-pause.js |
| backupApply | 35802 | 45 | — | 0570-back-pause.js |
| closeBackupTip | 35851 | 1 | backupTip | 0570-back-pause.js |
| maybeBackupTip | 35852 | 21 | backupTip | 0570-back-pause.js |

### boot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SKINS | 35885 | 3 | — | 0580-boot.js |
| activeSkin | 35888 | 1 | — | 0580-boot.js |
| skinFace | 35890 | 6 | — | 0580-boot.js |
| openSettingAt | 35897 | 8 | — | 0580-boot.js |
| openThemes | 35906 | 5 | — | 0580-boot.js |
| closeSkinTip | 35916 | 1 | skinTip | 0580-boot.js |
| maybeSkinTip | 35917 | 21 | skinTip | 0580-boot.js |
| tellBars | 35941 | 8 | barsTold | 0580-boot.js |
| applyKeyHints | 35951 | 7 | — | 0580-boot.js |
| addKeyHint | 35959 | 4 | — | 0580-boot.js |
| syncKeyHints | 35963 | 6 | — | 0580-boot.js |
| fitKeyHints | 35971 | 13 | — | 0580-boot.js |
| applyTheme | 35985 | 23 | appearanceTold, skinShown | 0580-boot.js |
| autoUpdateRates | 36016 | 17 | ratesTime | 0580-boot.js |
| localizeStatic | 36040 | 20 | — | 0580-boot.js |
| chooseLanguage | 36063 | 5 | — | 0580-boot.js |
| langAutoLabel | 36069 | 5 | — | 0580-boot.js |
| langAutoNote | 36074 | 1 | — | 0580-boot.js |
| setLanguage | 36075 | 25 | — | 0580-boot.js |
| boot | 36124 | 28 | — | 0580-boot.js |
| startupMark | 36157 | 8 | — | 0580-boot.js |
| startEngine | 36165 | 41 | commitWaiting, engineError, engineName, engineReady, ratesTime | 0580-boot.js |
