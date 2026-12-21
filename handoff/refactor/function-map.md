# app.js の関数の地図（自動で作る：node core/tools/function-map.mjs）

R1（refactor-design.md 第 7 版 §6.1）。開発チャットは変更の前にここを読む。app.js の行数 35,727、ページの関数の一番上の関数 1,564、共有の変数（let）133。

- 「書く変数」は、その関数（中の関数も含む）が代入する共有の変数。同じ名前を中で宣言した関数の分は数えない（簡単な決まり）。
- 部分は app.js の「// ------- 名前」の区切り。行は今の app.js の行。

- R4 から app.js は page/app の部品をつないで作る（core/tools/build-app.mjs）。「ファイル」はその関数のある部品。

## 長い関数（上位 30）

| 関数 | 行 | 長さ | 部分 | ファイル |
|---|---|---|---|---|
| draw3d | 22141 | 782 | 3D plot | 0320-3d-plot-4.js |
| openStatsTool | 29862 | 734 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| openNotesTool | 28923 | 646 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openShapes | 23514 | 512 | shapes: area, length, volume | 0330-shapes-area-length-volume.js |
| modelOverlay | 21885 | 251 | 3D plot | 0310-3d-plot-3.js |
| commitWork | 4970 | 250 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| simpleTool | 26783 | 213 | everyday calculations (1.12.0, C1) | 0440-everyday-calculations.js |
| openSections | 24931 | 208 | volume from measured values (1.11.0) | 0370-volume-from-measured-values.js |
| curveSolidShape | 15718 | 204 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| openSettings | 33288 | 202 | settings | 0520-settings.js |
| liquidPaint | 20971 | 195 | 3D plot | 0310-3d-plot-3.js |
| openProfileTool | 24151 | 193 | solid from a profile (1.12.0, D2; QCalc Pro) | 0340-solid-from-a-profile.js |
| openWhole | 8562 | 189 | next steps and details (1.15.0) | 0130-next-steps-and-details-1.js |
| openPlot | 12931 | 189 | sliders (1.15.0) | 0190-sliders.js |
| openPhysicsTool | 31566 | 189 | tools | 0480-tools-1.js |
| surfacePaint | 19965 | 177 | 3D plot | 0300-3d-plot-2.js |
| build3d | 18299 | 176 | 3D plot | 0290-3d-plot-1.js |
| compute3d | 19058 | 164 | 3D plot | 0290-3d-plot-1.js |
| computeCurveSolid | 15941 | 163 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| liquidMesh | 20763 | 161 | 3D plot | 0300-3d-plot-2.js |
| openConverter | 30596 | 157 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| notePasteRead | 28529 | 155 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openDefs | 25236 | 146 | user definitions | 0380-user-definitions.js |
| PHYS | 31324 | 144 | tools | 0480-tools-1.js |
| buildVolume3d | 16505 | 141 | volume (3D graph) | 0260-volume.js |
| applyHistEdit | 10772 | 139 | a line of the history edited in place (1.15.0) | 0150-a-line-of-the.js |
| buildRevolution | 15465 | 139 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| revShells | 15220 | 137 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| setupPlotGestures | 13588 | 134 | sliders (1.15.0) | 0190-sliders.js |
| gl3dPaint | 20437 | 133 | 3D plot | 0300-3d-plot-2.js |

## 共有の変数（書く関数の多い順、上位 60）

| 変数 | 宣言の行 | 読む関数 | 書く関数 | 書く関数（10 まで） |
|---|---|---|---|---|
| sheetResolve | 10920 | 19 | 17 | backupSheet, closeSheet, digitsSheet, lineSizeSheet, messageSheet, openDetails, openQuickSheet, openStatsTool, openSteps, openStlSheet |
| histPinned | 1435 | 6 | 10 | addToolLine, commitWork, keepResult, keysBackAtEnd, openSteps, pinHistHere, readHistoryFile, renderHistory, revealCaret, revealHistLine |
| editTarget | 2425 | 20 | 9 | buildEquations, buildMatrixGrid, closeForm, focusBox, formCalculate, formClear, makeFormBox, openForm, setMatrixCells |
| savingWhat | 27013 | 1 | 5 | backupExport, fileSaved, openNotesTool, openStlSheet, saveTableCsv |
| histNo | 1333 | 12 | 4 | clearAllHistory, numberLines, renumberRead, resetAll |
| histEdit | 10295 | 34 | 3 | applyHistEdit, endHistEdit, startHistEdit |
| tapMarks | 1442 | 6 | 3 | dropTapMark, keepLine, pruneTapMarks |
| page2 | 1931 | 5 | 3 | applyDualKeys, setPage, settingsChanged |
| rpnBusy | 2166 | 5 | 3 | rpnEnter, rpnOp, rpnSwap |
| ratesTime | 25409 | 5 | 3 | autoUpdateRates, openRates, startEngine |
| olderLeft | 7719 | 4 | 3 | commitWork, drawOlder, renderHistory |
| undoText | 2390 | 2 | 3 | dropUndo, offerUndo, remapRefsOutside |
| selLast | 25537 | 1 | 3 | openHistSelect, selectRange, toggleSelected |
| statImport | 28802 | 1 | 3 | importArrived, openNotesTool, openStatsTool |
| kept | 1439 | 45 | 2 | keepLine, releaseKept |
| histSel | 1415 | 13 | 2 | closeHistSelect, openHistSelect |
| liveCellOn | 1444 | 7 | 2 | liveCell, liveCellOff |
| page | 1726 | 7 | 2 | setPage, settingsChanged |
| sugData | 11797 | 6 | 2 | buildSugData, invalidateCatalogs |
| backupTip | 35355 | 5 | 2 | closeBackupTip, maybeBackupTip |
| newsCard | 1415 | 4 | 2 | closeNews, showNews |
| memory | 1417 | 4 | 2 | memAdd, memOp |
| fromBand | 1445 | 4 | 2 | hideFromBand, showFromBand |
| ansLater | 448 | 3 | 2 | ansAgain, ansBack |
| committing | 4947 | 3 | 2 | commit, commitWork |
| stopping | 4947 | 3 | 2 | commit, commitWork |
| skinTip | 35420 | 3 | 2 | closeSkinTip, maybeSkinTip |
| histQuery | 1415 | 2 | 2 | closeHistSearch, openHistSearch |
| liveComposing | 1444 | 2 | 2 | liveCell, liveCellOff |
| autoFolded | 1515 | 2 | 2 | autoFold, foldKeys |
| refitT | 597 | 1 | 2 | applyTextSize, refitLines |
| lastSaved | 675 | 1 | 2 | openSettings, saveSettings |
| selSeq | 1415 | 1 | 2 | closeHistSelect, updateSelected |
| livePending | 1443 | 1 | 2 | exprChanged, showPreview |
| commitWaiting | 4947 | 1 | 2 | commitWork, startEngine |
| nextOpts | 11259 | 1 | 2 | runStarter, takeNextOpts |
| sugLoading | 11797 | 1 | 2 | invalidateCatalogs, loadSugData |
| sugSeq | 11797 | 1 | 2 | keepLine, updateSuggest |
| histImport | 34084 | 1 | 2 | clearHistImport, importHistory |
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
| digitsSeen | 26228 | 4 | 1 | digitsMark |
| histReveal | 1448 | 3 | 1 | revealHistLine |
| pinch | 1575 | 3 | 1 | bindPinch |
| olderJob | 7719 | 3 | 1 | renderHistory |
| engineName | 33591 | 3 | 1 | startEngine |
| toastTimer | 289 | 2 | 1 | toast |
| ansFromPage | 458 | 2 | 1 | setAnsFromPage |
| liveRes | 1443 | 2 | 1 | showPreview |
| progEl | 2103 | 2 | 1 | progBand |
| previewTimer | 2993 | 2 | 1 | exprChanged |
| busyTimer | 4947 | 2 | 1 | commitWork |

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
| progPaint | 2345 | 37 | progSeq | 0080-elements-1.js |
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
| commitWork | 4970 | 250 | busyTimer, commitGen, commitWaiting, committing, histPinned, olderLeft, stopping | 0100-giac-1.js |
| keptOpts | 5235 | 1 | — | 0100-giac-1.js |
| keptStale | 5236 | 1 | — | 0100-giac-1.js |
| keptGoesOn | 5238 | 1 | — | 0100-giac-1.js |
| flashRecorded | 5242 | 7 | flashTimer | 0100-giac-1.js |
| keepLine | 5249 | 40 | kept, sugSeq, tapMarks | 0100-giac-1.js |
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
| renderHistory | 7720 | 39 | histPinned, olderJob, olderLeft | 0120-giac-3.js |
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
| openWhole | 8562 | 189 | wholeSeq, wvCancel | 0130-next-steps-and-details-1.js |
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
| openSteps | 10164 | 114 | histPinned, sheetResolve, stepSeq | 0140-next-steps-and-details-2.js |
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
| applyHistEdit | 10772 | 139 | histEdit | 0150-a-line-of-the.js |
| tapButton | 10912 | 6 | — | 0150-a-line-of-the.js |
| sheet | 10921 | 17 | sheetResolve | 0150-a-line-of-the.js |
| closeSheet | 10938 | 9 | sheetResolve | 0150-a-line-of-the.js |
| confirmSheet | 10947 | 3 | — | 0150-a-line-of-the.js |
| MOVED | 10968 | 6 | — | 0150-a-line-of-the.js |
| buildDrawer | 10974 | 21 | — | 0150-a-line-of-the.js |
| openDrawer | 10995 | 6 | — | 0150-a-line-of-the.js |
| closeDrawer | 11001 | 8 | — | 0150-a-line-of-the.js |
| historyActions | 11011 | 12 | — | 0150-a-line-of-the.js |
| menuAction | 11026 | 24 | — | 0150-a-line-of-the.js |
| emptyHistoryToast | 11058 | 5 | — | 0150-a-line-of-the.js |
| clearAllHistory | 11063 | 38 | clearUndo, histNo | 0150-a-line-of-the.js |
| remapRefsOutside | 11102 | 15 | undoText | 0150-a-line-of-the.js |
| panel | 11121 | 38 | — | 0150-a-line-of-the.js |
| pinAnswer | 11165 | 64 | — | 0150-a-line-of-the.js |
| fitTitle | 11232 | 7 | — | 0150-a-line-of-the.js |
| closePanel | 11240 | 12 | — | 0150-a-line-of-the.js |

### examples

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| takeNextOpts | 11260 | 1 | nextOpts | 0160-examples.js |
| STARTERS | 11265 | 14 | — | 0160-examples.js |
| runStarter | 11279 | 6 | nextOpts | 0160-examples.js |
| useExample | 11427 | 5 | — | 0160-examples.js |
| openExamples | 11432 | 31 | — | 0160-examples.js |

