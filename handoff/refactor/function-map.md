# app.js の関数の地図（自動で作る：node core/tools/function-map.mjs）

R1（refactor-design.md 第 7 版 §6.1）。開発チャットは変更の前にここを読む。app.js の行数 35,775、ページの関数の一番上の関数 1,564、共有の変数（let）124。

- 「書く変数」は、その関数（中の関数も含む）が代入する共有の変数。同じ名前を中で宣言した関数の分は数えない（簡単な決まり）。
- 部分は app.js の「// ------- 名前」の区切り。行は今の app.js の行。

- R4 から app.js は page/app の部品をつないで作る（core/tools/build-app.mjs）。「ファイル」はその関数のある部品。

## 長い関数（上位 30）

| 関数 | 行 | 長さ | 部分 | ファイル |
|---|---|---|---|---|
| draw3d | 22189 | 782 | 3D plot | 0320-3d-plot-4.js |
| openStatsTool | 29910 | 734 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| openNotesTool | 28971 | 646 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openShapes | 23562 | 512 | shapes: area, length, volume | 0330-shapes-area-length-volume.js |
| modelOverlay | 21933 | 251 | 3D plot | 0310-3d-plot-3.js |
| commitWork | 4970 | 250 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| simpleTool | 26831 | 213 | everyday calculations (1.12.0, C1) | 0440-everyday-calculations.js |
| openSections | 24979 | 208 | volume from measured values (1.11.0) | 0370-volume-from-measured-values.js |
| curveSolidShape | 15761 | 204 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| openSettings | 33336 | 202 | settings | 0520-settings.js |
| liquidPaint | 21019 | 195 | 3D plot | 0310-3d-plot-3.js |
| openPlot | 12937 | 193 | sliders (1.15.0) | 0190-sliders.js |
| openProfileTool | 24199 | 193 | solid from a profile (1.12.0, D2; QCalc Pro) | 0340-solid-from-a-profile.js |
| openWhole | 8562 | 189 | next steps and details (1.15.0) | 0130-next-steps-and-details-1.js |
| openPhysicsTool | 31614 | 189 | tools | 0480-tools-1.js |
| surfacePaint | 20013 | 177 | 3D plot | 0300-3d-plot-2.js |
| build3d | 18345 | 176 | 3D plot | 0290-3d-plot-1.js |
| compute3d | 19104 | 166 | 3D plot | 0290-3d-plot-1.js |
| computeCurveSolid | 15984 | 163 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| liquidMesh | 20811 | 161 | 3D plot | 0300-3d-plot-2.js |
| openConverter | 30644 | 157 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| notePasteRead | 28577 | 155 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openDefs | 25284 | 146 | user definitions | 0380-user-definitions.js |
| PHYS | 31372 | 144 | tools | 0480-tools-1.js |
| buildVolume3d | 16549 | 141 | volume (3D graph) | 0260-volume.js |
| applyHistEdit | 10773 | 139 | a line of the history edited in place (1.15.0) | 0150-a-line-of-the.js |
| buildRevolution | 15508 | 139 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| revShells | 15263 | 137 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| setupPlotGestures | 13610 | 134 | sliders (1.15.0) | 0190-sliders.js |
| gl3dPaint | 20485 | 133 | 3D plot | 0300-3d-plot-2.js |

## 共有の変数（書く関数の多い順、上位 60）

| 変数 | 宣言の行 | 読む関数 | 書く関数 | 書く関数（10 まで） |
|---|---|---|---|---|
| sheetResolve | 10921 | 19 | 17 | backupSheet, closeSheet, digitsSheet, lineSizeSheet, messageSheet, openDetails, openQuickSheet, openStatsTool, openSteps, openStlSheet |
| histPinned | 1435 | 6 | 10 | addToolLine, commitWork, keepResult, keysBackAtEnd, openSteps, pinHistHere, readHistoryFile, renderHistory, revealCaret, revealHistLine |
| editTarget | 2425 | 20 | 9 | buildEquations, buildMatrixGrid, closeForm, focusBox, formCalculate, formClear, makeFormBox, openForm, setMatrixCells |
| savingWhat | 27061 | 1 | 5 | backupExport, fileSaved, openNotesTool, openStlSheet, saveTableCsv |
| histNo | 1333 | 12 | 4 | clearAllHistory, numberLines, renumberRead, resetAll |
| histEdit | 10295 | 34 | 3 | applyHistEdit, endHistEdit, startHistEdit |
| tapMarks | 1442 | 6 | 3 | dropTapMark, keepLine, pruneTapMarks |
| page2 | 1931 | 5 | 3 | applyDualKeys, setPage, settingsChanged |
| rpnBusy | 2166 | 5 | 3 | rpnEnter, rpnOp, rpnSwap |
| ratesTime | 25457 | 5 | 3 | autoUpdateRates, openRates, startEngine |
| olderLeft | 7719 | 4 | 3 | commitWork, drawOlder, renderHistory |
| undoText | 2390 | 2 | 3 | dropUndo, offerUndo, remapRefsOutside |
| selLast | 25585 | 1 | 3 | openHistSelect, selectRange, toggleSelected |
| statImport | 28850 | 1 | 3 | importArrived, openNotesTool, openStatsTool |
| kept | 1439 | 45 | 2 | keepLine, releaseKept |
| histSel | 1415 | 13 | 2 | closeHistSelect, openHistSelect |
| liveCellOn | 1444 | 7 | 2 | liveCell, liveCellOff |
| page | 1726 | 7 | 2 | setPage, settingsChanged |
| sugData | 11798 | 6 | 2 | buildSugData, invalidateCatalogs |
| backupTip | 35403 | 5 | 2 | closeBackupTip, maybeBackupTip |
| newsCard | 1415 | 4 | 2 | closeNews, showNews |
| memory | 1417 | 4 | 2 | memAdd, memOp |
| fromBand | 1445 | 4 | 2 | hideFromBand, showFromBand |
| ansLater | 448 | 3 | 2 | ansAgain, ansBack |
| committing | 4947 | 3 | 2 | commit, commitWork |
| stopping | 4947 | 3 | 2 | commit, commitWork |
| skinTip | 35468 | 3 | 2 | closeSkinTip, maybeSkinTip |
| histQuery | 1415 | 2 | 2 | closeHistSearch, openHistSearch |
| liveComposing | 1444 | 2 | 2 | liveCell, liveCellOff |
| autoFolded | 1515 | 2 | 2 | autoFold, foldKeys |
| refitT | 597 | 1 | 2 | applyTextSize, refitLines |
| lastSaved | 675 | 1 | 2 | openSettings, saveSettings |
| livePending | 1443 | 1 | 2 | exprChanged, showPreview |
| commitWaiting | 4947 | 1 | 2 | commitWork, startEngine |
| nextOpts | 11260 | 1 | 2 | runStarter, takeNextOpts |
| sugLoading | 11798 | 1 | 2 | invalidateCatalogs, loadSugData |
| histImport | 34132 | 1 | 2 | clearHistImport, importHistory |
| S | 643 | 79 | 1 | openSettings |
| NF | 714 | 46 | 1 | applyNumFmt |
| commaMode | 714 | 36 | 1 | applyNumFmt |
| engineReady | 2993 | 11 | 1 | startEngine |
| ansNos | 1350 | 8 | 1 | setAnsNos |
| PRO | 920 | 6 | 1 | proChanged |
| keysFolded | 1975 | 6 | 1 | foldKeys |
| dualKeys | 1931 | 5 | 1 | applyDualKeys |
| histTouching | 1458 | 4 | 1 | histTouchEnd |
| rpnKeys | 1884 | 4 | 1 | buildKeypad |
| digitsSeen | 26276 | 4 | 1 | digitsMark |
| histReveal | 1448 | 3 | 1 | revealHistLine |
| pinch | 1575 | 3 | 1 | bindPinch |
| engineName | 33639 | 3 | 1 | startEngine |
| toastTimer | 289 | 2 | 1 | toast |
| ansFromPage | 458 | 2 | 1 | setAnsFromPage |
| liveRes | 1443 | 2 | 1 | showPreview |
| progEl | 2103 | 2 | 1 | progBand |
| previewTimer | 2993 | 2 | 1 | exprChanged |
| busyTimer | 4947 | 2 | 1 | commitWork |
| flashTimer | 5241 | 2 | 1 | flashRecorded |
| heldTimer | 304 | 1 | 1 | heldNote |
| fitScales | 597 | 1 | 1 | applyTextSize |

## 部分ごとの関数


### helpers

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| tr | 274 | 1 | — | 0020-helpers.js |
| trf | 277 | 1 | — | 0020-helpers.js |
| debounce | 282 | 1 | — | 0020-helpers.js |
| vibrate | 283 | 1 | — | 0020-helpers.js |
| own | 287 | 1 | — | 0020-helpers.js |
| toast | 292 | 10 | toastTimer | 0020-helpers.js |
| heldNote | 305 | 5 | heldTimer | 0020-helpers.js |
| hideToast | 310 | 4 | — | 0020-helpers.js |
| copyText | 316 | 4 | — | 0020-helpers.js |
| openUrl | 320 | 4 | — | 0020-helpers.js |
| manualLang | 334 | 1 | — | 0020-helpers.js |
| manualUrl | 335 | 1 | — | 0020-helpers.js |
| manualPdf | 336 | 1 | — | 0020-helpers.js |
| loadManual | 337 | 11 | — | 0020-helpers.js |
| openManualWeb | 349 | 4 | — | 0020-helpers.js |
| openManual | 354 | 13 | — | 0020-helpers.js |
| renderManual | 367 | 32 | — | 0020-helpers.js |
| manualGo | 399 | 6 | — | 0020-helpers.js |

### bridge

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| setAnsFromPage | 464 | 1 | ansFromPage | 0030-bridge.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| textMax | 575 | 1 | — | 0040-settings.js |
| clampText | 576 | 1 | — | 0040-settings.js |
| textFactor | 577 | 1 | — | 0040-settings.js |
| textScale | 578 | 1 | — | 0040-settings.js |
| histScale | 579 | 1 | — | 0040-settings.js |
| wrapMode | 587 | 1 | — | 0040-settings.js |
| wrapChars | 588 | 1 | — | 0040-settings.js |
| applyWrap | 589 | 5 | — | 0040-settings.js |
| applyTextSize | 598 | 16 | fitScales, refitT | 0040-settings.js |
| refitLines | 614 | 5 | refitT | 0040-settings.js |
| setTextFactor | 621 | 8 | — | 0040-settings.js |
| saveSettings | 676 | 7 | lastSaved | 0040-settings.js |

### number format

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| deviceLocale | 696 | 4 | — | 0050-number-format.js |
| localeFormat | 703 | 11 | — | 0050-number-format.js |
| groupLike | 721 | 14 | — | 0050-number-format.js |
| applyNumFmt | 736 | 5 | NF, commaMode | 0050-number-format.js |
| mapSeps | 755 | 13 | — | 0050-number-format.js |
| isDigit | 768 | 1 | — | 0050-number-format.js |
| ungroupDots | 774 | 4 | — | 0050-number-format.js |
| toInternal | 778 | 10 | — | 0050-number-format.js |
| toDisplay | 789 | 8 | — | 0050-number-format.js |
| mathSource | 800 | 13 | — | 0050-number-format.js |
| commaMath | 814 | 17 | — | 0050-number-format.js |
| decSign | 832 | 1 | — | 0050-number-format.js |
| digitSpaces | 844 | 20 | — | 0050-number-format.js |
| groupedRun | 867 | 11 | — | 0050-number-format.js |
| formatProblem | 879 | 29 | — | 0050-number-format.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| readPro | 921 | 8 | — | 0060-pro.js |
| proOffered | 929 | 1 | — | 0060-pro.js |
| hasPro | 930 | 1 | — | 0060-pro.js |
| proGate | 1001 | 6 | — | 0060-pro.js |
| maxPrecision | 1007 | 1 | — | 0060-pro.js |
| try3dLeft | 1017 | 4 | — | 0060-pro.js |
| can3d | 1021 | 1 | — | 0060-pro.js |
| may3d | 1023 | 1 | — | 0060-pro.js |
| open3dOk | 1025 | 6 | — | 0060-pro.js |
| startTry3d | 1031 | 6 | — | 0060-pro.js |
| endTry3d | 1038 | 7 | — | 0060-pro.js |
| showTry3d | 1045 | 1 | — | 0060-pro.js |
| trycadLeft | 1050 | 1 | — | 0060-pro.js |
| trycadMark | 1054 | 1 | — | 0060-pro.js |
| trycadWasOn | 1055 | 1 | — | 0060-pro.js |
| cadOk | 1056 | 12 | — | 0060-pro.js |
| endTrycad | 1068 | 6 | — | 0060-pro.js |
| left3d | 1076 | 6 | — | 0060-pro.js |
| reviewApi | 1106 | 4 | — | 0060-pro.js |
| reviewRec | 1110 | 1 | — | 0060-pro.js |
| installTime | 1118 | 6 | — | 0060-pro.js |
| reviewWhy | 1125 | 22 | — | 0060-pro.js |
| reviewMoment | 1148 | 6 | — | 0060-pro.js |
| askReview | 1154 | 6 | — | 0060-pro.js |
| reviewNote | 1160 | 1 | — | 0060-pro.js |
| noteUse | 1166 | 5 | — | 0060-pro.js |
| countGoodAnswer | 1171 | 9 | — | 0060-pro.js |
| reviewDone | 1181 | 7 | — | 0060-pro.js |
| decimalsOnly | 1195 | 1 | — | 0060-pro.js |
| optsFor | 1196 | 4 | — | 0060-pro.js |
| addNotes | 1203 | 4 | — | 0060-pro.js |
| exactBeside | 1210 | 4 | — | 0060-pro.js |
| plainerForms | 1214 | 16 | — | 0060-pro.js |
| engineOpts | 1230 | 7 | — | 0060-pro.js |
| timeLimit | 1240 | 3 | — | 0060-pro.js |

### history

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fitHistory | 1258 | 14 | — | 0070-history.js |
| histLineCheck | 1298 | 16 | — | 0070-history.js |
| validAnsNo | 1314 | 1 | — | 0070-history.js |
| histNoOf | 1332 | 1 | — | 0070-history.js |
| numberLines | 1335 | 6 | histNo | 0070-history.js |
| ansSkip | 1349 | 1 | — | 0070-history.js |
| setAnsNos | 1358 | 4 | ansNos | 0070-history.js |
| ansOf | 1364 | 13 | — | 0070-history.js |
| ansFollowHistory | 1379 | 12 | — | 0070-history.js |
| ansNowIndex | 1392 | 6 | — | 0070-history.js |
| saveHistoryNow | 1405 | 1 | — | 0070-history.js |
| trimHistory | 1408 | 6 | — | 0070-history.js |
| clip | 1420 | 1 | — | 0070-history.js |

