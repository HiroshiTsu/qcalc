# app.js の関数の地図（自動で作る：node core/tools/function-map.mjs）

R1（refactor-design.md 第 7 版 §6.1）。開発チャットは変更の前にここを読む。app.js の行数 36,225、ページの関数の一番上の関数 1,584、共有の変数（let）124。

- 「書く変数」は、その関数（中の関数も含む）が代入する共有の変数。同じ名前を中で宣言した関数の分は数えない（簡単な決まり）。
- 部分は app.js の「// ------- 名前」の区切り。行は今の app.js の行。

- R4 から app.js は page/app の部品をつないで作る（core/tools/build-app.mjs）。「ファイル」はその関数のある部品。

## 長い関数（上位 30）

| 関数 | 行 | 長さ | 部分 | ファイル |
|---|---|---|---|---|
| draw3d | 22507 | 782 | 3D plot | 0320-3d-plot-4.js |
| openStatsTool | 30285 | 737 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| openNotesTool | 29320 | 665 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openShapes | 23880 | 514 | shapes: area, length, volume | 0330-shapes-area-length-volume.js |
| modelOverlay | 22251 | 251 | 3D plot | 0310-3d-plot-3.js |
| commitWork | 5100 | 250 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| simpleTool | 27179 | 216 | everyday calculations (1.12.0, C1) | 0440-everyday-calculations.js |
| openSections | 25301 | 210 | volume from measured values (1.11.0) | 0370-volume-from-measured-values.js |
| curveSolidShape | 16071 | 204 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| openSettings | 33743 | 202 | settings | 0520-settings.js |
| openPlot | 13232 | 197 | sliders (1.15.0) | 0190-sliders.js |
| liquidPaint | 21337 | 195 | 3D plot | 0310-3d-plot-3.js |
| openProfileTool | 24519 | 195 | solid from a profile (1.12.0, D2; QCalc Pro) | 0340-solid-from-a-profile.js |
| openPhysicsTool | 32017 | 193 | tools | 0480-tools-1.js |
| openWhole | 8726 | 189 | next steps and details (1.15.0) | 0130-next-steps-and-details-1.js |
| build3d | 18657 | 182 | 3D plot | 0290-3d-plot-1.js |
| surfacePaint | 20331 | 177 | 3D plot | 0300-3d-plot-2.js |
| compute3d | 19422 | 166 | 3D plot | 0290-3d-plot-1.js |
| computeCurveSolid | 16294 | 163 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| liquidMesh | 21129 | 161 | 3D plot | 0300-3d-plot-2.js |
| openConverter | 31022 | 159 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| notePasteRead | 28920 | 155 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| applyHistEdit | 11016 | 153 | a line of the history edited in place (1.15.0) | 0150-a-line-of-the.js |
| openDefs | 25608 | 146 | user definitions | 0380-user-definitions.js |
| PHYS | 31775 | 144 | tools | 0480-tools-1.js |
| buildVolume3d | 16859 | 143 | volume (3D graph) | 0260-volume.js |
| buildRevolution | 15816 | 141 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| revShells | 15571 | 137 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| setupPlotGestures | 13909 | 134 | sliders (1.15.0) | 0190-sliders.js |
| gl3dPaint | 20803 | 133 | 3D plot | 0300-3d-plot-2.js |

## 共有の変数（書く関数の多い順、上位 60）

| 変数 | 宣言の行 | 読む関数 | 書く関数 | 書く関数（10 まで） |
|---|---|---|---|---|
| sheetResolve | 11178 | 19 | 17 | backupSheet, closeSheet, digitsSheet, lineSizeSheet, messageSheet, openDetails, openQuickSheet, openStatsTool, openSteps, openStlSheet |
| histPinned | 1533 | 6 | 10 | addToolLine, commitWork, keepResult, keysBackAtEnd, openSteps, pinHistHere, readHistoryFile, renderHistory, revealCaret, revealHistLine |
| editTarget | 2524 | 20 | 9 | buildEquations, buildMatrixGrid, closeForm, focusBox, formCalculate, formClear, makeFormBox, openForm, setMatrixCells |
| savingWhat | 27412 | 1 | 5 | backupExport, fileSaved, openNotesTool, openStlSheet, saveTableCsv |
| histNo | 1405 | 12 | 4 | clearAllHistory, numberLines, renumberRead, resetAll |
| histEdit | 10466 | 35 | 3 | applyHistEdit, endHistEdit, startHistEdit |
| tapMarks | 1540 | 6 | 3 | dropTapMark, keepLine, pruneTapMarks |
| page2 | 2030 | 5 | 3 | applyDualKeys, setPage, settingsChanged |
| rpnBusy | 2265 | 5 | 3 | rpnEnter, rpnOp, rpnSwap |
| ratesTime | 25781 | 5 | 3 | autoUpdateRates, openRates, startEngine |
| olderLeft | 7873 | 4 | 3 | commitWork, drawOlder, renderHistory |
| undoText | 2489 | 2 | 3 | dropUndo, offerUndo, remapRefsOutside |
| selLast | 25909 | 1 | 3 | openHistSelect, selectRange, toggleSelected |
| statImport | 29193 | 1 | 3 | importArrived, openNotesTool, openStatsTool |
| kept | 1537 | 46 | 2 | keepLine, releaseKept |
| histSel | 1513 | 13 | 2 | closeHistSelect, openHistSelect |
| liveCellOn | 1542 | 7 | 2 | liveCell, liveCellOff |
| page | 1824 | 7 | 2 | setPage, settingsChanged |
| sugData | 12089 | 6 | 2 | buildSugData, invalidateCatalogs |
| backupTip | 35853 | 5 | 2 | closeBackupTip, maybeBackupTip |
| newsCard | 1513 | 4 | 2 | closeNews, showNews |
| memory | 1515 | 4 | 2 | memAdd, memOp |
| fromBand | 1543 | 4 | 2 | hideFromBand, showFromBand |
| ansLater | 494 | 3 | 2 | ansAgain, ansBack |
| committing | 5077 | 3 | 2 | commit, commitWork |
| stopping | 5077 | 3 | 2 | commit, commitWork |
| skinTip | 35918 | 3 | 2 | closeSkinTip, maybeSkinTip |
| histQuery | 1513 | 2 | 2 | closeHistSearch, openHistSearch |
| liveComposing | 1542 | 2 | 2 | liveCell, liveCellOff |
| autoFolded | 1613 | 2 | 2 | autoFold, foldKeys |
| refitT | 650 | 1 | 2 | applyTextSize, refitLines |
| lastSaved | 731 | 1 | 2 | openSettings, saveSettings |
| livePending | 1541 | 1 | 2 | exprChanged, showPreview |
| commitWaiting | 5077 | 1 | 2 | commitWork, startEngine |
| nextOpts | 11549 | 1 | 2 | runStarter, takeNextOpts |
| sugLoading | 12089 | 1 | 2 | invalidateCatalogs, loadSugData |
| histImport | 34560 | 1 | 2 | clearHistImport, importHistory |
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
| digitsSeen | 26624 | 4 | 1 | digitsMark |
| histReveal | 1546 | 3 | 1 | revealHistLine |
| pinch | 1673 | 3 | 1 | bindPinch |
| engineName | 34073 | 3 | 1 | startEngine |
| toastTimer | 331 | 2 | 1 | toast |
| ansFromPage | 504 | 2 | 1 | setAnsFromPage |
| liveRes | 1541 | 2 | 1 | showPreview |
| progEl | 2202 | 2 | 1 | progBand |
| previewTimer | 3092 | 2 | 1 | exprChanged |
| busyTimer | 5077 | 2 | 1 | commitWork |
| flashTimer | 5371 | 2 | 1 | flashRecorded |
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
| inputNotes | 3259 | 86 | — | 0090-elements-2.js |
| withNotes | 3346 | 10 | — | 0090-elements-2.js |
| previewFor | 3358 | 25 | — | 0090-elements-2.js |
| previewAnswer | 3384 | 9 | — | 0090-elements-2.js |
| previewRefs | 3396 | 9 | — | 0090-elements-2.js |
| runPreview | 3405 | 29 | previewAgain, previewBusy | 0090-elements-2.js |
| displayText | 3440 | 16 | — | 0090-elements-2.js |
| shownText | 3457 | 6 | — | 0090-elements-2.js |
| displayResult | 3463 | 6 | — | 0090-elements-2.js |
| copyResultText | 3471 | 5 | — | 0090-elements-2.js |
| latexOf | 3479 | 31 | — | 0090-elements-2.js |
| unitsTeX | 3513 | 20 | — | 0090-elements-2.js |
| ungroupText | 3535 | 6 | — | 0090-elements-2.js |
| copyDisplayResult | 3541 | 4 | — | 0090-elements-2.js |
| resultText | 3545 | 4 | — | 0090-elements-2.js |
| splitMatrices | 3556 | 40 | — | 0090-elements-2.js |
| supText | 3609 | 1 | — | 0090-elements-2.js |
| topApprox | 3611 | 13 | — | 0090-elements-2.js |
| resultLines | 3625 | 7 | — | 0090-elements-2.js |
| hasUnits | 3633 | 1 | — | 0090-elements-2.js |
| noEndZeros | 3638 | 7 | — | 0090-elements-2.js |
| numberNodes | 3648 | 41 | — | 0090-elements-2.js |
| plainInto | 3690 | 13 | — | 0090-elements-2.js |
| groupText | 3709 | 14 | — | 0090-elements-2.js |
| mathWords | 3727 | 62 | mathWordsMade | 0090-elements-2.js |
| mathInto | 3791 | 8 | — | 0090-elements-2.js |
| mjLoad | 3805 | 18 | — | 0090-elements-2.js |
| mjRedraw | 3825 | 37 | mjChain | 0090-elements-2.js |
| resultLine | 3862 | 7 | — | 0090-elements-2.js |
| showResult | 3869 | 20 | — | 0090-elements-2.js |
| showReply | 3889 | 1 | — | 0090-elements-2.js |
| fitLines | 3892 | 27 | — | 0090-elements-2.js |
| mathResult | 3925 | 5 | — | 0090-elements-2.js |
| isMisplaced | 4065 | 1 | — | 0090-elements-2.js |
| ignoredNote | 4066 | 6 | — | 0090-elements-2.js |
| endsOpen | 4073 | 1 | — | 0090-elements-2.js |
| localMessage | 4074 | 13 | — | 0090-elements-2.js |
| sayable | 4095 | 1 | — | 0090-elements-2.js |
| POLE | 4096 | 1 | — | 0090-elements-2.js |
| UNDEFINED | 4097 | 1 | — | 0090-elements-2.js |
| typedCall | 4099 | 11 | — | 0090-elements-2.js |
| TOO_LARGE | 4110 | 1 | — | 0090-elements-2.js |