### catalogs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| loadCatalog | 11466 | 29 | — | 0170-catalogs.js |
| addRegionCurrency | 11501 | 7 | — | 0170-catalogs.js |
| catName | 11545 | 1 | — | 0170-catalogs.js |
| openCatalog | 11664 | 73 | — | 0170-catalogs.js |
| catalogRow | 11737 | 31 | — | 0170-catalogs.js |
| functionTemplate | 11770 | 11 | — | 0170-catalogs.js |
| useItem | 11781 | 5 | — | 0170-catalogs.js |
| unitText | 11823 | 5 | — | 0170-catalogs.js |
| loadSugData | 11828 | 7 | sugLoading | 0170-catalogs.js |
| buildSugData | 11835 | 26 | sugData | 0170-catalogs.js |
| sugContext | 11863 | 16 | — | 0170-catalogs.js |
| lookupUnit | 11879 | 15 | — | 0170-catalogs.js |
| unitsIn | 11896 | 14 | — | 0170-catalogs.js |
| unitNote | 11910 | 1 | — | 0170-catalogs.js |
| conversionChips | 11912 | 13 | — | 0170-catalogs.js |
| nameChips | 11927 | 40 | — | 0170-catalogs.js |
| unitCategory | 11968 | 4 | — | 0170-catalogs.js |
| showSuggest | 11972 | 11 | — | 0170-catalogs.js |
| applySuggest | 11984 | 16 | — | 0170-catalogs.js |
| ARG_WORDS | 12005 | 40 | — | 0170-catalogs.js |
| ARG_FUNCS | 12045 | 62 | — | 0170-catalogs.js |
| argContext | 12112 | 18 | — | 0170-catalogs.js |
| updateArgHint | 12130 | 31 | ahHidden, ahOpen | 0170-catalogs.js |
| updateSuggest | 12165 | 12 | sugSeq | 0170-catalogs.js |

### plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| kindName | 12193 | 1 | — | 0180-plot.js |
| topParts | 12195 | 12 | — | 0180-plot.js |
| topEquals | 12208 | 9 | — | 0180-plot.js |
| lineItems | 12220 | 28 | — | 0180-plot.js |
| equal2dKey | 12252 | 1 | — | 0180-plot.js |
| equal2dFor | 12253 | 9 | — | 0180-plot.js |
| plotItems | 12262 | 7 | — | 0180-plot.js |
| itemDefines | 12272 | 1 | — | 0180-plot.js |
| boxKind | 12285 | 1 | — | 0180-plot.js |
| tRange | 12287 | 1 | — | 0180-plot.js |
| sampleCurve | 12289 | 27 | — | 0180-plot.js |
| marchCells | 12318 | 48 | — | 0180-plot.js |
| gridAxis | 12366 | 1 | — | 0180-plot.js |
| computeImplicit | 12368 | 45 | — | 0180-plot.js |
| implicitWindow | 12414 | 8 | — | 0180-plot.js |
| shownExpr | 12425 | 1 | — | 0180-plot.js |
| setItems | 12426 | 28 | — | 0180-plot.js |

### sliders (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| slIsLetter | 12466 | 1 | — | 0190-sliders.js |
| sliderLetters | 12468 | 13 | — | 0190-sliders.js |
| withSliders | 12482 | 4 | — | 0190-sliders.js |
| sliderOf | 12489 | 9 | — | 0190-sliders.js |
| sliderSet | 12498 | 5 | — | 0190-sliders.js |
| sliderNum | 12504 | 5 | — | 0190-sliders.js |
| sliderValues | 12509 | 5 | — | 0190-sliders.js |
| sliderShown | 12514 | 1 | — | 0190-sliders.js |
| sliderBox | 12517 | 125 | sheetResolve | 0190-sliders.js |
| sliderRedraw2d | 12643 | 22 | — | 0190-sliders.js |
| sliderGif | 12667 | 39 | — | 0190-sliders.js |
| frameWithBand | 12707 | 12 | — | 0190-sliders.js |
| closedCurve | 12721 | 6 | — | 0190-sliders.js |
| selfCrossings | 12733 | 35 | — | 0190-sliders.js |
| crossesItself | 12768 | 38 | — | 0190-sliders.js |
| overlapShare | 12809 | 36 | — | 0190-sliders.js |
| curvesBoxOf | 12845 | 1 | — | 0190-sliders.js |
| curveValue | 12846 | 14 | — | 0190-sliders.js |
| curveToolsChanged | 12860 | 23 | — | 0190-sliders.js |
| computeCurves | 12883 | 9 | — | 0190-sliders.js |
| curvesBox | 12893 | 8 | — | 0190-sliders.js |
| drawCurves | 12901 | 19 | — | 0190-sliders.js |
| nearestCurvePoint | 12921 | 10 | — | 0190-sliders.js |
| openPlot | 12931 | 189 | — | 0190-sliders.js |
| openPlotWith | 13128 | 30 | — | 0190-sliders.js |
| askEngine | 13164 | 4 | — | 0190-sliders.js |
| numValue | 13172 | 4 | — | 0190-sliders.js |
| exactText | 13177 | 4 | — | 0190-sliders.js |
| applyPending | 13182 | 35 | — | 0190-sliders.js |
| compute | 13217 | 90 | — | 0190-sliders.js |
| autoView | 13307 | 50 | — | 0190-sliders.js |
| ctlRoom | 13358 | 4 | — | 0190-sliders.js |
| withoutRoom | 13363 | 5 | — | 0190-sliders.js |
| gifRoom | 13369 | 5 | — | 0190-sliders.js |
| niceStep | 13374 | 6 | — | 0190-sliders.js |
| engineNum | 13381 | 3 | — | 0190-sliders.js |
| fmt | 13385 | 7 | — | 0190-sliders.js |
| gridValues | 13394 | 8 | — | 0190-sliders.js |
| viewOk | 13403 | 4 | — | 0190-sliders.js |
| draw | 13407 | 108 | — | 0190-sliders.js |
| drawAreaEdges | 13518 | 27 | — | 0190-sliders.js |
| shortValue | 13547 | 10 | — | 0190-sliders.js |
| zoom | 13557 | 11 | — | 0190-sliders.js |
| setupPlotGestures | 13588 | 134 | — | 0190-sliders.js |
| showPoint | 13722 | 22 | — | 0190-sliders.js |

### calculus in the 2D graph

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildCalc2d | 13748 | 45 | — | 0200-calculus-in-the-2d.js |
| measRound | 13797 | 1 | — | 0200-calculus-in-the-2d.js |
| measShow | 13798 | 4 | — | 0200-calculus-in-the-2d.js |
| measAnswer | 13803 | 13 | — | 0200-calculus-in-the-2d.js |
| measBegin | 13819 | 4 | — | 0200-calculus-in-the-2d.js |
| measSeen | 13823 | 1 | — | 0200-calculus-in-the-2d.js |
| buildMeasure2d | 13824 | 14 | — | 0200-calculus-in-the-2d.js |
| measTap | 13839 | 26 | — | 0200-calculus-in-the-2d.js |
| calcFunctionsChanged | 13865 | 6 | — | 0200-calculus-in-the-2d.js |
| drawTangent | 13872 | 14 | — | 0200-calculus-in-the-2d.js |
| markFeatures | 13887 | 31 | — | 0200-calculus-in-the-2d.js |

### integrals for lengths, areas, volumes and surfaces (exact or numeric)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| iOpts | 13928 | 1 | — | 0210-integrals-for-lengths-areas.js |
| sampleOpts | 13932 | 1 | — | 0210-integrals-for-lengths-areas.js |
| fullTurn | 13933 | 1 | — | 0210-integrals-for-lengths-areas.js |
| subXY | 13935 | 6 | — | 0210-integrals-for-lengths-areas.js |
| absBars | 13944 | 10 | — | 0210-integrals-for-lengths-areas.js |
| recipSqrt | 13955 | 10 | — | 0210-integrals-for-lengths-areas.js |
| symText | 13966 | 6 | — | 0210-integrals-for-lengths-areas.js |
| exactIntegral | 13977 | 22 | — | 0210-integrals-for-lengths-areas.js |
| sumVector | 14001 | 8 | — | 0210-integrals-for-lengths-areas.js |
| tsIntegral | 14014 | 19 | — | 0210-integrals-for-lengths-areas.js |
| tsResult | 14035 | 7 | — | 0210-integrals-for-lengths-areas.js |
| trustedDigits | 14042 | 1 | — | 0210-integrals-for-lengths-areas.js |
| gkParts | 14049 | 13 | — | 0210-integrals-for-lengths-areas.js |
| tsAnnulus | 14068 | 18 | — | 0210-integrals-for-lengths-areas.js |
| tsDisk | 14086 | 1 | — | 0210-integrals-for-lengths-areas.js |
| roundIntegrand | 14088 | 11 | — | 0210-integrals-for-lengths-areas.js |
| simpsonRect | 14101 | 27 | — | 0210-integrals-for-lengths-areas.js |
| fmtV | 14128 | 1 | — | 0210-integrals-for-lengths-areas.js |
| bestValue | 14130 | 4 | — | 0210-integrals-for-lengths-areas.js |
| sumValues | 14135 | 13 | — | 0210-integrals-for-lengths-areas.js |
| shownValue | 14148 | 1 | — | 0210-integrals-for-lengths-areas.js |
| valueShown | 14156 | 1 | — | 0210-integrals-for-lengths-areas.js |
| exactForm | 14158 | 6 | — | 0210-integrals-for-lengths-areas.js |

### only where the functions have real values (1.9.3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| simpleIn | 14177 | 22 | — | 0220-only-where-the-functions.js |
| realSamples | 14200 | 5 | — | 0220-only-where-the-functions.js |
| nonRealAt | 14206 | 5 | — | 0220-only-where-the-functions.js |
| realEdge | 14213 | 16 | — | 0220-only-where-the-functions.js |
| realIntervals | 14232 | 25 | — | 0220-only-where-the-functions.js |
| intersectParts | 14258 | 8 | — | 0220-only-where-the-functions.js |
| realParts | 14270 | 12 | — | 0220-only-where-the-functions.js |
| rangeNums | 14283 | 6 | — | 0220-only-where-the-functions.js |
| partsText | 14290 | 1 | — | 0220-only-where-the-functions.js |
| realNote | 14291 | 2 | — | 0220-only-where-the-functions.js |
| noRealText | 14293 | 1 | — | 0220-only-where-the-functions.js |
| infiniteText | 14294 | 1 | — | 0220-only-where-the-functions.js |
| symInfo | 14300 | 14 | — | 0220-only-where-the-functions.js |
| curveLength | 14317 | 24 | — | 0220-only-where-the-functions.js |
| computeLength | 14344 | 62 | — | 0220-only-where-the-functions.js |