### elements

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stickEnd | 1469 | 6 | histStickT | 0080-elements-1.js |
| histToEnd | 1475 | 1 | — | 0080-elements-1.js |
| histUser | 1476 | 1 | — | 0080-elements-1.js |
| pinHistHere | 1477 | 1 | histPinned | 0080-elements-1.js |
| markHistScrolled | 1503 | 4 | histScrolled | 0080-elements-1.js |
| autoFold | 1518 | 10 | autoFolded | 0080-elements-1.js |
| keysBackAtEnd | 1529 | 5 | histPinned, histStickTill, histStickY | 0080-elements-1.js |
| histTouchEnd | 1551 | 1 | histDragged, histFlingTill, histTouching, histUserTill | 0080-elements-1.js |
| keepHistEnd | 1557 | 5 | — | 0080-elements-1.js |
| pinchBusy | 1576 | 1 | — | 0080-elements-1.js |
| pinchApply | 1579 | 9 | — | 0080-elements-1.js |
| freezeLong | 1592 | 9 | — | 0080-elements-1.js |
| thawLong | 1601 | 1 | — | 0080-elements-1.js |
| bindPinch | 1602 | 26 | pinch, pinchDone, pinchTipTimer | 0080-elements-1.js |
| varText | 1712 | 1 | — | 0080-elements-1.js |
| makeKey | 1751 | 44 | — | 0080-elements-1.js |
| bindPress | 1798 | 26 | — | 0080-elements-1.js |
| openVarPop | 1827 | 14 | — | 0080-elements-1.js |
| closeVarPop | 1841 | 1 | — | 0080-elements-1.js |
| symPage | 1845 | 22 | — | 0080-elements-1.js |
| symFields | 1868 | 13 | — | 0080-elements-1.js |
| buildKeypad | 1885 | 41 | naturalRow, rpnKeys | 0080-elements-1.js |
| applyDualKeys | 1933 | 17 | dualKeys, page2 | 0080-elements-1.js |
| compactKeys | 1956 | 1 | — | 0080-elements-1.js |
| applyCompactKeys | 1957 | 12 | — | 0080-elements-1.js |
| foldKeys | 1976 | 16 | autoFolded, keysFolded | 0080-elements-1.js |
| bindKeySwipes | 1992 | 35 | — | 0080-elements-1.js |
| setPage | 2027 | 13 | page, page2 | 0080-elements-1.js |
| renderPage | 2040 | 13 | — | 0080-elements-1.js |
| updateToolbar | 2053 | 9 | — | 0080-elements-1.js |
| progOn | 2073 | 1 | — | 0080-elements-1.js |
| progDigitOk | 2074 | 4 | — | 0080-elements-1.js |
| progType | 2079 | 7 | — | 0080-elements-1.js |
| progInt | 2087 | 5 | — | 0080-elements-1.js |
| progParts | 2092 | 11 | — | 0080-elements-1.js |
| progBand | 2104 | 10 | progEl | 0080-elements-1.js |
| progSave | 2114 | 1 | — | 0080-elements-1.js |
| rpnClean | 2130 | 9 | — | 0080-elements-1.js |
| rpnItem | 2140 | 8 | — | 0080-elements-1.js |
| rpnLine | 2149 | 1 | — | 0080-elements-1.js |
| rpnFill | 2151 | 6 | — | 0080-elements-1.js |
| rpnRenumber | 2158 | 7 | — | 0080-elements-1.js |
| rpnAllowed | 2165 | 1 | — | 0080-elements-1.js |
| rpnSave | 2167 | 1 | — | 0080-elements-1.js |
| rpnSnap | 2168 | 1 | — | 0080-elements-1.js |
| rpnKey | 2172 | 7 | — | 0080-elements-1.js |
| rpnArg | 2182 | 14 | — | 0080-elements-1.js |
| rpnWork | 2199 | 8 | commitUnc | 0080-elements-1.js |
| histEditing | 2209 | 1 | — | 0080-elements-1.js |
| rpnTake | 2210 | 15 | — | 0080-elements-1.js |
| rpnOp | 2225 | 25 | rpnBusy | 0080-elements-1.js |
| rpnEnter | 2250 | 11 | rpnBusy | 0080-elements-1.js |
| rpnSwap | 2261 | 11 | rpnBusy | 0080-elements-1.js |
| rpnDrop | 2272 | 6 | — | 0080-elements-1.js |
| rpnUndo | 2278 | 7 | — | 0080-elements-1.js |
| rpnShown | 2289 | 12 | — | 0080-elements-1.js |
| rpnPaint | 2302 | 29 | rpnEl | 0080-elements-1.js |
| openProgKeys | 2333 | 6 | — | 0080-elements-1.js |
| progRefresh | 2340 | 5 | progLast | 0080-elements-1.js |
| progPaint | 2345 | 37 | — | 0080-elements-1.js |
| offerUndo | 2391 | 5 | undoText | 0080-elements-1.js |
| dropUndo | 2396 | 5 | undoText | 0080-elements-1.js |
| setExpr | 2414 | 8 | — | 0080-elements-1.js |
| tgt | 2426 | 1 | — | 0080-elements-1.js |
| targetChanged | 2427 | 1 | — | 0080-elements-1.js |
| boxSelected | 2429 | 1 | — | 0080-elements-1.js |
| insert | 2430 | 32 | — | 0080-elements-1.js |
| naturalKey | 2467 | 17 | — | 0080-elements-1.js |
| naturalMove | 2486 | 11 | — | 0080-elements-1.js |
| mlOn | 2504 | 1 | — | 0080-elements-1.js |
| mlLoad | 2505 | 10 | — | 0080-elements-1.js |
| mlSetup | 2516 | 29 | — | 0080-elements-1.js |
| mlTakeFocus | 2545 | 1 | — | 0080-elements-1.js |
| mlFromField | 2548 | 12 | — | 0080-elements-1.js |
| mlChanged | 2561 | 12 | — | 0080-elements-1.js |
| mlTidy | 2576 | 5 | — | 0080-elements-1.js |
| mlWords | 2582 | 5 | — | 0080-elements-1.js |
| mlTeX | 2592 | 15 | — | 0080-elements-1.js |
| mlInsert | 2608 | 11 | — | 0080-elements-1.js |
| mlAction | 2620 | 9 | — | 0080-elements-1.js |
| action | 2629 | 89 | — | 0080-elements-1.js |
| toggleKeyboard | 2719 | 12 | kbdMinH, kbdW | 0080-elements-1.js |
| fitText | 2837 | 14 | — | 0080-elements-1.js |
| autosize | 2851 | 19 | — | 0080-elements-1.js |
| wrapScroll | 2873 | 7 | — | 0080-elements-1.js |
| wrapWidth | 2880 | 15 | — | 0080-elements-1.js |
| revealX | 2895 | 15 | — | 0080-elements-1.js |
| focusExpr | 2910 | 10 | — | 0080-elements-1.js |
| fitKeyTabs | 2928 | 19 | — | 0085-key-tabs-fit.js |
| normalizeJa | 2960 | 7 | — | 0090-elements-2.js |
| normalizeExpr | 2976 | 7 | — | 0090-elements-2.js |
| normalizeField | 2983 | 7 | — | 0090-elements-2.js |
| noteField | 3000 | 9 | — | 0090-elements-2.js |
| stepField | 3009 | 13 | — | 0090-elements-2.js |
| syncTyping | 3024 | 1 | — | 0090-elements-2.js |
| exprChanged | 3025 | 19 | livePending, previewTimer | 0090-elements-2.js |
| withoutOpenTo | 3046 | 1 | — | 0090-elements-2.js |
| updateMathView | 3050 | 29 | — | 0090-elements-2.js |
| sameAsNotation | 3080 | 8 | — | 0090-elements-2.js |
| mathMarks | 3091 | 9 | — | 0090-elements-2.js |
| naturalSource | 3103 | 8 | — | 0090-elements-2.js |
| revealAt | 3111 | 10 | — | 0090-elements-2.js |
| revealIn | 3122 | 5 | — | 0090-elements-2.js |
| inputNotes | 3156 | 80 | — | 0090-elements-2.js |
| withNotes | 3237 | 10 | — | 0090-elements-2.js |
| previewFor | 3249 | 25 | — | 0090-elements-2.js |
| runPreview | 3274 | 31 | previewAgain, previewBusy | 0090-elements-2.js |
| displayText | 3311 | 16 | — | 0090-elements-2.js |
| shownText | 3328 | 6 | — | 0090-elements-2.js |
| displayResult | 3334 | 6 | — | 0090-elements-2.js |
| copyResultText | 3342 | 5 | — | 0090-elements-2.js |
| latexOf | 3350 | 31 | — | 0090-elements-2.js |
| unitsTeX | 3384 | 20 | — | 0090-elements-2.js |
| ungroupText | 3406 | 6 | — | 0090-elements-2.js |
| copyDisplayResult | 3412 | 4 | — | 0090-elements-2.js |
| resultText | 3416 | 4 | — | 0090-elements-2.js |
| splitMatrices | 3427 | 40 | — | 0090-elements-2.js |
| supText | 3480 | 1 | — | 0090-elements-2.js |
| topApprox | 3482 | 13 | — | 0090-elements-2.js |
| resultLines | 3496 | 7 | — | 0090-elements-2.js |
| hasUnits | 3504 | 1 | — | 0090-elements-2.js |
| noEndZeros | 3509 | 7 | — | 0090-elements-2.js |
| numberNodes | 3519 | 41 | — | 0090-elements-2.js |
| plainInto | 3561 | 13 | — | 0090-elements-2.js |
| groupText | 3580 | 14 | — | 0090-elements-2.js |
| mathWords | 3598 | 62 | mathWordsMade | 0090-elements-2.js |
| mathInto | 3662 | 8 | — | 0090-elements-2.js |
| mjLoad | 3676 | 18 | — | 0090-elements-2.js |
| mjRedraw | 3696 | 37 | mjChain | 0090-elements-2.js |
| resultLine | 3733 | 7 | — | 0090-elements-2.js |
| showResult | 3740 | 20 | — | 0090-elements-2.js |
| fitLines | 3762 | 27 | — | 0090-elements-2.js |
| mathResult | 3795 | 5 | — | 0090-elements-2.js |
| isMisplaced | 3935 | 1 | — | 0090-elements-2.js |
| ignoredNote | 3936 | 6 | — | 0090-elements-2.js |
| endsOpen | 3943 | 1 | — | 0090-elements-2.js |
| localMessage | 3944 | 13 | — | 0090-elements-2.js |
| sayable | 3965 | 1 | — | 0090-elements-2.js |
| POLE | 3966 | 1 | — | 0090-elements-2.js |
| UNDEFINED | 3967 | 1 | — | 0090-elements-2.js |
| typedCall | 3969 | 11 | — | 0090-elements-2.js |
| TOO_LARGE | 3980 | 1 | — | 0090-elements-2.js |