### Giac (2.1.0, feature/cas-giac, D-018 to D-020)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| casOn | 4123 | 1 | — | 0100-giac-1.js |
| casKind | 4124 | 15 | — | 0100-giac-1.js |
| casRuleForm | 4143 | 11 | — | 0100-giac-1.js |
| casUnsolved | 4155 | 7 | — | 0100-giac-1.js |
| casApproxOnly | 4165 | 6 | — | 0100-giac-1.js |
| casAntiOdd | 4175 | 10 | — | 0100-giac-1.js |
| casHint | 4186 | 13 | — | 0100-giac-1.js |
| casLoad | 4202 | 4 | — | 0100-giac-1.js |
| CAS_FAIL | 4206 | 9 | — | 0100-giac-1.js |
| casFailText | 4217 | 1 | — | 0100-giac-1.js |
| casPlain | 4224 | 1 | — | 0100-giac-1.js |
| casShownPlain | 4225 | 1 | — | 0100-giac-1.js |
| casPlainReply | 4230 | 6 | — | 0100-giac-1.js |
| casSame | 4238 | 5 | — | 0100-giac-1.js |
| casNum | 4259 | 6 | — | 0100-giac-1.js |
| casClose | 4267 | 5 | — | 0100-giac-1.js |
| ckVerdict | 4272 | 1 | — | 0100-giac-1.js |
| listOf | 4273 | 1 | — | 0100-giac-1.js |
| casCheck | 4274 | 107 | — | 0100-giac-1.js |
| casBoolNum | 4382 | 5 | — | 0100-giac-1.js |
| casDefinite | 4392 | 46 | — | 0100-giac-1.js |
| casPoleFail | 4444 | 28 | — | 0100-giac-1.js |
| casSidesFail | 4476 | 23 | — | 0100-giac-1.js |
| topSplit | 4500 | 9 | — | 0100-giac-1.js |
| casAngled | 4515 | 1 | — | 0100-giac-1.js |
| giacPairExact | 4521 | 12 | — | 0100-giac-1.js |
| casTry | 4533 | 130 | casUsed | 0100-giac-1.js |
| withGiac | 4668 | 19 | — | 0100-giac-1.js |
| undoneMessage | 4687 | 65 | — | 0100-giac-1.js |
| topArgs | 4753 | 10 | — | 0100-giac-1.js |
| engineForm | 4767 | 1 | — | 0100-giac-1.js |
| engineFormOutside | 4768 | 77 | — | 0100-giac-1.js |
| exactAgain | 4856 | 11 | — | 0100-giac-1.js |
| fixIntegral | 4867 | 31 | — | 0100-giac-1.js |
| QUANTITY | 4904 | 15 | — | 0100-giac-1.js |
| quantityName | 4919 | 1 | — | 0100-giac-1.js |
| dimText | 4921 | 12 | — | 0100-giac-1.js |
| mismatchNote | 4933 | 4 | — | 0100-giac-1.js |
| showUnitLine | 4938 | 25 | — | 0100-giac-1.js |
| showPreview | 4971 | 8 | livePending, liveRes | 0100-giac-1.js |
| squashExpr | 4983 | 1 | — | 0100-giac-1.js |
| sameAsTyped | 4984 | 1 | — | 0100-giac-1.js |
| showPreviewIn | 4985 | 36 | — | 0100-giac-1.js |
| inchHint | 5024 | 7 | — | 0100-giac-1.js |
| zeroPowIn | 5035 | 1 | — | 0100-giac-1.js |
| symbolNote | 5038 | 20 | — | 0100-giac-1.js |
| inchNote | 5058 | 11 | — | 0100-giac-1.js |
| cutMessage | 5070 | 6 | — | 0100-giac-1.js |
| commit | 5088 | 12 | committing, stopping | 0100-giac-1.js |
| commitWork | 5100 | 250 | busyTimer, commitWaiting, committing, histPinned, olderLeft, stopping | 0100-giac-1.js |
| keptOpts | 5365 | 1 | — | 0100-giac-1.js |
| keptStale | 5366 | 1 | — | 0100-giac-1.js |
| keptGoesOn | 5368 | 1 | — | 0100-giac-1.js |
| flashRecorded | 5372 | 7 | flashTimer | 0100-giac-1.js |
| keepLine | 5379 | 40 | kept, tapMarks | 0100-giac-1.js |
| keptFit | 5423 | 19 | — | 0100-giac-1.js |
| releaseKept | 5444 | 31 | kept | 0100-giac-1.js |
| keptCut | 5480 | 47 | — | 0100-giac-1.js |
| keptStillNewest | 5528 | 5 | — | 0100-giac-1.js |
| refreshDefined | 5551 | 8 | defCount | 0100-giac-1.js |
| saveArgs | 5561 | 16 | — | 0100-giac-1.js |
| definitionMade | 5577 | 27 | — | 0100-giac-1.js |
| setInput | 5604 | 8 | — | 0100-giac-1.js |
| hasAns | 5618 | 1 | — | 0110-giac-2.js |
| ansResolved | 5619 | 13 | — | 0110-giac-2.js |
| ansAgain | 5637 | 22 | ansLater | 0110-giac-2.js |
| announce | 5682 | 7 | — | 0110-giac-2.js |
| formBoxes | 5715 | 1 | — | 0110-giac-2.js |
| cfRow | 5717 | 1 | — | 0110-giac-2.js |
| cfCol | 5718 | 1 | — | 0110-giac-2.js |
| cfOp | 5719 | 1 | — | 0110-giac-2.js |
| cfBig | 5720 | 1 | — | 0110-giac-2.js |
| cfT | 5721 | 1 | — | 0110-giac-2.js |
| cfLbl | 5722 | 1 | — | 0110-giac-2.js |
| textWidth | 5822 | 1 | — | 0110-giac-2.js |
| cfTeX | 5824 | 1 | — | 0110-giac-2.js |
| renderTeX | 5825 | 4 | — | 0110-giac-2.js |
| scanBox | 5833 | 11 | — | 0110-giac-2.js |
| boxText | 5845 | 5 | — | 0110-giac-2.js |
| isName | 5850 | 1 | — | 0110-giac-2.js |
| asUnknown | 5853 | 5 | — | 0110-giac-2.js |
| formUnknown | 5861 | 1 | — | 0110-giac-2.js |
| formDefinedVar | 5863 | 9 | — | 0110-giac-2.js |
| formVar | 5873 | 5 | — | 0110-giac-2.js |
| formValue | 5878 | 10 | — | 0110-giac-2.js |
| eqNames | 5889 | 4 | — | 0110-giac-2.js |
| countEq | 5893 | 1 | — | 0110-giac-2.js |
| formProblems | 5895 | 36 | — | 0110-giac-2.js |
| formMissing | 5932 | 9 | — | 0110-giac-2.js |
| openForm | 5942 | 123 | editTarget | 0110-giac-2.js |
| makeFormBox | 6065 | 47 | editTarget | 0110-giac-2.js |
| parseMatrix | 6127 | 24 | — | 0110-giac-2.js |
| matrixLayout | 6151 | 50 | — | 0110-giac-2.js |
| saveMatrixCells | 6201 | 3 | — | 0110-giac-2.js |
| buildMatrixGrid | 6205 | 34 | editTarget | 0110-giac-2.js |
| cellPos | 6240 | 7 | — | 0110-giac-2.js |
| showCellPos | 6247 | 5 | — | 0110-giac-2.js |
| matrixExpr | 6252 | 26 | — | 0110-giac-2.js |
| equationsLayout | 6280 | 10 | — | 0110-giac-2.js |
| saveEqCells | 6290 | 1 | — | 0110-giac-2.js |
| buildEquations | 6291 | 34 | editTarget | 0110-giac-2.js |
| eqHint | 6325 | 2 | — | 0110-giac-2.js |
| removeEquation | 6327 | 10 | — | 0110-giac-2.js |
| eqVarNames | 6338 | 6 | — | 0110-giac-2.js |
| eqSide | 6345 | 5 | — | 0110-giac-2.js |
| solveExpr | 6350 | 13 | — | 0110-giac-2.js |
| matrixProblem | 6364 | 4 | — | 0110-giac-2.js |
| closeForm | 6368 | 11 | editTarget | 0110-giac-2.js |
| formNext | 6380 | 4 | — | 0110-giac-2.js |
| focusBox | 6387 | 8 | editTarget | 0110-giac-2.js |
| formMove | 6396 | 11 | — | 0110-giac-2.js |
| formEnter | 6410 | 17 | — | 0110-giac-2.js |
| formChanged | 6427 | 67 | — | 0110-giac-2.js |
| revealResult | 6498 | 14 | — | 0110-giac-2.js |
| formInsert | 6513 | 17 | — | 0110-giac-2.js |
| formCalculate | 6530 | 16 | editTarget | 0110-giac-2.js |
| formSnapshot | 6563 | 8 | — | 0110-giac-2.js |
| formRestore | 6571 | 8 | — | 0110-giac-2.js |
| formRemember | 6580 | 19 | — | 0110-giac-2.js |
| keepDraft | 6602 | 5 | — | 0110-giac-2.js |
| updateFormBar | 6607 | 5 | — | 0110-giac-2.js |
| formStep | 6613 | 14 | — | 0110-giac-2.js |
| formClear | 6627 | 10 | editTarget | 0110-giac-2.js |
| formMenu | 6638 | 23 | — | 0110-giac-2.js |
| matrixCells | 6662 | 10 | — | 0110-giac-2.js |
| setMatrixCells | 6672 | 12 | editTarget | 0110-giac-2.js |
| matrixEdit | 6685 | 8 | — | 0110-giac-2.js |
| pastedDecimals | 6702 | 11 | — | 0110-giac-2.js |
| pasteValue | 6715 | 6 | — | 0110-giac-2.js |
| ungroupPasted | 6723 | 10 | — | 0110-giac-2.js |
| pastedValues | 6734 | 12 | — | 0110-giac-2.js |
| pasteText | 6748 | 6 | — | 0110-giac-2.js |
| pasteChoice | 6754 | 60 | — | 0110-giac-2.js |
| pastedExpr | 6821 | 9 | — | 0110-giac-2.js |
| pasteToHistory | 6830 | 29 | — | 0110-giac-2.js |
| undoPasteToHistory | 6859 | 27 | — | 0110-giac-2.js |
| parseBlock | 6886 | 17 | — | 0110-giac-2.js |
| formPaste | 6903 | 42 | — | 0110-giac-2.js |
| splitTop | 6947 | 11 | — | 0110-giac-2.js |
| formFromExpr | 6958 | 41 | — | 0110-giac-2.js |
| markFaultyBox | 7001 | 8 | — | 0110-giac-2.js |
| hasX | 7015 | 1 | — | 0110-giac-2.js |
| hasVar | 7016 | 1 | — | 0110-giac-2.js |
| r6 | 7017 | 1 | — | 0110-giac-2.js |
| eqVars | 7018 | 4 | — | 0110-giac-2.js |
| formGraphable | 7022 | 19 | — | 0110-giac-2.js |
| resultNumbers | 7042 | 11 | — | 0110-giac-2.js |
| around | 7053 | 1 | — | 0110-giac-2.js |
| pairText | 7054 | 1 | — | 0110-giac-2.js |
| formGraph | 7055 | 83 | — | 0120-giac-3.js |
| plotMatrixRows | 7139 | 11 | — | 0120-giac-3.js |
| plotSystem | 7151 | 15 | — | 0120-giac-3.js |
| matrixRows | 7177 | 15 | — | 0120-giac-3.js |
| graphRoute | 7192 | 32 | — | 0120-giac-3.js |
| graphOf | 7224 | 23 | — | 0120-giac-3.js |
| graphLabel | 7248 | 2 | — | 0120-giac-3.js |
| plottable | 7255 | 3 | — | 0120-giac-3.js |
| updateNextBox | 7264 | 1 | — | 0120-giac-3.js |
| beforeClose | 7266 | 4 | — | 0120-giac-3.js |
| selectBox | 7272 | 17 | — | 0120-giac-3.js |
| firstPart | 7291 | 5 | — | 0120-giac-3.js |
| referenceParts | 7309 | 1 | — | 0120-giac-3.js |
| referenceText | 7310 | 1 | — | 0120-giac-3.js |
| replaceRefs | 7311 | 1 | — | 0120-giac-3.js |
| lineRefs | 7313 | 1 | — | 0120-giac-3.js |
| expandLineRefs | 7314 | 20 | — | 0120-giac-3.js |
| expandHistRefs | 7336 | 16 | — | 0120-giac-3.js |
| rowValue | 7357 | 7 | — | 0120-giac-3.js |
| insertText | 7367 | 7 | — | 0120-giac-3.js |
| wrapValue | 7374 | 12 | — | 0120-giac-3.js |
| shownRoundNote | 7388 | 7 | — | 0120-giac-3.js |
| roundHowText | 7396 | 5 | — | 0120-giac-3.js |
| legacyInsertText | 7402 | 20 | — | 0120-giac-3.js |
| approxDecimal | 7427 | 4 | — | 0120-giac-3.js |
| halfUlp | 7432 | 5 | — | 0120-giac-3.js |
| keptValue | 7444 | 7 | — | 0120-giac-3.js |
| applyUnc | 7453 | 10 | — | 0120-giac-3.js |
| settlePM | 7467 | 1 | — | 0120-giac-3.js |
| settleUnc | 7472 | 21 | — | 0120-giac-3.js |
| pmRight | 7511 | 1 | — | 0120-giac-3.js |
| NUM_APPROXED | 7512 | 1 | — | 0120-giac-3.js |
| lossKind | 7513 | 14 | — | 0120-giac-3.js |
| decNoEndZeros | 7528 | 1 | — | 0120-giac-3.js |
| lossFound | 7531 | 17 | — | 0120-giac-3.js |
| settleLoss | 7550 | 31 | — | 0120-giac-3.js |
| lossPreview | 7583 | 6 | — | 0120-giac-3.js |
| decParts | 7591 | 6 | — | 0120-giac-3.js |
| sigDigits | 7598 | 1 | — | 0120-giac-3.js |
| roundSig | 7600 | 12 | — | 0120-giac-3.js |
| decAgree | 7613 | 7 | — | 0120-giac-3.js |
| curPrecision | 7621 | 1 | — | 0120-giac-3.js |
| ansPrecision | 7625 | 1 | — | 0120-giac-3.js |
| ansBack | 7641 | 10 | ansLater | 0120-giac-3.js |
| bigGet | 7660 | 1 | — | 0120-giac-3.js |
| forgetWorked | 7663 | 1 | — | 0120-giac-3.js |
| bigTried | 7664 | 1 | — | 0120-giac-3.js |
| hpGet | 7665 | 1 | — | 0120-giac-3.js |
| selUnc | 7669 | 5 | — | 0120-giac-3.js |
| lineUsable | 7675 | 1 | — | 0120-giac-3.js |
| bigDecimal | 7677 | 3 | — | 0120-giac-3.js |
| shownDecimal | 7681 | 5 | — | 0120-giac-3.js |
| refApprox | 7687 | 10 | — | 0120-giac-3.js |
| refineRefs | 7701 | 30 | — | 0120-giac-3.js |
| lineAgain | 7736 | 1 | — | 0120-giac-3.js |
| bigExact | 7737 | 29 | — | 0120-giac-3.js |
| endsWithValue | 7779 | 11 | — | 0120-giac-3.js |
| startsWithValue | 7791 | 6 | — | 0120-giac-3.js |
| isFunctionName | 7797 | 4 | — | 0120-giac-3.js |
| insertResult | 7802 | 36 | tapRef | 0120-giac-3.js |
| addTapMark | 7840 | 9 | — | 0120-giac-3.js |
| dropTapMark | 7849 | 1 | tapMarks | 0120-giac-3.js |
| pruneTapMarks | 7851 | 6 | tapMarks | 0120-giac-3.js |
| tapMarkOf | 7857 | 1 | — | 0120-giac-3.js |
| paintTapMark | 7858 | 8 | — | 0120-giac-3.js |
| paintTapMarks | 7866 | 1 | — | 0120-giac-3.js |
| renderHistory | 7874 | 39 | histPinned, olderLeft | 0120-giac-3.js |
| drawOlderLater | 7913 | 4 | — | 0120-giac-3.js |
| drawOlder | 7917 | 14 | olderLeft | 0120-giac-3.js |
| drawAllOlder | 7932 | 1 | — | 0120-giac-3.js |
| prettyExpr | 7936 | 12 | — | 0120-giac-3.js |
| historyItem | 7949 | 61 | — | 0120-giac-3.js |
| fitResultBox | 8012 | 21 | — | 0120-giac-3.js |
| fitMatrices | 8038 | 16 | — | 0120-giac-3.js |
| oneItems | 8060 | 1 | — | 0120-giac-3.js |
| oneLinesOff | 8061 | 1 | — | 0120-giac-3.js |
| oneLineMay | 8062 | 11 | — | 0120-giac-3.js |
| oneLines | 8073 | 14 | — | 0120-giac-3.js |
| edgeFade | 8089 | 6 | — | 0120-giac-3.js |
| fadeSel | 8099 | 1 | — | 0120-giac-3.js |
| fadesIn | 8100 | 6 | — | 0120-giac-3.js |
| dropStrayClick | 8113 | 9 | — | 0120-giac-3.js |
| bindLongPress | 8122 | 22 | — | 0120-giac-3.js |
| placeNumbers | 8148 | 45 | numQ | 0120-giac-3.js |
| lineFsMax | 8199 | 1 | — | 0120-giac-3.js |
| lineFsApply | 8200 | 8 | — | 0120-giac-3.js |
| lineSizeSheet | 8208 | 34 | sheetResolve | 0120-giac-3.js |
| historyMenu | 8242 | 89 | — | 0120-giac-3.js |
| functionOfX | 8334 | 8 | — | 0120-giac-3.js |
| outerParens | 8343 | 9 | — | 0120-giac-3.js |