### area (2D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildArea2d | 14412 | 56 | — | 0230-area.js |
| syncAreaBox | 14469 | 8 | — | 0230-area.js |
| setAreaOpen | 14479 | 11 | — | 0230-area.js |
| revToggled | 14492 | 11 | — | 0230-area.js |
| revFailed | 14511 | 6 | — | 0230-area.js |
| revLit | 14517 | 1 | — | 0230-area.js |
| revTo3d | 14518 | 25 | — | 0230-area.js |
| revHint | 14545 | 5 | — | 0230-area.js |
| revReady | 14552 | 7 | — | 0230-area.js |
| buildShapes | 14563 | 27 | — | 0230-area.js |
| buildShapes2d | 14590 | 1 | — | 0230-area.js |
| drawShape2d | 14593 | 10 | — | 0230-area.js |
| areaFunctionsChanged | 14604 | 19 | — | 0230-area.js |
| areaG | 14623 | 1 | — | 0230-area.js |
| areaTyped | 14627 | 1 | — | 0230-area.js |
| areaPairChanged | 14628 | 64 | — | 0230-area.js |
| areaEdgeMoved | 14695 | 16 | — | 0230-area.js |
| findCrossings | 14713 | 32 | — | 0230-area.js |
| niceNumber | 14747 | 14 | — | 0230-area.js |
| short | 14761 | 1 | — | 0230-area.js |
| numberPart | 14763 | 4 | — | 0230-area.js |
| splitRoots | 14768 | 8 | — | 0230-area.js |
| computeArea | 14779 | 10 | — | 0230-area.js |
| areaKey | 14790 | 4 | — | 0230-area.js |
| showAreaMode | 14794 | 7 | — | 0230-area.js |
| setAreaMode | 14801 | 11 | — | 0230-area.js |
| revealArea | 14813 | 9 | — | 0230-area.js |
| computeAreaOnly | 14823 | 72 | — | 0230-area.js |
| numberPartVec | 14895 | 1 | — | 0230-area.js |
| seriesY | 14898 | 11 | — | 0230-area.js |
| drawArea | 14909 | 88 | — | 0230-area.js |
| fmtK | 14998 | 5 | — | 0230-area.js |
| revState | 15004 | 4 | — | 0230-area.js |
| revUndoable | 15008 | 12 | — | 0230-area.js |
| revRestore | 15020 | 7 | — | 0230-area.js |
| revOpen | 15028 | 1 | — | 0230-area.js |

### solids of revolution (2D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| revParen | 15047 | 1 | — | 0240-solids-of-revolution.js |
| revMinus | 15048 | 1 | — | 0240-solids-of-revolution.js |
| revPretty | 15050 | 1 | — | 0240-solids-of-revolution.js |
| revArc | 15054 | 9 | — | 0240-solids-of-revolution.js |
| revAt | 15064 | 1 | — | 0240-solids-of-revolution.js |
| revSolve | 15067 | 9 | — | 0240-solids-of-revolution.js |
| revCuts | 15080 | 33 | — | 0240-solids-of-revolution.js |
| revSamplesOf | 15114 | 6 | — | 0240-solids-of-revolution.js |
| revPieces | 15121 | 5 | — | 0240-solids-of-revolution.js |
| revIntegral | 15129 | 19 | — | 0240-solids-of-revolution.js |
| revConst | 15149 | 5 | — | 0240-solids-of-revolution.js |
| revSolid | 15159 | 3 | — | 0240-solids-of-revolution.js |
| revWashers | 15163 | 54 | — | 0240-solids-of-revolution.js |
| pieceCuts | 15218 | 1 | — | 0240-solids-of-revolution.js |
| revShells | 15220 | 137 | — | 0240-solids-of-revolution.js |
| revSymmetric | 15358 | 13 | — | 0240-solids-of-revolution.js |
| computeSections | 15385 | 77 | — | 0240-solids-of-revolution.js |
| buildRevolution | 15465 | 139 | — | 0240-solids-of-revolution.js |
| revPappus | 15607 | 30 | — | 0240-solids-of-revolution.js |
| revRow | 15639 | 11 | — | 0240-solids-of-revolution.js |
| revShow | 15652 | 4 | — | 0240-solids-of-revolution.js |
| revCurves | 15668 | 1 | — | 0240-solids-of-revolution.js |
| canTurn | 15669 | 1 | — | 0240-solids-of-revolution.js |
| noFnReason | 15671 | 11 | — | 0240-solids-of-revolution.js |
| syncCurveMode | 15683 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidExprs | 15696 | 6 | — | 0240-solids-of-revolution.js |
| radValue | 15703 | 4 | — | 0240-solids-of-revolution.js |
| radText | 15707 | 5 | — | 0240-solids-of-revolution.js |
| curveSolidShape | 15718 | 204 | — | 0240-solids-of-revolution.js |
| curveEnd | 15924 | 16 | — | 0240-solids-of-revolution.js |
| computeCurveSolid | 15941 | 163 | iRad | 0240-solids-of-revolution.js |
| curveSurfRows | 16107 | 18 | — | 0240-solids-of-revolution.js |
| noSurfText | 16125 | 1 | — | 0240-solids-of-revolution.js |
| halfAngleSpeed | 16128 | 22 | — | 0240-solids-of-revolution.js |
| halfAnglePieces | 16152 | 18 | — | 0240-solids-of-revolution.js |
| curveSpeed | 16172 | 5 | — | 0240-solids-of-revolution.js |
| drawCurveSolid | 16179 | 23 | — | 0240-solids-of-revolution.js |
| curveSolid3d | 16204 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidModel | 16217 | 64 | — | 0240-solids-of-revolution.js |
| computeRevolution | 16283 | 112 | — | 0240-solids-of-revolution.js |
| drawRevAxis | 16397 | 28 | — | 0240-solids-of-revolution.js |

### partial derivatives (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| partialOf | 16432 | 13 | — | 0250-partial-derivatives.js |
| buildPartial3d | 16445 | 29 | — | 0250-partial-derivatives.js |
| partialSurfacesChanged | 16474 | 8 | — | 0250-partial-derivatives.js |

### volume (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SHAPES3D | 16496 | 1 | — | 0260-volume.js |
| shapeTo3d | 16498 | 7 | — | 0260-volume.js |
| buildVolume3d | 16505 | 141 | — | 0260-volume.js |
| volumeAuto | 16648 | 10 | — | 0260-volume.js |
| volumeAndSurface | 16660 | 6 | — | 0260-volume.js |
| drawSphere | 16668 | 25 | — | 0260-volume.js |
| clearVolume | 16694 | 8 | — | 0260-volume.js |
| setVolumeShade | 16704 | 14 | — | 0260-volume.js |
| solidNow | 16726 | 7 | — | 0260-volume.js |
| showSolidValues | 16733 | 17 | — | 0260-volume.js |
| solidRefresh | 16751 | 4 | — | 0260-volume.js |
| closeVolumeBox | 16756 | 6 | — | 0260-volume.js |
| volumeSurfacesChanged | 16763 | 30 | — | 0260-volume.js |
| volumeSetup | 16794 | 10 | — | 0260-volume.js |
| realRegion | 16814 | 9 | — | 0260-volume.js |
| findRealRegion | 16823 | 58 | — | 0260-volume.js |
| signChanges | 16882 | 9 | — | 0260-volume.js |
| polar | 16891 | 1 | — | 0260-volume.js |
| regionExpr | 16894 | 6 | — | 0260-volume.js |
| regionNumeric | 16902 | 10 | — | 0260-volume.js |
| regionDigits | 16913 | 1 | — | 0260-volume.js |
| regionExact | 16919 | 1 | — | 0260-volume.js |
| regionIntegral | 16922 | 9 | — | 0260-volume.js |
| aboutValue | 16932 | 1 | — | 0260-volume.js |
| computeVolume | 16935 | 32 | — | 0260-volume.js |
| encOffer | 16970 | 9 | — | 0260-volume.js |
| computeSurface | 16981 | 64 | — | 0260-volume.js |
| encD | 17068 | 1 | — | 0260-volume.js |
| encGrid | 17070 | 5 | — | 0260-volume.js |
| encParts | 17076 | 22 | — | 0260-volume.js |
| encEdge | 17100 | 14 | — | 0260-volume.js |
| nearSimples | 17115 | 12 | — | 0260-volume.js |
| nearSimple | 17127 | 1 | — | 0260-volume.js |
| shiftSq | 17129 | 1 | — | 0260-volume.js |
| encValues | 17131 | 1 | — | 0260-volume.js |
| encRound | 17133 | 39 | — | 0260-volume.js |
| encRect | 17174 | 33 | — | 0260-volume.js |
| encSum | 17209 | 28 | — | 0260-volume.js |
| encNumeric | 17239 | 6 | — | 0260-volume.js |
| encText | 17246 | 12 | — | 0260-volume.js |
| encExpr | 17260 | 13 | — | 0260-volume.js |
| encIntegral | 17275 | 20 | — | 0260-volume.js |
| encRegion | 17298 | 34 | — | 0260-volume.js |
| computeEnclosed | 17333 | 73 | — | 0260-volume.js |

### regions given by formulas (3D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| AND_WORD | 17423 | 1 | — | 0270-regions-given-by-formulas.js |
| CUS_DEF | 17424 | 2 | — | 0270-regions-given-by-formulas.js |
| parseIneqs | 17438 | 16 | — | 0270-regions-given-by-formulas.js |
| cusP | 17455 | 1 | — | 0270-regions-given-by-formulas.js |
| customRegion | 17457 | 97 | — | 0270-regions-given-by-formulas.js |
| ineqPieces | 17556 | 69 | — | 0270-regions-given-by-formulas.js |
| tsGrid | 17628 | 17 | — | 0270-regions-given-by-formulas.js |
| TS_T | 17645 | 1 | — | 0270-regions-given-by-formulas.js |
| TS_W | 17645 | 1 | — | 0270-regions-given-by-formulas.js |
| pieceExpr | 17647 | 7 | — | 0270-regions-given-by-formulas.js |
| pieceGrid | 17654 | 14 | — | 0270-regions-given-by-formulas.js |
| pieceText | 17669 | 7 | — | 0270-regions-given-by-formulas.js |
| cusBest | 17677 | 4 | — | 0270-regions-given-by-formulas.js |
| cusIntegral | 17683 | 32 | — | 0270-regions-given-by-formulas.js |
| cusGridIntegral | 17717 | 9 | — | 0270-regions-given-by-formulas.js |
| cusShade | 17727 | 10 | — | 0270-regions-given-by-formulas.js |
| computeCustom | 17738 | 80 | — | 0270-regions-given-by-formulas.js |
| encFits | 17822 | 1 | — | 0270-regions-given-by-formulas.js |
| plotExprs | 17828 | 17 | — | 0270-regions-given-by-formulas.js |
| plotNote | 17846 | 12 | — | 0270-regions-given-by-formulas.js |

### samples for the graphs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| sampleExprs | 17919 | 1 | — | 0280-samples-for-the-graphs.js |
| thumbContext | 17921 | 8 | — | 0280-samples-for-the-graphs.js |
| thumbCurve | 17930 | 25 | — | 0280-samples-for-the-graphs.js |
| thumb2d | 17955 | 29 | — | 0280-samples-for-the-graphs.js |
| thumb3d | 17986 | 65 | — | 0280-samples-for-the-graphs.js |
| buildSamples | 18052 | 17 | — | 0280-samples-for-the-graphs.js |
| seeGraphFrom | 18072 | 13 | — | 0280-samples-for-the-graphs.js |
| drawSample2d | 18085 | 4 | — | 0280-samples-for-the-graphs.js |
| lnum | 18096 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonDot | 18097 | 6 | — | 0280-samples-for-the-graphs.js |
| fact | 18103 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonKey | 18153 | 1 | — | 0280-samples-for-the-graphs.js |
| drawLesson2d | 18154 | 5 | — | 0280-samples-for-the-graphs.js |
| lessonUpdate | 18160 | 23 | — | 0280-samples-for-the-graphs.js |
| lessonKeep | 18184 | 9 | — | 0280-samples-for-the-graphs.js |
| drawSample3d | 18193 | 18 | — | 0280-samples-for-the-graphs.js |