### Giac (2.1.0, feature/cas-giac, D-018 to D-020)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| casOn | 3993 | 1 | — | 0100-giac-1.js |
| casKind | 3994 | 15 | — | 0100-giac-1.js |
| casRuleForm | 4013 | 11 | — | 0100-giac-1.js |
| casUnsolved | 4025 | 7 | — | 0100-giac-1.js |
| casApproxOnly | 4035 | 6 | — | 0100-giac-1.js |
| casAntiOdd | 4045 | 10 | — | 0100-giac-1.js |
| casHint | 4057 | 13 | — | 0100-giac-1.js |
| casLoad | 4073 | 4 | — | 0100-giac-1.js |
| CAS_FAIL | 4077 | 9 | — | 0100-giac-1.js |
| casFailText | 4088 | 1 | — | 0100-giac-1.js |
| casPlain | 4095 | 1 | — | 0100-giac-1.js |
| casShownPlain | 4096 | 1 | — | 0100-giac-1.js |
| casPlainReply | 4101 | 6 | — | 0100-giac-1.js |
| casSame | 4109 | 5 | — | 0100-giac-1.js |
| casNum | 4130 | 6 | — | 0100-giac-1.js |
| casClose | 4138 | 5 | — | 0100-giac-1.js |
| ckVerdict | 4143 | 1 | — | 0100-giac-1.js |
| listOf | 4144 | 1 | — | 0100-giac-1.js |
| casCheck | 4145 | 107 | — | 0100-giac-1.js |
| casBoolNum | 4253 | 5 | — | 0100-giac-1.js |
| casDefinite | 4263 | 46 | — | 0100-giac-1.js |
| casPoleFail | 4315 | 28 | — | 0100-giac-1.js |
| casSidesFail | 4347 | 23 | — | 0100-giac-1.js |
| topSplit | 4371 | 9 | — | 0100-giac-1.js |
| casAngled | 4386 | 1 | — | 0100-giac-1.js |
| giacPairExact | 4392 | 12 | — | 0100-giac-1.js |
| casTry | 4404 | 130 | casUsed | 0100-giac-1.js |
| withGiac | 4539 | 19 | — | 0100-giac-1.js |
| undoneMessage | 4558 | 65 | — | 0100-giac-1.js |
| topArgs | 4624 | 10 | — | 0100-giac-1.js |
| engineForm | 4638 | 77 | — | 0100-giac-1.js |
| exactAgain | 4726 | 11 | — | 0100-giac-1.js |
| fixIntegral | 4737 | 31 | — | 0100-giac-1.js |
| QUANTITY | 4774 | 15 | — | 0100-giac-1.js |
| quantityName | 4789 | 1 | — | 0100-giac-1.js |
| dimText | 4791 | 12 | — | 0100-giac-1.js |
| mismatchNote | 4803 | 4 | — | 0100-giac-1.js |
| showUnitLine | 4808 | 25 | — | 0100-giac-1.js |
| showPreview | 4841 | 8 | livePending, liveRes | 0100-giac-1.js |
| squashExpr | 4853 | 1 | — | 0100-giac-1.js |
| sameAsTyped | 4854 | 1 | — | 0100-giac-1.js |
| showPreviewIn | 4855 | 36 | — | 0100-giac-1.js |
| inchHint | 4894 | 7 | — | 0100-giac-1.js |
| zeroPowIn | 4905 | 1 | — | 0100-giac-1.js |
| symbolNote | 4908 | 20 | — | 0100-giac-1.js |
| inchNote | 4928 | 11 | — | 0100-giac-1.js |
| cutMessage | 4940 | 6 | — | 0100-giac-1.js |
| commit | 4958 | 12 | committing, stopping | 0100-giac-1.js |
| commitWork | 4970 | 250 | busyTimer, commitWaiting, committing, histPinned, olderLeft, stopping | 0100-giac-1.js |
| keptOpts | 5235 | 1 | — | 0100-giac-1.js |
| keptStale | 5236 | 1 | — | 0100-giac-1.js |
| keptGoesOn | 5238 | 1 | — | 0100-giac-1.js |
| flashRecorded | 5242 | 7 | flashTimer | 0100-giac-1.js |
| keepLine | 5249 | 40 | kept, tapMarks | 0100-giac-1.js |
| keptFit | 5293 | 19 | — | 0100-giac-1.js |
| releaseKept | 5314 | 31 | kept | 0100-giac-1.js |
| keptCut | 5350 | 47 | — | 0100-giac-1.js |
| keptStillNewest | 5398 | 5 | — | 0100-giac-1.js |
| refreshDefined | 5421 | 8 | defCount | 0100-giac-1.js |
| saveArgs | 5431 | 16 | — | 0100-giac-1.js |
| definitionMade | 5447 | 27 | — | 0100-giac-1.js |
| setInput | 5474 | 8 | — | 0100-giac-1.js |
| ansResolved | 5488 | 13 | — | 0110-giac-2.js |
| ansAgain | 5506 | 22 | ansLater | 0110-giac-2.js |
| announce | 5551 | 7 | — | 0110-giac-2.js |
| formBoxes | 5584 | 1 | — | 0110-giac-2.js |
| cfRow | 5586 | 1 | — | 0110-giac-2.js |
| cfCol | 5587 | 1 | — | 0110-giac-2.js |
| cfOp | 5588 | 1 | — | 0110-giac-2.js |
| cfBig | 5589 | 1 | — | 0110-giac-2.js |
| cfT | 5590 | 1 | — | 0110-giac-2.js |
| cfLbl | 5591 | 1 | — | 0110-giac-2.js |
| textWidth | 5691 | 1 | — | 0110-giac-2.js |
| cfTeX | 5693 | 1 | — | 0110-giac-2.js |
| renderTeX | 5694 | 4 | — | 0110-giac-2.js |
| scanBox | 5702 | 11 | — | 0110-giac-2.js |
| boxText | 5714 | 5 | — | 0110-giac-2.js |
| isName | 5719 | 1 | — | 0110-giac-2.js |
| asUnknown | 5722 | 5 | — | 0110-giac-2.js |
| formUnknown | 5730 | 1 | — | 0110-giac-2.js |
| formDefinedVar | 5732 | 9 | — | 0110-giac-2.js |
| formVar | 5742 | 5 | — | 0110-giac-2.js |
| formValue | 5747 | 10 | — | 0110-giac-2.js |
| eqNames | 5758 | 4 | — | 0110-giac-2.js |
| countEq | 5762 | 1 | — | 0110-giac-2.js |
| formProblems | 5764 | 36 | — | 0110-giac-2.js |
| formMissing | 5801 | 9 | — | 0110-giac-2.js |
| openForm | 5811 | 121 | editTarget | 0110-giac-2.js |
| makeFormBox | 5932 | 47 | editTarget | 0110-giac-2.js |
| parseMatrix | 5994 | 24 | — | 0110-giac-2.js |
| matrixLayout | 6018 | 50 | — | 0110-giac-2.js |
| saveMatrixCells | 6068 | 3 | — | 0110-giac-2.js |
| buildMatrixGrid | 6072 | 34 | editTarget | 0110-giac-2.js |
| cellPos | 6107 | 7 | — | 0110-giac-2.js |
| showCellPos | 6114 | 5 | — | 0110-giac-2.js |
| matrixExpr | 6119 | 26 | — | 0110-giac-2.js |
| equationsLayout | 6147 | 10 | — | 0110-giac-2.js |
| saveEqCells | 6157 | 1 | — | 0110-giac-2.js |
| buildEquations | 6158 | 34 | editTarget | 0110-giac-2.js |
| eqHint | 6192 | 2 | — | 0110-giac-2.js |
| removeEquation | 6194 | 10 | — | 0110-giac-2.js |
| eqVarNames | 6205 | 6 | — | 0110-giac-2.js |
| eqSide | 6212 | 5 | — | 0110-giac-2.js |
| solveExpr | 6217 | 13 | — | 0110-giac-2.js |
| matrixProblem | 6231 | 4 | — | 0110-giac-2.js |
| closeForm | 6235 | 11 | editTarget | 0110-giac-2.js |
| formNext | 6247 | 4 | — | 0110-giac-2.js |
| focusBox | 6254 | 8 | editTarget | 0110-giac-2.js |
| formMove | 6263 | 11 | — | 0110-giac-2.js |
| formEnter | 6277 | 17 | — | 0110-giac-2.js |
| formChanged | 6294 | 63 | — | 0110-giac-2.js |
| revealResult | 6361 | 14 | — | 0110-giac-2.js |
| formInsert | 6376 | 17 | — | 0110-giac-2.js |
| formCalculate | 6393 | 16 | editTarget | 0110-giac-2.js |
| formSnapshot | 6418 | 8 | — | 0110-giac-2.js |
| formRestore | 6426 | 8 | — | 0110-giac-2.js |
| formRemember | 6435 | 19 | — | 0110-giac-2.js |
| keepDraft | 6457 | 5 | — | 0110-giac-2.js |
| updateFormBar | 6462 | 5 | — | 0110-giac-2.js |
| formStep | 6468 | 14 | — | 0110-giac-2.js |
| formClear | 6482 | 10 | editTarget | 0110-giac-2.js |
| formMenu | 6493 | 23 | — | 0110-giac-2.js |
| matrixCells | 6517 | 10 | — | 0110-giac-2.js |
| setMatrixCells | 6527 | 12 | editTarget | 0110-giac-2.js |
| matrixEdit | 6540 | 8 | — | 0110-giac-2.js |
| pastedDecimals | 6557 | 11 | — | 0110-giac-2.js |
| pasteValue | 6570 | 6 | — | 0110-giac-2.js |
| ungroupPasted | 6578 | 10 | — | 0110-giac-2.js |
| pastedValues | 6589 | 12 | — | 0110-giac-2.js |
| pasteText | 6603 | 6 | — | 0110-giac-2.js |
| pasteChoice | 6609 | 60 | — | 0110-giac-2.js |
| pastedExpr | 6676 | 9 | — | 0110-giac-2.js |
| pasteToHistory | 6685 | 29 | — | 0110-giac-2.js |
| undoPasteToHistory | 6714 | 27 | — | 0110-giac-2.js |
| parseBlock | 6741 | 17 | — | 0110-giac-2.js |
| formPaste | 6758 | 42 | — | 0110-giac-2.js |
| splitTop | 6802 | 11 | — | 0110-giac-2.js |
| formFromExpr | 6813 | 41 | — | 0110-giac-2.js |
| markFaultyBox | 6856 | 8 | — | 0110-giac-2.js |
| hasX | 6870 | 1 | — | 0110-giac-2.js |
| hasVar | 6871 | 1 | — | 0110-giac-2.js |
| r6 | 6872 | 1 | — | 0110-giac-2.js |
| eqVars | 6873 | 4 | — | 0110-giac-2.js |
| formGraphable | 6877 | 19 | — | 0110-giac-2.js |
| resultNumbers | 6897 | 11 | — | 0110-giac-2.js |
| around | 6908 | 1 | — | 0110-giac-2.js |
| pairText | 6909 | 1 | — | 0110-giac-2.js |
| formGraph | 6910 | 83 | — | 0120-giac-3.js |
| plotMatrixRows | 6994 | 11 | — | 0120-giac-3.js |
| plotSystem | 7006 | 15 | — | 0120-giac-3.js |
| matrixRows | 7032 | 15 | — | 0120-giac-3.js |
| graphRoute | 7047 | 32 | — | 0120-giac-3.js |
| graphOf | 7079 | 23 | — | 0120-giac-3.js |
| graphLabel | 7103 | 2 | — | 0120-giac-3.js |
| plottable | 7110 | 3 | — | 0120-giac-3.js |
| updateNextBox | 7119 | 1 | — | 0120-giac-3.js |
| beforeClose | 7121 | 4 | — | 0120-giac-3.js |
| selectBox | 7127 | 17 | — | 0120-giac-3.js |
| firstPart | 7146 | 5 | — | 0120-giac-3.js |
| referenceParts | 7162 | 5 | — | 0120-giac-3.js |
| referenceText | 7167 | 1 | — | 0120-giac-3.js |
| replaceRefs | 7168 | 1 | — | 0120-giac-3.js |
| lineRefs | 7169 | 1 | — | 0120-giac-3.js |
| expandLineRefs | 7170 | 20 | — | 0120-giac-3.js |
| expandHistRefs | 7192 | 18 | — | 0120-giac-3.js |
| insertText | 7213 | 7 | — | 0120-giac-3.js |
| wrapValue | 7220 | 12 | — | 0120-giac-3.js |
| shownRoundNote | 7234 | 7 | — | 0120-giac-3.js |
| roundHowText | 7242 | 5 | — | 0120-giac-3.js |
| legacyInsertText | 7248 | 20 | — | 0120-giac-3.js |
| approxDecimal | 7273 | 4 | — | 0120-giac-3.js |
| halfUlp | 7278 | 5 | — | 0120-giac-3.js |
| keptValue | 7290 | 7 | — | 0120-giac-3.js |
| applyUnc | 7299 | 10 | — | 0120-giac-3.js |
| settlePM | 7313 | 1 | — | 0120-giac-3.js |
| settleUnc | 7318 | 21 | — | 0120-giac-3.js |
| pmRight | 7357 | 1 | — | 0120-giac-3.js |
| NUM_APPROXED | 7358 | 1 | — | 0120-giac-3.js |
| lossKind | 7359 | 14 | — | 0120-giac-3.js |
| decNoEndZeros | 7374 | 1 | — | 0120-giac-3.js |
| lossFound | 7377 | 17 | — | 0120-giac-3.js |
| settleLoss | 7396 | 31 | — | 0120-giac-3.js |
| lossPreview | 7429 | 6 | — | 0120-giac-3.js |
| decParts | 7437 | 6 | — | 0120-giac-3.js |
| sigDigits | 7444 | 1 | — | 0120-giac-3.js |
| roundSig | 7446 | 12 | — | 0120-giac-3.js |
| decAgree | 7459 | 7 | — | 0120-giac-3.js |
| curPrecision | 7467 | 1 | — | 0120-giac-3.js |
| ansPrecision | 7471 | 1 | — | 0120-giac-3.js |
| ansBack | 7487 | 10 | ansLater | 0120-giac-3.js |
| bigGet | 7506 | 1 | — | 0120-giac-3.js |
| forgetWorked | 7509 | 1 | — | 0120-giac-3.js |
| bigTried | 7510 | 1 | — | 0120-giac-3.js |
| hpGet | 7511 | 1 | — | 0120-giac-3.js |
| selUnc | 7515 | 5 | — | 0120-giac-3.js |
| lineUsable | 7521 | 1 | — | 0120-giac-3.js |
| bigDecimal | 7523 | 3 | — | 0120-giac-3.js |
| shownDecimal | 7527 | 5 | — | 0120-giac-3.js |
| refApprox | 7533 | 10 | — | 0120-giac-3.js |
| refineRefs | 7547 | 30 | — | 0120-giac-3.js |
| lineAgain | 7582 | 1 | — | 0120-giac-3.js |
| bigExact | 7583 | 29 | — | 0120-giac-3.js |
| endsWithValue | 7625 | 11 | — | 0120-giac-3.js |
| startsWithValue | 7637 | 6 | — | 0120-giac-3.js |
| isFunctionName | 7643 | 4 | — | 0120-giac-3.js |
| insertResult | 7648 | 36 | tapRef | 0120-giac-3.js |
| addTapMark | 7686 | 9 | — | 0120-giac-3.js |
| dropTapMark | 7695 | 1 | tapMarks | 0120-giac-3.js |
| pruneTapMarks | 7697 | 6 | tapMarks | 0120-giac-3.js |
| tapMarkOf | 7703 | 1 | — | 0120-giac-3.js |
| paintTapMark | 7704 | 8 | — | 0120-giac-3.js |
| paintTapMarks | 7712 | 1 | — | 0120-giac-3.js |
| renderHistory | 7720 | 39 | histPinned, olderLeft | 0120-giac-3.js |
| drawOlderLater | 7759 | 4 | — | 0120-giac-3.js |
| drawOlder | 7763 | 14 | olderLeft | 0120-giac-3.js |
| drawAllOlder | 7778 | 1 | — | 0120-giac-3.js |
| prettyExpr | 7782 | 12 | — | 0120-giac-3.js |
| historyItem | 7795 | 61 | — | 0120-giac-3.js |
| fitResultBox | 7858 | 21 | — | 0120-giac-3.js |
| fitMatrices | 7884 | 16 | — | 0120-giac-3.js |
| oneItems | 7905 | 1 | — | 0120-giac-3.js |
| oneLinesOff | 7906 | 1 | — | 0120-giac-3.js |
| oneLineMay | 7907 | 11 | — | 0120-giac-3.js |
| oneLines | 7918 | 14 | — | 0120-giac-3.js |
| edgeFade | 7934 | 6 | — | 0120-giac-3.js |
| fadeSel | 7944 | 1 | — | 0120-giac-3.js |
| fadesIn | 7945 | 6 | — | 0120-giac-3.js |
| dropStrayClick | 7958 | 9 | — | 0120-giac-3.js |
| bindLongPress | 7967 | 22 | — | 0120-giac-3.js |
| placeNumbers | 7993 | 45 | numQ | 0120-giac-3.js |
| lineFsMax | 8044 | 1 | — | 0120-giac-3.js |
| lineFsApply | 8045 | 8 | — | 0120-giac-3.js |
| lineSizeSheet | 8053 | 34 | sheetResolve | 0120-giac-3.js |
| historyMenu | 8087 | 89 | — | 0120-giac-3.js |
| functionOfX | 8179 | 8 | — | 0120-giac-3.js |
| outerParens | 8188 | 9 | — | 0120-giac-3.js |

### next steps and details (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| nextSteps | 8207 | 57 | — | 0130-next-steps-and-details-1.js |
| moneyOf | 8266 | 7 | — | 0130-next-steps-and-details-1.js |
| toolWith | 8276 | 9 | — | 0130-next-steps-and-details-1.js |
| convertWith | 8286 | 13 | — | 0130-next-steps-and-details-1.js |
| runStep | 8299 | 4 | — | 0130-next-steps-and-details-1.js |
| runStepOnly | 8303 | 11 | — | 0130-next-steps-and-details-1.js |
| keepWithOpts | 8315 | 8 | — | 0130-next-steps-and-details-1.js |
| refreshSteps | 8326 | 3 | — | 0130-next-steps-and-details-1.js |
| refreshStepsNow | 8329 | 13 | — | 0130-next-steps-and-details-1.js |
| vtDec | 8349 | 6 | — | 0130-next-steps-and-details-1.js |
| vtScale | 8355 | 1 | — | 0130-next-steps-and-details-1.js |
| vtText | 8356 | 6 | — | 0130-next-steps-and-details-1.js |
| vtXs | 8363 | 25 | — | 0130-next-steps-and-details-1.js |
| vtValue | 8390 | 20 | — | 0130-next-steps-and-details-1.js |
| openValueTable | 8410 | 101 | — | 0130-next-steps-and-details-1.js |
| detailRows | 8520 | 35 | — | 0130-next-steps-and-details-1.js |
| openWhole | 8562 | 189 | wvCancel | 0130-next-steps-and-details-1.js |
| openDetails | 8751 | 64 | sheetResolve | 0130-next-steps-and-details-1.js |
| detailGraph | 8816 | 31 | — | 0130-next-steps-and-details-1.js |
| unitRows | 8848 | 20 | — | 0130-next-steps-and-details-1.js |
| rowActions | 8868 | 7 | — | 0130-next-steps-and-details-1.js |
| stepSplit | 9980 | 12 | — | 0140-next-steps-and-details-2.js |
| stepRaw | 9992 | 22 | — | 0140-next-steps-and-details-2.js |
| stepFits | 10015 | 2 | — | 0140-next-steps-and-details-2.js |
| factoredAnswer | 10018 | 1 | — | 0140-next-steps-and-details-2.js |
| stepJob | 10022 | 16 | — | 0140-next-steps-and-details-2.js |
| STEP_OPTS | 10039 | 1 | — | 0140-next-steps-and-details-2.js |
| stepNum | 10040 | 12 | — | 0140-next-steps-and-details-2.js |
| stepValues | 10052 | 9 | — | 0140-next-steps-and-details-2.js |
| stepCheck | 10063 | 60 | — | 0140-next-steps-and-details-2.js |
| stepCheck2 | 10125 | 37 | — | 0140-next-steps-and-details-2.js |
| openSteps | 10164 | 114 | histPinned, sheetResolve | 0140-next-steps-and-details-2.js |
| historyChanged | 10279 | 7 | — | 0140-next-steps-and-details-2.js |

### a line of the history edited in place (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| showFromBand | 10321 | 7 | fromBand | 0150-a-line-of-the.js |
| hideFromBand | 10328 | 1 | fromBand | 0150-a-line-of-the.js |
| editFromBand | 10329 | 8 | — | 0150-a-line-of-the.js |
| ANGLE_NAME | 10342 | 1 | — | 0150-a-line-of-the.js |
| lineOpts | 10343 | 1 | — | 0150-a-line-of-the.js |
| angleNote | 10344 | 6 | — | 0150-a-line-of-the.js |
| startHistEdit | 10350 | 26 | histEdit | 0150-a-line-of-the.js |
| markEditing | 10376 | 1 | — | 0150-a-line-of-the.js |
| syncLiveRow | 10384 | 59 | — | 0150-a-line-of-the.js |
| liveCell | 10450 | 41 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| fromCell | 10492 | 7 | — | 0150-a-line-of-the.js |
| caretX | 10501 | 1 | — | 0150-a-line-of-the.js |
| liveCaret | 10510 | 9 | — | 0150-a-line-of-the.js |
| liveCellOff | 10519 | 7 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| cellSpot | 10529 | 14 | — | 0150-a-line-of-the.js |
| revealCaret | 10543 | 16 | histPinned | 0150-a-line-of-the.js |
| queueLive | 10559 | 1 | liveQ | 0150-a-line-of-the.js |
| endHistEdit | 10564 | 11 | histEdit | 0150-a-line-of-the.js |
| defName | 10576 | 1 | — | 0150-a-line-of-the.js |
| escRe | 10577 | 1 | — | 0150-a-line-of-the.js |
| quoted | 10578 | 1 | — | 0150-a-line-of-the.js |
| usesName | 10579 | 1 | — | 0150-a-line-of-the.js |
| ansUses | 10580 | 1 | — | 0150-a-line-of-the.js |
| refsAt | 10584 | 1 | — | 0150-a-line-of-the.js |
| ansGone | 10587 | 10 | — | 0150-a-line-of-the.js |
| ansIdx | 10598 | 1 | — | 0150-a-line-of-the.js |
| withAns | 10599 | 11 | — | 0150-a-line-of-the.js |
| editRefs | 10614 | 8 | — | 0150-a-line-of-the.js |
| snapEntry | 10628 | 1 | — | 0150-a-line-of-the.js |
| putEntry | 10629 | 1 | — | 0150-a-line-of-the.js |
| recalcLine | 10631 | 30 | — | 0150-a-line-of-the.js |
| hasHistoryRoom | 10666 | 14 | — | 0150-a-line-of-the.js |
| editDependents | 10682 | 15 | — | 0150-a-line-of-the.js |
| isAnsNow | 10700 | 1 | — | 0150-a-line-of-the.js |
| engineAsHistory | 10701 | 11 | — | 0150-a-line-of-the.js |
| redrawEntries | 10712 | 9 | — | 0150-a-line-of-the.js |
| revealHistLine | 10725 | 33 | histPinned, histReveal | 0150-a-line-of-the.js |
| flashLines | 10759 | 11 | — | 0150-a-line-of-the.js |
| applyHistEdit | 10773 | 139 | histEdit | 0150-a-line-of-the.js |
| tapButton | 10913 | 6 | — | 0150-a-line-of-the.js |
| sheet | 10922 | 17 | sheetResolve | 0150-a-line-of-the.js |
| closeSheet | 10939 | 9 | sheetResolve | 0150-a-line-of-the.js |
| confirmSheet | 10948 | 3 | — | 0150-a-line-of-the.js |
| MOVED | 10969 | 6 | — | 0150-a-line-of-the.js |
| buildDrawer | 10975 | 21 | — | 0150-a-line-of-the.js |
| openDrawer | 10996 | 6 | — | 0150-a-line-of-the.js |
| closeDrawer | 11002 | 8 | — | 0150-a-line-of-the.js |
| historyActions | 11012 | 12 | — | 0150-a-line-of-the.js |
| menuAction | 11027 | 24 | — | 0150-a-line-of-the.js |
| emptyHistoryToast | 11059 | 5 | — | 0150-a-line-of-the.js |
| clearAllHistory | 11064 | 38 | clearUndo, histNo | 0150-a-line-of-the.js |
| remapRefsOutside | 11103 | 15 | undoText | 0150-a-line-of-the.js |
| panel | 11122 | 38 | — | 0150-a-line-of-the.js |
| pinAnswer | 11166 | 64 | — | 0150-a-line-of-the.js |
| fitTitle | 11233 | 7 | — | 0150-a-line-of-the.js |
| closePanel | 11241 | 12 | — | 0150-a-line-of-the.js |