### next steps and details (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| nextSteps | 8362 | 57 | — | 0130-next-steps-and-details-1.js |
| moneyOf | 8421 | 7 | — | 0130-next-steps-and-details-1.js |
| toolWith | 8431 | 9 | — | 0130-next-steps-and-details-1.js |
| convertWith | 8441 | 13 | — | 0130-next-steps-and-details-1.js |
| runStep | 8454 | 4 | — | 0130-next-steps-and-details-1.js |
| runStepOnly | 8458 | 11 | — | 0130-next-steps-and-details-1.js |
| keepWithOpts | 8470 | 9 | — | 0130-next-steps-and-details-1.js |
| refreshSteps | 8482 | 3 | — | 0130-next-steps-and-details-1.js |
| refreshStepsNow | 8485 | 13 | — | 0130-next-steps-and-details-1.js |
| vtDec | 8505 | 6 | — | 0130-next-steps-and-details-1.js |
| vtScale | 8511 | 1 | — | 0130-next-steps-and-details-1.js |
| vtText | 8512 | 6 | — | 0130-next-steps-and-details-1.js |
| vtXs | 8519 | 25 | — | 0130-next-steps-and-details-1.js |
| vtValue | 8546 | 20 | — | 0130-next-steps-and-details-1.js |
| openValueTable | 8566 | 104 | — | 0130-next-steps-and-details-1.js |
| detailRows | 8679 | 40 | — | 0130-next-steps-and-details-1.js |
| openWhole | 8726 | 189 | wvCancel | 0130-next-steps-and-details-1.js |
| openDetails | 8915 | 64 | sheetResolve | 0130-next-steps-and-details-1.js |
| detailGraph | 8980 | 31 | — | 0130-next-steps-and-details-1.js |
| unitRows | 9012 | 20 | — | 0130-next-steps-and-details-1.js |
| rowActions | 9032 | 7 | — | 0130-next-steps-and-details-1.js |
| stepSplit | 10144 | 12 | — | 0140-next-steps-and-details-2.js |
| stepRaw | 10156 | 22 | — | 0140-next-steps-and-details-2.js |
| stepFits | 10179 | 2 | — | 0140-next-steps-and-details-2.js |
| factoredAnswer | 10182 | 1 | — | 0140-next-steps-and-details-2.js |
| stepJob | 10186 | 16 | — | 0140-next-steps-and-details-2.js |
| STEP_OPTS | 10203 | 1 | — | 0140-next-steps-and-details-2.js |
| stepKeepOpts | 10207 | 1 | — | 0140-next-steps-and-details-2.js |
| stepNum | 10208 | 12 | — | 0140-next-steps-and-details-2.js |
| stepValues | 10220 | 9 | — | 0140-next-steps-and-details-2.js |
| stepCheck | 10231 | 60 | — | 0140-next-steps-and-details-2.js |
| stepCheck2 | 10293 | 37 | — | 0140-next-steps-and-details-2.js |
| openSteps | 10332 | 117 | histPinned, sheetResolve | 0140-next-steps-and-details-2.js |
| historyChanged | 10450 | 7 | — | 0140-next-steps-and-details-2.js |

### a line of the history edited in place (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| showFromBand | 10492 | 7 | fromBand | 0150-a-line-of-the.js |
| hideFromBand | 10499 | 1 | fromBand | 0150-a-line-of-the.js |
| editFromBand | 10500 | 8 | — | 0150-a-line-of-the.js |
| ANGLE_NAME | 10513 | 1 | — | 0150-a-line-of-the.js |
| lineOpts | 10514 | 1 | — | 0150-a-line-of-the.js |
| angleNote | 10515 | 6 | — | 0150-a-line-of-the.js |
| startHistEdit | 10521 | 26 | histEdit | 0150-a-line-of-the.js |
| markEditing | 10547 | 1 | — | 0150-a-line-of-the.js |
| syncLiveRow | 10555 | 59 | — | 0150-a-line-of-the.js |
| liveCell | 10621 | 41 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| fromCell | 10663 | 7 | — | 0150-a-line-of-the.js |
| caretX | 10672 | 1 | — | 0150-a-line-of-the.js |
| liveCaret | 10681 | 9 | — | 0150-a-line-of-the.js |
| liveCellOff | 10690 | 7 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| cellSpot | 10700 | 14 | — | 0150-a-line-of-the.js |
| revealCaret | 10714 | 16 | histPinned | 0150-a-line-of-the.js |
| queueLive | 10730 | 1 | liveQ | 0150-a-line-of-the.js |
| endHistEdit | 10735 | 11 | histEdit | 0150-a-line-of-the.js |
| defName | 10747 | 1 | — | 0150-a-line-of-the.js |
| escRe | 10748 | 1 | — | 0150-a-line-of-the.js |
| usesName | 10749 | 1 | — | 0150-a-line-of-the.js |
| ansUses | 10751 | 1 | — | 0150-a-line-of-the.js |
| keptUses | 10754 | 1 | — | 0150-a-line-of-the.js |
| askUsesOf | 10761 | 8 | — | 0150-a-line-of-the.js |
| mayHide | 10773 | 1 | — | 0150-a-line-of-the.js |
| fillUses | 10774 | 1 | — | 0150-a-line-of-the.js |
| usesNow | 10776 | 6 | — | 0150-a-line-of-the.js |
| refsAt | 10785 | 1 | — | 0150-a-line-of-the.js |
| ansGone | 10788 | 10 | — | 0150-a-line-of-the.js |
| ansIdx | 10799 | 1 | — | 0150-a-line-of-the.js |
| withAns | 10800 | 13 | — | 0150-a-line-of-the.js |
| editRefs | 10817 | 11 | — | 0150-a-line-of-the.js |
| memValue | 10832 | 7 | — | 0150-a-line-of-the.js |
| snapEntry | 10846 | 1 | — | 0150-a-line-of-the.js |
| putEntry | 10847 | 1 | — | 0150-a-line-of-the.js |
| recalcLine | 10849 | 42 | — | 0150-a-line-of-the.js |
| hasHistoryRoom | 10896 | 14 | — | 0150-a-line-of-the.js |
| editDependents | 10914 | 8 | — | 0150-a-line-of-the.js |
| dependentsOf | 10922 | 18 | — | 0150-a-line-of-the.js |
| isAnsNow | 10943 | 1 | — | 0150-a-line-of-the.js |
| engineAsHistory | 10944 | 11 | — | 0150-a-line-of-the.js |
| redrawEntries | 10955 | 9 | — | 0150-a-line-of-the.js |
| revealHistLine | 10968 | 33 | histPinned, histReveal | 0150-a-line-of-the.js |
| flashLines | 11002 | 11 | — | 0150-a-line-of-the.js |
| applyHistEdit | 11016 | 153 | histEdit | 0150-a-line-of-the.js |
| tapButton | 11170 | 6 | — | 0150-a-line-of-the.js |
| sheet | 11179 | 18 | sheetResolve | 0150-a-line-of-the.js |
| closeSheet | 11197 | 9 | sheetResolve | 0150-a-line-of-the.js |
| confirmSheet | 11206 | 3 | — | 0150-a-line-of-the.js |
| MOVED | 11227 | 6 | — | 0150-a-line-of-the.js |
| buildDrawer | 11233 | 21 | — | 0150-a-line-of-the.js |
| openDrawer | 11254 | 6 | — | 0150-a-line-of-the.js |
| closeDrawer | 11260 | 8 | — | 0150-a-line-of-the.js |
| historyActions | 11270 | 12 | — | 0150-a-line-of-the.js |
| menuAction | 11285 | 24 | — | 0150-a-line-of-the.js |
| emptyHistoryToast | 11317 | 5 | — | 0150-a-line-of-the.js |
| clearAllHistory | 11322 | 38 | clearUndo, histNo | 0150-a-line-of-the.js |
| remapRefsOutside | 11361 | 15 | undoText | 0150-a-line-of-the.js |
| layers | 11390 | 17 | — | 0150-a-line-of-the.js |
| panel | 11409 | 39 | — | 0150-a-line-of-the.js |
| pinAnswer | 11454 | 64 | — | 0150-a-line-of-the.js |
| fitTitle | 11521 | 7 | — | 0150-a-line-of-the.js |
| closePanel | 11529 | 13 | — | 0150-a-line-of-the.js |

### examples

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| takeNextOpts | 11550 | 1 | nextOpts | 0160-examples.js |
| STARTERS | 11555 | 14 | — | 0160-examples.js |
| runStarter | 11569 | 6 | nextOpts | 0160-examples.js |
| useExample | 11719 | 5 | — | 0160-examples.js |
| openExamples | 11724 | 31 | — | 0160-examples.js |

### catalogs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| loadCatalog | 11758 | 29 | — | 0170-catalogs.js |
| addRegionCurrency | 11793 | 7 | — | 0170-catalogs.js |
| catName | 11837 | 1 | — | 0170-catalogs.js |
| openCatalog | 11956 | 73 | — | 0170-catalogs.js |
| catalogRow | 12029 | 31 | — | 0170-catalogs.js |
| functionTemplate | 12062 | 11 | — | 0170-catalogs.js |
| useItem | 12073 | 5 | — | 0170-catalogs.js |
| unitText | 12115 | 5 | — | 0170-catalogs.js |
| loadSugData | 12120 | 7 | sugLoading | 0170-catalogs.js |
| buildSugData | 12127 | 26 | sugData | 0170-catalogs.js |
| sugContext | 12155 | 16 | — | 0170-catalogs.js |
| lookupUnit | 12171 | 15 | — | 0170-catalogs.js |
| unitsIn | 12188 | 14 | — | 0170-catalogs.js |
| unitNote | 12202 | 1 | — | 0170-catalogs.js |
| conversionChips | 12204 | 13 | — | 0170-catalogs.js |
| nameChips | 12219 | 40 | — | 0170-catalogs.js |
| unitCategory | 12260 | 4 | — | 0170-catalogs.js |
| showSuggest | 12264 | 11 | — | 0170-catalogs.js |
| applySuggest | 12276 | 16 | — | 0170-catalogs.js |
| ARG_WORDS | 12297 | 40 | — | 0170-catalogs.js |
| ARG_FUNCS | 12339 | 62 | — | 0170-catalogs.js |
| argContext | 12406 | 18 | — | 0170-catalogs.js |
| updateArgHint | 12424 | 32 | ahHidden, ahOpen | 0170-catalogs.js |
| updateSuggest | 12460 | 12 | — | 0170-catalogs.js |

### plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| kindName | 12488 | 1 | — | 0180-plot.js |
| topParts | 12490 | 12 | — | 0180-plot.js |
| topEquals | 12503 | 9 | — | 0180-plot.js |
| lineItems | 12515 | 28 | — | 0180-plot.js |
| equal2dKey | 12547 | 1 | — | 0180-plot.js |
| equal2dFor | 12548 | 9 | — | 0180-plot.js |
| plotItems | 12557 | 7 | — | 0180-plot.js |
| itemDefines | 12567 | 1 | — | 0180-plot.js |
| boxKind | 12581 | 1 | — | 0180-plot.js |
| tRange | 12583 | 1 | — | 0180-plot.js |
| sampleCurve | 12585 | 27 | — | 0180-plot.js |
| marchCells | 12614 | 48 | — | 0180-plot.js |
| gridAxis | 12662 | 1 | — | 0180-plot.js |
| computeImplicit | 12664 | 50 | — | 0180-plot.js |
| implicitWindow | 12715 | 8 | — | 0180-plot.js |
| shownExpr | 12726 | 1 | — | 0180-plot.js |
| setItems | 12727 | 28 | — | 0180-plot.js |

### sliders (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| slIsLetter | 12767 | 1 | — | 0190-sliders.js |
| sliderLetters | 12769 | 13 | — | 0190-sliders.js |
| withSliders | 12783 | 4 | — | 0190-sliders.js |
| sliderOf | 12790 | 9 | — | 0190-sliders.js |
| sliderSet | 12799 | 5 | — | 0190-sliders.js |
| sliderNum | 12805 | 5 | — | 0190-sliders.js |
| sliderValues | 12810 | 5 | — | 0190-sliders.js |
| sliderShown | 12815 | 1 | — | 0190-sliders.js |
| sliderBox | 12818 | 125 | sheetResolve | 0190-sliders.js |
| sliderRedraw2d | 12944 | 22 | — | 0190-sliders.js |
| sliderGif | 12968 | 39 | — | 0190-sliders.js |
| frameWithBand | 13008 | 12 | — | 0190-sliders.js |
| closedCurve | 13022 | 6 | — | 0190-sliders.js |
| selfCrossings | 13034 | 35 | — | 0190-sliders.js |
| crossesItself | 13069 | 38 | — | 0190-sliders.js |
| overlapShare | 13110 | 36 | — | 0190-sliders.js |
| curvesBoxOf | 13146 | 1 | — | 0190-sliders.js |
| curveValue | 13147 | 14 | — | 0190-sliders.js |
| curveToolsChanged | 13161 | 23 | — | 0190-sliders.js |
| computeCurves | 13184 | 9 | — | 0190-sliders.js |
| curvesBox | 13194 | 8 | — | 0190-sliders.js |
| drawCurves | 13202 | 19 | — | 0190-sliders.js |
| nearestCurvePoint | 13222 | 10 | — | 0190-sliders.js |
| openPlot | 13232 | 197 | — | 0190-sliders.js |
| openPlotWith | 13437 | 30 | — | 0190-sliders.js |
| askEngine | 13473 | 4 | — | 0190-sliders.js |
| numValue | 13481 | 4 | — | 0190-sliders.js |
| exactText | 13486 | 4 | — | 0190-sliders.js |
| applyPending | 13491 | 45 | — | 0190-sliders.js |
| compute | 13536 | 92 | — | 0190-sliders.js |
| autoView | 13628 | 50 | — | 0190-sliders.js |
| ctlRoom | 13679 | 4 | — | 0190-sliders.js |
| withoutRoom | 13684 | 5 | — | 0190-sliders.js |
| gifRoom | 13690 | 5 | — | 0190-sliders.js |
| niceStep | 13695 | 6 | — | 0190-sliders.js |
| engineNum | 13702 | 3 | — | 0190-sliders.js |
| fmt | 13706 | 7 | — | 0190-sliders.js |
| gridValues | 13715 | 8 | — | 0190-sliders.js |
| viewOk | 13724 | 4 | — | 0190-sliders.js |
| draw | 13728 | 108 | — | 0190-sliders.js |
| drawAreaEdges | 13839 | 27 | — | 0190-sliders.js |
| shortValue | 13868 | 10 | — | 0190-sliders.js |
| zoom | 13878 | 11 | — | 0190-sliders.js |
| setupPlotGestures | 13909 | 134 | — | 0190-sliders.js |
| showPoint | 14043 | 22 | — | 0190-sliders.js |