### 3D plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| VIEWS3D | 18224 | 6 | — | 0290-3d-plot-1.js |
| resetView3d | 18231 | 1 | — | 0290-3d-plot-1.js |
| endTurn3d | 18234 | 6 | — | 0290-3d-plot-1.js |
| setView3d | 18241 | 17 | — | 0290-3d-plot-1.js |
| closeViewMenu3d | 18259 | 4 | — | 0290-3d-plot-1.js |
| toggleViewMenu3d | 18263 | 13 | — | 0290-3d-plot-1.js |
| keptLines | 18286 | 6 | — | 0290-3d-plot-1.js |
| viridis | 18293 | 5 | — | 0290-3d-plot-1.js |
| hexRgb | 18298 | 1 | — | 0290-3d-plot-1.js |
| build3d | 18299 | 176 | — | 0290-3d-plot-1.js |
| zRange3d | 18476 | 11 | — | 0290-3d-plot-1.js |
| openPlot3dWith | 18489 | 49 | — | 0290-3d-plot-1.js |
| endRev3d | 18539 | 6 | — | 0290-3d-plot-1.js |
| showBack3d | 18547 | 9 | — | 0290-3d-plot-1.js |
| openSolid3d | 18563 | 32 | — | 0290-3d-plot-1.js |
| showModel3d | 18597 | 16 | — | 0290-3d-plot-1.js |
| realHost | 18615 | 1 | — | 0290-3d-plot-1.js |
| syncRealRow | 18616 | 5 | — | 0290-3d-plot-1.js |
| loadReal | 18623 | 4 | — | 0290-3d-plot-1.js |
| realMesh | 18629 | 11 | — | 0290-3d-plot-1.js |
| realTexts | 18641 | 5 | — | 0290-3d-plot-1.js |
| openReal | 18646 | 11 | — | 0290-3d-plot-1.js |
| realArrived | 18661 | 18 | realLast | 0290-3d-plot-1.js |
| syncSecRow | 18680 | 16 | — | 0290-3d-plot-1.js |
| syncSeeRow | 18701 | 47 | — | 0290-3d-plot-1.js |
| seeSomething | 18751 | 10 | — | 0290-3d-plot-1.js |
| labText | 18762 | 1 | — | 0290-3d-plot-1.js |
| levelStep | 18765 | 1 | — | 0290-3d-plot-1.js |
| syncLevelRow | 18766 | 9 | — | 0290-3d-plot-1.js |
| setLevel3d | 18777 | 13 | — | 0290-3d-plot-1.js |
| modelValuesChanged | 18792 | 4 | — | 0290-3d-plot-1.js |
| startFill | 18797 | 17 | — | 0290-3d-plot-1.js |
| endModel3d | 18816 | 13 | — | 0290-3d-plot-1.js |
| nearLevel3d | 18831 | 16 | — | 0290-3d-plot-1.js |
| DIG_KINDS | 18860 | 1 | — | 0290-3d-plot-1.js |
| DIG_DEF | 18862 | 1 | — | 0290-3d-plot-1.js |
| digEngineMax | 18864 | 1 | — | 0290-3d-plot-1.js |
| digits | 18866 | 9 | — | 0290-3d-plot-1.js |
| digitsGroupChanged | 18876 | 1 | — | 0290-3d-plot-1.js |
| digSpecPic | 18880 | 5 | — | 0290-3d-plot-1.js |
| digRound | 18887 | 29 | — | 0290-3d-plot-1.js |
| digText | 18917 | 8 | — | 0290-3d-plot-1.js |
| digPic | 18926 | 1 | — | 0290-3d-plot-1.js |
| geoKind | 18928 | 1 | — | 0290-3d-plot-1.js |
| csvNum | 18930 | 1 | — | 0290-3d-plot-1.js |
| digitsChanged | 18934 | 8 | — | 0290-3d-plot-1.js |
| digitsGroupRows | 18946 | 79 | — | 0290-3d-plot-1.js |
| points3dData | 19026 | 7 | — | 0290-3d-plot-1.js |
| sliderRedraw3d | 19035 | 15 | — | 0290-3d-plot-1.js |
| frame3d | 19051 | 7 | — | 0290-3d-plot-1.js |
| compute3d | 19058 | 164 | — | 0290-3d-plot-1.js |
| legend3d | 19225 | 22 | — | 0290-3d-plot-1.js |
| joinedSolid | 19252 | 25 | — | 0290-3d-plot-1.js |
| mirroredPairs | 19281 | 18 | — | 0290-3d-plot-1.js |
| meetMirrored | 19302 | 11 | — | 0290-3d-plot-1.js |
| withPairs | 19314 | 10 | — | 0290-3d-plot-1.js |
| solidColors | 19327 | 5 | — | 0290-3d-plot-1.js |
| refineClips | 19340 | 56 | — | 0290-3d-plot-1.js |
| batchOf | 19400 | 1 | — | 0290-3d-plot-1.js |
| rimJobs | 19403 | 12 | — | 0290-3d-plot-1.js |
| specRims | 19432 | 73 | — | 0290-3d-plot-1.js |
| guessRims | 19510 | 25 | — | 0290-3d-plot-1.js |
| refineRims | 19541 | 35 | — | 0290-3d-plot-1.js |
| refineMirrored | 19583 | 38 | — | 0290-3d-plot-1.js |
| keepEqual3d | 19629 | 4 | — | 0290-3d-plot-1.js |
| keepRims3d | 19636 | 6 | — | 0290-3d-plot-1.js |
| rimsKept | 19642 | 9 | — | 0290-3d-plot-1.js |
| setEqual3d | 19651 | 5 | — | 0290-3d-plot-1.js |
| equal3dNow | 19656 | 6 | — | 0290-3d-plot-1.js |
| clearMark3d | 19662 | 1 | — | 0290-3d-plot-1.js |
| zoom3d | 19663 | 1 | — | 0290-3d-plot-1.js |
| requestDraw3d | 19664 | 1 | — | 0290-3d-plot-1.js |
| cssRgb | 19668 | 1 | — | 0290-3d-plot-1.js |
| mixRgb | 19669 | 1 | — | 0290-3d-plot-1.js |
| hslRgb | 19670 | 4 | — | 0290-3d-plot-1.js |
| volumeColor | 19678 | 31 | — | 0300-3d-plot-2.js |
| triBuf | 19730 | 12 | — | 0300-3d-plot-2.js |
| lampMap | 19754 | 50 | — | 0300-3d-plot-2.js |
| lampLit | 19811 | 28 | — | 0300-3d-plot-2.js |
| boxBlur | 19841 | 16 | — | 0300-3d-plot-2.js |
| floorShadow | 19872 | 23 | — | 0300-3d-plot-2.js |
| lampInBox | 19896 | 4 | — | 0300-3d-plot-2.js |
| floorLayer | 19903 | 54 | — | 0300-3d-plot-2.js |
| smoothStep | 19958 | 1 | — | 0300-3d-plot-2.js |
| surfacePaint | 19965 | 177 | — | 0300-3d-plot-2.js |
| matLook | 20176 | 9 | — | 0300-3d-plot-2.js |
| gl3dGroups | 20195 | 41 | — | 0300-3d-plot-2.js |
| gl3dWanted | 20238 | 1 | — | 0300-3d-plot-2.js |
| devFlag | 20241 | 1 | — | 0300-3d-plot-2.js |
| gl3dReady | 20242 | 1 | — | 0300-3d-plot-2.js |
| gl3dHide | 20244 | 1 | — | 0300-3d-plot-2.js |
| techBadgeText | 20248 | 6 | — | 0300-3d-plot-2.js |
| techBadge3d | 20254 | 14 | — | 0300-3d-plot-2.js |
| gl3dInit | 20369 | 47 | — | 0300-3d-plot-2.js |
| gl3dPeelTargets | 20417 | 11 | — | 0300-3d-plot-2.js |
| gl3dPaint | 20437 | 133 | — | 0300-3d-plot-2.js |
| parabolaSlope | 20572 | 9 | — | 0300-3d-plot-2.js |
| gridNormals | 20585 | 41 | — | 0300-3d-plot-2.js |
| rimModel | 20642 | 101 | — | 0300-3d-plot-2.js |
| liquidMesh | 20763 | 161 | — | 0300-3d-plot-2.js |
| rasterTri | 20928 | 34 | — | 0300-3d-plot-2.js |
| liquidPaint | 20971 | 195 | EXPT | 0310-3d-plot-3.js |
| startGrow | 21171 | 21 | — | 0310-3d-plot-3.js |
| showAngle3d | 21192 | 1 | — | 0310-3d-plot-3.js |
| setAngle3d | 21194 | 8 | — | 0310-3d-plot-3.js |
| shadowCrossFade | 21205 | 13 | — | 0310-3d-plot-3.js |
| turnShadow | 21224 | 16 | — | 0310-3d-plot-3.js |
| newMesh | 21255 | 1 | — | 0310-3d-plot-3.js |
| pp | 21257 | 1 | — | 0310-3d-plot-3.js |
| lineSeg | 21260 | 5 | — | 0310-3d-plot-3.js |
| curveSeg | 21267 | 8 | — | 0310-3d-plot-3.js |
| arcSeg | 21277 | 5 | — | 0310-3d-plot-3.js |
| earClip | 21284 | 32 | — | 0310-3d-plot-3.js |
| revolve | 21322 | 39 | — | 0310-3d-plot-3.js |
| profileOutline | 21362 | 7 | — | 0310-3d-plot-3.js |
| scaleMesh | 21370 | 5 | — | 0310-3d-plot-3.js |
| extrude | 21377 | 30 | — | 0310-3d-plot-3.js |
| rgbCss | 21407 | 1 | — | 0310-3d-plot-3.js |
| modelColors | 21409 | 5 | — | 0310-3d-plot-3.js |
| headPts | 21416 | 5 | — | 0310-3d-plot-3.js |
| pfSimplify | 21433 | 14 | — | 0310-3d-plot-3.js |
| profileModel | 21447 | 67 | — | 0310-3d-plot-3.js |
| shapeModel | 21522 | 110 | — | 0310-3d-plot-3.js |
| tankModel | 21637 | 69 | — | 0310-3d-plot-3.js |
| standingLiquid | 21707 | 26 | — | 0310-3d-plot-3.js |
| lyingLiquid | 21736 | 50 | — | 0310-3d-plot-3.js |
| meshToTris | 21789 | 20 | — | 0310-3d-plot-3.js |
| glassPaint | 21814 | 58 | — | 0310-3d-plot-3.js |
| seamPath | 21873 | 9 | — | 0310-3d-plot-3.js |
| modelOverlay | 21885 | 251 | — | 0310-3d-plot-3.js |
| modelData | 22137 | 4 | — | 0310-3d-plot-3.js |
| draw3d | 22141 | 782 | — | 0320-3d-plot-4.js |
| buildMeasure3d | 22924 | 13 | — | 0320-3d-plot-4.js |
| measTap3d | 22937 | 21 | — | 0320-3d-plot-4.js |
| pick3d | 22958 | 25 | — | 0320-3d-plot-4.js |
| setup3dGestures | 22989 | 102 | — | 0320-3d-plot-4.js |