### examples

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| takeNextOpts | 11261 | 1 | nextOpts | 0160-examples.js |
| STARTERS | 11266 | 14 | — | 0160-examples.js |
| runStarter | 11280 | 6 | nextOpts | 0160-examples.js |
| useExample | 11428 | 5 | — | 0160-examples.js |
| openExamples | 11433 | 31 | — | 0160-examples.js |

### catalogs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| loadCatalog | 11467 | 29 | — | 0170-catalogs.js |
| addRegionCurrency | 11502 | 7 | — | 0170-catalogs.js |
| catName | 11546 | 1 | — | 0170-catalogs.js |
| openCatalog | 11665 | 73 | — | 0170-catalogs.js |
| catalogRow | 11738 | 31 | — | 0170-catalogs.js |
| functionTemplate | 11771 | 11 | — | 0170-catalogs.js |
| useItem | 11782 | 5 | — | 0170-catalogs.js |
| unitText | 11824 | 5 | — | 0170-catalogs.js |
| loadSugData | 11829 | 7 | sugLoading | 0170-catalogs.js |
| buildSugData | 11836 | 26 | sugData | 0170-catalogs.js |
| sugContext | 11864 | 16 | — | 0170-catalogs.js |
| lookupUnit | 11880 | 15 | — | 0170-catalogs.js |
| unitsIn | 11897 | 14 | — | 0170-catalogs.js |
| unitNote | 11911 | 1 | — | 0170-catalogs.js |
| conversionChips | 11913 | 13 | — | 0170-catalogs.js |
| nameChips | 11928 | 40 | — | 0170-catalogs.js |
| unitCategory | 11969 | 4 | — | 0170-catalogs.js |
| showSuggest | 11973 | 11 | — | 0170-catalogs.js |
| applySuggest | 11985 | 16 | — | 0170-catalogs.js |
| ARG_WORDS | 12006 | 40 | — | 0170-catalogs.js |
| ARG_FUNCS | 12046 | 62 | — | 0170-catalogs.js |
| argContext | 12113 | 18 | — | 0170-catalogs.js |
| updateArgHint | 12131 | 31 | ahHidden, ahOpen | 0170-catalogs.js |
| updateSuggest | 12166 | 12 | — | 0170-catalogs.js |

### plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| kindName | 12194 | 1 | — | 0180-plot.js |
| topParts | 12196 | 12 | — | 0180-plot.js |
| topEquals | 12209 | 9 | — | 0180-plot.js |
| lineItems | 12221 | 28 | — | 0180-plot.js |
| equal2dKey | 12253 | 1 | — | 0180-plot.js |
| equal2dFor | 12254 | 9 | — | 0180-plot.js |
| plotItems | 12263 | 7 | — | 0180-plot.js |
| itemDefines | 12273 | 1 | — | 0180-plot.js |
| boxKind | 12286 | 1 | — | 0180-plot.js |
| tRange | 12288 | 1 | — | 0180-plot.js |
| sampleCurve | 12290 | 27 | — | 0180-plot.js |
| marchCells | 12319 | 48 | — | 0180-plot.js |
| gridAxis | 12367 | 1 | — | 0180-plot.js |
| computeImplicit | 12369 | 50 | — | 0180-plot.js |
| implicitWindow | 12420 | 8 | — | 0180-plot.js |
| shownExpr | 12431 | 1 | — | 0180-plot.js |
| setItems | 12432 | 28 | — | 0180-plot.js |

### sliders (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| slIsLetter | 12472 | 1 | — | 0190-sliders.js |
| sliderLetters | 12474 | 13 | — | 0190-sliders.js |
| withSliders | 12488 | 4 | — | 0190-sliders.js |
| sliderOf | 12495 | 9 | — | 0190-sliders.js |
| sliderSet | 12504 | 5 | — | 0190-sliders.js |
| sliderNum | 12510 | 5 | — | 0190-sliders.js |
| sliderValues | 12515 | 5 | — | 0190-sliders.js |
| sliderShown | 12520 | 1 | — | 0190-sliders.js |
| sliderBox | 12523 | 125 | sheetResolve | 0190-sliders.js |
| sliderRedraw2d | 12649 | 22 | — | 0190-sliders.js |
| sliderGif | 12673 | 39 | — | 0190-sliders.js |
| frameWithBand | 12713 | 12 | — | 0190-sliders.js |
| closedCurve | 12727 | 6 | — | 0190-sliders.js |
| selfCrossings | 12739 | 35 | — | 0190-sliders.js |
| crossesItself | 12774 | 38 | — | 0190-sliders.js |
| overlapShare | 12815 | 36 | — | 0190-sliders.js |
| curvesBoxOf | 12851 | 1 | — | 0190-sliders.js |
| curveValue | 12852 | 14 | — | 0190-sliders.js |
| curveToolsChanged | 12866 | 23 | — | 0190-sliders.js |
| computeCurves | 12889 | 9 | — | 0190-sliders.js |
| curvesBox | 12899 | 8 | — | 0190-sliders.js |
| drawCurves | 12907 | 19 | — | 0190-sliders.js |
| nearestCurvePoint | 12927 | 10 | — | 0190-sliders.js |
| openPlot | 12937 | 193 | — | 0190-sliders.js |
| openPlotWith | 13138 | 30 | — | 0190-sliders.js |
| askEngine | 13174 | 4 | — | 0190-sliders.js |
| numValue | 13182 | 4 | — | 0190-sliders.js |
| exactText | 13187 | 4 | — | 0190-sliders.js |
| applyPending | 13192 | 45 | — | 0190-sliders.js |
| compute | 13237 | 92 | — | 0190-sliders.js |
| autoView | 13329 | 50 | — | 0190-sliders.js |
| ctlRoom | 13380 | 4 | — | 0190-sliders.js |
| withoutRoom | 13385 | 5 | — | 0190-sliders.js |
| gifRoom | 13391 | 5 | — | 0190-sliders.js |
| niceStep | 13396 | 6 | — | 0190-sliders.js |
| engineNum | 13403 | 3 | — | 0190-sliders.js |
| fmt | 13407 | 7 | — | 0190-sliders.js |
| gridValues | 13416 | 8 | — | 0190-sliders.js |
| viewOk | 13425 | 4 | — | 0190-sliders.js |
| draw | 13429 | 108 | — | 0190-sliders.js |
| drawAreaEdges | 13540 | 27 | — | 0190-sliders.js |
| shortValue | 13569 | 10 | — | 0190-sliders.js |
| zoom | 13579 | 11 | — | 0190-sliders.js |
| setupPlotGestures | 13610 | 134 | — | 0190-sliders.js |
| showPoint | 13744 | 22 | — | 0190-sliders.js |

### calculus in the 2D graph

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildCalc2d | 13770 | 45 | — | 0200-calculus-in-the-2d.js |
| measRound | 13819 | 1 | — | 0200-calculus-in-the-2d.js |
| measShow | 13820 | 4 | — | 0200-calculus-in-the-2d.js |
| measAnswer | 13825 | 13 | — | 0200-calculus-in-the-2d.js |
| measBegin | 13841 | 4 | — | 0200-calculus-in-the-2d.js |
| measSeen | 13845 | 1 | — | 0200-calculus-in-the-2d.js |
| buildMeasure2d | 13846 | 14 | — | 0200-calculus-in-the-2d.js |
| measTap | 13861 | 27 | — | 0200-calculus-in-the-2d.js |
| calcFunctionsChanged | 13888 | 6 | — | 0200-calculus-in-the-2d.js |
| drawTangent | 13898 | 17 | — | 0200-calculus-in-the-2d.js |
| markFeatures | 13919 | 42 | — | 0200-calculus-in-the-2d.js |

### integrals for lengths, areas, volumes and surfaces (exact or numeric)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| iOpts | 13971 | 1 | — | 0210-integrals-for-lengths-areas.js |
| sampleOpts | 13975 | 1 | — | 0210-integrals-for-lengths-areas.js |
| fullTurn | 13976 | 1 | — | 0210-integrals-for-lengths-areas.js |
| subXY | 13978 | 6 | — | 0210-integrals-for-lengths-areas.js |
| absBars | 13987 | 10 | — | 0210-integrals-for-lengths-areas.js |
| recipSqrt | 13998 | 10 | — | 0210-integrals-for-lengths-areas.js |
| symText | 14009 | 6 | — | 0210-integrals-for-lengths-areas.js |
| exactIntegral | 14020 | 22 | — | 0210-integrals-for-lengths-areas.js |
| sumVector | 14044 | 8 | — | 0210-integrals-for-lengths-areas.js |
| tsIntegral | 14057 | 19 | — | 0210-integrals-for-lengths-areas.js |
| tsResult | 14078 | 7 | — | 0210-integrals-for-lengths-areas.js |
| trustedDigits | 14085 | 1 | — | 0210-integrals-for-lengths-areas.js |
| gkParts | 14092 | 13 | — | 0210-integrals-for-lengths-areas.js |
| tsAnnulus | 14111 | 18 | — | 0210-integrals-for-lengths-areas.js |
| tsDisk | 14129 | 1 | — | 0210-integrals-for-lengths-areas.js |
| roundIntegrand | 14131 | 11 | — | 0210-integrals-for-lengths-areas.js |
| simpsonRect | 14144 | 27 | — | 0210-integrals-for-lengths-areas.js |
| fmtV | 14171 | 1 | — | 0210-integrals-for-lengths-areas.js |
| bestValue | 14173 | 4 | — | 0210-integrals-for-lengths-areas.js |
| sumValues | 14178 | 13 | — | 0210-integrals-for-lengths-areas.js |
| shownValue | 14191 | 1 | — | 0210-integrals-for-lengths-areas.js |
| valueShown | 14199 | 1 | — | 0210-integrals-for-lengths-areas.js |
| exactForm | 14201 | 6 | — | 0210-integrals-for-lengths-areas.js |

### only where the functions have real values (1.9.3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| simpleIn | 14220 | 22 | — | 0220-only-where-the-functions.js |
| realSamples | 14243 | 5 | — | 0220-only-where-the-functions.js |
| nonRealAt | 14249 | 5 | — | 0220-only-where-the-functions.js |
| realEdge | 14256 | 16 | — | 0220-only-where-the-functions.js |
| realIntervals | 14275 | 25 | — | 0220-only-where-the-functions.js |
| intersectParts | 14301 | 8 | — | 0220-only-where-the-functions.js |
| realParts | 14313 | 12 | — | 0220-only-where-the-functions.js |
| rangeNums | 14326 | 6 | — | 0220-only-where-the-functions.js |
| partsText | 14333 | 1 | — | 0220-only-where-the-functions.js |
| realNote | 14334 | 2 | — | 0220-only-where-the-functions.js |
| noRealText | 14336 | 1 | — | 0220-only-where-the-functions.js |
| infiniteText | 14337 | 1 | — | 0220-only-where-the-functions.js |
| symInfo | 14343 | 14 | — | 0220-only-where-the-functions.js |
| curveLength | 14360 | 24 | — | 0220-only-where-the-functions.js |
| computeLength | 14387 | 62 | — | 0220-only-where-the-functions.js |

### area (2D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildArea2d | 14455 | 56 | — | 0230-area.js |
| syncAreaBox | 14512 | 8 | — | 0230-area.js |
| setAreaOpen | 14522 | 11 | — | 0230-area.js |
| revToggled | 14535 | 11 | — | 0230-area.js |
| revFailed | 14554 | 6 | — | 0230-area.js |
| revLit | 14560 | 1 | — | 0230-area.js |
| revTo3d | 14561 | 25 | — | 0230-area.js |
| revHint | 14588 | 5 | — | 0230-area.js |
| revReady | 14595 | 7 | — | 0230-area.js |
| buildShapes | 14606 | 27 | — | 0230-area.js |
| buildShapes2d | 14633 | 1 | — | 0230-area.js |
| drawShape2d | 14636 | 10 | — | 0230-area.js |
| areaFunctionsChanged | 14647 | 19 | — | 0230-area.js |
| areaG | 14666 | 1 | — | 0230-area.js |
| areaTyped | 14670 | 1 | — | 0230-area.js |
| areaPairChanged | 14671 | 64 | — | 0230-area.js |
| areaEdgeMoved | 14738 | 16 | — | 0230-area.js |
| findCrossings | 14756 | 32 | — | 0230-area.js |
| niceNumber | 14790 | 14 | — | 0230-area.js |
| short | 14804 | 1 | — | 0230-area.js |
| numberPart | 14806 | 4 | — | 0230-area.js |
| splitRoots | 14811 | 8 | — | 0230-area.js |
| computeArea | 14822 | 10 | — | 0230-area.js |
| areaKey | 14833 | 4 | — | 0230-area.js |
| showAreaMode | 14837 | 7 | — | 0230-area.js |
| setAreaMode | 14844 | 11 | — | 0230-area.js |
| revealArea | 14856 | 9 | — | 0230-area.js |
| computeAreaOnly | 14866 | 72 | — | 0230-area.js |
| numberPartVec | 14938 | 1 | — | 0230-area.js |
| seriesY | 14941 | 11 | — | 0230-area.js |
| drawArea | 14952 | 88 | — | 0230-area.js |
| fmtK | 15041 | 5 | — | 0230-area.js |
| revState | 15047 | 4 | — | 0230-area.js |
| revUndoable | 15051 | 12 | — | 0230-area.js |
| revRestore | 15063 | 7 | — | 0230-area.js |
| revOpen | 15071 | 1 | — | 0230-area.js |