### calculus in the 2D graph

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildCalc2d | 14069 | 45 | — | 0200-calculus-in-the-2d.js |
| measRound | 14118 | 1 | — | 0200-calculus-in-the-2d.js |
| measShow | 14119 | 4 | — | 0200-calculus-in-the-2d.js |
| measAnswer | 14124 | 13 | — | 0200-calculus-in-the-2d.js |
| measBegin | 14140 | 4 | — | 0200-calculus-in-the-2d.js |
| measSeen | 14144 | 1 | — | 0200-calculus-in-the-2d.js |
| buildMeasure2d | 14145 | 14 | — | 0200-calculus-in-the-2d.js |
| measTap | 14160 | 27 | — | 0200-calculus-in-the-2d.js |
| calcFunctionsChanged | 14187 | 6 | — | 0200-calculus-in-the-2d.js |
| drawTangent | 14197 | 17 | — | 0200-calculus-in-the-2d.js |
| markFeatures | 14218 | 42 | — | 0200-calculus-in-the-2d.js |

### integrals for lengths, areas, volumes and surfaces (exact or numeric)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| iOpts | 14270 | 1 | — | 0210-integrals-for-lengths-areas.js |
| sampleOpts | 14274 | 1 | — | 0210-integrals-for-lengths-areas.js |
| fullTurn | 14275 | 1 | — | 0210-integrals-for-lengths-areas.js |
| subXY | 14277 | 6 | — | 0210-integrals-for-lengths-areas.js |
| absBars | 14286 | 10 | — | 0210-integrals-for-lengths-areas.js |
| recipSqrt | 14297 | 10 | — | 0210-integrals-for-lengths-areas.js |
| symText | 14308 | 6 | — | 0210-integrals-for-lengths-areas.js |
| exactIntegral | 14319 | 22 | — | 0210-integrals-for-lengths-areas.js |
| sumVector | 14343 | 8 | — | 0210-integrals-for-lengths-areas.js |
| tsIntegral | 14356 | 19 | — | 0210-integrals-for-lengths-areas.js |
| tsResult | 14377 | 7 | — | 0210-integrals-for-lengths-areas.js |
| trustedDigits | 14384 | 1 | — | 0210-integrals-for-lengths-areas.js |
| gkParts | 14391 | 13 | — | 0210-integrals-for-lengths-areas.js |
| tsAnnulus | 14410 | 18 | — | 0210-integrals-for-lengths-areas.js |
| tsDisk | 14428 | 1 | — | 0210-integrals-for-lengths-areas.js |
| roundIntegrand | 14430 | 11 | — | 0210-integrals-for-lengths-areas.js |
| simpsonRect | 14443 | 27 | — | 0210-integrals-for-lengths-areas.js |
| fmtV | 14470 | 1 | — | 0210-integrals-for-lengths-areas.js |
| bestValue | 14472 | 4 | — | 0210-integrals-for-lengths-areas.js |
| sumValues | 14477 | 13 | — | 0210-integrals-for-lengths-areas.js |
| shownValue | 14490 | 1 | — | 0210-integrals-for-lengths-areas.js |
| valueShown | 14498 | 1 | — | 0210-integrals-for-lengths-areas.js |
| exactForm | 14500 | 6 | — | 0210-integrals-for-lengths-areas.js |

### only where the functions have real values (1.9.3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| simpleIn | 14519 | 22 | — | 0220-only-where-the-functions.js |
| realSamples | 14542 | 5 | — | 0220-only-where-the-functions.js |
| nonRealAt | 14548 | 5 | — | 0220-only-where-the-functions.js |
| realEdge | 14555 | 16 | — | 0220-only-where-the-functions.js |
| realIntervals | 14574 | 25 | — | 0220-only-where-the-functions.js |
| intersectParts | 14600 | 8 | — | 0220-only-where-the-functions.js |
| realParts | 14612 | 12 | — | 0220-only-where-the-functions.js |
| rangeNums | 14625 | 6 | — | 0220-only-where-the-functions.js |
| partsText | 14632 | 1 | — | 0220-only-where-the-functions.js |
| realNote | 14633 | 2 | — | 0220-only-where-the-functions.js |
| noRealText | 14635 | 1 | — | 0220-only-where-the-functions.js |
| infiniteText | 14636 | 1 | — | 0220-only-where-the-functions.js |
| symInfo | 14642 | 14 | — | 0220-only-where-the-functions.js |
| curveLength | 14659 | 24 | — | 0220-only-where-the-functions.js |
| computeLength | 14686 | 62 | — | 0220-only-where-the-functions.js |

### area (2D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildArea2d | 14754 | 56 | — | 0230-area.js |
| syncAreaBox | 14811 | 8 | — | 0230-area.js |
| setAreaOpen | 14821 | 11 | — | 0230-area.js |
| revToggled | 14834 | 11 | — | 0230-area.js |
| revFailed | 14853 | 6 | — | 0230-area.js |
| revLit | 14859 | 1 | — | 0230-area.js |
| revTo3d | 14860 | 25 | — | 0230-area.js |
| revHint | 14887 | 13 | — | 0230-area.js |
| revReady | 14902 | 7 | — | 0230-area.js |
| buildShapes | 14913 | 27 | — | 0230-area.js |
| buildShapes2d | 14940 | 1 | — | 0230-area.js |
| drawShape2d | 14943 | 10 | — | 0230-area.js |
| areaFunctionsChanged | 14954 | 19 | — | 0230-area.js |
| areaG | 14973 | 1 | — | 0230-area.js |
| areaTyped | 14977 | 1 | — | 0230-area.js |
| areaPairChanged | 14978 | 64 | — | 0230-area.js |
| areaEdgeMoved | 15045 | 16 | — | 0230-area.js |
| findCrossings | 15063 | 32 | — | 0230-area.js |
| niceNumber | 15097 | 14 | — | 0230-area.js |
| short | 15111 | 1 | — | 0230-area.js |
| numberPart | 15113 | 4 | — | 0230-area.js |
| splitRoots | 15118 | 8 | — | 0230-area.js |
| computeArea | 15129 | 10 | — | 0230-area.js |
| areaKey | 15140 | 4 | — | 0230-area.js |
| showAreaMode | 15144 | 7 | — | 0230-area.js |
| setAreaMode | 15151 | 11 | — | 0230-area.js |
| revealArea | 15163 | 9 | — | 0230-area.js |
| computeAreaOnly | 15173 | 72 | — | 0230-area.js |
| numberPartVec | 15245 | 1 | — | 0230-area.js |
| seriesY | 15248 | 11 | — | 0230-area.js |
| drawArea | 15259 | 88 | — | 0230-area.js |
| fmtK | 15348 | 5 | — | 0230-area.js |
| revState | 15354 | 4 | — | 0230-area.js |
| revUndoable | 15358 | 12 | — | 0230-area.js |
| revRestore | 15370 | 7 | — | 0230-area.js |
| revOpen | 15378 | 1 | — | 0230-area.js |

### solids of revolution (2D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| revParen | 15397 | 1 | — | 0240-solids-of-revolution.js |
| revMinus | 15398 | 1 | — | 0240-solids-of-revolution.js |
| revPretty | 15400 | 1 | — | 0240-solids-of-revolution.js |
| revArc | 15405 | 9 | — | 0240-solids-of-revolution.js |
| revAt | 15415 | 1 | — | 0240-solids-of-revolution.js |
| revSolve | 15418 | 9 | — | 0240-solids-of-revolution.js |
| revCuts | 15431 | 33 | — | 0240-solids-of-revolution.js |
| revSamplesOf | 15465 | 6 | — | 0240-solids-of-revolution.js |
| revPieces | 15472 | 5 | — | 0240-solids-of-revolution.js |
| revIntegral | 15480 | 19 | — | 0240-solids-of-revolution.js |
| revConst | 15500 | 5 | — | 0240-solids-of-revolution.js |
| revSolid | 15510 | 3 | — | 0240-solids-of-revolution.js |
| revWashers | 15514 | 54 | — | 0240-solids-of-revolution.js |
| pieceCuts | 15569 | 1 | — | 0240-solids-of-revolution.js |
| revShells | 15571 | 137 | — | 0240-solids-of-revolution.js |
| revSymmetric | 15709 | 13 | — | 0240-solids-of-revolution.js |
| computeSections | 15736 | 77 | — | 0240-solids-of-revolution.js |
| buildRevolution | 15816 | 141 | — | 0240-solids-of-revolution.js |
| revPappus | 15960 | 30 | — | 0240-solids-of-revolution.js |
| revRow | 15992 | 11 | — | 0240-solids-of-revolution.js |
| revShow | 16005 | 4 | — | 0240-solids-of-revolution.js |
| revCurves | 16021 | 1 | — | 0240-solids-of-revolution.js |
| canTurn | 16022 | 1 | — | 0240-solids-of-revolution.js |
| noFnReason | 16024 | 11 | — | 0240-solids-of-revolution.js |
| syncCurveMode | 16036 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidExprs | 16049 | 6 | — | 0240-solids-of-revolution.js |
| radValue | 16056 | 4 | — | 0240-solids-of-revolution.js |
| radText | 16060 | 5 | — | 0240-solids-of-revolution.js |
| curveSolidShape | 16071 | 204 | — | 0240-solids-of-revolution.js |
| curveEnd | 16277 | 16 | — | 0240-solids-of-revolution.js |
| computeCurveSolid | 16294 | 163 | iRad | 0240-solids-of-revolution.js |
| curveSurfRows | 16460 | 18 | — | 0240-solids-of-revolution.js |
| noSurfText | 16478 | 1 | — | 0240-solids-of-revolution.js |
| halfAngleSpeed | 16481 | 22 | — | 0240-solids-of-revolution.js |
| halfAnglePieces | 16505 | 18 | — | 0240-solids-of-revolution.js |
| curveSpeed | 16525 | 5 | — | 0240-solids-of-revolution.js |
| drawCurveSolid | 16532 | 23 | — | 0240-solids-of-revolution.js |
| curveSolid3d | 16557 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidModel | 16570 | 64 | — | 0240-solids-of-revolution.js |
| computeRevolution | 16636 | 112 | — | 0240-solids-of-revolution.js |
| drawRevAxis | 16750 | 28 | — | 0240-solids-of-revolution.js |

### partial derivatives (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| partialOf | 16785 | 13 | — | 0250-partial-derivatives.js |
| buildPartial3d | 16798 | 30 | — | 0250-partial-derivatives.js |
| partialSurfacesChanged | 16828 | 8 | — | 0250-partial-derivatives.js |

### volume (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SHAPES3D | 16850 | 1 | — | 0260-volume.js |
| shapeTo3d | 16852 | 7 | — | 0260-volume.js |
| buildVolume3d | 16859 | 143 | — | 0260-volume.js |
| volumeAuto | 17004 | 10 | — | 0260-volume.js |
| volumeAndSurface | 17016 | 6 | — | 0260-volume.js |
| drawSphere | 17024 | 25 | — | 0260-volume.js |
| clearVolume | 17050 | 8 | — | 0260-volume.js |
| setVolumeShade | 17060 | 15 | — | 0260-volume.js |
| solidNow | 17083 | 7 | — | 0260-volume.js |
| showSolidValues | 17090 | 17 | — | 0260-volume.js |
| solidRefresh | 17108 | 4 | — | 0260-volume.js |
| closeVolumeBox | 17113 | 6 | — | 0260-volume.js |
| volumeSurfacesChanged | 17120 | 30 | — | 0260-volume.js |
| volumeSetup | 17151 | 10 | — | 0260-volume.js |
| realRegion | 17171 | 9 | — | 0260-volume.js |
| findRealRegion | 17180 | 58 | — | 0260-volume.js |
| signChanges | 17239 | 9 | — | 0260-volume.js |
| polar | 17248 | 1 | — | 0260-volume.js |
| regionExpr | 17251 | 6 | — | 0260-volume.js |
| regionNumeric | 17259 | 10 | — | 0260-volume.js |
| regionDigits | 17270 | 1 | — | 0260-volume.js |
| regionExact | 17276 | 1 | — | 0260-volume.js |
| regionIntegral | 17279 | 9 | — | 0260-volume.js |
| aboutValue | 17289 | 1 | — | 0260-volume.js |
| computeVolume | 17292 | 32 | — | 0260-volume.js |
| encOffer | 17327 | 9 | — | 0260-volume.js |
| computeSurface | 17338 | 64 | — | 0260-volume.js |
| encD | 17425 | 1 | — | 0260-volume.js |
| encGrid | 17427 | 5 | — | 0260-volume.js |
| encParts | 17433 | 22 | — | 0260-volume.js |
| encEdge | 17457 | 14 | — | 0260-volume.js |
| nearSimples | 17472 | 12 | — | 0260-volume.js |
| nearSimple | 17484 | 1 | — | 0260-volume.js |
| shiftSq | 17486 | 1 | — | 0260-volume.js |
| encValues | 17488 | 1 | — | 0260-volume.js |
| encRound | 17490 | 39 | — | 0260-volume.js |
| encRect | 17531 | 33 | — | 0260-volume.js |
| encSum | 17566 | 28 | — | 0260-volume.js |
| encNumeric | 17596 | 6 | — | 0260-volume.js |
| encText | 17603 | 12 | — | 0260-volume.js |
| encExpr | 17617 | 13 | — | 0260-volume.js |
| encIntegral | 17632 | 20 | — | 0260-volume.js |
| encRegion | 17655 | 34 | — | 0260-volume.js |
| computeEnclosed | 17690 | 73 | — | 0260-volume.js |

### regions given by formulas (3D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| AND_WORD | 17780 | 1 | — | 0270-regions-given-by-formulas.js |
| CUS_DEF | 17781 | 2 | — | 0270-regions-given-by-formulas.js |
| parseIneqs | 17795 | 16 | — | 0270-regions-given-by-formulas.js |
| cusP | 17812 | 1 | — | 0270-regions-given-by-formulas.js |
| customRegion | 17814 | 97 | — | 0270-regions-given-by-formulas.js |
| ineqPieces | 17913 | 69 | — | 0270-regions-given-by-formulas.js |
| tsGrid | 17985 | 17 | — | 0270-regions-given-by-formulas.js |
| TS_T | 18002 | 1 | — | 0270-regions-given-by-formulas.js |
| TS_W | 18002 | 1 | — | 0270-regions-given-by-formulas.js |
| pieceExpr | 18004 | 7 | — | 0270-regions-given-by-formulas.js |
| pieceGrid | 18011 | 14 | — | 0270-regions-given-by-formulas.js |
| pieceText | 18026 | 7 | — | 0270-regions-given-by-formulas.js |
| cusBest | 18034 | 4 | — | 0270-regions-given-by-formulas.js |
| cusIntegral | 18040 | 32 | — | 0270-regions-given-by-formulas.js |
| cusGridIntegral | 18074 | 9 | — | 0270-regions-given-by-formulas.js |
| cusShade | 18084 | 11 | — | 0270-regions-given-by-formulas.js |
| computeCustom | 18096 | 80 | — | 0270-regions-given-by-formulas.js |
| encFits | 18180 | 1 | — | 0270-regions-given-by-formulas.js |
| plotExprs | 18186 | 17 | — | 0270-regions-given-by-formulas.js |
| plotNote | 18204 | 12 | — | 0270-regions-given-by-formulas.js |