### shapes: area, length, volume

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| HEAD_TYPES | 23209 | 1 | — | 0330-shapes-area-length-volume.js |
| HEAD_MORE | 23210 | 1 | — | 0330-shapes-area-length-volume.js |
| headGeo | 23212 | 8 | — | 0330-shapes-area-length-volume.js |
| glPiece | 23221 | 1 | — | 0330-shapes-area-length-volume.js |
| glSum | 23222 | 1 | — | 0330-shapes-area-length-volume.js |
| circleSeg | 23224 | 1 | — | 0330-shapes-area-length-volume.js |
| headVolume | 23227 | 1 | — | 0330-shapes-area-length-volume.js |
| headStanding | 23228 | 6 | — | 0330-shapes-area-length-volume.js |
| headLying | 23234 | 10 | — | 0330-shapes-area-length-volume.js |
| headTank | 23245 | 1 | — | 0330-shapes-area-length-volume.js |
| headTankV | 23246 | 13 | — | 0330-shapes-area-length-volume.js |
| headTankTop | 23259 | 1 | — | 0330-shapes-area-length-volume.js |
| headSizes | 23292 | 12 | — | 0330-shapes-area-length-volume.js |
| headRow | 23304 | 19 | — | 0330-shapes-area-length-volume.js |
| tankHeadPic | 23324 | 19 | — | 0330-shapes-area-length-volume.js |
| tankPic | 23347 | 22 | — | 0330-shapes-area-length-volume.js |
| gaussLegendre | 23371 | 17 | — | 0330-shapes-area-length-volume.js |
| ellipsoidAreaNum | 23392 | 13 | — | 0330-shapes-area-length-volume.js |
| ellipsoidArea | 23407 | 13 | — | 0330-shapes-area-length-volume.js |
| tankTop | 23427 | 1 | — | 0330-shapes-area-length-volume.js |
| geoValue | 23452 | 7 | — | 0330-shapes-area-length-volume.js |
| geoSizeProblem | 23462 | 22 | — | 0330-shapes-area-length-volume.js |
| geoProblem | 23485 | 26 | — | 0330-shapes-area-length-volume.js |
| openShapes | 23514 | 512 | — | 0330-shapes-area-length-volume.js |

### solid from a profile (1.12.0, D2; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| PF_EX | 24036 | 5 | — | 0340-solid-from-a-profile.js |
| PF_ROWS200 | 24042 | 1 | — | 0340-solid-from-a-profile.js |
| pfPoints | 24044 | 18 | — | 0340-solid-from-a-profile.js |
| pfShape | 24063 | 57 | — | 0340-solid-from-a-profile.js |
| pfExact | 24121 | 2 | — | 0340-solid-from-a-profile.js |
| pfSurfaceExact | 24125 | 5 | — | 0340-solid-from-a-profile.js |
| pfDensityText | 24131 | 7 | — | 0340-solid-from-a-profile.js |
| pfDensity | 24139 | 12 | — | 0340-solid-from-a-profile.js |
| openProfileTool | 24151 | 193 | — | 0340-solid-from-a-profile.js |

### sharing the graphs (1.12.0, D4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| shareApi | 24351 | 1 | — | 0350-sharing-the-graphs.js |
| legendWords | 24354 | 1 | — | 0350-sharing-the-graphs.js |
| shareMark | 24357 | 1 | — | 0350-sharing-the-graphs.js |
| shareFull | 24358 | 1 | — | 0350-sharing-the-graphs.js |
| graphPng | 24359 | 25 | — | 0350-sharing-the-graphs.js |
| drawMark | 24385 | 5 | — | 0350-sharing-the-graphs.js |
| wrapText | 24392 | 12 | — | 0350-sharing-the-graphs.js |
| cardCanvas | 24404 | 8 | — | 0350-sharing-the-graphs.js |
| answerPng | 24413 | 19 | — | 0350-sharing-the-graphs.js |
| tablePng | 24433 | 22 | — | 0350-sharing-the-graphs.js |
| shareData | 24456 | 6 | — | 0350-sharing-the-graphs.js |
| shareGraph2d | 24462 | 4 | — | 0350-sharing-the-graphs.js |
| shareGraph3d | 24466 | 16 | sheetResolve | 0350-sharing-the-graphs.js |
| gif3d | 24485 | 35 | — | 0350-sharing-the-graphs.js |
| gifEncode | 24523 | 43 | — | 0350-sharing-the-graphs.js |
| gifLzw | 24567 | 18 | — | 0350-sharing-the-graphs.js |

### STL for 3D printers (1.12.0, D3; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stlShow | 24601 | 1 | — | 0360-stl-for-3d-printers.js |
| meshNew | 24603 | 1 | — | 0360-stl-for-3d-printers.js |
| meshPt | 24604 | 6 | — | 0360-stl-for-3d-printers.js |
| meshTri | 24610 | 1 | — | 0360-stl-for-3d-printers.js |
| meshRevolve | 24612 | 10 | — | 0360-stl-for-3d-printers.js |
| meshLoft | 24624 | 12 | — | 0360-stl-for-3d-printers.js |
| meshDone | 24637 | 12 | — | 0360-stl-for-3d-printers.js |
| meshVolume | 24649 | 9 | — | 0360-stl-for-3d-printers.js |
| meshCheck | 24660 | 18 | — | 0360-stl-for-3d-printers.js |
| stlText | 24679 | 12 | — | 0360-stl-for-3d-printers.js |
| polySimplify | 24692 | 20 | — | 0360-stl-for-3d-printers.js |
| stlSamples | 24714 | 5 | — | 0360-stl-for-3d-printers.js |
| stlAt | 24721 | 11 | — | 0360-stl-for-3d-printers.js |
| stlGrid | 24733 | 1 | — | 0360-stl-for-3d-printers.js |
| stlMeridians | 24738 | 44 | — | 0360-stl-for-3d-printers.js |
| stlSections | 24783 | 25 | — | 0360-stl-for-3d-printers.js |
| stlProfilePoly | 24811 | 13 | — | 0360-stl-for-3d-printers.js |
| stlBuild | 24826 | 35 | — | 0360-stl-for-3d-printers.js |
| openStlSheet | 24863 | 55 | savingWhat, sheetResolve | 0360-stl-for-3d-printers.js |

### volume from measured values (1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSections | 24931 | 208 | — | 0370-volume-from-measured-values.js |
| showSphere | 25140 | 8 | — | 0370-volume-from-measured-values.js |

### user definitions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| userDefs | 25165 | 14 | — | 0380-user-definitions.js |
| noteNames | 25180 | 10 | — | 0380-user-definitions.js |
| defineAgain | 25196 | 26 | — | 0380-user-definitions.js |
| renameDef | 25226 | 9 | — | 0380-user-definitions.js |
| deletedNotSaved | 25235 | 1 | — | 0380-user-definitions.js |
| openDefs | 25236 | 146 | — | 0380-user-definitions.js |
| updateVarsBtn | 25383 | 7 | — | 0380-user-definitions.js |
| invalidateCatalogs | 25391 | 16 | sugData, sugLoading | 0380-user-definitions.js |

### exchange rates

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fmtTime | 25410 | 9 | — | 0390-exchange-rates.js |
| openRates | 25419 | 27 | ratesTime | 0390-exchange-rates.js |

### history: search, selection (1.12.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| histFiltered | 25453 | 1 | — | 0400-history-search-selection.js |
| foundLines | 25463 | 1 | — | 0400-history-search-selection.js |
| selectFound | 25464 | 5 | — | 0400-history-search-selection.js |
| openHistSearch | 25473 | 11 | histQuery | 0400-history-search-selection.js |
| closeHistSearch | 25484 | 10 | histQuery | 0400-history-search-selection.js |
| filterHistory | 25494 | 25 | — | 0400-history-search-selection.js |
| openHistSelect | 25538 | 20 | histSel, selLast | 0400-history-search-selection.js |
| closeHistSelect | 25558 | 11 | histSel, selSeq | 0400-history-search-selection.js |
| toggleSelected | 25569 | 10 | selLast | 0400-history-search-selection.js |
| selectRange | 25582 | 11 | selLast | 0400-history-search-selection.js |
| selKindOf | 25595 | 1 | — | 0400-history-search-selection.js |
| updateSelected | 25596 | 30 | selSeq | 0400-history-search-selection.js |
| selKey | 25631 | 1 | — | 0400-history-search-selection.js |
| selJudge | 25632 | 13 | — | 0400-history-search-selection.js |
| selUnitsWhy | 25646 | 18 | — | 0400-history-search-selection.js |
| lineDecimal | 25670 | 4 | — | 0400-history-search-selection.js |
| answerNumber | 25674 | 16 | — | 0400-history-search-selection.js |
| valueNumber | 25693 | 6 | — | 0400-history-search-selection.js |
| numbersOf | 25701 | 12 | — | 0400-history-search-selection.js |
| selMore | 25713 | 69 | — | 0400-history-search-selection.js |
| numbersTo | 25783 | 5 | — | 0400-history-search-selection.js |
| copySelected | 25788 | 6 | — | 0400-history-search-selection.js |
| sheetNumber | 25799 | 5 | — | 0400-history-search-selection.js |
| tableAnswer | 25804 | 13 | — | 0400-history-search-selection.js |
| tableExpr | 25820 | 9 | — | 0400-history-search-selection.js |
| copySelectedTable | 25829 | 24 | — | 0400-history-search-selection.js |
| promptSheet | 25854 | 19 | sheetResolve | 0400-history-search-selection.js |

### memory keys

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildMemRow | 25879 | 12 | — | 0410-memory-keys.js |
| showMemory | 25891 | 6 | — | 0410-memory-keys.js |
| memOp | 25903 | 17 | memory | 0410-memory-keys.js |
| memRecall | 25920 | 3 | — | 0410-memory-keys.js |
| memAdd | 25923 | 14 | memory | 0410-memory-keys.js |

### what is new

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| NEWS | 25973 | 13 | — | 0420-what-is-new.js |
| NEWS_21 | 25990 | 9 | — | 0420-what-is-new.js |
| newsOlder | 26000 | 5 | — | 0420-what-is-new.js |
| tryTextbook | 26006 | 5 | — | 0420-what-is-new.js |
| closeNews | 26013 | 1 | newsCard | 0420-what-is-new.js |
| showNews | 26014 | 30 | newsCard, newsShown | 0420-what-is-new.js |