### solids of revolution (2D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| revParen | 15090 | 1 | — | 0240-solids-of-revolution.js |
| revMinus | 15091 | 1 | — | 0240-solids-of-revolution.js |
| revPretty | 15093 | 1 | — | 0240-solids-of-revolution.js |
| revArc | 15097 | 9 | — | 0240-solids-of-revolution.js |
| revAt | 15107 | 1 | — | 0240-solids-of-revolution.js |
| revSolve | 15110 | 9 | — | 0240-solids-of-revolution.js |
| revCuts | 15123 | 33 | — | 0240-solids-of-revolution.js |
| revSamplesOf | 15157 | 6 | — | 0240-solids-of-revolution.js |
| revPieces | 15164 | 5 | — | 0240-solids-of-revolution.js |
| revIntegral | 15172 | 19 | — | 0240-solids-of-revolution.js |
| revConst | 15192 | 5 | — | 0240-solids-of-revolution.js |
| revSolid | 15202 | 3 | — | 0240-solids-of-revolution.js |
| revWashers | 15206 | 54 | — | 0240-solids-of-revolution.js |
| pieceCuts | 15261 | 1 | — | 0240-solids-of-revolution.js |
| revShells | 15263 | 137 | — | 0240-solids-of-revolution.js |
| revSymmetric | 15401 | 13 | — | 0240-solids-of-revolution.js |
| computeSections | 15428 | 77 | — | 0240-solids-of-revolution.js |
| buildRevolution | 15508 | 139 | — | 0240-solids-of-revolution.js |
| revPappus | 15650 | 30 | — | 0240-solids-of-revolution.js |
| revRow | 15682 | 11 | — | 0240-solids-of-revolution.js |
| revShow | 15695 | 4 | — | 0240-solids-of-revolution.js |
| revCurves | 15711 | 1 | — | 0240-solids-of-revolution.js |
| canTurn | 15712 | 1 | — | 0240-solids-of-revolution.js |
| noFnReason | 15714 | 11 | — | 0240-solids-of-revolution.js |
| syncCurveMode | 15726 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidExprs | 15739 | 6 | — | 0240-solids-of-revolution.js |
| radValue | 15746 | 4 | — | 0240-solids-of-revolution.js |
| radText | 15750 | 5 | — | 0240-solids-of-revolution.js |
| curveSolidShape | 15761 | 204 | — | 0240-solids-of-revolution.js |
| curveEnd | 15967 | 16 | — | 0240-solids-of-revolution.js |
| computeCurveSolid | 15984 | 163 | iRad | 0240-solids-of-revolution.js |
| curveSurfRows | 16150 | 18 | — | 0240-solids-of-revolution.js |
| noSurfText | 16168 | 1 | — | 0240-solids-of-revolution.js |
| halfAngleSpeed | 16171 | 22 | — | 0240-solids-of-revolution.js |
| halfAnglePieces | 16195 | 18 | — | 0240-solids-of-revolution.js |
| curveSpeed | 16215 | 5 | — | 0240-solids-of-revolution.js |
| drawCurveSolid | 16222 | 23 | — | 0240-solids-of-revolution.js |
| curveSolid3d | 16247 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidModel | 16260 | 64 | — | 0240-solids-of-revolution.js |
| computeRevolution | 16326 | 112 | — | 0240-solids-of-revolution.js |
| drawRevAxis | 16440 | 28 | — | 0240-solids-of-revolution.js |

### partial derivatives (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| partialOf | 16475 | 13 | — | 0250-partial-derivatives.js |
| buildPartial3d | 16488 | 30 | — | 0250-partial-derivatives.js |
| partialSurfacesChanged | 16518 | 8 | — | 0250-partial-derivatives.js |

### volume (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SHAPES3D | 16540 | 1 | — | 0260-volume.js |
| shapeTo3d | 16542 | 7 | — | 0260-volume.js |
| buildVolume3d | 16549 | 141 | — | 0260-volume.js |
| volumeAuto | 16692 | 10 | — | 0260-volume.js |
| volumeAndSurface | 16704 | 6 | — | 0260-volume.js |
| drawSphere | 16712 | 25 | — | 0260-volume.js |
| clearVolume | 16738 | 8 | — | 0260-volume.js |
| setVolumeShade | 16748 | 15 | — | 0260-volume.js |
| solidNow | 16771 | 7 | — | 0260-volume.js |
| showSolidValues | 16778 | 17 | — | 0260-volume.js |
| solidRefresh | 16796 | 4 | — | 0260-volume.js |
| closeVolumeBox | 16801 | 6 | — | 0260-volume.js |
| volumeSurfacesChanged | 16808 | 30 | — | 0260-volume.js |
| volumeSetup | 16839 | 10 | — | 0260-volume.js |
| realRegion | 16859 | 9 | — | 0260-volume.js |
| findRealRegion | 16868 | 58 | — | 0260-volume.js |
| signChanges | 16927 | 9 | — | 0260-volume.js |
| polar | 16936 | 1 | — | 0260-volume.js |
| regionExpr | 16939 | 6 | — | 0260-volume.js |
| regionNumeric | 16947 | 10 | — | 0260-volume.js |
| regionDigits | 16958 | 1 | — | 0260-volume.js |
| regionExact | 16964 | 1 | — | 0260-volume.js |
| regionIntegral | 16967 | 9 | — | 0260-volume.js |
| aboutValue | 16977 | 1 | — | 0260-volume.js |
| computeVolume | 16980 | 32 | — | 0260-volume.js |
| encOffer | 17015 | 9 | — | 0260-volume.js |
| computeSurface | 17026 | 64 | — | 0260-volume.js |
| encD | 17113 | 1 | — | 0260-volume.js |
| encGrid | 17115 | 5 | — | 0260-volume.js |
| encParts | 17121 | 22 | — | 0260-volume.js |
| encEdge | 17145 | 14 | — | 0260-volume.js |
| nearSimples | 17160 | 12 | — | 0260-volume.js |
| nearSimple | 17172 | 1 | — | 0260-volume.js |
| shiftSq | 17174 | 1 | — | 0260-volume.js |
| encValues | 17176 | 1 | — | 0260-volume.js |
| encRound | 17178 | 39 | — | 0260-volume.js |
| encRect | 17219 | 33 | — | 0260-volume.js |
| encSum | 17254 | 28 | — | 0260-volume.js |
| encNumeric | 17284 | 6 | — | 0260-volume.js |
| encText | 17291 | 12 | — | 0260-volume.js |
| encExpr | 17305 | 13 | — | 0260-volume.js |
| encIntegral | 17320 | 20 | — | 0260-volume.js |
| encRegion | 17343 | 34 | — | 0260-volume.js |
| computeEnclosed | 17378 | 73 | — | 0260-volume.js |

### regions given by formulas (3D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| AND_WORD | 17468 | 1 | — | 0270-regions-given-by-formulas.js |
| CUS_DEF | 17469 | 2 | — | 0270-regions-given-by-formulas.js |
| parseIneqs | 17483 | 16 | — | 0270-regions-given-by-formulas.js |
| cusP | 17500 | 1 | — | 0270-regions-given-by-formulas.js |
| customRegion | 17502 | 97 | — | 0270-regions-given-by-formulas.js |
| ineqPieces | 17601 | 69 | — | 0270-regions-given-by-formulas.js |
| tsGrid | 17673 | 17 | — | 0270-regions-given-by-formulas.js |
| TS_T | 17690 | 1 | — | 0270-regions-given-by-formulas.js |
| TS_W | 17690 | 1 | — | 0270-regions-given-by-formulas.js |
| pieceExpr | 17692 | 7 | — | 0270-regions-given-by-formulas.js |
| pieceGrid | 17699 | 14 | — | 0270-regions-given-by-formulas.js |
| pieceText | 17714 | 7 | — | 0270-regions-given-by-formulas.js |
| cusBest | 17722 | 4 | — | 0270-regions-given-by-formulas.js |
| cusIntegral | 17728 | 32 | — | 0270-regions-given-by-formulas.js |
| cusGridIntegral | 17762 | 9 | — | 0270-regions-given-by-formulas.js |
| cusShade | 17772 | 11 | — | 0270-regions-given-by-formulas.js |
| computeCustom | 17784 | 80 | — | 0270-regions-given-by-formulas.js |
| encFits | 17868 | 1 | — | 0270-regions-given-by-formulas.js |
| plotExprs | 17874 | 17 | — | 0270-regions-given-by-formulas.js |
| plotNote | 17892 | 12 | — | 0270-regions-given-by-formulas.js |

### samples for the graphs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| sampleExprs | 17965 | 1 | — | 0280-samples-for-the-graphs.js |
| thumbContext | 17967 | 8 | — | 0280-samples-for-the-graphs.js |
| thumbCurve | 17976 | 25 | — | 0280-samples-for-the-graphs.js |
| thumb2d | 18001 | 29 | — | 0280-samples-for-the-graphs.js |
| thumb3d | 18032 | 65 | — | 0280-samples-for-the-graphs.js |
| buildSamples | 18098 | 17 | — | 0280-samples-for-the-graphs.js |
| seeGraphFrom | 18118 | 13 | — | 0280-samples-for-the-graphs.js |
| drawSample2d | 18131 | 4 | — | 0280-samples-for-the-graphs.js |
| lnum | 18142 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonDot | 18143 | 6 | — | 0280-samples-for-the-graphs.js |
| fact | 18149 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonKey | 18199 | 1 | — | 0280-samples-for-the-graphs.js |
| drawLesson2d | 18200 | 5 | — | 0280-samples-for-the-graphs.js |
| lessonUpdate | 18206 | 23 | — | 0280-samples-for-the-graphs.js |
| lessonKeep | 18230 | 9 | — | 0280-samples-for-the-graphs.js |
| drawSample3d | 18239 | 18 | — | 0280-samples-for-the-graphs.js |

### 3D plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| VIEWS3D | 18270 | 6 | — | 0290-3d-plot-1.js |
| resetView3d | 18277 | 1 | — | 0290-3d-plot-1.js |
| endTurn3d | 18280 | 6 | — | 0290-3d-plot-1.js |
| setView3d | 18287 | 17 | — | 0290-3d-plot-1.js |
| closeViewMenu3d | 18305 | 4 | — | 0290-3d-plot-1.js |
| toggleViewMenu3d | 18309 | 13 | — | 0290-3d-plot-1.js |
| keptLines | 18332 | 6 | — | 0290-3d-plot-1.js |
| viridis | 18339 | 5 | — | 0290-3d-plot-1.js |
| hexRgb | 18344 | 1 | — | 0290-3d-plot-1.js |
| build3d | 18345 | 176 | — | 0290-3d-plot-1.js |
| zRange3d | 18522 | 11 | — | 0290-3d-plot-1.js |
| openPlot3dWith | 18535 | 49 | — | 0290-3d-plot-1.js |
| endRev3d | 18585 | 6 | — | 0290-3d-plot-1.js |
| showBack3d | 18593 | 9 | — | 0290-3d-plot-1.js |
| openSolid3d | 18609 | 32 | — | 0290-3d-plot-1.js |
| showModel3d | 18643 | 16 | — | 0290-3d-plot-1.js |
| realHost | 18661 | 1 | — | 0290-3d-plot-1.js |
| syncRealRow | 18662 | 5 | — | 0290-3d-plot-1.js |
| loadReal | 18669 | 4 | — | 0290-3d-plot-1.js |
| realMesh | 18675 | 11 | — | 0290-3d-plot-1.js |
| realTexts | 18687 | 5 | — | 0290-3d-plot-1.js |
| openReal | 18692 | 11 | — | 0290-3d-plot-1.js |
| realArrived | 18707 | 18 | realLast | 0290-3d-plot-1.js |
| syncSecRow | 18726 | 16 | — | 0290-3d-plot-1.js |
| syncSeeRow | 18747 | 47 | — | 0290-3d-plot-1.js |
| seeSomething | 18797 | 10 | — | 0290-3d-plot-1.js |
| labText | 18808 | 1 | — | 0290-3d-plot-1.js |
| levelStep | 18811 | 1 | — | 0290-3d-plot-1.js |
| syncLevelRow | 18812 | 9 | — | 0290-3d-plot-1.js |
| setLevel3d | 18823 | 13 | — | 0290-3d-plot-1.js |
| modelValuesChanged | 18838 | 4 | — | 0290-3d-plot-1.js |
| startFill | 18843 | 17 | — | 0290-3d-plot-1.js |
| endModel3d | 18862 | 13 | — | 0290-3d-plot-1.js |
| nearLevel3d | 18877 | 16 | — | 0290-3d-plot-1.js |
| DIG_KINDS | 18906 | 1 | — | 0290-3d-plot-1.js |
| DIG_DEF | 18908 | 1 | — | 0290-3d-plot-1.js |
| digEngineMax | 18910 | 1 | — | 0290-3d-plot-1.js |
| digits | 18912 | 9 | — | 0290-3d-plot-1.js |
| digitsGroupChanged | 18922 | 1 | — | 0290-3d-plot-1.js |
| digSpecPic | 18926 | 5 | — | 0290-3d-plot-1.js |
| digRound | 18933 | 29 | — | 0290-3d-plot-1.js |
| digText | 18963 | 8 | — | 0290-3d-plot-1.js |
| digPic | 18972 | 1 | — | 0290-3d-plot-1.js |
| geoKind | 18974 | 1 | — | 0290-3d-plot-1.js |
| csvNum | 18976 | 1 | — | 0290-3d-plot-1.js |
| digitsChanged | 18980 | 8 | — | 0290-3d-plot-1.js |
| digitsGroupRows | 18992 | 79 | — | 0290-3d-plot-1.js |
| points3dData | 19072 | 7 | — | 0290-3d-plot-1.js |
| sliderRedraw3d | 19081 | 15 | — | 0290-3d-plot-1.js |
| frame3d | 19097 | 7 | — | 0290-3d-plot-1.js |
| compute3d | 19104 | 166 | — | 0290-3d-plot-1.js |
| legend3d | 19273 | 22 | — | 0290-3d-plot-1.js |
| joinedSolid | 19300 | 25 | — | 0290-3d-plot-1.js |
| mirroredPairs | 19329 | 18 | — | 0290-3d-plot-1.js |
| meetMirrored | 19350 | 11 | — | 0290-3d-plot-1.js |
| withPairs | 19362 | 10 | — | 0290-3d-plot-1.js |
| solidColors | 19375 | 5 | — | 0290-3d-plot-1.js |
| refineClips | 19388 | 56 | — | 0290-3d-plot-1.js |
| batchOf | 19448 | 1 | — | 0290-3d-plot-1.js |
| rimJobs | 19451 | 12 | — | 0290-3d-plot-1.js |
| specRims | 19480 | 73 | — | 0290-3d-plot-1.js |
| guessRims | 19558 | 25 | — | 0290-3d-plot-1.js |
| refineRims | 19589 | 35 | — | 0290-3d-plot-1.js |
| refineMirrored | 19631 | 38 | — | 0290-3d-plot-1.js |
| keepEqual3d | 19677 | 4 | — | 0290-3d-plot-1.js |
| keepRims3d | 19684 | 6 | — | 0290-3d-plot-1.js |
| rimsKept | 19690 | 9 | — | 0290-3d-plot-1.js |
| setEqual3d | 19699 | 5 | — | 0290-3d-plot-1.js |
| equal3dNow | 19704 | 6 | — | 0290-3d-plot-1.js |
| clearMark3d | 19710 | 1 | — | 0290-3d-plot-1.js |
| zoom3d | 19711 | 1 | — | 0290-3d-plot-1.js |
| requestDraw3d | 19712 | 1 | — | 0290-3d-plot-1.js |
| cssRgb | 19716 | 1 | — | 0290-3d-plot-1.js |
| mixRgb | 19717 | 1 | — | 0290-3d-plot-1.js |
| hslRgb | 19718 | 4 | — | 0290-3d-plot-1.js |
| volumeColor | 19726 | 31 | — | 0300-3d-plot-2.js |
| triBuf | 19778 | 12 | — | 0300-3d-plot-2.js |
| lampMap | 19802 | 50 | — | 0300-3d-plot-2.js |
| lampLit | 19859 | 28 | — | 0300-3d-plot-2.js |
| boxBlur | 19889 | 16 | — | 0300-3d-plot-2.js |
| floorShadow | 19920 | 23 | — | 0300-3d-plot-2.js |
| lampInBox | 19944 | 4 | — | 0300-3d-plot-2.js |
| floorLayer | 19951 | 54 | — | 0300-3d-plot-2.js |
| smoothStep | 20006 | 1 | — | 0300-3d-plot-2.js |
| surfacePaint | 20013 | 177 | — | 0300-3d-plot-2.js |
| matLook | 20224 | 9 | — | 0300-3d-plot-2.js |
| gl3dGroups | 20243 | 41 | — | 0300-3d-plot-2.js |
| gl3dWanted | 20286 | 1 | — | 0300-3d-plot-2.js |
| devFlag | 20289 | 1 | — | 0300-3d-plot-2.js |
| gl3dReady | 20290 | 1 | — | 0300-3d-plot-2.js |
| gl3dHide | 20292 | 1 | — | 0300-3d-plot-2.js |
| techBadgeText | 20296 | 6 | — | 0300-3d-plot-2.js |
| techBadge3d | 20302 | 14 | — | 0300-3d-plot-2.js |
| gl3dInit | 20417 | 47 | — | 0300-3d-plot-2.js |
| gl3dPeelTargets | 20465 | 11 | — | 0300-3d-plot-2.js |
| gl3dPaint | 20485 | 133 | — | 0300-3d-plot-2.js |
| parabolaSlope | 20620 | 9 | — | 0300-3d-plot-2.js |
| gridNormals | 20633 | 41 | — | 0300-3d-plot-2.js |
| rimModel | 20690 | 101 | — | 0300-3d-plot-2.js |
| liquidMesh | 20811 | 161 | — | 0300-3d-plot-2.js |
| rasterTri | 20976 | 34 | — | 0300-3d-plot-2.js |
| liquidPaint | 21019 | 195 | EXPT | 0310-3d-plot-3.js |
| startGrow | 21219 | 21 | — | 0310-3d-plot-3.js |
| showAngle3d | 21240 | 1 | — | 0310-3d-plot-3.js |
| setAngle3d | 21242 | 8 | — | 0310-3d-plot-3.js |
| shadowCrossFade | 21253 | 13 | — | 0310-3d-plot-3.js |
| turnShadow | 21272 | 16 | — | 0310-3d-plot-3.js |
| newMesh | 21303 | 1 | — | 0310-3d-plot-3.js |
| pp | 21305 | 1 | — | 0310-3d-plot-3.js |
| lineSeg | 21308 | 5 | — | 0310-3d-plot-3.js |
| curveSeg | 21315 | 8 | — | 0310-3d-plot-3.js |
| arcSeg | 21325 | 5 | — | 0310-3d-plot-3.js |
| earClip | 21332 | 32 | — | 0310-3d-plot-3.js |
| revolve | 21370 | 39 | — | 0310-3d-plot-3.js |
| profileOutline | 21410 | 7 | — | 0310-3d-plot-3.js |
| scaleMesh | 21418 | 5 | — | 0310-3d-plot-3.js |
| extrude | 21425 | 30 | — | 0310-3d-plot-3.js |
| rgbCss | 21455 | 1 | — | 0310-3d-plot-3.js |
| modelColors | 21457 | 5 | — | 0310-3d-plot-3.js |
| headPts | 21464 | 5 | — | 0310-3d-plot-3.js |
| pfSimplify | 21481 | 14 | — | 0310-3d-plot-3.js |
| profileModel | 21495 | 67 | — | 0310-3d-plot-3.js |
| shapeModel | 21570 | 110 | — | 0310-3d-plot-3.js |
| tankModel | 21685 | 69 | — | 0310-3d-plot-3.js |
| standingLiquid | 21755 | 26 | — | 0310-3d-plot-3.js |
| lyingLiquid | 21784 | 50 | — | 0310-3d-plot-3.js |
| meshToTris | 21837 | 20 | — | 0310-3d-plot-3.js |
| glassPaint | 21862 | 58 | — | 0310-3d-plot-3.js |
| seamPath | 21921 | 9 | — | 0310-3d-plot-3.js |
| modelOverlay | 21933 | 251 | — | 0310-3d-plot-3.js |
| modelData | 22185 | 4 | — | 0310-3d-plot-3.js |
| draw3d | 22189 | 782 | — | 0320-3d-plot-4.js |
| buildMeasure3d | 22972 | 13 | — | 0320-3d-plot-4.js |
| measTap3d | 22985 | 21 | — | 0320-3d-plot-4.js |
| pick3d | 23006 | 25 | — | 0320-3d-plot-4.js |
| setup3dGestures | 23037 | 102 | — | 0320-3d-plot-4.js |