### samples for the graphs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| sampleExprs | 18277 | 1 | — | 0280-samples-for-the-graphs.js |
| thumbContext | 18279 | 8 | — | 0280-samples-for-the-graphs.js |
| thumbCurve | 18288 | 25 | — | 0280-samples-for-the-graphs.js |
| thumb2d | 18313 | 29 | — | 0280-samples-for-the-graphs.js |
| thumb3d | 18344 | 65 | — | 0280-samples-for-the-graphs.js |
| buildSamples | 18410 | 17 | — | 0280-samples-for-the-graphs.js |
| seeGraphFrom | 18430 | 13 | — | 0280-samples-for-the-graphs.js |
| drawSample2d | 18443 | 4 | — | 0280-samples-for-the-graphs.js |
| lnum | 18454 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonDot | 18455 | 6 | — | 0280-samples-for-the-graphs.js |
| fact | 18461 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonKey | 18511 | 1 | — | 0280-samples-for-the-graphs.js |
| drawLesson2d | 18512 | 5 | — | 0280-samples-for-the-graphs.js |
| lessonUpdate | 18518 | 23 | — | 0280-samples-for-the-graphs.js |
| lessonKeep | 18542 | 9 | — | 0280-samples-for-the-graphs.js |
| drawSample3d | 18551 | 18 | — | 0280-samples-for-the-graphs.js |

### 3D plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| VIEWS3D | 18582 | 6 | — | 0290-3d-plot-1.js |
| resetView3d | 18589 | 1 | — | 0290-3d-plot-1.js |
| endTurn3d | 18592 | 6 | — | 0290-3d-plot-1.js |
| setView3d | 18599 | 17 | — | 0290-3d-plot-1.js |
| closeViewMenu3d | 18617 | 4 | — | 0290-3d-plot-1.js |
| toggleViewMenu3d | 18621 | 13 | — | 0290-3d-plot-1.js |
| keptLines | 18644 | 6 | — | 0290-3d-plot-1.js |
| viridis | 18651 | 5 | — | 0290-3d-plot-1.js |
| hexRgb | 18656 | 1 | — | 0290-3d-plot-1.js |
| build3d | 18657 | 182 | — | 0290-3d-plot-1.js |
| zRange3d | 18840 | 11 | — | 0290-3d-plot-1.js |
| openPlot3dWith | 18853 | 49 | — | 0290-3d-plot-1.js |
| endRev3d | 18903 | 6 | — | 0290-3d-plot-1.js |
| showBack3d | 18911 | 9 | — | 0290-3d-plot-1.js |
| openSolid3d | 18927 | 32 | — | 0290-3d-plot-1.js |
| showModel3d | 18961 | 16 | — | 0290-3d-plot-1.js |
| realHost | 18979 | 1 | — | 0290-3d-plot-1.js |
| syncRealRow | 18980 | 5 | — | 0290-3d-plot-1.js |
| loadReal | 18987 | 4 | — | 0290-3d-plot-1.js |
| realMesh | 18993 | 11 | — | 0290-3d-plot-1.js |
| realTexts | 19005 | 5 | — | 0290-3d-plot-1.js |
| openReal | 19010 | 11 | — | 0290-3d-plot-1.js |
| realArrived | 19025 | 18 | realLast | 0290-3d-plot-1.js |
| syncSecRow | 19044 | 16 | — | 0290-3d-plot-1.js |
| syncSeeRow | 19065 | 47 | — | 0290-3d-plot-1.js |
| seeSomething | 19115 | 10 | — | 0290-3d-plot-1.js |
| labText | 19126 | 1 | — | 0290-3d-plot-1.js |
| levelStep | 19129 | 1 | — | 0290-3d-plot-1.js |
| syncLevelRow | 19130 | 9 | — | 0290-3d-plot-1.js |
| setLevel3d | 19141 | 13 | — | 0290-3d-plot-1.js |
| modelValuesChanged | 19156 | 4 | — | 0290-3d-plot-1.js |
| startFill | 19161 | 17 | — | 0290-3d-plot-1.js |
| endModel3d | 19180 | 13 | — | 0290-3d-plot-1.js |
| nearLevel3d | 19195 | 16 | — | 0290-3d-plot-1.js |
| DIG_KINDS | 19224 | 1 | — | 0290-3d-plot-1.js |
| DIG_DEF | 19226 | 1 | — | 0290-3d-plot-1.js |
| digEngineMax | 19228 | 1 | — | 0290-3d-plot-1.js |
| digits | 19230 | 9 | — | 0290-3d-plot-1.js |
| digitsGroupChanged | 19240 | 1 | — | 0290-3d-plot-1.js |
| digSpecPic | 19244 | 5 | — | 0290-3d-plot-1.js |
| digRound | 19251 | 29 | — | 0290-3d-plot-1.js |
| digText | 19281 | 8 | — | 0290-3d-plot-1.js |
| digPic | 19290 | 1 | — | 0290-3d-plot-1.js |
| geoKind | 19292 | 1 | — | 0290-3d-plot-1.js |
| csvNum | 19294 | 1 | — | 0290-3d-plot-1.js |
| digitsChanged | 19298 | 8 | — | 0290-3d-plot-1.js |
| digitsGroupRows | 19310 | 79 | — | 0290-3d-plot-1.js |
| points3dData | 19390 | 7 | — | 0290-3d-plot-1.js |
| sliderRedraw3d | 19399 | 15 | — | 0290-3d-plot-1.js |
| frame3d | 19415 | 7 | — | 0290-3d-plot-1.js |
| compute3d | 19422 | 166 | — | 0290-3d-plot-1.js |
| legend3d | 19591 | 22 | — | 0290-3d-plot-1.js |
| joinedSolid | 19618 | 25 | — | 0290-3d-plot-1.js |
| mirroredPairs | 19647 | 18 | — | 0290-3d-plot-1.js |
| meetMirrored | 19668 | 11 | — | 0290-3d-plot-1.js |
| withPairs | 19680 | 10 | — | 0290-3d-plot-1.js |
| solidColors | 19693 | 5 | — | 0290-3d-plot-1.js |
| refineClips | 19706 | 56 | — | 0290-3d-plot-1.js |
| batchOf | 19766 | 1 | — | 0290-3d-plot-1.js |
| rimJobs | 19769 | 12 | — | 0290-3d-plot-1.js |
| specRims | 19798 | 73 | — | 0290-3d-plot-1.js |
| guessRims | 19876 | 25 | — | 0290-3d-plot-1.js |
| refineRims | 19907 | 35 | — | 0290-3d-plot-1.js |
| refineMirrored | 19949 | 38 | — | 0290-3d-plot-1.js |
| keepEqual3d | 19995 | 4 | — | 0290-3d-plot-1.js |
| keepRims3d | 20002 | 6 | — | 0290-3d-plot-1.js |
| rimsKept | 20008 | 9 | — | 0290-3d-plot-1.js |
| setEqual3d | 20017 | 5 | — | 0290-3d-plot-1.js |
| equal3dNow | 20022 | 6 | — | 0290-3d-plot-1.js |
| clearMark3d | 20028 | 1 | — | 0290-3d-plot-1.js |
| zoom3d | 20029 | 1 | — | 0290-3d-plot-1.js |
| requestDraw3d | 20030 | 1 | — | 0290-3d-plot-1.js |
| cssRgb | 20034 | 1 | — | 0290-3d-plot-1.js |
| mixRgb | 20035 | 1 | — | 0290-3d-plot-1.js |
| hslRgb | 20036 | 4 | — | 0290-3d-plot-1.js |
| volumeColor | 20044 | 31 | — | 0300-3d-plot-2.js |
| triBuf | 20096 | 12 | — | 0300-3d-plot-2.js |
| lampMap | 20120 | 50 | — | 0300-3d-plot-2.js |
| lampLit | 20177 | 28 | — | 0300-3d-plot-2.js |
| boxBlur | 20207 | 16 | — | 0300-3d-plot-2.js |
| floorShadow | 20238 | 23 | — | 0300-3d-plot-2.js |
| lampInBox | 20262 | 4 | — | 0300-3d-plot-2.js |
| floorLayer | 20269 | 54 | — | 0300-3d-plot-2.js |
| smoothStep | 20324 | 1 | — | 0300-3d-plot-2.js |
| surfacePaint | 20331 | 177 | — | 0300-3d-plot-2.js |
| matLook | 20542 | 9 | — | 0300-3d-plot-2.js |
| gl3dGroups | 20561 | 41 | — | 0300-3d-plot-2.js |
| gl3dWanted | 20604 | 1 | — | 0300-3d-plot-2.js |
| devFlag | 20607 | 1 | — | 0300-3d-plot-2.js |
| gl3dReady | 20608 | 1 | — | 0300-3d-plot-2.js |
| gl3dHide | 20610 | 1 | — | 0300-3d-plot-2.js |
| techBadgeText | 20614 | 6 | — | 0300-3d-plot-2.js |
| techBadge3d | 20620 | 14 | — | 0300-3d-plot-2.js |
| gl3dInit | 20735 | 47 | — | 0300-3d-plot-2.js |
| gl3dPeelTargets | 20783 | 11 | — | 0300-3d-plot-2.js |
| gl3dPaint | 20803 | 133 | — | 0300-3d-plot-2.js |
| parabolaSlope | 20938 | 9 | — | 0300-3d-plot-2.js |
| gridNormals | 20951 | 41 | — | 0300-3d-plot-2.js |
| rimModel | 21008 | 101 | — | 0300-3d-plot-2.js |
| liquidMesh | 21129 | 161 | — | 0300-3d-plot-2.js |
| rasterTri | 21294 | 34 | — | 0300-3d-plot-2.js |
| liquidPaint | 21337 | 195 | EXPT | 0310-3d-plot-3.js |
| startGrow | 21537 | 21 | — | 0310-3d-plot-3.js |
| showAngle3d | 21558 | 1 | — | 0310-3d-plot-3.js |
| setAngle3d | 21560 | 8 | — | 0310-3d-plot-3.js |
| shadowCrossFade | 21571 | 13 | — | 0310-3d-plot-3.js |
| turnShadow | 21590 | 16 | — | 0310-3d-plot-3.js |
| newMesh | 21621 | 1 | — | 0310-3d-plot-3.js |
| pp | 21623 | 1 | — | 0310-3d-plot-3.js |
| lineSeg | 21626 | 5 | — | 0310-3d-plot-3.js |
| curveSeg | 21633 | 8 | — | 0310-3d-plot-3.js |
| arcSeg | 21643 | 5 | — | 0310-3d-plot-3.js |
| earClip | 21650 | 32 | — | 0310-3d-plot-3.js |
| revolve | 21688 | 39 | — | 0310-3d-plot-3.js |
| profileOutline | 21728 | 7 | — | 0310-3d-plot-3.js |
| scaleMesh | 21736 | 5 | — | 0310-3d-plot-3.js |
| extrude | 21743 | 30 | — | 0310-3d-plot-3.js |
| rgbCss | 21773 | 1 | — | 0310-3d-plot-3.js |
| modelColors | 21775 | 5 | — | 0310-3d-plot-3.js |
| headPts | 21782 | 5 | — | 0310-3d-plot-3.js |
| pfSimplify | 21799 | 14 | — | 0310-3d-plot-3.js |
| profileModel | 21813 | 67 | — | 0310-3d-plot-3.js |
| shapeModel | 21888 | 110 | — | 0310-3d-plot-3.js |
| tankModel | 22003 | 69 | — | 0310-3d-plot-3.js |
| standingLiquid | 22073 | 26 | — | 0310-3d-plot-3.js |
| lyingLiquid | 22102 | 50 | — | 0310-3d-plot-3.js |
| meshToTris | 22155 | 20 | — | 0310-3d-plot-3.js |
| glassPaint | 22180 | 58 | — | 0310-3d-plot-3.js |
| seamPath | 22239 | 9 | — | 0310-3d-plot-3.js |
| modelOverlay | 22251 | 251 | — | 0310-3d-plot-3.js |
| modelData | 22503 | 4 | — | 0310-3d-plot-3.js |
| draw3d | 22507 | 782 | — | 0320-3d-plot-4.js |
| buildMeasure3d | 23290 | 13 | — | 0320-3d-plot-4.js |
| measTap3d | 23303 | 21 | — | 0320-3d-plot-4.js |
| pick3d | 23324 | 25 | — | 0320-3d-plot-4.js |
| setup3dGestures | 23355 | 102 | — | 0320-3d-plot-4.js |

### shapes: area, length, volume

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| HEAD_TYPES | 23575 | 1 | — | 0330-shapes-area-length-volume.js |
| HEAD_MORE | 23576 | 1 | — | 0330-shapes-area-length-volume.js |
| headGeo | 23578 | 8 | — | 0330-shapes-area-length-volume.js |
| glPiece | 23587 | 1 | — | 0330-shapes-area-length-volume.js |
| glSum | 23588 | 1 | — | 0330-shapes-area-length-volume.js |
| circleSeg | 23590 | 1 | — | 0330-shapes-area-length-volume.js |
| headVolume | 23593 | 1 | — | 0330-shapes-area-length-volume.js |
| headStanding | 23594 | 6 | — | 0330-shapes-area-length-volume.js |
| headLying | 23600 | 10 | — | 0330-shapes-area-length-volume.js |
| headTank | 23611 | 1 | — | 0330-shapes-area-length-volume.js |
| headTankV | 23612 | 13 | — | 0330-shapes-area-length-volume.js |
| headTankTop | 23625 | 1 | — | 0330-shapes-area-length-volume.js |
| headSizes | 23658 | 12 | — | 0330-shapes-area-length-volume.js |
| headRow | 23670 | 19 | — | 0330-shapes-area-length-volume.js |
| tankHeadPic | 23690 | 19 | — | 0330-shapes-area-length-volume.js |
| tankPic | 23713 | 22 | — | 0330-shapes-area-length-volume.js |
| gaussLegendre | 23737 | 17 | — | 0330-shapes-area-length-volume.js |
| ellipsoidAreaNum | 23758 | 13 | — | 0330-shapes-area-length-volume.js |
| ellipsoidArea | 23773 | 13 | — | 0330-shapes-area-length-volume.js |
| tankTop | 23793 | 1 | — | 0330-shapes-area-length-volume.js |
| geoValue | 23818 | 7 | — | 0330-shapes-area-length-volume.js |
| geoSizeProblem | 23828 | 22 | — | 0330-shapes-area-length-volume.js |
| geoProblem | 23851 | 26 | — | 0330-shapes-area-length-volume.js |
| openShapes | 23880 | 514 | — | 0330-shapes-area-length-volume.js |