### display digits per screen (feature/screen-digits)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| DIGIT_SCREENS | 26059 | 19 | — | 0430-display-digits-per-screen.js |
| inGroup | 26082 | 1 | — | 0430-display-digits-per-screen.js |
| digitScreen | 26083 | 1 | — | 0430-display-digits-per-screen.js |
| digitsChosen | 26086 | 10 | — | 0430-display-digits-per-screen.js |
| digitsIsChanged | 26097 | 1 | — | 0430-display-digits-per-screen.js |
| digitsMax | 26099 | 4 | — | 0430-display-digits-per-screen.js |
| regionCurrency | 26128 | 9 | — | 0430-display-digits-per-screen.js |
| currencyDecimals | 26138 | 4 | — | 0430-display-digits-per-screen.js |
| MONEY | 26143 | 1 | moneyCur | 0430-display-digits-per-screen.js |
| roundDigits | 26152 | 48 | — | 0430-display-digits-per-screen.js |
| jsDigits | 26202 | 1 | — | 0430-display-digits-per-screen.js |
| groupedNum | 26204 | 12 | — | 0430-display-digits-per-screen.js |
| digitsRule | 26220 | 6 | — | 0430-display-digits-per-screen.js |
| digitsMark | 26229 | 1 | digitsSeen | 0430-display-digits-per-screen.js |
| fmtDigits | 26238 | 10 | — | 0430-display-digits-per-screen.js |
| fmtDigitsDec | 26256 | 21 | — | 0430-display-digits-per-screen.js |
| decSmall | 26278 | 12 | — | 0430-display-digits-per-screen.js |
| shownBeforeValue | 26296 | 7 | — | 0430-display-digits-per-screen.js |
| shownBefore | 26305 | 15 | — | 0430-display-digits-per-screen.js |
| seenExact | 26322 | 1 | — | 0430-display-digits-per-screen.js |
| rowDigits | 26325 | 1 | — | 0430-display-digits-per-screen.js |
| decimalsOf | 26331 | 5 | — | 0430-display-digits-per-screen.js |
| digitsPrecision | 26340 | 9 | — | 0430-display-digits-per-screen.js |
| shownRule | 26350 | 5 | — | 0430-display-digits-per-screen.js |
| digitsText | 26361 | 21 | — | 0430-display-digits-per-screen.js |
| digitsAuto | 26384 | 21 | — | 0430-display-digits-per-screen.js |
| digitsDesc | 26405 | 1 | — | 0430-display-digits-per-screen.js |
| digitsNow | 26406 | 13 | — | 0430-display-digits-per-screen.js |
| digitsClearAll | 26420 | 4 | — | 0430-display-digits-per-screen.js |
| screenDigitsChanged | 26426 | 5 | — | 0430-display-digits-per-screen.js |
| digitsButton | 26432 | 11 | — | 0430-display-digits-per-screen.js |
| digitsSheet | 26447 | 93 | sheetResolve | 0430-display-digits-per-screen.js |

### everyday calculations (1.12.0, C1)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rowExact | 26551 | 7 | — | 0440-everyday-calculations.js |
| fmtNum | 26558 | 8 | — | 0440-everyday-calculations.js |
| boxAmount | 26586 | 4 | — | 0440-everyday-calculations.js |
| readBox | 26592 | 4 | — | 0440-everyday-calculations.js |
| boxExpr | 26601 | 4 | — | 0440-everyday-calculations.js |
| boxDec | 26608 | 4 | — | 0440-everyday-calculations.js |
| decOf | 26617 | 3 | — | 0440-everyday-calculations.js |
| decShown | 26622 | 1 | — | 0440-everyday-calculations.js |
| nfKey | 26627 | 1 | — | 0440-everyday-calculations.js |
| nfOf | 26628 | 1 | — | 0440-everyday-calculations.js |
| swapNumFmt | 26629 | 7 | — | 0440-everyday-calculations.js |
| numBox | 26638 | 1 | — | 0440-everyday-calculations.js |
| boxReading | 26643 | 10 | — | 0440-everyday-calculations.js |
| plainNum | 26654 | 1 | — | 0440-everyday-calculations.js |
| convertBox | 26661 | 23 | — | 0440-everyday-calculations.js |
| boxLines | 26685 | 1 | — | 0440-everyday-calculations.js |
| heldBox | 26688 | 12 | — | 0440-everyday-calculations.js |
| toolSaved | 26705 | 18 | — | 0440-everyday-calculations.js |
| approxExpr | 26736 | 1 | — | 0440-everyday-calculations.js |
| fmtMoney | 26743 | 1 | — | 0440-everyday-calculations.js |
| coreMoney | 26746 | 1 | — | 0440-everyday-calculations.js |
| settingsNow | 26749 | 1 | — | 0440-everyday-calculations.js |
| moneyStepText | 26753 | 1 | — | 0440-everyday-calculations.js |
| numFmtTools | 26764 | 19 | — | 0440-everyday-calculations.js |
| simpleTool | 26783 | 213 | — | 0440-everyday-calculations.js |
| showTable | 26998 | 15 | — | 0440-everyday-calculations.js |
| csvCell | 27016 | 1 | — | 0440-everyday-calculations.js |
| csvText | 27018 | 3 | — | 0440-everyday-calculations.js |
| csvRead | 27026 | 3 | — | 0440-everyday-calculations.js |
| csvKeys | 27029 | 1 | — | 0440-everyday-calculations.js |
| csvAt | 27038 | 5 | — | 0440-everyday-calculations.js |
| tableCsvChecked | 27045 | 7 | — | 0440-everyday-calculations.js |
| saveTableCsv | 27052 | 19 | savingWhat | 0440-everyday-calculations.js |
| ROUNDING | 27080 | 1 | — | 0440-everyday-calculations.js |
| unitWord | 27081 | 1 | — | 0440-everyday-calculations.js |
| unitButtons | 27085 | 9 | — | 0440-everyday-calculations.js |
| addUnit | 27097 | 12 | — | 0440-everyday-calculations.js |
| openPriceTool | 27111 | 61 | — | 0440-everyday-calculations.js |
| openPercentTool | 27173 | 29 | — | 0440-everyday-calculations.js |
| openUnitPriceTool | 27206 | 81 | — | 0440-everyday-calculations.js |
| splitExact | 27295 | 13 | — | 0440-everyday-calculations.js |
| openSplitTool | 27308 | 32 | — | 0440-everyday-calculations.js |
| openLoanTool | 27341 | 60 | — | 0440-everyday-calculations.js |
| yearLabel | 27404 | 1 | — | 0440-everyday-calculations.js |
| openSavingsTool | 27406 | 30 | — | 0440-everyday-calculations.js |
| investLine | 27442 | 4 | — | 0445-everyday-calculations-2.js |
| priceAuto | 27449 | 1 | — | 0445-everyday-calculations-2.js |
| money | 27451 | 1 | — | 0445-everyday-calculations-2.js |
| signed | 27452 | 1 | — | 0445-everyday-calculations-2.js |
| moneyD | 27454 | 1 | — | 0445-everyday-calculations-2.js |
| signedD | 27454 | 1 | — | 0445-everyday-calculations-2.js |
| shares | 27455 | 1 | — | 0445-everyday-calculations-2.js |
| sharesD | 27457 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyE | 27459 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoney | 27460 | 1 | — | 0445-everyday-calculations-2.js |
| decExpr | 27463 | 1 | — | 0445-everyday-calculations-2.js |
| decAbs | 27467 | 1 | — | 0445-everyday-calculations-2.js |
| decPct | 27467 | 1 | — | 0445-everyday-calculations-2.js |
| decFrac | 27469 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyDec | 27470 | 1 | — | 0445-everyday-calculations-2.js |
| floorDivDec | 27471 | 1 | — | 0445-everyday-calculations-2.js |
| signedDecE | 27473 | 1 | — | 0445-everyday-calculations-2.js |
| feeOf | 27475 | 9 | — | 0445-everyday-calculations-2.js |
| countExact | 27488 | 6 | — | 0445-everyday-calculations-2.js |
| shareCount | 27494 | 1 | — | 0445-everyday-calculations-2.js |
| countRatio | 27497 | 1 | — | 0445-everyday-calculations-2.js |
| countMsg | 27498 | 1 | — | 0445-everyday-calculations-2.js |
| openPnlTool | 27502 | 59 | — | 0445-everyday-calculations-2.js |
| buyLine | 27563 | 10 | — | 0445-everyday-calculations-2.js |
| buyLines | 27573 | 9 | — | 0445-everyday-calculations-2.js |
| openAvgCostTool | 27583 | 97 | — | 0445-everyday-calculations-2.js |
| openMarginTool | 27686 | 73 | — | 0445-everyday-calculations-2.js |
| openPosSizeTool | 27761 | 48 | — | 0445-everyday-calculations-2.js |
| openYieldTool | 27811 | 72 | — | 0445-everyday-calculations-2.js |
| openCarryTool | 27884 | 36 | — | 0445-everyday-calculations-2.js |
| fxRate | 27924 | 4 | — | 0445-everyday-calculations-2.js |
| fxRateText | 27929 | 6 | — | 0445-everyday-calculations-2.js |
| openFxStockTool | 27935 | 54 | — | 0445-everyday-calculations-2.js |
| eraOf | 27993 | 4 | — | 0445-everyday-calculations-2.js |
| isToday | 28000 | 1 | — | 0445-everyday-calculations-2.js |
| parseDate | 28002 | 20 | — | 0445-everyday-calculations-2.js |
| dayNum | 28022 | 1 | — | 0445-everyday-calculations-2.js |
| fromDay | 28023 | 1 | — | 0445-everyday-calculations-2.js |
| WEEK | 28024 | 1 | — | 0445-everyday-calculations-2.js |
| dateText | 28026 | 1 | — | 0445-everyday-calculations-2.js |
| dateIn | 28029 | 1 | — | 0445-everyday-calculations-2.js |
| openDateTool | 28030 | 45 | — | 0445-everyday-calculations-2.js |
| parseHM | 28076 | 15 | — | 0445-everyday-calculations-2.js |
| hmText | 28091 | 1 | — | 0445-everyday-calculations-2.js |
| ampm12 | 28095 | 5 | — | 0445-everyday-calculations-2.js |
| ampm12Ask | 28101 | 6 | — | 0445-everyday-calculations-2.js |
| openTimeTool | 28107 | 38 | — | 0445-everyday-calculations-2.js |

### conversion (1.12.0, C2)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fuelTo | 28153 | 1 | — | 0450-conversion.js |
| fuelFrom | 28154 | 1 | — | 0450-conversion.js |
| CONV_KINDS | 28157 | 6 | — | 0450-conversion.js |