### shapes: area, length, volume

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| HEAD_TYPES | 23257 | 1 | — | 0330-shapes-area-length-volume.js |
| HEAD_MORE | 23258 | 1 | — | 0330-shapes-area-length-volume.js |
| headGeo | 23260 | 8 | — | 0330-shapes-area-length-volume.js |
| glPiece | 23269 | 1 | — | 0330-shapes-area-length-volume.js |
| glSum | 23270 | 1 | — | 0330-shapes-area-length-volume.js |
| circleSeg | 23272 | 1 | — | 0330-shapes-area-length-volume.js |
| headVolume | 23275 | 1 | — | 0330-shapes-area-length-volume.js |
| headStanding | 23276 | 6 | — | 0330-shapes-area-length-volume.js |
| headLying | 23282 | 10 | — | 0330-shapes-area-length-volume.js |
| headTank | 23293 | 1 | — | 0330-shapes-area-length-volume.js |
| headTankV | 23294 | 13 | — | 0330-shapes-area-length-volume.js |
| headTankTop | 23307 | 1 | — | 0330-shapes-area-length-volume.js |
| headSizes | 23340 | 12 | — | 0330-shapes-area-length-volume.js |
| headRow | 23352 | 19 | — | 0330-shapes-area-length-volume.js |
| tankHeadPic | 23372 | 19 | — | 0330-shapes-area-length-volume.js |
| tankPic | 23395 | 22 | — | 0330-shapes-area-length-volume.js |
| gaussLegendre | 23419 | 17 | — | 0330-shapes-area-length-volume.js |
| ellipsoidAreaNum | 23440 | 13 | — | 0330-shapes-area-length-volume.js |
| ellipsoidArea | 23455 | 13 | — | 0330-shapes-area-length-volume.js |
| tankTop | 23475 | 1 | — | 0330-shapes-area-length-volume.js |
| geoValue | 23500 | 7 | — | 0330-shapes-area-length-volume.js |
| geoSizeProblem | 23510 | 22 | — | 0330-shapes-area-length-volume.js |
| geoProblem | 23533 | 26 | — | 0330-shapes-area-length-volume.js |
| openShapes | 23562 | 512 | — | 0330-shapes-area-length-volume.js |

### solid from a profile (1.12.0, D2; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| PF_EX | 24084 | 5 | — | 0340-solid-from-a-profile.js |
| PF_ROWS200 | 24090 | 1 | — | 0340-solid-from-a-profile.js |
| pfPoints | 24092 | 18 | — | 0340-solid-from-a-profile.js |
| pfShape | 24111 | 57 | — | 0340-solid-from-a-profile.js |
| pfExact | 24169 | 2 | — | 0340-solid-from-a-profile.js |
| pfSurfaceExact | 24173 | 5 | — | 0340-solid-from-a-profile.js |
| pfDensityText | 24179 | 7 | — | 0340-solid-from-a-profile.js |
| pfDensity | 24187 | 12 | — | 0340-solid-from-a-profile.js |
| openProfileTool | 24199 | 193 | — | 0340-solid-from-a-profile.js |

### sharing the graphs (1.12.0, D4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| shareApi | 24399 | 1 | — | 0350-sharing-the-graphs.js |
| legendWords | 24402 | 1 | — | 0350-sharing-the-graphs.js |
| shareMark | 24405 | 1 | — | 0350-sharing-the-graphs.js |
| shareFull | 24406 | 1 | — | 0350-sharing-the-graphs.js |
| graphPng | 24407 | 25 | — | 0350-sharing-the-graphs.js |
| drawMark | 24433 | 5 | — | 0350-sharing-the-graphs.js |
| wrapText | 24440 | 12 | — | 0350-sharing-the-graphs.js |
| cardCanvas | 24452 | 8 | — | 0350-sharing-the-graphs.js |
| answerPng | 24461 | 19 | — | 0350-sharing-the-graphs.js |
| tablePng | 24481 | 22 | — | 0350-sharing-the-graphs.js |
| shareData | 24504 | 6 | — | 0350-sharing-the-graphs.js |
| shareGraph2d | 24510 | 4 | — | 0350-sharing-the-graphs.js |
| shareGraph3d | 24514 | 16 | sheetResolve | 0350-sharing-the-graphs.js |
| gif3d | 24533 | 35 | — | 0350-sharing-the-graphs.js |
| gifEncode | 24571 | 43 | — | 0350-sharing-the-graphs.js |
| gifLzw | 24615 | 18 | — | 0350-sharing-the-graphs.js |

### STL for 3D printers (1.12.0, D3; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stlShow | 24649 | 1 | — | 0360-stl-for-3d-printers.js |
| meshNew | 24651 | 1 | — | 0360-stl-for-3d-printers.js |
| meshPt | 24652 | 6 | — | 0360-stl-for-3d-printers.js |
| meshTri | 24658 | 1 | — | 0360-stl-for-3d-printers.js |
| meshRevolve | 24660 | 10 | — | 0360-stl-for-3d-printers.js |
| meshLoft | 24672 | 12 | — | 0360-stl-for-3d-printers.js |
| meshDone | 24685 | 12 | — | 0360-stl-for-3d-printers.js |
| meshVolume | 24697 | 9 | — | 0360-stl-for-3d-printers.js |
| meshCheck | 24708 | 18 | — | 0360-stl-for-3d-printers.js |
| stlText | 24727 | 12 | — | 0360-stl-for-3d-printers.js |
| polySimplify | 24740 | 20 | — | 0360-stl-for-3d-printers.js |
| stlSamples | 24762 | 5 | — | 0360-stl-for-3d-printers.js |
| stlAt | 24769 | 11 | — | 0360-stl-for-3d-printers.js |
| stlGrid | 24781 | 1 | — | 0360-stl-for-3d-printers.js |
| stlMeridians | 24786 | 44 | — | 0360-stl-for-3d-printers.js |
| stlSections | 24831 | 25 | — | 0360-stl-for-3d-printers.js |
| stlProfilePoly | 24859 | 13 | — | 0360-stl-for-3d-printers.js |
| stlBuild | 24874 | 35 | — | 0360-stl-for-3d-printers.js |
| openStlSheet | 24911 | 55 | savingWhat, sheetResolve | 0360-stl-for-3d-printers.js |

### volume from measured values (1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSections | 24979 | 208 | — | 0370-volume-from-measured-values.js |
| showSphere | 25188 | 8 | — | 0370-volume-from-measured-values.js |

### user definitions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| userDefs | 25213 | 14 | — | 0380-user-definitions.js |
| noteNames | 25228 | 10 | — | 0380-user-definitions.js |
| defineAgain | 25244 | 26 | — | 0380-user-definitions.js |
| renameDef | 25274 | 9 | — | 0380-user-definitions.js |
| deletedNotSaved | 25283 | 1 | — | 0380-user-definitions.js |
| openDefs | 25284 | 146 | — | 0380-user-definitions.js |
| updateVarsBtn | 25431 | 7 | — | 0380-user-definitions.js |
| invalidateCatalogs | 25439 | 16 | sugData, sugLoading | 0380-user-definitions.js |

### exchange rates

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fmtTime | 25458 | 9 | — | 0390-exchange-rates.js |
| openRates | 25467 | 27 | ratesTime | 0390-exchange-rates.js |

### history: search, selection (1.12.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| histFiltered | 25501 | 1 | — | 0400-history-search-selection.js |
| foundLines | 25511 | 1 | — | 0400-history-search-selection.js |
| selectFound | 25512 | 5 | — | 0400-history-search-selection.js |
| openHistSearch | 25521 | 11 | histQuery | 0400-history-search-selection.js |
| closeHistSearch | 25532 | 10 | histQuery | 0400-history-search-selection.js |
| filterHistory | 25542 | 25 | — | 0400-history-search-selection.js |
| openHistSelect | 25586 | 20 | histSel, selLast | 0400-history-search-selection.js |
| closeHistSelect | 25606 | 11 | histSel | 0400-history-search-selection.js |
| toggleSelected | 25617 | 10 | selLast | 0400-history-search-selection.js |
| selectRange | 25630 | 11 | selLast | 0400-history-search-selection.js |
| selKindOf | 25643 | 1 | — | 0400-history-search-selection.js |
| updateSelected | 25644 | 30 | — | 0400-history-search-selection.js |
| selKey | 25679 | 1 | — | 0400-history-search-selection.js |
| selJudge | 25680 | 13 | — | 0400-history-search-selection.js |
| selUnitsWhy | 25694 | 18 | — | 0400-history-search-selection.js |
| lineDecimal | 25718 | 4 | — | 0400-history-search-selection.js |
| answerNumber | 25722 | 16 | — | 0400-history-search-selection.js |
| valueNumber | 25741 | 6 | — | 0400-history-search-selection.js |
| numbersOf | 25749 | 12 | — | 0400-history-search-selection.js |
| selMore | 25761 | 69 | — | 0400-history-search-selection.js |
| numbersTo | 25831 | 5 | — | 0400-history-search-selection.js |
| copySelected | 25836 | 6 | — | 0400-history-search-selection.js |
| sheetNumber | 25847 | 5 | — | 0400-history-search-selection.js |
| tableAnswer | 25852 | 13 | — | 0400-history-search-selection.js |
| tableExpr | 25868 | 9 | — | 0400-history-search-selection.js |
| copySelectedTable | 25877 | 24 | — | 0400-history-search-selection.js |
| promptSheet | 25902 | 19 | sheetResolve | 0400-history-search-selection.js |

### memory keys

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildMemRow | 25927 | 12 | — | 0410-memory-keys.js |
| showMemory | 25939 | 6 | — | 0410-memory-keys.js |
| memOp | 25951 | 17 | memory | 0410-memory-keys.js |
| memRecall | 25968 | 3 | — | 0410-memory-keys.js |
| memAdd | 25971 | 14 | memory | 0410-memory-keys.js |

### what is new

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| NEWS | 26021 | 13 | — | 0420-what-is-new.js |
| NEWS_21 | 26038 | 9 | — | 0420-what-is-new.js |
| newsOlder | 26048 | 5 | — | 0420-what-is-new.js |
| tryTextbook | 26054 | 5 | — | 0420-what-is-new.js |
| closeNews | 26061 | 1 | newsCard | 0420-what-is-new.js |
| showNews | 26062 | 30 | newsCard, newsShown | 0420-what-is-new.js |

### display digits per screen (feature/screen-digits)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| DIGIT_SCREENS | 26107 | 19 | — | 0430-display-digits-per-screen.js |
| inGroup | 26130 | 1 | — | 0430-display-digits-per-screen.js |
| digitScreen | 26131 | 1 | — | 0430-display-digits-per-screen.js |
| digitsChosen | 26134 | 10 | — | 0430-display-digits-per-screen.js |
| digitsIsChanged | 26145 | 1 | — | 0430-display-digits-per-screen.js |
| digitsMax | 26147 | 4 | — | 0430-display-digits-per-screen.js |
| regionCurrency | 26176 | 9 | — | 0430-display-digits-per-screen.js |
| currencyDecimals | 26186 | 4 | — | 0430-display-digits-per-screen.js |
| MONEY | 26191 | 1 | moneyCur | 0430-display-digits-per-screen.js |
| roundDigits | 26200 | 48 | — | 0430-display-digits-per-screen.js |
| jsDigits | 26250 | 1 | — | 0430-display-digits-per-screen.js |
| groupedNum | 26252 | 12 | — | 0430-display-digits-per-screen.js |
| digitsRule | 26268 | 6 | — | 0430-display-digits-per-screen.js |
| digitsMark | 26277 | 1 | digitsSeen | 0430-display-digits-per-screen.js |
| fmtDigits | 26286 | 10 | — | 0430-display-digits-per-screen.js |
| fmtDigitsDec | 26304 | 21 | — | 0430-display-digits-per-screen.js |
| decSmall | 26326 | 12 | — | 0430-display-digits-per-screen.js |
| shownBeforeValue | 26344 | 7 | — | 0430-display-digits-per-screen.js |
| shownBefore | 26353 | 15 | — | 0430-display-digits-per-screen.js |
| seenExact | 26370 | 1 | — | 0430-display-digits-per-screen.js |
| rowDigits | 26373 | 1 | — | 0430-display-digits-per-screen.js |
| decimalsOf | 26379 | 5 | — | 0430-display-digits-per-screen.js |
| digitsPrecision | 26388 | 9 | — | 0430-display-digits-per-screen.js |
| shownRule | 26398 | 5 | — | 0430-display-digits-per-screen.js |
| digitsText | 26409 | 21 | — | 0430-display-digits-per-screen.js |
| digitsAuto | 26432 | 21 | — | 0430-display-digits-per-screen.js |
| digitsDesc | 26453 | 1 | — | 0430-display-digits-per-screen.js |
| digitsNow | 26454 | 13 | — | 0430-display-digits-per-screen.js |
| digitsClearAll | 26468 | 4 | — | 0430-display-digits-per-screen.js |
| screenDigitsChanged | 26474 | 5 | — | 0430-display-digits-per-screen.js |
| digitsButton | 26480 | 11 | — | 0430-display-digits-per-screen.js |
| digitsSheet | 26495 | 93 | sheetResolve | 0430-display-digits-per-screen.js |