### solid from a profile (1.12.0, D2; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| PF_EX | 24404 | 5 | — | 0340-solid-from-a-profile.js |
| PF_ROWS200 | 24410 | 1 | — | 0340-solid-from-a-profile.js |
| pfPoints | 24412 | 18 | — | 0340-solid-from-a-profile.js |
| pfShape | 24431 | 57 | — | 0340-solid-from-a-profile.js |
| pfExact | 24489 | 2 | — | 0340-solid-from-a-profile.js |
| pfSurfaceExact | 24493 | 5 | — | 0340-solid-from-a-profile.js |
| pfDensityText | 24499 | 7 | — | 0340-solid-from-a-profile.js |
| pfDensity | 24507 | 12 | — | 0340-solid-from-a-profile.js |
| openProfileTool | 24519 | 195 | — | 0340-solid-from-a-profile.js |

### sharing the graphs (1.12.0, D4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| shareApi | 24721 | 1 | — | 0350-sharing-the-graphs.js |
| legendWords | 24724 | 1 | — | 0350-sharing-the-graphs.js |
| shareMark | 24727 | 1 | — | 0350-sharing-the-graphs.js |
| shareFull | 24728 | 1 | — | 0350-sharing-the-graphs.js |
| graphPng | 24729 | 25 | — | 0350-sharing-the-graphs.js |
| drawMark | 24755 | 5 | — | 0350-sharing-the-graphs.js |
| wrapText | 24762 | 12 | — | 0350-sharing-the-graphs.js |
| cardCanvas | 24774 | 8 | — | 0350-sharing-the-graphs.js |
| answerPng | 24783 | 19 | — | 0350-sharing-the-graphs.js |
| tablePng | 24803 | 22 | — | 0350-sharing-the-graphs.js |
| shareData | 24826 | 6 | — | 0350-sharing-the-graphs.js |
| shareGraph2d | 24832 | 4 | — | 0350-sharing-the-graphs.js |
| shareGraph3d | 24836 | 16 | sheetResolve | 0350-sharing-the-graphs.js |
| gif3d | 24855 | 35 | — | 0350-sharing-the-graphs.js |
| gifEncode | 24893 | 43 | — | 0350-sharing-the-graphs.js |
| gifLzw | 24937 | 18 | — | 0350-sharing-the-graphs.js |

### STL for 3D printers (1.12.0, D3; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stlShow | 24971 | 1 | — | 0360-stl-for-3d-printers.js |
| meshNew | 24973 | 1 | — | 0360-stl-for-3d-printers.js |
| meshPt | 24974 | 6 | — | 0360-stl-for-3d-printers.js |
| meshTri | 24980 | 1 | — | 0360-stl-for-3d-printers.js |
| meshRevolve | 24982 | 10 | — | 0360-stl-for-3d-printers.js |
| meshLoft | 24994 | 12 | — | 0360-stl-for-3d-printers.js |
| meshDone | 25007 | 12 | — | 0360-stl-for-3d-printers.js |
| meshVolume | 25019 | 9 | — | 0360-stl-for-3d-printers.js |
| meshCheck | 25030 | 18 | — | 0360-stl-for-3d-printers.js |
| stlText | 25049 | 12 | — | 0360-stl-for-3d-printers.js |
| polySimplify | 25062 | 20 | — | 0360-stl-for-3d-printers.js |
| stlSamples | 25084 | 5 | — | 0360-stl-for-3d-printers.js |
| stlAt | 25091 | 11 | — | 0360-stl-for-3d-printers.js |
| stlGrid | 25103 | 1 | — | 0360-stl-for-3d-printers.js |
| stlMeridians | 25108 | 44 | — | 0360-stl-for-3d-printers.js |
| stlSections | 25153 | 25 | — | 0360-stl-for-3d-printers.js |
| stlProfilePoly | 25181 | 13 | — | 0360-stl-for-3d-printers.js |
| stlBuild | 25196 | 35 | — | 0360-stl-for-3d-printers.js |
| openStlSheet | 25233 | 55 | savingWhat, sheetResolve | 0360-stl-for-3d-printers.js |

### volume from measured values (1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSections | 25301 | 210 | — | 0370-volume-from-measured-values.js |
| showSphere | 25512 | 8 | — | 0370-volume-from-measured-values.js |

### user definitions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| userDefs | 25537 | 14 | — | 0380-user-definitions.js |
| noteNames | 25552 | 10 | — | 0380-user-definitions.js |
| defineAgain | 25568 | 26 | — | 0380-user-definitions.js |
| renameDef | 25598 | 9 | — | 0380-user-definitions.js |
| deletedNotSaved | 25607 | 1 | — | 0380-user-definitions.js |
| openDefs | 25608 | 146 | — | 0380-user-definitions.js |
| updateVarsBtn | 25755 | 7 | — | 0380-user-definitions.js |
| invalidateCatalogs | 25763 | 16 | sugData, sugLoading | 0380-user-definitions.js |

### exchange rates

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fmtTime | 25782 | 9 | — | 0390-exchange-rates.js |
| openRates | 25791 | 27 | ratesTime | 0390-exchange-rates.js |

### history: search, selection (1.12.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| histFiltered | 25825 | 1 | — | 0400-history-search-selection.js |
| foundLines | 25835 | 1 | — | 0400-history-search-selection.js |
| selectFound | 25836 | 5 | — | 0400-history-search-selection.js |
| openHistSearch | 25845 | 11 | histQuery | 0400-history-search-selection.js |
| closeHistSearch | 25856 | 10 | histQuery | 0400-history-search-selection.js |
| filterHistory | 25866 | 25 | — | 0400-history-search-selection.js |
| openHistSelect | 25910 | 21 | histSel, selLast | 0400-history-search-selection.js |
| closeHistSelect | 25931 | 12 | histSel | 0400-history-search-selection.js |
| toggleSelected | 25943 | 10 | selLast | 0400-history-search-selection.js |
| selectRange | 25956 | 11 | selLast | 0400-history-search-selection.js |
| selKindOf | 25969 | 1 | — | 0400-history-search-selection.js |
| updateSelected | 25970 | 28 | — | 0400-history-search-selection.js |
| selKey | 26003 | 1 | — | 0400-history-search-selection.js |
| selJudge | 26004 | 23 | — | 0400-history-search-selection.js |
| selUnitsWhy | 26028 | 18 | — | 0400-history-search-selection.js |
| lineDecimal | 26053 | 5 | — | 0400-history-search-selection.js |
| answerNumber | 26061 | 24 | — | 0400-history-search-selection.js |
| valueNumber | 26089 | 6 | — | 0400-history-search-selection.js |
| numbersOf | 26097 | 12 | — | 0400-history-search-selection.js |
| selMore | 26109 | 72 | — | 0400-history-search-selection.js |
| numbersTo | 26182 | 5 | — | 0400-history-search-selection.js |
| copySelected | 26187 | 6 | — | 0400-history-search-selection.js |
| sheetNumber | 26199 | 1 | — | 0400-history-search-selection.js |
| tableAnswer | 26200 | 13 | — | 0400-history-search-selection.js |
| tableExpr | 26216 | 9 | — | 0400-history-search-selection.js |
| copySelectedTable | 26225 | 24 | — | 0400-history-search-selection.js |
| promptSheet | 26250 | 19 | sheetResolve | 0400-history-search-selection.js |

### memory keys

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildMemRow | 26275 | 12 | — | 0410-memory-keys.js |
| showMemory | 26287 | 6 | — | 0410-memory-keys.js |
| memOp | 26299 | 17 | memory | 0410-memory-keys.js |
| memRecall | 26316 | 3 | — | 0410-memory-keys.js |
| memAdd | 26319 | 14 | memory | 0410-memory-keys.js |

### what is new

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| NEWS | 26369 | 13 | — | 0420-what-is-new.js |
| NEWS_21 | 26386 | 9 | — | 0420-what-is-new.js |
| newsOlder | 26396 | 5 | — | 0420-what-is-new.js |
| tryTextbook | 26402 | 5 | — | 0420-what-is-new.js |
| closeNews | 26409 | 1 | newsCard | 0420-what-is-new.js |
| showNews | 26410 | 30 | newsCard, newsShown | 0420-what-is-new.js |

### display digits per screen (feature/screen-digits)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| DIGIT_SCREENS | 26455 | 19 | — | 0430-display-digits-per-screen.js |
| inGroup | 26478 | 1 | — | 0430-display-digits-per-screen.js |
| digitScreen | 26479 | 1 | — | 0430-display-digits-per-screen.js |
| digitsChosen | 26482 | 10 | — | 0430-display-digits-per-screen.js |
| digitsIsChanged | 26493 | 1 | — | 0430-display-digits-per-screen.js |
| digitsMax | 26495 | 4 | — | 0430-display-digits-per-screen.js |
| regionCurrency | 26524 | 9 | — | 0430-display-digits-per-screen.js |
| currencyDecimals | 26534 | 4 | — | 0430-display-digits-per-screen.js |
| MONEY | 26539 | 1 | moneyCur | 0430-display-digits-per-screen.js |
| roundDigits | 26548 | 48 | — | 0430-display-digits-per-screen.js |
| jsDigits | 26598 | 1 | — | 0430-display-digits-per-screen.js |
| groupedNum | 26600 | 12 | — | 0430-display-digits-per-screen.js |
| digitsRule | 26616 | 6 | — | 0430-display-digits-per-screen.js |
| digitsMark | 26625 | 1 | digitsSeen | 0430-display-digits-per-screen.js |
| fmtDigits | 26634 | 10 | — | 0430-display-digits-per-screen.js |
| fmtDigitsDec | 26652 | 21 | — | 0430-display-digits-per-screen.js |
| decSmall | 26674 | 12 | — | 0430-display-digits-per-screen.js |
| shownBeforeValue | 26692 | 7 | — | 0430-display-digits-per-screen.js |
| shownBefore | 26701 | 15 | — | 0430-display-digits-per-screen.js |
| seenExact | 26718 | 1 | — | 0430-display-digits-per-screen.js |
| rowDigits | 26721 | 1 | — | 0430-display-digits-per-screen.js |
| decimalsOf | 26727 | 5 | — | 0430-display-digits-per-screen.js |
| digitsPrecision | 26736 | 9 | — | 0430-display-digits-per-screen.js |
| shownRule | 26746 | 5 | — | 0430-display-digits-per-screen.js |
| digitsText | 26757 | 21 | — | 0430-display-digits-per-screen.js |
| digitsAuto | 26780 | 21 | — | 0430-display-digits-per-screen.js |
| digitsDesc | 26801 | 1 | — | 0430-display-digits-per-screen.js |
| digitsNow | 26802 | 13 | — | 0430-display-digits-per-screen.js |
| digitsClearAll | 26816 | 4 | — | 0430-display-digits-per-screen.js |
| screenDigitsChanged | 26822 | 5 | — | 0430-display-digits-per-screen.js |
| digitsButton | 26828 | 11 | — | 0430-display-digits-per-screen.js |
| digitsSheet | 26843 | 93 | sheetResolve | 0430-display-digits-per-screen.js |