### statistics (1.12.0, C4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| statTableOk | 28176 | 2 | — | 0460-statistics-1.js |
| STAT_EX | 28178 | 5 | — | 0460-statistics-1.js |
| statNum | 28184 | 12 | — | 0460-statistics-1.js |
| statNumAll | 28199 | 5 | — | 0460-statistics-1.js |
| statVal | 28208 | 4 | — | 0460-statistics-1.js |
| statPlain | 28219 | 16 | — | 0460-statistics-1.js |
| statTextTo | 28240 | 10 | — | 0460-statistics-1.js |
| statsTextsTo | 28252 | 10 | — | 0460-statistics-1.js |
| statsAmbiguous | 28263 | 10 | — | 0460-statistics-1.js |
| statCsvRows | 28276 | 3 | — | 0460-statistics-1.js |
| statCsvKeys | 28283 | 4 | — | 0460-statistics-1.js |
| statMedian | 28293 | 1 | — | 0460-statistics-1.js |
| statSum | 28297 | 5 | — | 0460-statistics-1.js |
| statOne | 28303 | 17 | — | 0460-statistics-1.js |
| allSame | 28323 | 1 | — | 0460-statistics-1.js |
| statLine | 28326 | 17 | — | 0460-statistics-1.js |
| statR2 | 28345 | 10 | — | 0460-statistics-1.js |
| statModels | 28356 | 104 | — | 0460-statistics-1.js |
| NOTE_EX | 28475 | 5 | — | 0460-statistics-1.js |
| noteExpand | 28485 | 14 | — | 0460-statistics-1.js |
| slipKey | 28527 | 1 | — | 0460-statistics-1.js |
| notePasteRead | 28529 | 155 | — | 0460-statistics-1.js |
| importDecode | 28699 | 16 | — | 0460-statistics-1.js |
| importCsvRows | 28716 | 18 | — | 0460-statistics-1.js |
| noteOwnTable | 28737 | 7 | — | 0460-statistics-1.js |
| importParse | 28745 | 33 | — | 0460-statistics-1.js |
| importFailText | 28778 | 9 | — | 0460-statistics-1.js |
| messageSheet | 28789 | 12 | sheetResolve | 0460-statistics-1.js |
| importArrived | 28804 | 73 | statImport | 0460-statistics-1.js |
| openImportFile | 28879 | 17 | importPicker | 0460-statistics-1.js |
| noteRenumber | 28903 | 1 | — | 0460-statistics-1.js |
| NOTE_TABLE_EX | 28909 | 2 | — | 0460-statistics-1.js |
| noteWord | 28912 | 1 | — | 0460-statistics-1.js |
| noteUses | 28914 | 9 | — | 0460-statistics-1.js |
| openNotesTool | 28923 | 646 | savingWhat, statImport | 0460-statistics-1.js |
| statLgamma | 29574 | 9 | — | 0460-statistics-1.js |
| DISTS | 29584 | 7 | — | 0460-statistics-1.js |
| distCheck | 29593 | 7 | — | 0460-statistics-1.js |
| distPdf | 29601 | 14 | — | 0460-statistics-1.js |
| distMoments | 29633 | 7 | — | 0470-statistics-2.js |
| distRange | 29640 | 8 | — | 0470-statistics-2.js |
| distExpr | 29654 | 9 | — | 0470-statistics-2.js |
| distDiscreteQuantile | 29671 | 41 | — | 0470-statistics-2.js |
| binomExactAtLeast | 29714 | 27 | — | 0470-statistics-2.js |
| chartCanvas | 29742 | 15 | — | 0470-statistics-2.js |
| niceTicks | 29758 | 8 | — | 0470-statistics-2.js |
| tickNum | 29766 | 1 | — | 0470-statistics-2.js |
| binStep | 29770 | 10 | — | 0470-statistics-2.js |
| statPoly | 29781 | 20 | — | 0470-statistics-2.js |
| STAT_CURVE_SHORT | 29802 | 1 | — | 0470-statistics-2.js |
| fitLocked | 29804 | 1 | — | 0470-statistics-2.js |
| statsNow | 29810 | 1 | — | 0470-statistics-2.js |
| statsWith | 29814 | 6 | — | 0470-statistics-2.js |
| statOneDec | 29825 | 20 | — | 0470-statistics-2.js |
| statSqrt | 29848 | 14 | — | 0470-statistics-2.js |
| openStatsTool | 29862 | 734 | sheetResolve, statImport, statsFmtTo | 0470-statistics-2.js |
| openConverter | 30596 | 157 | — | 0470-statistics-2.js |

### tools

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| toolNorm | 30959 | 1 | — | 0480-tools-1.js |
| toolMatches | 30960 | 6 | — | 0480-tools-1.js |
| toolTexts | 30971 | 13 | toolTextsLoading | 0480-tools-1.js |
| loadIT | 30984 | 1 | — | 0480-tools-1.js |
| loadIT0 | 30993 | 4 | — | 0480-tools-1.js |
| toolMoment | 31002 | 1 | — | 0480-tools-1.js |
| toolCopy | 31003 | 1 | — | 0480-tools-1.js |
| toolKeep | 31004 | 1 | — | 0480-tools-1.js |
| toolMemo | 31006 | 1 | — | 0480-tools-1.js |
| toolMemoTable | 31007 | 1 | — | 0480-tools-1.js |
| itApi | 31008 | 8 | — | 0480-tools-1.js |
| loadCAD | 31017 | 1 | — | 0480-tools-1.js |
| loadCAD0 | 31023 | 4 | — | 0480-tools-1.js |
| cadApi | 31027 | 12 | — | 0480-tools-1.js |
| openCAD | 31039 | 4 | — | 0480-tools-1.js |
| pickCad | 31045 | 20 | cadPicker | 0480-tools-1.js |
| cadTool | 31070 | 8 | — | 0480-tools-1.js |
| cadArrived | 31078 | 26 | cadSeq | 0480-tools-1.js |
| loadAR | 31105 | 1 | — | 0480-tools-1.js |
| loadAR0 | 31108 | 4 | — | 0480-tools-1.js |
| arApi | 31114 | 7 | arDrawnLast | 0480-tools-1.js |
| openAR | 31121 | 3 | — | 0480-tools-1.js |
| loadTech | 31127 | 4 | — | 0480-tools-1.js |
| jsonOf | 31131 | 1 | — | 0480-tools-1.js |
| techApi | 31132 | 23 | — | 0480-tools-1.js |
| openTech | 31155 | 3 | — | 0480-tools-1.js |
| addToolLine | 31160 | 13 | histPinned | 0480-tools-1.js |
| openToolLine | 31173 | 1 | — | 0480-tools-1.js |
| itKindOf | 31178 | 15 | — | 0480-tools-1.js |
| itWork | 31193 | 4 | — | 0480-tools-1.js |
| itPreview | 31198 | 8 | itSeq | 0480-tools-1.js |
| itCommit | 31207 | 8 | — | 0480-tools-1.js |
| updateItBand | 31218 | 16 | itBand, itBandKind | 0480-tools-1.js |
| openIT | 31234 | 3 | — | 0480-tools-1.js |
| useTool | 31237 | 11 | — | 0480-tools-1.js |
| toolRow | 31248 | 5 | — | 0480-tools-1.js |
| openTools | 31253 | 34 | — | 0480-tools-1.js |
| PH_CATS | 31296 | 2 | — | 0480-tools-1.js |
| PV | 31299 | 23 | — | 0480-tools-1.js |
| PHYS | 31324 | 144 | — | 0480-tools-1.js |
| sigDigits | 31469 | 8 | — | 0480-tools-1.js |
| sigRound | 31479 | 13 | — | 0480-tools-1.js |
| unitShow | 31493 | 1 | — | 0480-tools-1.js |
| supNum | 31494 | 1 | — | 0480-tools-1.js |
| unitDim | 31497 | 8 | — | 0480-tools-1.js |
| physValue | 31507 | 11 | — | 0480-tools-1.js |
| physParse | 31519 | 6 | — | 0480-tools-1.js |
| physSolve | 31526 | 40 | — | 0480-tools-1.js |
| openPhysicsTool | 31566 | 189 | — | 0480-tools-1.js |
| PR_UNITS | 31763 | 1 | — | 0480-tools-1.js |
| PR_LEVELS | 31764 | 1 | — | 0480-tools-1.js |
| prRng | 31767 | 5 | — | 0480-tools-1.js |
| prGcd | 31772 | 1 | — | 0480-tools-1.js |
| prQ | 31773 | 1 | — | 0480-tools-1.js |
| prQtext | 31774 | 1 | — | 0480-tools-1.js |
| prPoly | 31777 | 9 | — | 0480-tools-1.js |
| prMake | 31787 | 75 | — | 0480-tools-1.js |
| prSteps | 31863 | 1 | — | 0480-tools-1.js |
| prAsk | 31864 | 6 | — | 0480-tools-1.js |
| prAnswer | 31871 | 8 | — | 0480-tools-1.js |
| prParts | 31880 | 7 | — | 0480-tools-1.js |
| prJudge | 31888 | 23 | — | 0480-tools-1.js |
| prHint | 31912 | 11 | — | 0480-tools-1.js |
| prRedo | 31923 | 1 | — | 0480-tools-1.js |
| prRedoAdd | 31924 | 1 | — | 0480-tools-1.js |
| prRedoDel | 31925 | 1 | — | 0480-tools-1.js |
| PR_IT_UNITS | 31929 | 2 | — | 0480-tools-1.js |
| prIsIT | 31931 | 1 | — | 0480-tools-1.js |
| prSub | 31932 | 1 | — | 0480-tools-1.js |
| prGroup4 | 31933 | 1 | — | 0480-tools-1.js |
| prMakeIT | 31934 | 76 | — | 0480-tools-1.js |
| prAskIT | 32010 | 26 | — | 0480-tools-1.js |
| prAnswerIT | 32036 | 12 | — | 0480-tools-1.js |
| prJudgeIT | 32048 | 18 | — | 0480-tools-1.js |
| prHintIT | 32067 | 25 | — | 0480-tools-1.js |
| IT_FIELDS | 32095 | 32 | — | 0480-tools-1.js |
| itGoName | 32243 | 6 | — | 0490-tools-2.js |
| itGo | 32249 | 4 | — | 0490-tools-2.js |
| itIndexInto | 32254 | 23 | — | 0490-tools-2.js |
| openITIndex | 32277 | 12 | — | 0490-tools-2.js |
| prPrintPage | 32291 | 13 | — | 0490-tools-2.js |
| prPrint | 32304 | 10 | prLastPrint | 0490-tools-2.js |
| openPracticeTool | 32314 | 107 | — | 0490-tools-2.js |
| LEARN_CARDS | 32424 | 74 | — | 0490-tools-2.js |
| LEARN_LEVELS | 32508 | 1 | — | 0490-tools-2.js |
| cardOf | 32517 | 1 | — | 0490-tools-2.js |
| levelName | 32518 | 1 | — | 0490-tools-2.js |
| openLearn | 32519 | 30 | — | 0490-tools-2.js |
| cardGraph | 32550 | 34 | — | 0490-tools-2.js |
| cardExample | 32587 | 18 | — | 0490-tools-2.js |
| cardSection | 32605 | 1 | — | 0490-tools-2.js |
| symLearned | 32622 | 1 | — | 0490-tools-2.js |
| symDictInto | 32623 | 26 | — | 0490-tools-2.js |
| symExample | 32651 | 5 | — | 0490-tools-2.js |
| symSlider | 32657 | 25 | — | 0490-tools-2.js |
| openSymCard | 32683 | 25 | — | 0490-tools-2.js |
| openSymPractice | 32710 | 33 | — | 0490-tools-2.js |
| openCard | 32744 | 34 | — | 0490-tools-2.js |
| autoArgs | 32779 | 10 | — | 0490-tools-2.js |
| openAutoCard | 32789 | 27 | — | 0490-tools-2.js |
| keyWhere | 32820 | 8 | — | 0490-tools-2.js |
| howShown | 32828 | 1 | — | 0490-tools-2.js |
| howGo | 32829 | 1 | — | 0490-tools-2.js |
| howRow | 32830 | 9 | — | 0490-tools-2.js |
| cardForLine | 32840 | 24 | — | 0490-tools-2.js |
| cardKeys | 32865 | 1 | — | 0490-tools-2.js |
| cardHow | 32870 | 7 | — | 0490-tools-2.js |
| lsE | 32878 | 1 | — | 0490-tools-2.js |
| lsS | 32879 | 1 | — | 0490-tools-2.js |
| lessonFill | 32890 | 10 | — | 0490-tools-2.js |
| prHow | 32901 | 1 | — | 0490-tools-2.js |
| unitSheet | 32904 | 10 | — | 0490-tools-2.js |
| newestLine | 32917 | 1 | — | 0490-tools-2.js |
| openToolId | 32918 | 1 | — | 0490-tools-2.js |
| open3dTry | 32919 | 7 | — | 0490-tools-2.js |
| needLine | 32926 | 1 | — | 0490-tools-2.js |
| APP_CARDS | 32927 | 36 | — | 0490-tools-2.js |
| openAppCard | 32963 | 9 | — | 0490-tools-2.js |
| ownFormulas | 32982 | 4 | — | 0490-tools-2.js |
| openAreaTool | 32987 | 7 | — | 0490-tools-2.js |
| openRevolutionTool | 32995 | 7 | — | 0490-tools-2.js |