### everyday calculations (1.12.0, C1)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rowExact | 26599 | 7 | — | 0440-everyday-calculations.js |
| fmtNum | 26606 | 8 | — | 0440-everyday-calculations.js |
| boxAmount | 26634 | 4 | — | 0440-everyday-calculations.js |
| readBox | 26640 | 4 | — | 0440-everyday-calculations.js |
| boxExpr | 26649 | 4 | — | 0440-everyday-calculations.js |
| boxDec | 26656 | 4 | — | 0440-everyday-calculations.js |
| decOf | 26665 | 3 | — | 0440-everyday-calculations.js |
| decShown | 26670 | 1 | — | 0440-everyday-calculations.js |
| nfKey | 26675 | 1 | — | 0440-everyday-calculations.js |
| nfOf | 26676 | 1 | — | 0440-everyday-calculations.js |
| swapNumFmt | 26677 | 7 | — | 0440-everyday-calculations.js |
| numBox | 26686 | 1 | — | 0440-everyday-calculations.js |
| boxReading | 26691 | 10 | — | 0440-everyday-calculations.js |
| plainNum | 26702 | 1 | — | 0440-everyday-calculations.js |
| convertBox | 26709 | 23 | — | 0440-everyday-calculations.js |
| boxLines | 26733 | 1 | — | 0440-everyday-calculations.js |
| heldBox | 26736 | 12 | — | 0440-everyday-calculations.js |
| toolSaved | 26753 | 18 | — | 0440-everyday-calculations.js |
| approxExpr | 26784 | 1 | — | 0440-everyday-calculations.js |
| fmtMoney | 26791 | 1 | — | 0440-everyday-calculations.js |
| coreMoney | 26794 | 1 | — | 0440-everyday-calculations.js |
| settingsNow | 26797 | 1 | — | 0440-everyday-calculations.js |
| moneyStepText | 26801 | 1 | — | 0440-everyday-calculations.js |
| numFmtTools | 26812 | 19 | — | 0440-everyday-calculations.js |
| simpleTool | 26831 | 213 | — | 0440-everyday-calculations.js |
| showTable | 27046 | 15 | — | 0440-everyday-calculations.js |
| csvCell | 27064 | 1 | — | 0440-everyday-calculations.js |
| csvText | 27066 | 3 | — | 0440-everyday-calculations.js |
| csvRead | 27074 | 3 | — | 0440-everyday-calculations.js |
| csvKeys | 27077 | 1 | — | 0440-everyday-calculations.js |
| csvAt | 27086 | 5 | — | 0440-everyday-calculations.js |
| tableCsvChecked | 27093 | 7 | — | 0440-everyday-calculations.js |
| saveTableCsv | 27100 | 19 | savingWhat | 0440-everyday-calculations.js |
| ROUNDING | 27128 | 1 | — | 0440-everyday-calculations.js |
| unitWord | 27129 | 1 | — | 0440-everyday-calculations.js |
| unitButtons | 27133 | 9 | — | 0440-everyday-calculations.js |
| addUnit | 27145 | 12 | — | 0440-everyday-calculations.js |
| openPriceTool | 27159 | 61 | — | 0440-everyday-calculations.js |
| openPercentTool | 27221 | 29 | — | 0440-everyday-calculations.js |
| openUnitPriceTool | 27254 | 81 | — | 0440-everyday-calculations.js |
| splitExact | 27343 | 13 | — | 0440-everyday-calculations.js |
| openSplitTool | 27356 | 32 | — | 0440-everyday-calculations.js |
| openLoanTool | 27389 | 60 | — | 0440-everyday-calculations.js |
| yearLabel | 27452 | 1 | — | 0440-everyday-calculations.js |
| openSavingsTool | 27454 | 30 | — | 0440-everyday-calculations.js |
| investLine | 27490 | 4 | — | 0445-everyday-calculations-2.js |
| priceAuto | 27497 | 1 | — | 0445-everyday-calculations-2.js |
| money | 27499 | 1 | — | 0445-everyday-calculations-2.js |
| signed | 27500 | 1 | — | 0445-everyday-calculations-2.js |
| moneyD | 27502 | 1 | — | 0445-everyday-calculations-2.js |
| signedD | 27502 | 1 | — | 0445-everyday-calculations-2.js |
| shares | 27503 | 1 | — | 0445-everyday-calculations-2.js |
| sharesD | 27505 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyE | 27507 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoney | 27508 | 1 | — | 0445-everyday-calculations-2.js |
| decExpr | 27511 | 1 | — | 0445-everyday-calculations-2.js |
| decAbs | 27515 | 1 | — | 0445-everyday-calculations-2.js |
| decPct | 27515 | 1 | — | 0445-everyday-calculations-2.js |
| decFrac | 27517 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyDec | 27518 | 1 | — | 0445-everyday-calculations-2.js |
| floorDivDec | 27519 | 1 | — | 0445-everyday-calculations-2.js |
| signedDecE | 27521 | 1 | — | 0445-everyday-calculations-2.js |
| feeOf | 27523 | 9 | — | 0445-everyday-calculations-2.js |
| countExact | 27536 | 6 | — | 0445-everyday-calculations-2.js |
| shareCount | 27542 | 1 | — | 0445-everyday-calculations-2.js |
| countRatio | 27545 | 1 | — | 0445-everyday-calculations-2.js |
| countMsg | 27546 | 1 | — | 0445-everyday-calculations-2.js |
| openPnlTool | 27550 | 59 | — | 0445-everyday-calculations-2.js |
| buyLine | 27611 | 10 | — | 0445-everyday-calculations-2.js |
| buyLines | 27621 | 9 | — | 0445-everyday-calculations-2.js |
| openAvgCostTool | 27631 | 97 | — | 0445-everyday-calculations-2.js |
| openMarginTool | 27734 | 73 | — | 0445-everyday-calculations-2.js |
| openPosSizeTool | 27809 | 48 | — | 0445-everyday-calculations-2.js |
| openYieldTool | 27859 | 72 | — | 0445-everyday-calculations-2.js |
| openCarryTool | 27932 | 36 | — | 0445-everyday-calculations-2.js |
| fxRate | 27972 | 4 | — | 0445-everyday-calculations-2.js |
| fxRateText | 27977 | 6 | — | 0445-everyday-calculations-2.js |
| openFxStockTool | 27983 | 54 | — | 0445-everyday-calculations-2.js |
| eraOf | 28041 | 4 | — | 0445-everyday-calculations-2.js |
| isToday | 28048 | 1 | — | 0445-everyday-calculations-2.js |
| parseDate | 28050 | 20 | — | 0445-everyday-calculations-2.js |
| dayNum | 28070 | 1 | — | 0445-everyday-calculations-2.js |
| fromDay | 28071 | 1 | — | 0445-everyday-calculations-2.js |
| WEEK | 28072 | 1 | — | 0445-everyday-calculations-2.js |
| dateText | 28074 | 1 | — | 0445-everyday-calculations-2.js |
| dateIn | 28077 | 1 | — | 0445-everyday-calculations-2.js |
| openDateTool | 28078 | 45 | — | 0445-everyday-calculations-2.js |
| parseHM | 28124 | 15 | — | 0445-everyday-calculations-2.js |
| hmText | 28139 | 1 | — | 0445-everyday-calculations-2.js |
| ampm12 | 28143 | 5 | — | 0445-everyday-calculations-2.js |
| ampm12Ask | 28149 | 6 | — | 0445-everyday-calculations-2.js |
| openTimeTool | 28155 | 38 | — | 0445-everyday-calculations-2.js |

### conversion (1.12.0, C2)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fuelTo | 28201 | 1 | — | 0450-conversion.js |
| fuelFrom | 28202 | 1 | — | 0450-conversion.js |
| CONV_KINDS | 28205 | 6 | — | 0450-conversion.js |

### statistics (1.12.0, C4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| statTableOk | 28224 | 2 | — | 0460-statistics-1.js |
| STAT_EX | 28226 | 5 | — | 0460-statistics-1.js |
| statNum | 28232 | 12 | — | 0460-statistics-1.js |
| statNumAll | 28247 | 5 | — | 0460-statistics-1.js |
| statVal | 28256 | 4 | — | 0460-statistics-1.js |
| statPlain | 28267 | 16 | — | 0460-statistics-1.js |
| statTextTo | 28288 | 10 | — | 0460-statistics-1.js |
| statsTextsTo | 28300 | 10 | — | 0460-statistics-1.js |
| statsAmbiguous | 28311 | 10 | — | 0460-statistics-1.js |
| statCsvRows | 28324 | 3 | — | 0460-statistics-1.js |
| statCsvKeys | 28331 | 4 | — | 0460-statistics-1.js |
| statMedian | 28341 | 1 | — | 0460-statistics-1.js |
| statSum | 28345 | 5 | — | 0460-statistics-1.js |
| statOne | 28351 | 17 | — | 0460-statistics-1.js |
| allSame | 28371 | 1 | — | 0460-statistics-1.js |
| statLine | 28374 | 17 | — | 0460-statistics-1.js |
| statR2 | 28393 | 10 | — | 0460-statistics-1.js |
| statModels | 28404 | 104 | — | 0460-statistics-1.js |
| NOTE_EX | 28523 | 5 | — | 0460-statistics-1.js |
| noteExpand | 28533 | 14 | — | 0460-statistics-1.js |
| slipKey | 28575 | 1 | — | 0460-statistics-1.js |
| notePasteRead | 28577 | 155 | — | 0460-statistics-1.js |
| importDecode | 28747 | 16 | — | 0460-statistics-1.js |
| importCsvRows | 28764 | 18 | — | 0460-statistics-1.js |
| noteOwnTable | 28785 | 7 | — | 0460-statistics-1.js |
| importParse | 28793 | 33 | — | 0460-statistics-1.js |
| importFailText | 28826 | 9 | — | 0460-statistics-1.js |
| messageSheet | 28837 | 12 | sheetResolve | 0460-statistics-1.js |
| importArrived | 28852 | 73 | statImport | 0460-statistics-1.js |
| openImportFile | 28927 | 17 | importPicker | 0460-statistics-1.js |
| noteRenumber | 28951 | 1 | — | 0460-statistics-1.js |
| NOTE_TABLE_EX | 28957 | 2 | — | 0460-statistics-1.js |
| noteWord | 28960 | 1 | — | 0460-statistics-1.js |
| noteUses | 28962 | 9 | — | 0460-statistics-1.js |
| openNotesTool | 28971 | 646 | savingWhat, statImport | 0460-statistics-1.js |
| statLgamma | 29622 | 9 | — | 0460-statistics-1.js |
| DISTS | 29632 | 7 | — | 0460-statistics-1.js |
| distCheck | 29641 | 7 | — | 0460-statistics-1.js |
| distPdf | 29649 | 14 | — | 0460-statistics-1.js |
| distMoments | 29681 | 7 | — | 0470-statistics-2.js |
| distRange | 29688 | 8 | — | 0470-statistics-2.js |
| distExpr | 29702 | 9 | — | 0470-statistics-2.js |
| distDiscreteQuantile | 29719 | 41 | — | 0470-statistics-2.js |
| binomExactAtLeast | 29762 | 27 | — | 0470-statistics-2.js |
| chartCanvas | 29790 | 15 | — | 0470-statistics-2.js |
| niceTicks | 29806 | 8 | — | 0470-statistics-2.js |
| tickNum | 29814 | 1 | — | 0470-statistics-2.js |
| binStep | 29818 | 10 | — | 0470-statistics-2.js |
| statPoly | 29829 | 20 | — | 0470-statistics-2.js |
| STAT_CURVE_SHORT | 29850 | 1 | — | 0470-statistics-2.js |
| fitLocked | 29852 | 1 | — | 0470-statistics-2.js |
| statsNow | 29858 | 1 | — | 0470-statistics-2.js |
| statsWith | 29862 | 6 | — | 0470-statistics-2.js |
| statOneDec | 29873 | 20 | — | 0470-statistics-2.js |
| statSqrt | 29896 | 14 | — | 0470-statistics-2.js |
| openStatsTool | 29910 | 734 | sheetResolve, statImport, statsFmtTo | 0470-statistics-2.js |
| openConverter | 30644 | 157 | — | 0470-statistics-2.js |