### everyday calculations (1.12.0, C1)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rowExact | 26947 | 7 | — | 0440-everyday-calculations.js |
| fmtNum | 26954 | 8 | — | 0440-everyday-calculations.js |
| boxAmount | 26982 | 4 | — | 0440-everyday-calculations.js |
| readBox | 26988 | 4 | — | 0440-everyday-calculations.js |
| boxExpr | 26997 | 4 | — | 0440-everyday-calculations.js |
| boxDec | 27004 | 4 | — | 0440-everyday-calculations.js |
| decOf | 27013 | 3 | — | 0440-everyday-calculations.js |
| decShown | 27018 | 1 | — | 0440-everyday-calculations.js |
| nfKey | 27023 | 1 | — | 0440-everyday-calculations.js |
| nfOf | 27024 | 1 | — | 0440-everyday-calculations.js |
| swapNumFmt | 27025 | 7 | — | 0440-everyday-calculations.js |
| numBox | 27034 | 1 | — | 0440-everyday-calculations.js |
| boxReading | 27039 | 10 | — | 0440-everyday-calculations.js |
| plainNum | 27050 | 1 | — | 0440-everyday-calculations.js |
| convertBox | 27057 | 23 | — | 0440-everyday-calculations.js |
| boxLines | 27081 | 1 | — | 0440-everyday-calculations.js |
| heldBox | 27084 | 12 | — | 0440-everyday-calculations.js |
| toolSaved | 27101 | 18 | — | 0440-everyday-calculations.js |
| approxExpr | 27132 | 1 | — | 0440-everyday-calculations.js |
| fmtMoney | 27139 | 1 | — | 0440-everyday-calculations.js |
| coreMoney | 27142 | 1 | — | 0440-everyday-calculations.js |
| settingsNow | 27145 | 1 | — | 0440-everyday-calculations.js |
| moneyStepText | 27149 | 1 | — | 0440-everyday-calculations.js |
| numFmtTools | 27160 | 19 | — | 0440-everyday-calculations.js |
| simpleTool | 27179 | 216 | — | 0440-everyday-calculations.js |
| showTable | 27397 | 15 | — | 0440-everyday-calculations.js |
| csvCell | 27415 | 1 | — | 0440-everyday-calculations.js |
| csvText | 27417 | 3 | — | 0440-everyday-calculations.js |
| csvRead | 27425 | 3 | — | 0440-everyday-calculations.js |
| csvKeys | 27428 | 1 | — | 0440-everyday-calculations.js |
| csvAt | 27437 | 5 | — | 0440-everyday-calculations.js |
| tableCsvChecked | 27444 | 7 | — | 0440-everyday-calculations.js |
| saveTableCsv | 27451 | 19 | savingWhat | 0440-everyday-calculations.js |
| ROUNDING | 27479 | 1 | — | 0440-everyday-calculations.js |
| unitWord | 27480 | 1 | — | 0440-everyday-calculations.js |
| unitButtons | 27484 | 9 | — | 0440-everyday-calculations.js |
| addUnit | 27496 | 12 | — | 0440-everyday-calculations.js |
| openPriceTool | 27510 | 61 | — | 0440-everyday-calculations.js |
| openPercentTool | 27572 | 29 | — | 0440-everyday-calculations.js |
| openUnitPriceTool | 27605 | 81 | — | 0440-everyday-calculations.js |
| splitExact | 27694 | 13 | — | 0440-everyday-calculations.js |
| openSplitTool | 27707 | 32 | — | 0440-everyday-calculations.js |
| openLoanTool | 27740 | 60 | — | 0440-everyday-calculations.js |
| yearLabel | 27803 | 1 | — | 0440-everyday-calculations.js |
| openSavingsTool | 27805 | 30 | — | 0440-everyday-calculations.js |
| investLine | 27841 | 4 | — | 0445-everyday-calculations-2.js |
| priceAuto | 27848 | 1 | — | 0445-everyday-calculations-2.js |
| money | 27850 | 1 | — | 0445-everyday-calculations-2.js |
| signed | 27851 | 1 | — | 0445-everyday-calculations-2.js |
| moneyD | 27853 | 1 | — | 0445-everyday-calculations-2.js |
| signedD | 27853 | 1 | — | 0445-everyday-calculations-2.js |
| shares | 27854 | 1 | — | 0445-everyday-calculations-2.js |
| sharesD | 27856 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyE | 27858 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoney | 27859 | 1 | — | 0445-everyday-calculations-2.js |
| decExpr | 27862 | 1 | — | 0445-everyday-calculations-2.js |
| decAbs | 27866 | 1 | — | 0445-everyday-calculations-2.js |
| decPct | 27866 | 1 | — | 0445-everyday-calculations-2.js |
| decFrac | 27868 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyDec | 27869 | 1 | — | 0445-everyday-calculations-2.js |
| floorDivDec | 27870 | 1 | — | 0445-everyday-calculations-2.js |
| signedDecE | 27872 | 1 | — | 0445-everyday-calculations-2.js |
| feeOf | 27874 | 9 | — | 0445-everyday-calculations-2.js |
| countExact | 27887 | 6 | — | 0445-everyday-calculations-2.js |
| shareCount | 27893 | 1 | — | 0445-everyday-calculations-2.js |
| countRatio | 27896 | 1 | — | 0445-everyday-calculations-2.js |
| countMsg | 27897 | 1 | — | 0445-everyday-calculations-2.js |
| openPnlTool | 27901 | 59 | — | 0445-everyday-calculations-2.js |
| buyLine | 27962 | 10 | — | 0445-everyday-calculations-2.js |
| buyLines | 27972 | 9 | — | 0445-everyday-calculations-2.js |
| openAvgCostTool | 27982 | 97 | — | 0445-everyday-calculations-2.js |
| openMarginTool | 28085 | 73 | — | 0445-everyday-calculations-2.js |
| openPosSizeTool | 28160 | 48 | — | 0445-everyday-calculations-2.js |
| openYieldTool | 28210 | 72 | — | 0445-everyday-calculations-2.js |
| openCarryTool | 28283 | 36 | — | 0445-everyday-calculations-2.js |
| fxRate | 28323 | 4 | — | 0445-everyday-calculations-2.js |
| fxRateText | 28328 | 6 | — | 0445-everyday-calculations-2.js |
| openFxStockTool | 28334 | 54 | — | 0445-everyday-calculations-2.js |
| eraOf | 28392 | 4 | — | 0445-everyday-calculations-2.js |
| isToday | 28399 | 1 | — | 0445-everyday-calculations-2.js |
| parseDate | 28401 | 20 | — | 0445-everyday-calculations-2.js |
| dayNum | 28421 | 1 | — | 0445-everyday-calculations-2.js |
| fromDay | 28422 | 1 | — | 0445-everyday-calculations-2.js |
| WEEK | 28423 | 1 | — | 0445-everyday-calculations-2.js |
| dateText | 28425 | 1 | — | 0445-everyday-calculations-2.js |
| dateIn | 28428 | 1 | — | 0445-everyday-calculations-2.js |
| openDateTool | 28429 | 45 | — | 0445-everyday-calculations-2.js |
| parseHM | 28475 | 15 | — | 0445-everyday-calculations-2.js |
| hmText | 28490 | 1 | — | 0445-everyday-calculations-2.js |
| ampm12 | 28494 | 5 | — | 0445-everyday-calculations-2.js |
| ampm12Ask | 28500 | 6 | — | 0445-everyday-calculations-2.js |
| openTimeTool | 28506 | 38 | — | 0445-everyday-calculations-2.js |

### conversion (1.12.0, C2)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fuelTo | 28552 | 1 | — | 0450-conversion.js |
| fuelFrom | 28553 | 1 | — | 0450-conversion.js |
| CONV_KINDS | 28556 | 6 | — | 0450-conversion.js |

### statistics (1.12.0, C4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| statTableOk | 28575 | 2 | — | 0460-statistics-1.js |
| STAT_EX | 28577 | 5 | — | 0460-statistics-1.js |
| statNum | 28583 | 12 | — | 0460-statistics-1.js |
| statNumAll | 28598 | 5 | — | 0460-statistics-1.js |
| statVal | 28607 | 4 | — | 0460-statistics-1.js |
| statPlain | 28619 | 3 | — | 0460-statistics-1.js |
| statTextTo | 28630 | 10 | — | 0460-statistics-1.js |
| statsTextsTo | 28642 | 10 | — | 0460-statistics-1.js |
| statsAmbiguous | 28654 | 10 | — | 0460-statistics-1.js |
| statCsvRows | 28667 | 3 | — | 0460-statistics-1.js |
| statCsvKeys | 28674 | 4 | — | 0460-statistics-1.js |
| statMedian | 28684 | 1 | — | 0460-statistics-1.js |
| statSum | 28688 | 5 | — | 0460-statistics-1.js |
| statOne | 28694 | 17 | — | 0460-statistics-1.js |
| allSame | 28714 | 1 | — | 0460-statistics-1.js |
| statLine | 28717 | 17 | — | 0460-statistics-1.js |
| statR2 | 28736 | 10 | — | 0460-statistics-1.js |
| statModels | 28747 | 104 | — | 0460-statistics-1.js |
| NOTE_EX | 28866 | 5 | — | 0460-statistics-1.js |
| noteExpand | 28876 | 14 | — | 0460-statistics-1.js |
| slipKey | 28918 | 1 | — | 0460-statistics-1.js |
| notePasteRead | 28920 | 155 | — | 0460-statistics-1.js |
| importDecode | 29090 | 16 | — | 0460-statistics-1.js |
| importCsvRows | 29107 | 18 | — | 0460-statistics-1.js |
| noteOwnTable | 29128 | 7 | — | 0460-statistics-1.js |
| importParse | 29136 | 33 | — | 0460-statistics-1.js |
| importFailText | 29169 | 9 | — | 0460-statistics-1.js |
| messageSheet | 29180 | 12 | sheetResolve | 0460-statistics-1.js |
| importArrived | 29195 | 73 | statImport | 0460-statistics-1.js |
| openImportFile | 29270 | 17 | importPicker | 0460-statistics-1.js |
| noteRenumber | 29294 | 1 | — | 0460-statistics-1.js |
| NOTE_TABLE_EX | 29300 | 2 | — | 0460-statistics-1.js |
| noteWord | 29304 | 1 | — | 0460-statistics-1.js |
| noteUses | 29306 | 9 | — | 0460-statistics-1.js |
| openNotesTool | 29320 | 665 | savingWhat, statImport | 0460-statistics-1.js |
| statLgamma | 29990 | 9 | — | 0460-statistics-1.js |
| DISTS | 30000 | 7 | — | 0460-statistics-1.js |
| distCheck | 30009 | 7 | — | 0460-statistics-1.js |
| distPdf | 30017 | 14 | — | 0460-statistics-1.js |
| distMoments | 30052 | 7 | — | 0470-statistics-2.js |
| distRange | 30059 | 8 | — | 0470-statistics-2.js |
| distExpr | 30073 | 9 | — | 0470-statistics-2.js |
| distDiscreteQuantile | 30090 | 41 | — | 0470-statistics-2.js |
| binomExactAtLeast | 30133 | 27 | — | 0470-statistics-2.js |
| chartCanvas | 30161 | 15 | — | 0470-statistics-2.js |
| niceTicks | 30177 | 8 | — | 0470-statistics-2.js |
| tickNum | 30185 | 1 | — | 0470-statistics-2.js |
| binStep | 30189 | 10 | — | 0470-statistics-2.js |
| statPoly | 30200 | 20 | — | 0470-statistics-2.js |
| STAT_CURVE_SHORT | 30221 | 1 | — | 0470-statistics-2.js |
| fitLocked | 30223 | 1 | — | 0470-statistics-2.js |
| statsNow | 30229 | 1 | — | 0470-statistics-2.js |
| statsWith | 30236 | 7 | — | 0470-statistics-2.js |
| statOneDec | 30248 | 20 | — | 0470-statistics-2.js |
| statSqrt | 30271 | 14 | — | 0470-statistics-2.js |
| openStatsTool | 30285 | 737 | sheetResolve, statImport, statsFmtTo | 0470-statistics-2.js |
| openConverter | 31022 | 159 | — | 0470-statistics-2.js |

### tools

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| toolNorm | 31387 | 1 | — | 0480-tools-1.js |
| toolMatches | 31388 | 6 | — | 0480-tools-1.js |
| toolTexts | 31399 | 13 | toolTextsLoading | 0480-tools-1.js |
| loadIT | 31412 | 1 | — | 0480-tools-1.js |
| loadIT0 | 31421 | 4 | — | 0480-tools-1.js |
| toolMoment | 31430 | 1 | — | 0480-tools-1.js |
| toolCopy | 31431 | 1 | — | 0480-tools-1.js |
| toolKeep | 31432 | 1 | — | 0480-tools-1.js |
| toolMemo | 31434 | 1 | — | 0480-tools-1.js |
| toolMemoTable | 31435 | 1 | — | 0480-tools-1.js |
| itApi | 31436 | 8 | — | 0480-tools-1.js |
| loadCAD | 31445 | 1 | — | 0480-tools-1.js |
| loadCAD0 | 31451 | 4 | — | 0480-tools-1.js |
| cadApi | 31455 | 12 | — | 0480-tools-1.js |
| openCAD | 31467 | 4 | — | 0480-tools-1.js |
| pickCad | 31473 | 20 | cadPicker | 0480-tools-1.js |
| cadTool | 31498 | 8 | — | 0480-tools-1.js |
| cadArrived | 31506 | 26 | — | 0480-tools-1.js |
| loadAR | 31533 | 1 | — | 0480-tools-1.js |
| loadAR0 | 31536 | 4 | — | 0480-tools-1.js |
| arApi | 31542 | 7 | arDrawnLast | 0480-tools-1.js |
| openAR | 31549 | 3 | — | 0480-tools-1.js |
| loadTech | 31555 | 4 | — | 0480-tools-1.js |
| jsonOf | 31559 | 1 | — | 0480-tools-1.js |
| techApi | 31560 | 23 | — | 0480-tools-1.js |
| openTech | 31583 | 3 | — | 0480-tools-1.js |
| addToolLine | 31588 | 13 | histPinned | 0480-tools-1.js |
| openToolLine | 31601 | 1 | — | 0480-tools-1.js |
| itKindOf | 31606 | 15 | — | 0480-tools-1.js |
| itWork | 31621 | 4 | — | 0480-tools-1.js |
| itPreview | 31626 | 8 | — | 0480-tools-1.js |
| itCommit | 31635 | 8 | — | 0480-tools-1.js |
| updateItBand | 31646 | 16 | itBand, itBandKind | 0480-tools-1.js |
| openIT | 31662 | 3 | — | 0480-tools-1.js |
| useTool | 31665 | 11 | — | 0480-tools-1.js |
| toolRow | 31676 | 5 | — | 0480-tools-1.js |
| openTools | 31681 | 57 | — | 0480-tools-1.js |
| PH_CATS | 31747 | 2 | — | 0480-tools-1.js |
| PV | 31750 | 23 | — | 0480-tools-1.js |
| PHYS | 31775 | 144 | — | 0480-tools-1.js |
| sigDigits | 31920 | 8 | — | 0480-tools-1.js |
| sigRound | 31930 | 13 | — | 0480-tools-1.js |
| unitShow | 31944 | 1 | — | 0480-tools-1.js |
| supNum | 31945 | 1 | — | 0480-tools-1.js |
| unitDim | 31948 | 8 | — | 0480-tools-1.js |
| physValue | 31958 | 11 | — | 0480-tools-1.js |
| physParse | 31970 | 6 | — | 0480-tools-1.js |
| physSolve | 31977 | 40 | — | 0480-tools-1.js |
| openPhysicsTool | 32017 | 193 | — | 0480-tools-1.js |
| PR_UNITS | 32218 | 1 | — | 0480-tools-1.js |
| PR_LEVELS | 32219 | 1 | — | 0480-tools-1.js |
| prRng | 32222 | 5 | — | 0480-tools-1.js |
| prGcd | 32227 | 1 | — | 0480-tools-1.js |
| prQ | 32228 | 1 | — | 0480-tools-1.js |
| prQtext | 32229 | 1 | — | 0480-tools-1.js |
| prPoly | 32232 | 9 | — | 0480-tools-1.js |
| prMake | 32242 | 75 | — | 0480-tools-1.js |
| prSteps | 32318 | 1 | — | 0480-tools-1.js |
| prAsk | 32319 | 6 | — | 0480-tools-1.js |
| prAnswer | 32326 | 8 | — | 0480-tools-1.js |
| prParts | 32335 | 7 | — | 0480-tools-1.js |
| prJudge | 32343 | 23 | — | 0480-tools-1.js |
| prHint | 32367 | 11 | — | 0480-tools-1.js |
| prRedo | 32378 | 1 | — | 0480-tools-1.js |
| prRedoAdd | 32379 | 1 | — | 0480-tools-1.js |
| prRedoDel | 32380 | 1 | — | 0480-tools-1.js |
| PR_IT_UNITS | 32384 | 2 | — | 0480-tools-1.js |
| prIsIT | 32386 | 1 | — | 0480-tools-1.js |
| prSub | 32387 | 1 | — | 0480-tools-1.js |
| prGroup4 | 32388 | 1 | — | 0480-tools-1.js |
| prMakeIT | 32389 | 76 | — | 0480-tools-1.js |
| prAskIT | 32465 | 26 | — | 0480-tools-1.js |
| prAnswerIT | 32491 | 12 | — | 0480-tools-1.js |
| prJudgeIT | 32503 | 18 | — | 0480-tools-1.js |
| prHintIT | 32522 | 25 | — | 0480-tools-1.js |
| IT_FIELDS | 32550 | 32 | — | 0480-tools-1.js |
| itGoName | 32698 | 6 | — | 0490-tools-2.js |
| itGo | 32704 | 4 | — | 0490-tools-2.js |
| itIndexInto | 32709 | 23 | — | 0490-tools-2.js |
| openITIndex | 32732 | 12 | — | 0490-tools-2.js |
| prPrintPage | 32746 | 13 | — | 0490-tools-2.js |
| prPrint | 32759 | 10 | prLastPrint | 0490-tools-2.js |
| openPracticeTool | 32769 | 107 | — | 0490-tools-2.js |
| LEARN_CARDS | 32879 | 74 | — | 0490-tools-2.js |
| LEARN_LEVELS | 32963 | 1 | — | 0490-tools-2.js |
| cardOf | 32972 | 1 | — | 0490-tools-2.js |
| levelName | 32973 | 1 | — | 0490-tools-2.js |
| openLearn | 32974 | 30 | — | 0490-tools-2.js |
| cardGraph | 33005 | 34 | — | 0490-tools-2.js |
| cardExample | 33042 | 18 | — | 0490-tools-2.js |
| cardSection | 33060 | 1 | — | 0490-tools-2.js |
| symLearned | 33077 | 1 | — | 0490-tools-2.js |
| symDictInto | 33078 | 26 | — | 0490-tools-2.js |
| symExample | 33106 | 5 | — | 0490-tools-2.js |
| symSlider | 33112 | 25 | — | 0490-tools-2.js |
| openSymCard | 33138 | 25 | — | 0490-tools-2.js |
| openSymPractice | 33165 | 33 | — | 0490-tools-2.js |
| openCard | 33199 | 34 | — | 0490-tools-2.js |
| autoArgs | 33234 | 10 | — | 0490-tools-2.js |
| openAutoCard | 33244 | 27 | — | 0490-tools-2.js |
| keyWhere | 33275 | 8 | — | 0490-tools-2.js |
| howShown | 33283 | 1 | — | 0490-tools-2.js |
| howGo | 33284 | 1 | — | 0490-tools-2.js |
| howRow | 33285 | 9 | — | 0490-tools-2.js |
| cardForLine | 33295 | 24 | — | 0490-tools-2.js |
| cardKeys | 33320 | 1 | — | 0490-tools-2.js |
| cardHow | 33325 | 7 | — | 0490-tools-2.js |
| lsE | 33333 | 1 | — | 0490-tools-2.js |
| lsS | 33334 | 1 | — | 0490-tools-2.js |
| lessonFill | 33345 | 10 | — | 0490-tools-2.js |
| prHow | 33356 | 1 | — | 0490-tools-2.js |
| unitSheet | 33359 | 10 | — | 0490-tools-2.js |
| newestLine | 33372 | 1 | — | 0490-tools-2.js |
| openToolId | 33373 | 1 | — | 0490-tools-2.js |
| open3dTry | 33374 | 7 | — | 0490-tools-2.js |
| needLine | 33381 | 1 | — | 0490-tools-2.js |
| APP_CARDS | 33382 | 36 | — | 0490-tools-2.js |
| openAppCard | 33418 | 9 | — | 0490-tools-2.js |
| ownFormulas | 33437 | 4 | — | 0490-tools-2.js |
| openAreaTool | 33442 | 7 | — | 0490-tools-2.js |
| openRevolutionTool | 33450 | 7 | — | 0490-tools-2.js |