### lists

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| listTabs | 33007 | 8 | — | 0500-lists.js |
| openLists | 33015 | 6 | — | 0500-lists.js |
| recalcWithDigits | 33025 | 42 | — | 0500-lists.js |

### result actions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| beforeNote | 33084 | 2 | — | 0510-result-actions.js |
| copyActs | 33086 | 1 | — | 0510-result-actions.js |
| valueSheet | 33087 | 6 | — | 0510-result-actions.js |
| resultSheet | 33095 | 12 | — | 0510-result-actions.js |
| shownToEngine | 33109 | 7 | — | 0510-result-actions.js |
| keepResult | 33121 | 45 | histPinned | 0510-result-actions.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSettings | 33288 | 202 | S, lastSaved | 0520-settings.js |
| settingsChanged | 33490 | 33 | groupShown, mathShown, page, page2, wrapShown | 0520-settings.js |
| updateChips | 33525 | 10 | — | 0520-settings.js |
| fitBar | 33539 | 8 | — | 0520-settings.js |
| setPrecisionNow | 33550 | 10 | — | 0520-settings.js |
| precisionSheet | 33561 | 14 | — | 0520-settings.js |
| cycle | 33575 | 7 | — | 0520-settings.js |

### about

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rateApp | 33601 | 5 | — | 0530-about.js |
| shareApp | 33607 | 6 | — | 0530-about.js |
| sendFeedback | 33615 | 9 | — | 0530-about.js |
| openAbout | 33624 | 51 | — | 0530-about.js |
| loadLicenses | 33676 | 10 | — | 0530-about.js |
| openLicenses | 33686 | 26 | — | 0530-about.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| TRY3D_LINE | 33716 | 1 | — | 0540-pro.js |
| proPrompt | 33722 | 36 | sheetResolve | 0540-pro.js |
| termsNotice | 33759 | 5 | — | 0540-pro.js |
| openTerms | 33767 | 1 | — | 0540-pro.js |
| cautionLine | 33773 | 4 | — | 0540-pro.js |
| joinSentences | 33778 | 4 | — | 0540-pro.js |
| PRO_FIXED | 33783 | 7 | — | 0540-pro.js |
| PRO_PHOTO_LANG | 33795 | 1 | — | 0540-pro.js |
| PRO_LINE | 33797 | 24 | — | 0540-pro.js |
| PRO_INFO | 33822 | 32 | — | 0540-pro.js |
| proFeatures | 33858 | 7 | — | 0540-pro.js |
| proIco | 33888 | 6 | — | 0540-pro.js |
| freeFeatures | 33895 | 6 | — | 0540-pro.js |
| openPro | 33901 | 7 | — | 0540-pro.js |
| proStrip | 33912 | 18 | — | 0540-pro.js |
| fillPro | 33930 | 78 | — | 0540-pro.js |
| buyPro | 34008 | 4 | — | 0540-pro.js |
| restorePro | 34012 | 5 | — | 0540-pro.js |
| proChanged | 34018 | 11 | PRO | 0540-pro.js |

### export

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| historyCsv | 34034 | 30 | — | 0550-export.js |
| plainNumber | 34069 | 10 | — | 0550-export.js |
| clearHistImport | 34087 | 4 | histImport | 0550-export.js |
| importHistory | 34091 | 6 | histImport | 0550-export.js |
| csvContext | 34112 | 6 | — | 0550-export.js |
| readContext | 34118 | 13 | — | 0550-export.js |
| mapSnapshot | 34131 | 1 | — | 0550-export.js |
| fitFormOk | 34136 | 1 | — | 0550-export.js |
| histArith | 34142 | 28 | — | 0550-export.js |
| histValueOk | 34170 | 1 | — | 0550-export.js |
| histDec | 34178 | 1 | — | 0550-export.js |
| histKindCell | 34186 | 1 | — | 0550-export.js |
| histValueCell | 34193 | 1 | — | 0550-export.js |
| histSolFits | 34196 | 9 | — | 0550-export.js |
| histValueFits | 34208 | 21 | — | 0550-export.js |
| histToolFromFile | 34233 | 15 | — | 0550-export.js |
| histKeyExpr | 34249 | 1 | — | 0550-export.js |
| histFromComma | 34251 | 7 | — | 0550-export.js |
| histFromFile | 34262 | 6 | — | 0550-export.js |
| histExprFromFile | 34271 | 4 | — | 0550-export.js |
| histMinute | 34277 | 1 | — | 0550-export.js |
| histFileSame | 34290 | 24 | — | 0550-export.js |
| histAnswerKey | 34317 | 6 | — | 0550-export.js |
| histSameLine | 34323 | 13 | — | 0550-export.js |
| histMergeOk | 34339 | 1 | — | 0550-export.js |
| renumberRead | 34344 | 14 | histNo | 0550-export.js |
| histTimeFromFile | 34359 | 6 | — | 0550-export.js |
| parseHistoryFile | 34366 | 91 | — | 0550-export.js |
| histLoss | 34470 | 1 | — | 0550-export.js |
| histCsvKey | 34471 | 1 | — | 0550-export.js |
| readHistoryFile | 34480 | 85 | histPinned | 0550-export.js |
| historyFileText | 34569 | 1 | — | 0550-export.js |
| exportHistory | 34572 | 25 | — | 0550-export.js |

### quick ways into the app (1.12.0, C3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| quickApi | 34603 | 5 | — | 0560-quick-ways-into-the.js |
| quickLabels | 34608 | 7 | — | 0560-quick-ways-into-the.js |
| syncWidget | 34616 | 9 | widgetSent | 0560-quick-ways-into-the.js |
| syncQuick | 34626 | 5 | — | 0560-quick-ways-into-the.js |
| quickRow | 34632 | 6 | — | 0560-quick-ways-into-the.js |
| quickMatches | 34641 | 5 | — | 0560-quick-ways-into-the.js |
| openQuickSheet | 34659 | 29 | sheetResolve | 0560-quick-ways-into-the.js |
| quickSteps | 34689 | 22 | sheetResolve | 0560-quick-ways-into-the.js |
| quickAnswer | 34712 | 7 | — | 0560-quick-ways-into-the.js |
| fileSaved | 34719 | 14 | savingWhat | 0560-quick-ways-into-the.js |

### back/pause

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| RESET_PARTS | 34754 | 7 | — | 0570-back-pause.js |
| resetKeys | 34765 | 20 | — | 0570-back-pause.js |
| resetSheet | 34785 | 23 | sheetResolve | 0570-back-pause.js |
| undoKept | 34810 | 12 | — | 0570-back-pause.js |
| undoReady | 34824 | 4 | — | 0570-back-pause.js |
| UNDO_FULL | 34828 | 2 | — | 0570-back-pause.js |
| ENGINE_WAIT | 34830 | 1 | — | 0570-back-pause.js |
| undoAfterFailure | 34833 | 7 | — | 0570-back-pause.js |
| resetAll | 34840 | 29 | histNo | 0570-back-pause.js |
| deleteUserDefs | 34870 | 5 | — | 0570-back-pause.js |
| putBackDefs | 34876 | 10 | — | 0570-back-pause.js |
| resetUndo | 34886 | 20 | — | 0570-back-pause.js |
| BACKUP_PARTS | 34946 | 7 | — | 0570-back-pause.js |
| backupPartOf | 34955 | 9 | — | 0570-back-pause.js |
| plainObj | 34964 | 1 | — | 0570-back-pause.js |
| nameOk | 34966 | 1 | — | 0570-back-pause.js |
| textOk | 34967 | 1 | — | 0570-back-pause.js |
| defVarOk | 34968 | 1 | — | 0570-back-pause.js |
| defFuncOk | 34969 | 1 | — | 0570-back-pause.js |
| symIdsOk | 34972 | 2 | — | 0570-back-pause.js |
| backupValue | 34975 | 51 | — | 0570-back-pause.js |
| backupCheck | 35029 | 45 | — | 0570-back-pause.js |
| backupDefsOf | 35078 | 4 | — | 0570-back-pause.js |
| utf8Size | 35103 | 10 | — | 0570-back-pause.js |
| megabytes | 35113 | 1 | — | 0570-back-pause.js |
| groupedInt | 35114 | 1 | — | 0570-back-pause.js |
| backupOver | 35116 | 35 | — | 0570-back-pause.js |
| backupData | 35152 | 23 | — | 0570-back-pause.js |
| backupExport | 35175 | 36 | savingWhat | 0570-back-pause.js |
| backupSaved | 35212 | 12 | — | 0570-back-pause.js |
| backupImportPick | 35226 | 18 | backupPicker | 0570-back-pause.js |
| backupFailText | 35244 | 13 | — | 0570-back-pause.js |
| backupArrived | 35258 | 7 | — | 0570-back-pause.js |
| backupSheet | 35266 | 25 | sheetResolve | 0570-back-pause.js |
| defineAll | 35296 | 12 | — | 0570-back-pause.js |
| backupApply | 35308 | 44 | — | 0570-back-pause.js |
| closeBackupTip | 35356 | 1 | backupTip | 0570-back-pause.js |
| maybeBackupTip | 35357 | 21 | backupTip | 0570-back-pause.js |

### boot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SKINS | 35390 | 3 | — | 0580-boot.js |
| activeSkin | 35393 | 1 | — | 0580-boot.js |
| skinFace | 35395 | 6 | — | 0580-boot.js |
| openSettingAt | 35402 | 8 | — | 0580-boot.js |
| openThemes | 35411 | 5 | — | 0580-boot.js |
| closeSkinTip | 35421 | 1 | skinTip | 0580-boot.js |
| maybeSkinTip | 35422 | 21 | skinTip | 0580-boot.js |
| tellBars | 35446 | 8 | barsTold | 0580-boot.js |
| applyKeyHints | 35456 | 7 | — | 0580-boot.js |
| addKeyHint | 35464 | 4 | — | 0580-boot.js |
| syncKeyHints | 35468 | 6 | — | 0580-boot.js |
| fitKeyHints | 35476 | 13 | — | 0580-boot.js |
| applyTheme | 35490 | 23 | appearanceTold, skinShown | 0580-boot.js |
| autoUpdateRates | 35521 | 17 | ratesTime | 0580-boot.js |
| localizeStatic | 35545 | 20 | — | 0580-boot.js |
| chooseLanguage | 35568 | 5 | — | 0580-boot.js |
| langAutoLabel | 35574 | 5 | — | 0580-boot.js |
| langAutoNote | 35579 | 1 | — | 0580-boot.js |
| setLanguage | 35580 | 25 | — | 0580-boot.js |
| boot | 35629 | 28 | — | 0580-boot.js |
| startupMark | 35662 | 8 | — | 0580-boot.js |
| startEngine | 35670 | 41 | commitWaiting, engineError, engineName, engineReady, ratesTime | 0580-boot.js |