### tools

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| toolNorm | 31007 | 1 | — | 0480-tools-1.js |
| toolMatches | 31008 | 6 | — | 0480-tools-1.js |
| toolTexts | 31019 | 13 | toolTextsLoading | 0480-tools-1.js |
| loadIT | 31032 | 1 | — | 0480-tools-1.js |
| loadIT0 | 31041 | 4 | — | 0480-tools-1.js |
| toolMoment | 31050 | 1 | — | 0480-tools-1.js |
| toolCopy | 31051 | 1 | — | 0480-tools-1.js |
| toolKeep | 31052 | 1 | — | 0480-tools-1.js |
| toolMemo | 31054 | 1 | — | 0480-tools-1.js |
| toolMemoTable | 31055 | 1 | — | 0480-tools-1.js |
| itApi | 31056 | 8 | — | 0480-tools-1.js |
| loadCAD | 31065 | 1 | — | 0480-tools-1.js |
| loadCAD0 | 31071 | 4 | — | 0480-tools-1.js |
| cadApi | 31075 | 12 | — | 0480-tools-1.js |
| openCAD | 31087 | 4 | — | 0480-tools-1.js |
| pickCad | 31093 | 20 | cadPicker | 0480-tools-1.js |
| cadTool | 31118 | 8 | — | 0480-tools-1.js |
| cadArrived | 31126 | 26 | — | 0480-tools-1.js |
| loadAR | 31153 | 1 | — | 0480-tools-1.js |
| loadAR0 | 31156 | 4 | — | 0480-tools-1.js |
| arApi | 31162 | 7 | arDrawnLast | 0480-tools-1.js |
| openAR | 31169 | 3 | — | 0480-tools-1.js |
| loadTech | 31175 | 4 | — | 0480-tools-1.js |
| jsonOf | 31179 | 1 | — | 0480-tools-1.js |
| techApi | 31180 | 23 | — | 0480-tools-1.js |
| openTech | 31203 | 3 | — | 0480-tools-1.js |
| addToolLine | 31208 | 13 | histPinned | 0480-tools-1.js |
| openToolLine | 31221 | 1 | — | 0480-tools-1.js |
| itKindOf | 31226 | 15 | — | 0480-tools-1.js |
| itWork | 31241 | 4 | — | 0480-tools-1.js |
| itPreview | 31246 | 8 | — | 0480-tools-1.js |
| itCommit | 31255 | 8 | — | 0480-tools-1.js |
| updateItBand | 31266 | 16 | itBand, itBandKind | 0480-tools-1.js |
| openIT | 31282 | 3 | — | 0480-tools-1.js |
| useTool | 31285 | 11 | — | 0480-tools-1.js |
| toolRow | 31296 | 5 | — | 0480-tools-1.js |
| openTools | 31301 | 34 | — | 0480-tools-1.js |
| PH_CATS | 31344 | 2 | — | 0480-tools-1.js |
| PV | 31347 | 23 | — | 0480-tools-1.js |
| PHYS | 31372 | 144 | — | 0480-tools-1.js |
| sigDigits | 31517 | 8 | — | 0480-tools-1.js |
| sigRound | 31527 | 13 | — | 0480-tools-1.js |
| unitShow | 31541 | 1 | — | 0480-tools-1.js |
| supNum | 31542 | 1 | — | 0480-tools-1.js |
| unitDim | 31545 | 8 | — | 0480-tools-1.js |
| physValue | 31555 | 11 | — | 0480-tools-1.js |
| physParse | 31567 | 6 | — | 0480-tools-1.js |
| physSolve | 31574 | 40 | — | 0480-tools-1.js |
| openPhysicsTool | 31614 | 189 | — | 0480-tools-1.js |
| PR_UNITS | 31811 | 1 | — | 0480-tools-1.js |
| PR_LEVELS | 31812 | 1 | — | 0480-tools-1.js |
| prRng | 31815 | 5 | — | 0480-tools-1.js |
| prGcd | 31820 | 1 | — | 0480-tools-1.js |
| prQ | 31821 | 1 | — | 0480-tools-1.js |
| prQtext | 31822 | 1 | — | 0480-tools-1.js |
| prPoly | 31825 | 9 | — | 0480-tools-1.js |
| prMake | 31835 | 75 | — | 0480-tools-1.js |
| prSteps | 31911 | 1 | — | 0480-tools-1.js |
| prAsk | 31912 | 6 | — | 0480-tools-1.js |
| prAnswer | 31919 | 8 | — | 0480-tools-1.js |
| prParts | 31928 | 7 | — | 0480-tools-1.js |
| prJudge | 31936 | 23 | — | 0480-tools-1.js |
| prHint | 31960 | 11 | — | 0480-tools-1.js |
| prRedo | 31971 | 1 | — | 0480-tools-1.js |
| prRedoAdd | 31972 | 1 | — | 0480-tools-1.js |
| prRedoDel | 31973 | 1 | — | 0480-tools-1.js |
| PR_IT_UNITS | 31977 | 2 | — | 0480-tools-1.js |
| prIsIT | 31979 | 1 | — | 0480-tools-1.js |
| prSub | 31980 | 1 | — | 0480-tools-1.js |
| prGroup4 | 31981 | 1 | — | 0480-tools-1.js |
| prMakeIT | 31982 | 76 | — | 0480-tools-1.js |
| prAskIT | 32058 | 26 | — | 0480-tools-1.js |
| prAnswerIT | 32084 | 12 | — | 0480-tools-1.js |
| prJudgeIT | 32096 | 18 | — | 0480-tools-1.js |
| prHintIT | 32115 | 25 | — | 0480-tools-1.js |
| IT_FIELDS | 32143 | 32 | — | 0480-tools-1.js |
| itGoName | 32291 | 6 | — | 0490-tools-2.js |
| itGo | 32297 | 4 | — | 0490-tools-2.js |
| itIndexInto | 32302 | 23 | — | 0490-tools-2.js |
| openITIndex | 32325 | 12 | — | 0490-tools-2.js |
| prPrintPage | 32339 | 13 | — | 0490-tools-2.js |
| prPrint | 32352 | 10 | prLastPrint | 0490-tools-2.js |
| openPracticeTool | 32362 | 107 | — | 0490-tools-2.js |
| LEARN_CARDS | 32472 | 74 | — | 0490-tools-2.js |
| LEARN_LEVELS | 32556 | 1 | — | 0490-tools-2.js |
| cardOf | 32565 | 1 | — | 0490-tools-2.js |
| levelName | 32566 | 1 | — | 0490-tools-2.js |
| openLearn | 32567 | 30 | — | 0490-tools-2.js |
| cardGraph | 32598 | 34 | — | 0490-tools-2.js |
| cardExample | 32635 | 18 | — | 0490-tools-2.js |
| cardSection | 32653 | 1 | — | 0490-tools-2.js |
| symLearned | 32670 | 1 | — | 0490-tools-2.js |
| symDictInto | 32671 | 26 | — | 0490-tools-2.js |
| symExample | 32699 | 5 | — | 0490-tools-2.js |
| symSlider | 32705 | 25 | — | 0490-tools-2.js |
| openSymCard | 32731 | 25 | — | 0490-tools-2.js |
| openSymPractice | 32758 | 33 | — | 0490-tools-2.js |
| openCard | 32792 | 34 | — | 0490-tools-2.js |
| autoArgs | 32827 | 10 | — | 0490-tools-2.js |
| openAutoCard | 32837 | 27 | — | 0490-tools-2.js |
| keyWhere | 32868 | 8 | — | 0490-tools-2.js |
| howShown | 32876 | 1 | — | 0490-tools-2.js |
| howGo | 32877 | 1 | — | 0490-tools-2.js |
| howRow | 32878 | 9 | — | 0490-tools-2.js |
| cardForLine | 32888 | 24 | — | 0490-tools-2.js |
| cardKeys | 32913 | 1 | — | 0490-tools-2.js |
| cardHow | 32918 | 7 | — | 0490-tools-2.js |
| lsE | 32926 | 1 | — | 0490-tools-2.js |
| lsS | 32927 | 1 | — | 0490-tools-2.js |
| lessonFill | 32938 | 10 | — | 0490-tools-2.js |
| prHow | 32949 | 1 | — | 0490-tools-2.js |
| unitSheet | 32952 | 10 | — | 0490-tools-2.js |
| newestLine | 32965 | 1 | — | 0490-tools-2.js |
| openToolId | 32966 | 1 | — | 0490-tools-2.js |
| open3dTry | 32967 | 7 | — | 0490-tools-2.js |
| needLine | 32974 | 1 | — | 0490-tools-2.js |
| APP_CARDS | 32975 | 36 | — | 0490-tools-2.js |
| openAppCard | 33011 | 9 | — | 0490-tools-2.js |
| ownFormulas | 33030 | 4 | — | 0490-tools-2.js |
| openAreaTool | 33035 | 7 | — | 0490-tools-2.js |
| openRevolutionTool | 33043 | 7 | — | 0490-tools-2.js |

### lists

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| listTabs | 33055 | 8 | — | 0500-lists.js |
| openLists | 33063 | 6 | — | 0500-lists.js |
| recalcWithDigits | 33073 | 42 | — | 0500-lists.js |

### result actions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| beforeNote | 33132 | 2 | — | 0510-result-actions.js |
| copyActs | 33134 | 1 | — | 0510-result-actions.js |
| valueSheet | 33135 | 6 | — | 0510-result-actions.js |
| resultSheet | 33143 | 12 | — | 0510-result-actions.js |
| shownToEngine | 33157 | 7 | — | 0510-result-actions.js |
| keepResult | 33169 | 45 | histPinned | 0510-result-actions.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSettings | 33336 | 202 | S, lastSaved | 0520-settings.js |
| settingsChanged | 33538 | 33 | groupShown, mathShown, page, page2, wrapShown | 0520-settings.js |
| updateChips | 33573 | 10 | — | 0520-settings.js |
| fitBar | 33587 | 8 | — | 0520-settings.js |
| setPrecisionNow | 33598 | 10 | — | 0520-settings.js |
| precisionSheet | 33609 | 14 | — | 0520-settings.js |
| cycle | 33623 | 7 | — | 0520-settings.js |

### about

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rateApp | 33649 | 5 | — | 0530-about.js |
| shareApp | 33655 | 6 | — | 0530-about.js |
| sendFeedback | 33663 | 9 | — | 0530-about.js |
| openAbout | 33672 | 51 | — | 0530-about.js |
| loadLicenses | 33724 | 10 | — | 0530-about.js |
| openLicenses | 33734 | 26 | — | 0530-about.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| TRY3D_LINE | 33764 | 1 | — | 0540-pro.js |
| proPrompt | 33770 | 36 | sheetResolve | 0540-pro.js |
| termsNotice | 33807 | 5 | — | 0540-pro.js |
| openTerms | 33815 | 1 | — | 0540-pro.js |
| cautionLine | 33821 | 4 | — | 0540-pro.js |
| joinSentences | 33826 | 4 | — | 0540-pro.js |
| PRO_FIXED | 33831 | 7 | — | 0540-pro.js |
| PRO_PHOTO_LANG | 33843 | 1 | — | 0540-pro.js |
| PRO_LINE | 33845 | 24 | — | 0540-pro.js |
| PRO_INFO | 33870 | 32 | — | 0540-pro.js |
| proFeatures | 33906 | 7 | — | 0540-pro.js |
| proIco | 33936 | 6 | — | 0540-pro.js |
| freeFeatures | 33943 | 6 | — | 0540-pro.js |
| openPro | 33949 | 7 | — | 0540-pro.js |
| proStrip | 33960 | 18 | — | 0540-pro.js |
| fillPro | 33978 | 78 | — | 0540-pro.js |
| buyPro | 34056 | 4 | — | 0540-pro.js |
| restorePro | 34060 | 5 | — | 0540-pro.js |
| proChanged | 34066 | 11 | PRO | 0540-pro.js |

### export

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| historyCsv | 34082 | 30 | — | 0550-export.js |
| plainNumber | 34117 | 10 | — | 0550-export.js |
| clearHistImport | 34135 | 4 | histImport | 0550-export.js |
| importHistory | 34139 | 6 | histImport | 0550-export.js |
| csvContext | 34160 | 6 | — | 0550-export.js |
| readContext | 34166 | 13 | — | 0550-export.js |
| mapSnapshot | 34179 | 1 | — | 0550-export.js |
| fitFormOk | 34184 | 1 | — | 0550-export.js |
| histArith | 34190 | 28 | — | 0550-export.js |
| histValueOk | 34218 | 1 | — | 0550-export.js |
| histDec | 34226 | 1 | — | 0550-export.js |
| histKindCell | 34234 | 1 | — | 0550-export.js |
| histValueCell | 34241 | 1 | — | 0550-export.js |
| histSolFits | 34244 | 9 | — | 0550-export.js |
| histValueFits | 34256 | 21 | — | 0550-export.js |
| histToolFromFile | 34281 | 15 | — | 0550-export.js |
| histKeyExpr | 34297 | 1 | — | 0550-export.js |
| histFromComma | 34299 | 7 | — | 0550-export.js |
| histFromFile | 34310 | 6 | — | 0550-export.js |
| histExprFromFile | 34319 | 4 | — | 0550-export.js |
| histMinute | 34325 | 1 | — | 0550-export.js |
| histFileSame | 34338 | 24 | — | 0550-export.js |
| histAnswerKey | 34365 | 6 | — | 0550-export.js |
| histSameLine | 34371 | 13 | — | 0550-export.js |
| histMergeOk | 34387 | 1 | — | 0550-export.js |
| renumberRead | 34392 | 14 | histNo | 0550-export.js |
| histTimeFromFile | 34407 | 6 | — | 0550-export.js |
| parseHistoryFile | 34414 | 91 | — | 0550-export.js |
| histLoss | 34518 | 1 | — | 0550-export.js |
| histCsvKey | 34519 | 1 | — | 0550-export.js |
| readHistoryFile | 34528 | 85 | histPinned | 0550-export.js |
| historyFileText | 34617 | 1 | — | 0550-export.js |
| exportHistory | 34620 | 25 | — | 0550-export.js |

### quick ways into the app (1.12.0, C3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| quickApi | 34651 | 5 | — | 0560-quick-ways-into-the.js |
| quickLabels | 34656 | 7 | — | 0560-quick-ways-into-the.js |
| syncWidget | 34664 | 9 | widgetSent | 0560-quick-ways-into-the.js |
| syncQuick | 34674 | 5 | — | 0560-quick-ways-into-the.js |
| quickRow | 34680 | 6 | — | 0560-quick-ways-into-the.js |
| quickMatches | 34689 | 5 | — | 0560-quick-ways-into-the.js |
| openQuickSheet | 34707 | 29 | sheetResolve | 0560-quick-ways-into-the.js |
| quickSteps | 34737 | 22 | sheetResolve | 0560-quick-ways-into-the.js |
| quickAnswer | 34760 | 7 | — | 0560-quick-ways-into-the.js |
| fileSaved | 34767 | 14 | savingWhat | 0560-quick-ways-into-the.js |

### back/pause

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| RESET_PARTS | 34802 | 7 | — | 0570-back-pause.js |
| resetKeys | 34813 | 20 | — | 0570-back-pause.js |
| resetSheet | 34833 | 23 | sheetResolve | 0570-back-pause.js |
| undoKept | 34858 | 12 | — | 0570-back-pause.js |
| undoReady | 34872 | 4 | — | 0570-back-pause.js |
| UNDO_FULL | 34876 | 2 | — | 0570-back-pause.js |
| ENGINE_WAIT | 34878 | 1 | — | 0570-back-pause.js |
| undoAfterFailure | 34881 | 7 | — | 0570-back-pause.js |
| resetAll | 34888 | 29 | histNo | 0570-back-pause.js |
| deleteUserDefs | 34918 | 5 | — | 0570-back-pause.js |
| putBackDefs | 34924 | 10 | — | 0570-back-pause.js |
| resetUndo | 34934 | 20 | — | 0570-back-pause.js |
| BACKUP_PARTS | 34994 | 7 | — | 0570-back-pause.js |
| backupPartOf | 35003 | 9 | — | 0570-back-pause.js |
| plainObj | 35012 | 1 | — | 0570-back-pause.js |
| nameOk | 35014 | 1 | — | 0570-back-pause.js |
| textOk | 35015 | 1 | — | 0570-back-pause.js |
| defVarOk | 35016 | 1 | — | 0570-back-pause.js |
| defFuncOk | 35017 | 1 | — | 0570-back-pause.js |
| symIdsOk | 35020 | 2 | — | 0570-back-pause.js |
| backupValue | 35023 | 51 | — | 0570-back-pause.js |
| backupCheck | 35077 | 45 | — | 0570-back-pause.js |
| backupDefsOf | 35126 | 4 | — | 0570-back-pause.js |
| utf8Size | 35151 | 10 | — | 0570-back-pause.js |
| megabytes | 35161 | 1 | — | 0570-back-pause.js |
| groupedInt | 35162 | 1 | — | 0570-back-pause.js |
| backupOver | 35164 | 35 | — | 0570-back-pause.js |
| backupData | 35200 | 23 | — | 0570-back-pause.js |
| backupExport | 35223 | 36 | savingWhat | 0570-back-pause.js |
| backupSaved | 35260 | 12 | — | 0570-back-pause.js |
| backupImportPick | 35274 | 18 | backupPicker | 0570-back-pause.js |
| backupFailText | 35292 | 13 | — | 0570-back-pause.js |
| backupArrived | 35306 | 7 | — | 0570-back-pause.js |
| backupSheet | 35314 | 25 | sheetResolve | 0570-back-pause.js |
| defineAll | 35344 | 12 | — | 0570-back-pause.js |
| backupApply | 35356 | 44 | — | 0570-back-pause.js |
| closeBackupTip | 35404 | 1 | backupTip | 0570-back-pause.js |
| maybeBackupTip | 35405 | 21 | backupTip | 0570-back-pause.js |

### boot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SKINS | 35438 | 3 | — | 0580-boot.js |
| activeSkin | 35441 | 1 | — | 0580-boot.js |
| skinFace | 35443 | 6 | — | 0580-boot.js |
| openSettingAt | 35450 | 8 | — | 0580-boot.js |
| openThemes | 35459 | 5 | — | 0580-boot.js |
| closeSkinTip | 35469 | 1 | skinTip | 0580-boot.js |
| maybeSkinTip | 35470 | 21 | skinTip | 0580-boot.js |
| tellBars | 35494 | 8 | barsTold | 0580-boot.js |
| applyKeyHints | 35504 | 7 | — | 0580-boot.js |
| addKeyHint | 35512 | 4 | — | 0580-boot.js |
| syncKeyHints | 35516 | 6 | — | 0580-boot.js |
| fitKeyHints | 35524 | 13 | — | 0580-boot.js |
| applyTheme | 35538 | 23 | appearanceTold, skinShown | 0580-boot.js |
| autoUpdateRates | 35569 | 17 | ratesTime | 0580-boot.js |
| localizeStatic | 35593 | 20 | — | 0580-boot.js |
| chooseLanguage | 35616 | 5 | — | 0580-boot.js |
| langAutoLabel | 35622 | 5 | — | 0580-boot.js |
| langAutoNote | 35627 | 1 | — | 0580-boot.js |
| setLanguage | 35628 | 25 | — | 0580-boot.js |
| boot | 35677 | 28 | — | 0580-boot.js |
| startupMark | 35710 | 8 | — | 0580-boot.js |
| startEngine | 35718 | 41 | commitWaiting, engineError, engineName, engineReady, ratesTime | 0580-boot.js |