### lists

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| listTabs | 33462 | 8 | — | 0500-lists.js |
| openLists | 33470 | 6 | — | 0500-lists.js |
| recalcWithDigits | 33480 | 42 | — | 0500-lists.js |

### result actions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| beforeNote | 33539 | 2 | — | 0510-result-actions.js |
| copyActs | 33541 | 1 | — | 0510-result-actions.js |
| valueSheet | 33542 | 6 | — | 0510-result-actions.js |
| resultSheet | 33550 | 12 | — | 0510-result-actions.js |
| shownToEngine | 33564 | 7 | — | 0510-result-actions.js |
| keepResult | 33576 | 45 | histPinned | 0510-result-actions.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSettings | 33743 | 202 | S, lastSaved | 0520-settings.js |
| settingsChanged | 33945 | 35 | groupShown, mathShown, page, page2, wrapShown | 0520-settings.js |
| updateChips | 33982 | 10 | — | 0520-settings.js |
| fitBar | 33998 | 8 | — | 0520-settings.js |
| fitEntry | 34016 | 12 | — | 0520-settings.js |
| setPrecisionNow | 34032 | 10 | — | 0520-settings.js |
| precisionSheet | 34043 | 14 | — | 0520-settings.js |
| cycle | 34057 | 7 | — | 0520-settings.js |

### about

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rateApp | 34083 | 5 | — | 0530-about.js |
| shareApp | 34089 | 6 | — | 0530-about.js |
| sendFeedback | 34097 | 9 | — | 0530-about.js |
| openAbout | 34106 | 51 | — | 0530-about.js |
| loadLicenses | 34158 | 10 | — | 0530-about.js |
| openLicenses | 34168 | 26 | — | 0530-about.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| TRY3D_LINE | 34198 | 1 | — | 0540-pro.js |
| proPrompt | 34204 | 36 | sheetResolve | 0540-pro.js |
| termsNotice | 34241 | 5 | — | 0540-pro.js |
| openTerms | 34249 | 1 | — | 0540-pro.js |
| cautionLine | 34255 | 4 | — | 0540-pro.js |
| joinSentences | 34260 | 4 | — | 0540-pro.js |
| PRO_FIXED | 34265 | 7 | — | 0540-pro.js |
| PRO_PHOTO_LANG | 34277 | 1 | — | 0540-pro.js |
| PRO_LINE | 34279 | 24 | — | 0540-pro.js |
| PRO_INFO | 34304 | 32 | — | 0540-pro.js |
| proFeatures | 34340 | 7 | — | 0540-pro.js |
| proIco | 34370 | 6 | — | 0540-pro.js |
| freeFeatures | 34377 | 6 | — | 0540-pro.js |
| openPro | 34383 | 7 | — | 0540-pro.js |
| proStrip | 34394 | 18 | — | 0540-pro.js |
| fillPro | 34412 | 78 | — | 0540-pro.js |
| buyPro | 34490 | 4 | — | 0540-pro.js |
| restorePro | 34494 | 5 | — | 0540-pro.js |
| proChanged | 34500 | 11 | PRO | 0540-pro.js |

### export

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| historyCsv | 34516 | 30 | — | 0550-export.js |
| plainNumber | 34551 | 4 | — | 0550-export.js |
| clearHistImport | 34563 | 4 | histImport | 0550-export.js |
| importHistory | 34567 | 6 | histImport | 0550-export.js |
| csvContext | 34588 | 6 | — | 0550-export.js |
| readContext | 34594 | 13 | — | 0550-export.js |
| mapSnapshot | 34607 | 1 | — | 0550-export.js |
| fitFormOk | 34612 | 1 | — | 0550-export.js |
| histArith | 34618 | 28 | — | 0550-export.js |
| histValueOk | 34646 | 1 | — | 0550-export.js |
| histDec | 34654 | 1 | — | 0550-export.js |
| histKindCell | 34662 | 1 | — | 0550-export.js |
| histValueCell | 34669 | 1 | — | 0550-export.js |
| histSolFits | 34672 | 9 | — | 0550-export.js |
| histValueFits | 34684 | 21 | — | 0550-export.js |
| histToolFromFile | 34709 | 15 | — | 0550-export.js |
| histKeyExpr | 34725 | 1 | — | 0550-export.js |
| histFromComma | 34727 | 7 | — | 0550-export.js |
| histFromFile | 34738 | 6 | — | 0550-export.js |
| histExprFromFile | 34747 | 4 | — | 0550-export.js |
| histMinute | 34753 | 1 | — | 0550-export.js |
| histFileSame | 34766 | 23 | — | 0550-export.js |
| histAnswerKey | 34792 | 6 | — | 0550-export.js |
| histSameLine | 34801 | 2 | — | 0550-export.js |
| renumberRead | 34807 | 14 | histNo | 0550-export.js |
| histTimeFromFile | 34822 | 6 | — | 0550-export.js |
| parseHistoryFile | 34829 | 91 | — | 0550-export.js |
| histCsvKey | 34945 | 1 | — | 0550-export.js |
| readHistoryFile | 34954 | 85 | histPinned | 0550-export.js |
| historyFileText | 35043 | 1 | — | 0550-export.js |
| exportHistory | 35046 | 25 | — | 0550-export.js |

### quick ways into the app (1.12.0, C3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| quickApi | 35077 | 5 | — | 0560-quick-ways-into-the.js |
| quickLabels | 35082 | 7 | — | 0560-quick-ways-into-the.js |
| syncWidget | 35090 | 9 | widgetSent | 0560-quick-ways-into-the.js |
| syncQuick | 35100 | 5 | — | 0560-quick-ways-into-the.js |
| quickRow | 35106 | 6 | — | 0560-quick-ways-into-the.js |
| quickMatches | 35115 | 5 | — | 0560-quick-ways-into-the.js |
| openQuickSheet | 35133 | 29 | sheetResolve | 0560-quick-ways-into-the.js |
| quickSteps | 35163 | 22 | sheetResolve | 0560-quick-ways-into-the.js |
| quickAnswer | 35186 | 7 | — | 0560-quick-ways-into-the.js |
| fileSaved | 35193 | 14 | savingWhat | 0560-quick-ways-into-the.js |

### back/pause

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| RESET_PARTS | 35228 | 7 | — | 0570-back-pause.js |
| resetKeys | 35239 | 5 | — | 0570-back-pause.js |
| resetSheet | 35244 | 23 | sheetResolve | 0570-back-pause.js |
| undoKept | 35269 | 12 | — | 0570-back-pause.js |
| undoReady | 35283 | 4 | — | 0570-back-pause.js |
| UNDO_FULL | 35287 | 2 | — | 0570-back-pause.js |
| ENGINE_WAIT | 35289 | 1 | — | 0570-back-pause.js |
| undoAfterFailure | 35292 | 6 | — | 0570-back-pause.js |
| resetAll | 35298 | 29 | histNo | 0570-back-pause.js |
| deleteUserDefs | 35328 | 5 | — | 0570-back-pause.js |
| putBackDefs | 35337 | 23 | — | 0570-back-pause.js |
| defsOf | 35360 | 1 | — | 0570-back-pause.js |
| namesGone | 35362 | 10 | — | 0570-back-pause.js |
| putBackLater | 35374 | 7 | — | 0570-back-pause.js |
| resetUndo | 35381 | 19 | — | 0570-back-pause.js |
| BACKUP_PARTS | 35442 | 7 | — | 0570-back-pause.js |
| backupPartOf | 35451 | 4 | — | 0570-back-pause.js |
| plainObj | 35455 | 1 | — | 0570-back-pause.js |
| keptInner | 35457 | 1 | — | 0570-back-pause.js |
| nameOk | 35459 | 1 | — | 0570-back-pause.js |
| textOk | 35460 | 1 | — | 0570-back-pause.js |
| defVarOk | 35461 | 1 | — | 0570-back-pause.js |
| defFuncOk | 35462 | 1 | — | 0570-back-pause.js |
| symIdsOk | 35465 | 2 | — | 0570-back-pause.js |
| backupValue | 35468 | 53 | — | 0570-back-pause.js |
| backupCheck | 35524 | 45 | — | 0570-back-pause.js |
| backupDefsOf | 35573 | 4 | — | 0570-back-pause.js |
| utf8Size | 35598 | 10 | — | 0570-back-pause.js |
| megabytes | 35608 | 1 | — | 0570-back-pause.js |
| groupedInt | 35609 | 1 | — | 0570-back-pause.js |
| backupOver | 35611 | 35 | — | 0570-back-pause.js |
| backupData | 35647 | 23 | — | 0570-back-pause.js |
| backupExport | 35670 | 36 | savingWhat | 0570-back-pause.js |
| backupSaved | 35707 | 12 | — | 0570-back-pause.js |
| backupImportPick | 35721 | 18 | backupPicker | 0570-back-pause.js |
| backupFailText | 35739 | 13 | — | 0570-back-pause.js |
| backupArrived | 35753 | 7 | — | 0570-back-pause.js |
| backupSheet | 35761 | 25 | sheetResolve | 0570-back-pause.js |
| defineAll | 35791 | 1 | — | 0570-back-pause.js |
| defineEach | 35793 | 12 | — | 0570-back-pause.js |
| backupApply | 35805 | 45 | — | 0570-back-pause.js |
| closeBackupTip | 35854 | 1 | backupTip | 0570-back-pause.js |
| maybeBackupTip | 35855 | 21 | backupTip | 0570-back-pause.js |

### boot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SKINS | 35888 | 3 | — | 0580-boot.js |
| activeSkin | 35891 | 1 | — | 0580-boot.js |
| skinFace | 35893 | 6 | — | 0580-boot.js |
| openSettingAt | 35900 | 8 | — | 0580-boot.js |
| openThemes | 35909 | 5 | — | 0580-boot.js |
| closeSkinTip | 35919 | 1 | skinTip | 0580-boot.js |
| maybeSkinTip | 35920 | 21 | skinTip | 0580-boot.js |
| tellBars | 35944 | 8 | barsTold | 0580-boot.js |
| applyKeyHints | 35954 | 7 | — | 0580-boot.js |
| addKeyHint | 35962 | 4 | — | 0580-boot.js |
| syncKeyHints | 35966 | 6 | — | 0580-boot.js |
| fitKeyHints | 35974 | 13 | — | 0580-boot.js |
| applyTheme | 35988 | 23 | appearanceTold, skinShown | 0580-boot.js |
| autoUpdateRates | 36019 | 17 | ratesTime | 0580-boot.js |
| localizeStatic | 36043 | 20 | — | 0580-boot.js |
| chooseLanguage | 36066 | 5 | — | 0580-boot.js |
| langAutoLabel | 36072 | 5 | — | 0580-boot.js |
| langAutoNote | 36077 | 1 | — | 0580-boot.js |
| setLanguage | 36078 | 25 | — | 0580-boot.js |
| boot | 36127 | 28 | — | 0580-boot.js |
| startupMark | 36160 | 8 | — | 0580-boot.js |
| startEngine | 36168 | 41 | commitWaiting, engineError, engineName, engineReady, ratesTime | 0580-boot.js |
