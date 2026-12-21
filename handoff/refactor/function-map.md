# app.js の関数の地図（自動で作る：node core/tools/function-map.mjs）

R1（refactor-design.md 第 7 版 §6.1）。開発チャットは変更の前にここを読む。app.js の行数 35,696、ページの関数の一番上の関数 1,563、共有の変数（let）133。

- 「書く変数」は、その関数（中の関数も含む）が代入する共有の変数。同じ名前を中で宣言した関数の分は数えない（簡単な決まり）。
- 部分は app.js の「// ------- 名前」の区切り。行は今の app.js の行。

- R4 から app.js は page/app の部品をつないで作る（core/tools/build-app.mjs）。「ファイル」はその関数のある部品。

## 長い関数（上位 30）

| 関数 | 行 | 長さ | 部分 | ファイル |
|---|---|---|---|---|
| draw3d | 22113 | 782 | 3D plot | 0320-3d-plot-4.js |
| openStatsTool | 29831 | 734 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| openNotesTool | 28892 | 646 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openShapes | 23486 | 512 | shapes: area, length, volume | 0330-shapes-area-length-volume.js |
| modelOverlay | 21857 | 251 | 3D plot | 0310-3d-plot-3.js |
| commitWork | 4942 | 250 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| simpleTool | 26752 | 213 | everyday calculations (1.12.0, C1) | 0440-everyday-calculations.js |
| openSections | 24903 | 208 | volume from measured values (1.11.0) | 0370-volume-from-measured-values.js |
| curveSolidShape | 15690 | 204 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| openSettings | 33257 | 202 | settings | 0520-settings.js |
| liquidPaint | 20943 | 195 | 3D plot | 0310-3d-plot-3.js |
| openProfileTool | 24123 | 193 | solid from a profile (1.12.0, D2; QCalc Pro) | 0340-solid-from-a-profile.js |
| openWhole | 8534 | 189 | next steps and details (1.15.0) | 0130-next-steps-and-details-1.js |
| openPlot | 12903 | 189 | sliders (1.15.0) | 0190-sliders.js |
| openPhysicsTool | 31535 | 189 | tools | 0480-tools-1.js |
| surfacePaint | 19937 | 177 | 3D plot | 0300-3d-plot-2.js |
| build3d | 18271 | 176 | 3D plot | 0290-3d-plot-1.js |
| compute3d | 19030 | 164 | 3D plot | 0290-3d-plot-1.js |
| computeCurveSolid | 15913 | 163 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| liquidMesh | 20735 | 161 | 3D plot | 0300-3d-plot-2.js |
| openConverter | 30565 | 157 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| notePasteRead | 28498 | 155 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openDefs | 25208 | 146 | user definitions | 0380-user-definitions.js |
| PHYS | 31293 | 144 | tools | 0480-tools-1.js |
| buildVolume3d | 16477 | 141 | volume (3D graph) | 0260-volume.js |
| applyHistEdit | 10744 | 139 | a line of the history edited in place (1.15.0) | 0150-a-line-of-the.js |
| buildRevolution | 15437 | 139 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| revShells | 15192 | 137 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| setupPlotGestures | 13560 | 134 | sliders (1.15.0) | 0190-sliders.js |
| gl3dPaint | 20409 | 133 | 3D plot | 0300-3d-plot-2.js |

## 共有の変数（書く関数の多い順、上位 60）

| 変数 | 宣言の行 | 読む関数 | 書く関数 | 書く関数（10 まで） |
|---|---|---|---|---|
| sheetResolve | 10892 | 19 | 17 | backupSheet, closeSheet, digitsSheet, lineSizeSheet, messageSheet, openDetails, openQuickSheet, openStatsTool, openSteps, openStlSheet |
| histPinned | 1415 | 6 | 10 | addToolLine, commitWork, keepResult, keysBackAtEnd, openSteps, pinHistHere, readHistoryFile, renderHistory, revealCaret, revealHistLine |
| editTarget | 2405 | 20 | 9 | buildEquations, buildMatrixGrid, closeForm, focusBox, formCalculate, formClear, makeFormBox, openForm, setMatrixCells |
| savingWhat | 26982 | 1 | 5 | backupExport, fileSaved, openNotesTool, openStlSheet, saveTableCsv |
| histNo | 1313 | 12 | 4 | clearAllHistory, numberLines, renumberRead, resetAll |
| histEdit | 10267 | 34 | 3 | applyHistEdit, endHistEdit, startHistEdit |
| tapMarks | 1422 | 6 | 3 | dropTapMark, keepLine, pruneTapMarks |
| page2 | 1911 | 5 | 3 | applyDualKeys, setPage, settingsChanged |
| rpnBusy | 2146 | 5 | 3 | rpnEnter, rpnOp, rpnSwap |
| ratesTime | 25381 | 5 | 3 | autoUpdateRates, openRates, startEngine |
| olderLeft | 7691 | 4 | 3 | commitWork, drawOlder, renderHistory |
| undoText | 2370 | 2 | 3 | dropUndo, offerUndo, remapRefsOutside |
| selLast | 25509 | 1 | 3 | openHistSelect, selectRange, toggleSelected |
| statImport | 28771 | 1 | 3 | importArrived, openNotesTool, openStatsTool |
| kept | 1419 | 45 | 2 | keepLine, releaseKept |
| histSel | 1395 | 13 | 2 | closeHistSelect, openHistSelect |
| liveCellOn | 1424 | 7 | 2 | liveCell, liveCellOff |
| page | 1706 | 7 | 2 | setPage, settingsChanged |
| sugData | 11769 | 6 | 2 | buildSugData, invalidateCatalogs |
| backupTip | 35324 | 5 | 2 | closeBackupTip, maybeBackupTip |
| newsCard | 1395 | 4 | 2 | closeNews, showNews |
| memory | 1397 | 4 | 2 | memAdd, memOp |
| fromBand | 1425 | 4 | 2 | hideFromBand, showFromBand |
| ansLater | 448 | 3 | 2 | ansAgain, ansBack |
| committing | 4919 | 3 | 2 | commit, commitWork |
| stopping | 4919 | 3 | 2 | commit, commitWork |
| skinTip | 35389 | 3 | 2 | closeSkinTip, maybeSkinTip |
| histQuery | 1395 | 2 | 2 | closeHistSearch, openHistSearch |
| liveComposing | 1424 | 2 | 2 | liveCell, liveCellOff |
| autoFolded | 1495 | 2 | 2 | autoFold, foldKeys |
| refitT | 597 | 1 | 2 | applyTextSize, refitLines |
| lastSaved | 661 | 1 | 2 | openSettings, saveSettings |
| selSeq | 1395 | 1 | 2 | closeHistSelect, updateSelected |
| livePending | 1423 | 1 | 2 | exprChanged, showPreview |
| commitWaiting | 4919 | 1 | 2 | commitWork, startEngine |
| nextOpts | 11231 | 1 | 2 | runStarter, takeNextOpts |
| sugLoading | 11769 | 1 | 2 | invalidateCatalogs, loadSugData |
| sugSeq | 11769 | 1 | 2 | keepLine, updateSuggest |
| histImport | 34053 | 1 | 2 | clearHistImport, importHistory |
| S | 629 | 79 | 1 | openSettings |
| NF | 700 | 46 | 1 | applyNumFmt |
| commaMode | 700 | 36 | 1 | applyNumFmt |
| engineReady | 2973 | 11 | 1 | startEngine |
| ansNos | 1330 | 8 | 1 | setAnsNos |
| PRO | 906 | 6 | 1 | proChanged |
| keysFolded | 1955 | 6 | 1 | foldKeys |
| dualKeys | 1911 | 5 | 1 | applyDualKeys |
| histTouching | 1438 | 4 | 1 | histTouchEnd |
| rpnKeys | 1864 | 4 | 1 | buildKeypad |
| digitsSeen | 26197 | 4 | 1 | digitsMark |
| histReveal | 1428 | 3 | 1 | revealHistLine |
| pinch | 1555 | 3 | 1 | bindPinch |
| olderJob | 7691 | 3 | 1 | renderHistory |
| engineName | 33560 | 3 | 1 | startEngine |
| toastTimer | 289 | 2 | 1 | toast |
| ansFromPage | 458 | 2 | 1 | setAnsFromPage |
| liveRes | 1423 | 2 | 1 | showPreview |
| progEl | 2083 | 2 | 1 | progBand |
| previewTimer | 2973 | 2 | 1 | exprChanged |
| busyTimer | 4919 | 2 | 1 | commitWork |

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
| saveSettings | 662 | 7 | lastSaved | 0040-settings.js |

### number format

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| deviceLocale | 682 | 4 | — | 0050-number-format.js |
| localeFormat | 689 | 11 | — | 0050-number-format.js |
| groupLike | 707 | 14 | — | 0050-number-format.js |
| applyNumFmt | 722 | 5 | NF, commaMode | 0050-number-format.js |
| mapSeps | 741 | 13 | — | 0050-number-format.js |
| isDigit | 754 | 1 | — | 0050-number-format.js |
| ungroupDots | 760 | 4 | — | 0050-number-format.js |
| toInternal | 764 | 10 | — | 0050-number-format.js |
| toDisplay | 775 | 8 | — | 0050-number-format.js |
| mathSource | 786 | 13 | — | 0050-number-format.js |
| commaMath | 800 | 17 | — | 0050-number-format.js |
| decSign | 818 | 1 | — | 0050-number-format.js |
| digitSpaces | 830 | 20 | — | 0050-number-format.js |
| groupedRun | 853 | 11 | — | 0050-number-format.js |
| formatProblem | 865 | 29 | — | 0050-number-format.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| readPro | 907 | 8 | — | 0060-pro.js |
| proOffered | 915 | 1 | — | 0060-pro.js |
| hasPro | 916 | 1 | — | 0060-pro.js |
| proGate | 987 | 6 | — | 0060-pro.js |
| maxPrecision | 993 | 1 | — | 0060-pro.js |
| try3dLeft | 1003 | 4 | — | 0060-pro.js |
| can3d | 1007 | 1 | — | 0060-pro.js |
| may3d | 1009 | 1 | — | 0060-pro.js |
| open3dOk | 1011 | 6 | — | 0060-pro.js |
| startTry3d | 1017 | 6 | — | 0060-pro.js |
| endTry3d | 1024 | 7 | — | 0060-pro.js |
| showTry3d | 1031 | 1 | — | 0060-pro.js |
| trycadLeft | 1036 | 1 | — | 0060-pro.js |
| trycadMark | 1040 | 1 | — | 0060-pro.js |
| trycadWasOn | 1041 | 1 | — | 0060-pro.js |
| cadOk | 1042 | 12 | — | 0060-pro.js |
| endTrycad | 1054 | 6 | — | 0060-pro.js |
| left3d | 1062 | 6 | — | 0060-pro.js |
| reviewApi | 1092 | 4 | — | 0060-pro.js |
| reviewRec | 1096 | 1 | — | 0060-pro.js |
| installTime | 1104 | 6 | — | 0060-pro.js |
| reviewWhy | 1111 | 17 | — | 0060-pro.js |
| reviewMoment | 1129 | 6 | — | 0060-pro.js |
| askReview | 1135 | 6 | — | 0060-pro.js |
| reviewNote | 1141 | 1 | — | 0060-pro.js |
| noteUse | 1147 | 5 | — | 0060-pro.js |
| countGoodAnswer | 1152 | 8 | — | 0060-pro.js |
| reviewDone | 1161 | 7 | — | 0060-pro.js |
| decimalsOnly | 1175 | 1 | — | 0060-pro.js |
| optsFor | 1176 | 4 | — | 0060-pro.js |
| addNotes | 1183 | 4 | — | 0060-pro.js |
| exactBeside | 1190 | 4 | — | 0060-pro.js |
| plainerForms | 1194 | 16 | — | 0060-pro.js |
| engineOpts | 1210 | 7 | — | 0060-pro.js |
| timeLimit | 1220 | 3 | — | 0060-pro.js |

### history

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fitHistory | 1238 | 14 | — | 0070-history.js |
| histLineCheck | 1278 | 16 | — | 0070-history.js |
| validAnsNo | 1294 | 1 | — | 0070-history.js |
| histNoOf | 1312 | 1 | — | 0070-history.js |
| numberLines | 1315 | 6 | histNo | 0070-history.js |
| ansSkip | 1329 | 1 | — | 0070-history.js |
| setAnsNos | 1338 | 4 | ansNos | 0070-history.js |
| ansOf | 1344 | 13 | — | 0070-history.js |
| ansFollowHistory | 1359 | 12 | — | 0070-history.js |
| ansNowIndex | 1372 | 6 | — | 0070-history.js |
| saveHistoryNow | 1385 | 1 | — | 0070-history.js |
| trimHistory | 1388 | 6 | — | 0070-history.js |
| clip | 1400 | 1 | — | 0070-history.js |

### elements

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stickEnd | 1449 | 6 | histStickT | 0080-elements-1.js |
| histToEnd | 1455 | 1 | — | 0080-elements-1.js |
| histUser | 1456 | 1 | — | 0080-elements-1.js |
| pinHistHere | 1457 | 1 | histPinned | 0080-elements-1.js |
| markHistScrolled | 1483 | 4 | histScrolled | 0080-elements-1.js |
| autoFold | 1498 | 10 | autoFolded | 0080-elements-1.js |
| keysBackAtEnd | 1509 | 5 | histPinned, histStickTill, histStickY | 0080-elements-1.js |
| histTouchEnd | 1531 | 1 | histDragged, histFlingTill, histTouching, histUserTill | 0080-elements-1.js |
| keepHistEnd | 1537 | 5 | — | 0080-elements-1.js |
| pinchBusy | 1556 | 1 | — | 0080-elements-1.js |
| pinchApply | 1559 | 9 | — | 0080-elements-1.js |
| freezeLong | 1572 | 9 | — | 0080-elements-1.js |
| thawLong | 1581 | 1 | — | 0080-elements-1.js |
| bindPinch | 1582 | 26 | pinch, pinchDone, pinchTipTimer | 0080-elements-1.js |
| varText | 1692 | 1 | — | 0080-elements-1.js |
| makeKey | 1731 | 44 | — | 0080-elements-1.js |
| bindPress | 1778 | 26 | — | 0080-elements-1.js |
| openVarPop | 1807 | 14 | — | 0080-elements-1.js |
| closeVarPop | 1821 | 1 | — | 0080-elements-1.js |
| symPage | 1825 | 22 | — | 0080-elements-1.js |
| symFields | 1848 | 13 | — | 0080-elements-1.js |
| buildKeypad | 1865 | 41 | naturalRow, rpnKeys | 0080-elements-1.js |
| applyDualKeys | 1913 | 17 | dualKeys, page2 | 0080-elements-1.js |
| compactKeys | 1936 | 1 | — | 0080-elements-1.js |
| applyCompactKeys | 1937 | 12 | — | 0080-elements-1.js |
| foldKeys | 1956 | 16 | autoFolded, keysFolded | 0080-elements-1.js |
| bindKeySwipes | 1972 | 35 | — | 0080-elements-1.js |
| setPage | 2007 | 13 | page, page2 | 0080-elements-1.js |
| renderPage | 2020 | 13 | — | 0080-elements-1.js |
| updateToolbar | 2033 | 9 | — | 0080-elements-1.js |
| progOn | 2053 | 1 | — | 0080-elements-1.js |
| progDigitOk | 2054 | 4 | — | 0080-elements-1.js |
| progType | 2059 | 7 | — | 0080-elements-1.js |
| progInt | 2067 | 5 | — | 0080-elements-1.js |
| progParts | 2072 | 11 | — | 0080-elements-1.js |
| progBand | 2084 | 10 | progEl | 0080-elements-1.js |
| progSave | 2094 | 1 | — | 0080-elements-1.js |
| rpnClean | 2110 | 9 | — | 0080-elements-1.js |
| rpnItem | 2120 | 8 | — | 0080-elements-1.js |
| rpnLine | 2129 | 1 | — | 0080-elements-1.js |
| rpnFill | 2131 | 6 | — | 0080-elements-1.js |
| rpnRenumber | 2138 | 7 | — | 0080-elements-1.js |
| rpnAllowed | 2145 | 1 | — | 0080-elements-1.js |
| rpnSave | 2147 | 1 | — | 0080-elements-1.js |
| rpnSnap | 2148 | 1 | — | 0080-elements-1.js |
| rpnKey | 2152 | 7 | — | 0080-elements-1.js |
| rpnArg | 2162 | 14 | — | 0080-elements-1.js |
| rpnWork | 2179 | 8 | commitUnc | 0080-elements-1.js |
| histEditing | 2189 | 1 | — | 0080-elements-1.js |
| rpnTake | 2190 | 15 | — | 0080-elements-1.js |
| rpnOp | 2205 | 25 | rpnBusy | 0080-elements-1.js |
| rpnEnter | 2230 | 11 | rpnBusy | 0080-elements-1.js |
| rpnSwap | 2241 | 11 | rpnBusy | 0080-elements-1.js |
| rpnDrop | 2252 | 6 | — | 0080-elements-1.js |
| rpnUndo | 2258 | 7 | — | 0080-elements-1.js |
| rpnShown | 2269 | 12 | — | 0080-elements-1.js |
| rpnPaint | 2282 | 29 | rpnEl | 0080-elements-1.js |
| openProgKeys | 2313 | 6 | — | 0080-elements-1.js |
| progRefresh | 2320 | 5 | progLast | 0080-elements-1.js |
| progPaint | 2325 | 37 | progSeq | 0080-elements-1.js |
| offerUndo | 2371 | 5 | undoText | 0080-elements-1.js |
| dropUndo | 2376 | 5 | undoText | 0080-elements-1.js |
| setExpr | 2394 | 8 | — | 0080-elements-1.js |
| tgt | 2406 | 1 | — | 0080-elements-1.js |
| targetChanged | 2407 | 1 | — | 0080-elements-1.js |
| boxSelected | 2409 | 1 | — | 0080-elements-1.js |
| insert | 2410 | 32 | — | 0080-elements-1.js |
| naturalKey | 2447 | 17 | — | 0080-elements-1.js |
| naturalMove | 2466 | 11 | — | 0080-elements-1.js |
| mlOn | 2484 | 1 | — | 0080-elements-1.js |
| mlLoad | 2485 | 10 | — | 0080-elements-1.js |
| mlSetup | 2496 | 29 | — | 0080-elements-1.js |
| mlTakeFocus | 2525 | 1 | — | 0080-elements-1.js |
| mlFromField | 2528 | 12 | — | 0080-elements-1.js |
| mlChanged | 2541 | 12 | — | 0080-elements-1.js |
| mlTidy | 2556 | 5 | — | 0080-elements-1.js |
| mlWords | 2562 | 5 | — | 0080-elements-1.js |
| mlTeX | 2572 | 15 | — | 0080-elements-1.js |
| mlInsert | 2588 | 11 | — | 0080-elements-1.js |
| mlAction | 2600 | 9 | — | 0080-elements-1.js |
| action | 2609 | 89 | — | 0080-elements-1.js |
| toggleKeyboard | 2699 | 12 | kbdMinH, kbdW | 0080-elements-1.js |
| fitText | 2817 | 14 | — | 0080-elements-1.js |
| autosize | 2831 | 19 | — | 0080-elements-1.js |
| wrapScroll | 2853 | 7 | — | 0080-elements-1.js |
| wrapWidth | 2860 | 15 | — | 0080-elements-1.js |
| revealX | 2875 | 15 | — | 0080-elements-1.js |
| focusExpr | 2890 | 10 | — | 0080-elements-1.js |
| fitKeyTabs | 2908 | 19 | — | 0085-key-tabs-fit.js |
| normalizeJa | 2940 | 7 | — | 0090-elements-2.js |
| normalizeExpr | 2956 | 7 | — | 0090-elements-2.js |
| normalizeField | 2963 | 7 | — | 0090-elements-2.js |
| noteField | 2980 | 9 | — | 0090-elements-2.js |
| stepField | 2989 | 13 | — | 0090-elements-2.js |
| syncTyping | 3004 | 1 | — | 0090-elements-2.js |
| exprChanged | 3005 | 19 | livePending, previewTimer | 0090-elements-2.js |
| withoutOpenTo | 3026 | 1 | — | 0090-elements-2.js |
| updateMathView | 3030 | 29 | — | 0090-elements-2.js |
| sameAsNotation | 3060 | 8 | — | 0090-elements-2.js |
| mathMarks | 3071 | 9 | — | 0090-elements-2.js |
| naturalSource | 3083 | 8 | — | 0090-elements-2.js |
| revealAt | 3091 | 10 | — | 0090-elements-2.js |
| revealIn | 3102 | 5 | — | 0090-elements-2.js |
| inputNotes | 3136 | 72 | — | 0090-elements-2.js |
| withNotes | 3209 | 10 | — | 0090-elements-2.js |
| previewFor | 3221 | 25 | — | 0090-elements-2.js |
| runPreview | 3246 | 31 | previewAgain, previewBusy | 0090-elements-2.js |
| displayText | 3283 | 16 | — | 0090-elements-2.js |
| shownText | 3300 | 6 | — | 0090-elements-2.js |
| displayResult | 3306 | 6 | — | 0090-elements-2.js |
| copyResultText | 3314 | 5 | — | 0090-elements-2.js |
| latexOf | 3322 | 31 | — | 0090-elements-2.js |
| unitsTeX | 3356 | 20 | — | 0090-elements-2.js |
| ungroupText | 3378 | 6 | — | 0090-elements-2.js |
| copyDisplayResult | 3384 | 4 | — | 0090-elements-2.js |
| resultText | 3388 | 4 | — | 0090-elements-2.js |
| splitMatrices | 3399 | 40 | — | 0090-elements-2.js |
| supText | 3452 | 1 | — | 0090-elements-2.js |
| topApprox | 3454 | 13 | — | 0090-elements-2.js |
| resultLines | 3468 | 7 | — | 0090-elements-2.js |
| hasUnits | 3476 | 1 | — | 0090-elements-2.js |
| noEndZeros | 3481 | 7 | — | 0090-elements-2.js |
| numberNodes | 3491 | 41 | — | 0090-elements-2.js |
| plainInto | 3533 | 13 | — | 0090-elements-2.js |
| groupText | 3552 | 14 | — | 0090-elements-2.js |
| mathWords | 3570 | 62 | mathWordsMade | 0090-elements-2.js |
| mathInto | 3634 | 8 | — | 0090-elements-2.js |
| mjLoad | 3648 | 18 | — | 0090-elements-2.js |
| mjRedraw | 3668 | 37 | mjChain | 0090-elements-2.js |
| resultLine | 3705 | 7 | — | 0090-elements-2.js |
| showResult | 3712 | 20 | — | 0090-elements-2.js |
| fitLines | 3734 | 27 | — | 0090-elements-2.js |
| mathResult | 3767 | 5 | — | 0090-elements-2.js |
| isMisplaced | 3907 | 1 | — | 0090-elements-2.js |
| ignoredNote | 3908 | 6 | — | 0090-elements-2.js |
| endsOpen | 3915 | 1 | — | 0090-elements-2.js |
| localMessage | 3916 | 13 | — | 0090-elements-2.js |
| sayable | 3937 | 1 | — | 0090-elements-2.js |
| POLE | 3938 | 1 | — | 0090-elements-2.js |
| UNDEFINED | 3939 | 1 | — | 0090-elements-2.js |
| typedCall | 3941 | 11 | — | 0090-elements-2.js |
| TOO_LARGE | 3952 | 1 | — | 0090-elements-2.js |

### Giac (2.1.0, feature/cas-giac, D-018 to D-020)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| casOn | 3965 | 1 | — | 0100-giac-1.js |
| casKind | 3966 | 15 | — | 0100-giac-1.js |
| casRuleForm | 3985 | 11 | — | 0100-giac-1.js |
| casUnsolved | 3997 | 7 | — | 0100-giac-1.js |
| casApproxOnly | 4007 | 6 | — | 0100-giac-1.js |
| casAntiOdd | 4017 | 10 | — | 0100-giac-1.js |
| casHint | 4029 | 13 | — | 0100-giac-1.js |
| casLoad | 4045 | 4 | — | 0100-giac-1.js |
| CAS_FAIL | 4049 | 9 | — | 0100-giac-1.js |
| casFailText | 4060 | 1 | — | 0100-giac-1.js |
| casPlain | 4067 | 1 | — | 0100-giac-1.js |
| casShownPlain | 4068 | 1 | — | 0100-giac-1.js |
| casPlainReply | 4073 | 6 | — | 0100-giac-1.js |
| casSame | 4081 | 5 | — | 0100-giac-1.js |
| casNum | 4102 | 6 | — | 0100-giac-1.js |
| casClose | 4110 | 5 | — | 0100-giac-1.js |
| ckVerdict | 4115 | 1 | — | 0100-giac-1.js |
| listOf | 4116 | 1 | — | 0100-giac-1.js |
| casCheck | 4117 | 107 | — | 0100-giac-1.js |
| casBoolNum | 4225 | 5 | — | 0100-giac-1.js |
| casDefinite | 4235 | 46 | — | 0100-giac-1.js |
| casPoleFail | 4287 | 28 | — | 0100-giac-1.js |
| casSidesFail | 4319 | 23 | — | 0100-giac-1.js |
| topSplit | 4343 | 9 | — | 0100-giac-1.js |
| casAngled | 4358 | 1 | — | 0100-giac-1.js |
| giacPairExact | 4364 | 12 | — | 0100-giac-1.js |
| casTry | 4376 | 130 | casUsed | 0100-giac-1.js |
| withGiac | 4511 | 19 | — | 0100-giac-1.js |
| undoneMessage | 4530 | 65 | — | 0100-giac-1.js |
| topArgs | 4596 | 10 | — | 0100-giac-1.js |
| engineForm | 4610 | 77 | — | 0100-giac-1.js |
| exactAgain | 4698 | 11 | — | 0100-giac-1.js |
| fixIntegral | 4709 | 31 | — | 0100-giac-1.js |
| QUANTITY | 4746 | 15 | — | 0100-giac-1.js |
| quantityName | 4761 | 1 | — | 0100-giac-1.js |
| dimText | 4763 | 12 | — | 0100-giac-1.js |
| mismatchNote | 4775 | 4 | — | 0100-giac-1.js |
| showUnitLine | 4780 | 25 | — | 0100-giac-1.js |
| showPreview | 4813 | 8 | livePending, liveRes | 0100-giac-1.js |
| squashExpr | 4825 | 1 | — | 0100-giac-1.js |
| sameAsTyped | 4826 | 1 | — | 0100-giac-1.js |
| showPreviewIn | 4827 | 36 | — | 0100-giac-1.js |
| inchHint | 4866 | 7 | — | 0100-giac-1.js |
| zeroPowIn | 4877 | 1 | — | 0100-giac-1.js |
| symbolNote | 4880 | 20 | — | 0100-giac-1.js |
| inchNote | 4900 | 11 | — | 0100-giac-1.js |
| cutMessage | 4912 | 6 | — | 0100-giac-1.js |
| commit | 4930 | 12 | committing, stopping | 0100-giac-1.js |
| commitWork | 4942 | 250 | busyTimer, commitGen, commitWaiting, committing, histPinned, olderLeft, stopping | 0100-giac-1.js |
| keptOpts | 5207 | 1 | — | 0100-giac-1.js |
| keptStale | 5208 | 1 | — | 0100-giac-1.js |
| keptGoesOn | 5210 | 1 | — | 0100-giac-1.js |
| flashRecorded | 5214 | 7 | flashTimer | 0100-giac-1.js |
| keepLine | 5221 | 40 | kept, sugSeq, tapMarks | 0100-giac-1.js |
| keptFit | 5265 | 19 | — | 0100-giac-1.js |
| releaseKept | 5286 | 31 | kept | 0100-giac-1.js |
| keptCut | 5322 | 47 | — | 0100-giac-1.js |
| keptStillNewest | 5370 | 5 | — | 0100-giac-1.js |
| refreshDefined | 5393 | 8 | defCount | 0100-giac-1.js |
| saveArgs | 5403 | 16 | — | 0100-giac-1.js |
| definitionMade | 5419 | 27 | — | 0100-giac-1.js |
| setInput | 5446 | 8 | — | 0100-giac-1.js |
| ansResolved | 5460 | 13 | — | 0110-giac-2.js |
| ansAgain | 5478 | 22 | ansLater | 0110-giac-2.js |
| announce | 5523 | 7 | — | 0110-giac-2.js |
| formBoxes | 5556 | 1 | — | 0110-giac-2.js |
| cfRow | 5558 | 1 | — | 0110-giac-2.js |
| cfCol | 5559 | 1 | — | 0110-giac-2.js |
| cfOp | 5560 | 1 | — | 0110-giac-2.js |
| cfBig | 5561 | 1 | — | 0110-giac-2.js |
| cfT | 5562 | 1 | — | 0110-giac-2.js |
| cfLbl | 5563 | 1 | — | 0110-giac-2.js |
| textWidth | 5663 | 1 | — | 0110-giac-2.js |
| cfTeX | 5665 | 1 | — | 0110-giac-2.js |
| renderTeX | 5666 | 4 | — | 0110-giac-2.js |
| scanBox | 5674 | 11 | — | 0110-giac-2.js |
| boxText | 5686 | 5 | — | 0110-giac-2.js |
| isName | 5691 | 1 | — | 0110-giac-2.js |
| asUnknown | 5694 | 5 | — | 0110-giac-2.js |
| formUnknown | 5702 | 1 | — | 0110-giac-2.js |
| formDefinedVar | 5704 | 9 | — | 0110-giac-2.js |
| formVar | 5714 | 5 | — | 0110-giac-2.js |
| formValue | 5719 | 10 | — | 0110-giac-2.js |
| eqNames | 5730 | 4 | — | 0110-giac-2.js |
| countEq | 5734 | 1 | — | 0110-giac-2.js |
| formProblems | 5736 | 36 | — | 0110-giac-2.js |
| formMissing | 5773 | 9 | — | 0110-giac-2.js |
| openForm | 5783 | 121 | editTarget | 0110-giac-2.js |
| makeFormBox | 5904 | 47 | editTarget | 0110-giac-2.js |
| parseMatrix | 5966 | 24 | — | 0110-giac-2.js |
| matrixLayout | 5990 | 50 | — | 0110-giac-2.js |
| saveMatrixCells | 6040 | 3 | — | 0110-giac-2.js |
| buildMatrixGrid | 6044 | 34 | editTarget | 0110-giac-2.js |
| cellPos | 6079 | 7 | — | 0110-giac-2.js |
| showCellPos | 6086 | 5 | — | 0110-giac-2.js |
| matrixExpr | 6091 | 26 | — | 0110-giac-2.js |
| equationsLayout | 6119 | 10 | — | 0110-giac-2.js |
| saveEqCells | 6129 | 1 | — | 0110-giac-2.js |
| buildEquations | 6130 | 34 | editTarget | 0110-giac-2.js |
| eqHint | 6164 | 2 | — | 0110-giac-2.js |
| removeEquation | 6166 | 10 | — | 0110-giac-2.js |
| eqVarNames | 6177 | 6 | — | 0110-giac-2.js |
| eqSide | 6184 | 5 | — | 0110-giac-2.js |
| solveExpr | 6189 | 13 | — | 0110-giac-2.js |
| matrixProblem | 6203 | 4 | — | 0110-giac-2.js |
| closeForm | 6207 | 11 | editTarget | 0110-giac-2.js |
| formNext | 6219 | 4 | — | 0110-giac-2.js |
| focusBox | 6226 | 8 | editTarget | 0110-giac-2.js |
| formMove | 6235 | 11 | — | 0110-giac-2.js |
| formEnter | 6249 | 17 | — | 0110-giac-2.js |
| formChanged | 6266 | 63 | — | 0110-giac-2.js |
| revealResult | 6333 | 14 | — | 0110-giac-2.js |
| formInsert | 6348 | 17 | — | 0110-giac-2.js |
| formCalculate | 6365 | 16 | editTarget | 0110-giac-2.js |
| formSnapshot | 6390 | 8 | — | 0110-giac-2.js |
| formRestore | 6398 | 8 | — | 0110-giac-2.js |
| formRemember | 6407 | 19 | — | 0110-giac-2.js |
| keepDraft | 6429 | 5 | — | 0110-giac-2.js |
| updateFormBar | 6434 | 5 | — | 0110-giac-2.js |
| formStep | 6440 | 14 | — | 0110-giac-2.js |
| formClear | 6454 | 10 | editTarget | 0110-giac-2.js |
| formMenu | 6465 | 23 | — | 0110-giac-2.js |
| matrixCells | 6489 | 10 | — | 0110-giac-2.js |
| setMatrixCells | 6499 | 12 | editTarget | 0110-giac-2.js |
| matrixEdit | 6512 | 8 | — | 0110-giac-2.js |
| pastedDecimals | 6529 | 11 | — | 0110-giac-2.js |
| pasteValue | 6542 | 6 | — | 0110-giac-2.js |
| ungroupPasted | 6550 | 10 | — | 0110-giac-2.js |
| pastedValues | 6561 | 12 | — | 0110-giac-2.js |
| pasteText | 6575 | 6 | — | 0110-giac-2.js |
| pasteChoice | 6581 | 60 | — | 0110-giac-2.js |
| pastedExpr | 6648 | 9 | — | 0110-giac-2.js |
| pasteToHistory | 6657 | 29 | — | 0110-giac-2.js |
| undoPasteToHistory | 6686 | 27 | — | 0110-giac-2.js |
| parseBlock | 6713 | 17 | — | 0110-giac-2.js |
| formPaste | 6730 | 42 | — | 0110-giac-2.js |
| splitTop | 6774 | 11 | — | 0110-giac-2.js |
| formFromExpr | 6785 | 41 | — | 0110-giac-2.js |
| markFaultyBox | 6828 | 8 | — | 0110-giac-2.js |
| hasX | 6842 | 1 | — | 0110-giac-2.js |
| hasVar | 6843 | 1 | — | 0110-giac-2.js |
| r6 | 6844 | 1 | — | 0110-giac-2.js |
| eqVars | 6845 | 4 | — | 0110-giac-2.js |
| formGraphable | 6849 | 19 | — | 0110-giac-2.js |
| resultNumbers | 6869 | 11 | — | 0110-giac-2.js |
| around | 6880 | 1 | — | 0110-giac-2.js |
| pairText | 6881 | 1 | — | 0110-giac-2.js |
| formGraph | 6882 | 83 | — | 0120-giac-3.js |
| plotMatrixRows | 6966 | 11 | — | 0120-giac-3.js |
| plotSystem | 6978 | 15 | — | 0120-giac-3.js |
| matrixRows | 7004 | 15 | — | 0120-giac-3.js |
| graphRoute | 7019 | 32 | — | 0120-giac-3.js |
| graphOf | 7051 | 23 | — | 0120-giac-3.js |
| graphLabel | 7075 | 2 | — | 0120-giac-3.js |
| plottable | 7082 | 3 | — | 0120-giac-3.js |
| updateNextBox | 7091 | 1 | — | 0120-giac-3.js |
| beforeClose | 7093 | 4 | — | 0120-giac-3.js |
| selectBox | 7099 | 17 | — | 0120-giac-3.js |
| firstPart | 7118 | 5 | — | 0120-giac-3.js |
| referenceParts | 7134 | 5 | — | 0120-giac-3.js |
| referenceText | 7139 | 1 | — | 0120-giac-3.js |
| replaceRefs | 7140 | 1 | — | 0120-giac-3.js |
| lineRefs | 7141 | 1 | — | 0120-giac-3.js |
| expandLineRefs | 7142 | 20 | — | 0120-giac-3.js |
| expandHistRefs | 7164 | 18 | — | 0120-giac-3.js |
| insertText | 7185 | 7 | — | 0120-giac-3.js |
| wrapValue | 7192 | 12 | — | 0120-giac-3.js |
| shownRoundNote | 7206 | 7 | — | 0120-giac-3.js |
| roundHowText | 7214 | 5 | — | 0120-giac-3.js |
| legacyInsertText | 7220 | 20 | — | 0120-giac-3.js |
| approxDecimal | 7245 | 4 | — | 0120-giac-3.js |
| halfUlp | 7250 | 5 | — | 0120-giac-3.js |
| keptValue | 7262 | 7 | — | 0120-giac-3.js |
| applyUnc | 7271 | 10 | — | 0120-giac-3.js |
| settlePM | 7285 | 1 | — | 0120-giac-3.js |
| settleUnc | 7290 | 21 | — | 0120-giac-3.js |
| pmRight | 7329 | 1 | — | 0120-giac-3.js |
| NUM_APPROXED | 7330 | 1 | — | 0120-giac-3.js |
| lossKind | 7331 | 14 | — | 0120-giac-3.js |
| decNoEndZeros | 7346 | 1 | — | 0120-giac-3.js |
| lossFound | 7349 | 17 | — | 0120-giac-3.js |
| settleLoss | 7368 | 31 | — | 0120-giac-3.js |
| lossPreview | 7401 | 6 | — | 0120-giac-3.js |
| decParts | 7409 | 6 | — | 0120-giac-3.js |
| sigDigits | 7416 | 1 | — | 0120-giac-3.js |
| roundSig | 7418 | 12 | — | 0120-giac-3.js |
| decAgree | 7431 | 7 | — | 0120-giac-3.js |
| curPrecision | 7439 | 1 | — | 0120-giac-3.js |
| ansPrecision | 7443 | 1 | — | 0120-giac-3.js |
| ansBack | 7459 | 10 | ansLater | 0120-giac-3.js |
| bigGet | 7478 | 1 | — | 0120-giac-3.js |
| forgetWorked | 7481 | 1 | — | 0120-giac-3.js |
| bigTried | 7482 | 1 | — | 0120-giac-3.js |
| hpGet | 7483 | 1 | — | 0120-giac-3.js |
| selUnc | 7487 | 5 | — | 0120-giac-3.js |
| lineUsable | 7493 | 1 | — | 0120-giac-3.js |
| bigDecimal | 7495 | 3 | — | 0120-giac-3.js |
| shownDecimal | 7499 | 5 | — | 0120-giac-3.js |
| refApprox | 7505 | 10 | — | 0120-giac-3.js |
| refineRefs | 7519 | 30 | — | 0120-giac-3.js |
| lineAgain | 7554 | 1 | — | 0120-giac-3.js |
| bigExact | 7555 | 29 | — | 0120-giac-3.js |
| endsWithValue | 7597 | 11 | — | 0120-giac-3.js |
| startsWithValue | 7609 | 6 | — | 0120-giac-3.js |
| isFunctionName | 7615 | 4 | — | 0120-giac-3.js |
| insertResult | 7620 | 36 | tapRef | 0120-giac-3.js |
| addTapMark | 7658 | 9 | — | 0120-giac-3.js |
| dropTapMark | 7667 | 1 | tapMarks | 0120-giac-3.js |
| pruneTapMarks | 7669 | 6 | tapMarks | 0120-giac-3.js |
| tapMarkOf | 7675 | 1 | — | 0120-giac-3.js |
| paintTapMark | 7676 | 8 | — | 0120-giac-3.js |
| paintTapMarks | 7684 | 1 | — | 0120-giac-3.js |
| renderHistory | 7692 | 39 | histPinned, olderJob, olderLeft | 0120-giac-3.js |
| drawOlderLater | 7731 | 4 | — | 0120-giac-3.js |
| drawOlder | 7735 | 14 | olderLeft | 0120-giac-3.js |
| drawAllOlder | 7750 | 1 | — | 0120-giac-3.js |
| prettyExpr | 7754 | 12 | — | 0120-giac-3.js |
| historyItem | 7767 | 61 | — | 0120-giac-3.js |
| fitResultBox | 7830 | 21 | — | 0120-giac-3.js |
| fitMatrices | 7856 | 16 | — | 0120-giac-3.js |
| oneItems | 7877 | 1 | — | 0120-giac-3.js |
| oneLinesOff | 7878 | 1 | — | 0120-giac-3.js |
| oneLineMay | 7879 | 11 | — | 0120-giac-3.js |
| oneLines | 7890 | 14 | — | 0120-giac-3.js |
| edgeFade | 7906 | 6 | — | 0120-giac-3.js |
| fadeSel | 7916 | 1 | — | 0120-giac-3.js |
| fadesIn | 7917 | 6 | — | 0120-giac-3.js |
| dropStrayClick | 7930 | 9 | — | 0120-giac-3.js |
| bindLongPress | 7939 | 22 | — | 0120-giac-3.js |
| placeNumbers | 7965 | 45 | numQ | 0120-giac-3.js |
| lineFsMax | 8016 | 1 | — | 0120-giac-3.js |
| lineFsApply | 8017 | 8 | — | 0120-giac-3.js |
| lineSizeSheet | 8025 | 34 | sheetResolve | 0120-giac-3.js |
| historyMenu | 8059 | 89 | — | 0120-giac-3.js |
| functionOfX | 8151 | 8 | — | 0120-giac-3.js |
| outerParens | 8160 | 9 | — | 0120-giac-3.js |

### next steps and details (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| nextSteps | 8179 | 57 | — | 0130-next-steps-and-details-1.js |
| moneyOf | 8238 | 7 | — | 0130-next-steps-and-details-1.js |
| toolWith | 8248 | 9 | — | 0130-next-steps-and-details-1.js |
| convertWith | 8258 | 13 | — | 0130-next-steps-and-details-1.js |
| runStep | 8271 | 4 | — | 0130-next-steps-and-details-1.js |
| runStepOnly | 8275 | 11 | — | 0130-next-steps-and-details-1.js |
| keepWithOpts | 8287 | 8 | — | 0130-next-steps-and-details-1.js |
| refreshSteps | 8298 | 3 | — | 0130-next-steps-and-details-1.js |
| refreshStepsNow | 8301 | 13 | — | 0130-next-steps-and-details-1.js |
| vtDec | 8321 | 6 | — | 0130-next-steps-and-details-1.js |
| vtScale | 8327 | 1 | — | 0130-next-steps-and-details-1.js |
| vtText | 8328 | 6 | — | 0130-next-steps-and-details-1.js |
| vtXs | 8335 | 25 | — | 0130-next-steps-and-details-1.js |
| vtValue | 8362 | 20 | — | 0130-next-steps-and-details-1.js |
| openValueTable | 8382 | 101 | — | 0130-next-steps-and-details-1.js |
| detailRows | 8492 | 35 | — | 0130-next-steps-and-details-1.js |
| openWhole | 8534 | 189 | wholeSeq, wvCancel | 0130-next-steps-and-details-1.js |
| openDetails | 8723 | 64 | sheetResolve | 0130-next-steps-and-details-1.js |
| detailGraph | 8788 | 31 | — | 0130-next-steps-and-details-1.js |
| unitRows | 8820 | 20 | — | 0130-next-steps-and-details-1.js |
| rowActions | 8840 | 7 | — | 0130-next-steps-and-details-1.js |
| stepSplit | 9952 | 12 | — | 0140-next-steps-and-details-2.js |
| stepRaw | 9964 | 22 | — | 0140-next-steps-and-details-2.js |
| stepFits | 9987 | 2 | — | 0140-next-steps-and-details-2.js |
| factoredAnswer | 9990 | 1 | — | 0140-next-steps-and-details-2.js |
| stepJob | 9994 | 16 | — | 0140-next-steps-and-details-2.js |
| STEP_OPTS | 10011 | 1 | — | 0140-next-steps-and-details-2.js |
| stepNum | 10012 | 12 | — | 0140-next-steps-and-details-2.js |
| stepValues | 10024 | 9 | — | 0140-next-steps-and-details-2.js |
| stepCheck | 10035 | 60 | — | 0140-next-steps-and-details-2.js |
| stepCheck2 | 10097 | 37 | — | 0140-next-steps-and-details-2.js |
| openSteps | 10136 | 114 | histPinned, sheetResolve, stepSeq | 0140-next-steps-and-details-2.js |
| historyChanged | 10251 | 7 | — | 0140-next-steps-and-details-2.js |

### a line of the history edited in place (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| showFromBand | 10293 | 7 | fromBand | 0150-a-line-of-the.js |
| hideFromBand | 10300 | 1 | fromBand | 0150-a-line-of-the.js |
| editFromBand | 10301 | 8 | — | 0150-a-line-of-the.js |
| ANGLE_NAME | 10314 | 1 | — | 0150-a-line-of-the.js |
| lineOpts | 10315 | 1 | — | 0150-a-line-of-the.js |
| angleNote | 10316 | 6 | — | 0150-a-line-of-the.js |
| startHistEdit | 10322 | 26 | histEdit | 0150-a-line-of-the.js |
| markEditing | 10348 | 1 | — | 0150-a-line-of-the.js |
| syncLiveRow | 10356 | 59 | — | 0150-a-line-of-the.js |
| liveCell | 10422 | 41 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| fromCell | 10464 | 7 | — | 0150-a-line-of-the.js |
| caretX | 10473 | 1 | — | 0150-a-line-of-the.js |
| liveCaret | 10482 | 9 | — | 0150-a-line-of-the.js |
| liveCellOff | 10491 | 7 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| cellSpot | 10501 | 14 | — | 0150-a-line-of-the.js |
| revealCaret | 10515 | 16 | histPinned | 0150-a-line-of-the.js |
| queueLive | 10531 | 1 | liveQ | 0150-a-line-of-the.js |
| endHistEdit | 10536 | 11 | histEdit | 0150-a-line-of-the.js |
| defName | 10548 | 1 | — | 0150-a-line-of-the.js |
| escRe | 10549 | 1 | — | 0150-a-line-of-the.js |
| quoted | 10550 | 1 | — | 0150-a-line-of-the.js |
| usesName | 10551 | 1 | — | 0150-a-line-of-the.js |
| ansUses | 10552 | 1 | — | 0150-a-line-of-the.js |
| refsAt | 10556 | 1 | — | 0150-a-line-of-the.js |
| ansGone | 10559 | 10 | — | 0150-a-line-of-the.js |
| ansIdx | 10570 | 1 | — | 0150-a-line-of-the.js |
| withAns | 10571 | 11 | — | 0150-a-line-of-the.js |
| editRefs | 10586 | 8 | — | 0150-a-line-of-the.js |
| snapEntry | 10600 | 1 | — | 0150-a-line-of-the.js |
| putEntry | 10601 | 1 | — | 0150-a-line-of-the.js |
| recalcLine | 10603 | 30 | — | 0150-a-line-of-the.js |
| hasHistoryRoom | 10638 | 14 | — | 0150-a-line-of-the.js |
| editDependents | 10654 | 15 | — | 0150-a-line-of-the.js |
| isAnsNow | 10672 | 1 | — | 0150-a-line-of-the.js |
| engineAsHistory | 10673 | 11 | — | 0150-a-line-of-the.js |
| redrawEntries | 10684 | 9 | — | 0150-a-line-of-the.js |
| revealHistLine | 10697 | 33 | histPinned, histReveal | 0150-a-line-of-the.js |
| flashLines | 10731 | 11 | — | 0150-a-line-of-the.js |
| applyHistEdit | 10744 | 139 | histEdit | 0150-a-line-of-the.js |
| tapButton | 10884 | 6 | — | 0150-a-line-of-the.js |
| sheet | 10893 | 17 | sheetResolve | 0150-a-line-of-the.js |
| closeSheet | 10910 | 9 | sheetResolve | 0150-a-line-of-the.js |
| confirmSheet | 10919 | 3 | — | 0150-a-line-of-the.js |
| MOVED | 10940 | 6 | — | 0150-a-line-of-the.js |
| buildDrawer | 10946 | 21 | — | 0150-a-line-of-the.js |
| openDrawer | 10967 | 6 | — | 0150-a-line-of-the.js |
| closeDrawer | 10973 | 8 | — | 0150-a-line-of-the.js |
| historyActions | 10983 | 12 | — | 0150-a-line-of-the.js |
| menuAction | 10998 | 24 | — | 0150-a-line-of-the.js |
| emptyHistoryToast | 11030 | 5 | — | 0150-a-line-of-the.js |
| clearAllHistory | 11035 | 38 | clearUndo, histNo | 0150-a-line-of-the.js |
| remapRefsOutside | 11074 | 15 | undoText | 0150-a-line-of-the.js |
| panel | 11093 | 38 | — | 0150-a-line-of-the.js |
| pinAnswer | 11137 | 64 | — | 0150-a-line-of-the.js |
| fitTitle | 11204 | 7 | — | 0150-a-line-of-the.js |
| closePanel | 11212 | 12 | — | 0150-a-line-of-the.js |

### examples

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| takeNextOpts | 11232 | 1 | nextOpts | 0160-examples.js |
| STARTERS | 11237 | 14 | — | 0160-examples.js |
| runStarter | 11251 | 6 | nextOpts | 0160-examples.js |
| useExample | 11399 | 5 | — | 0160-examples.js |
| openExamples | 11404 | 31 | — | 0160-examples.js |

### catalogs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| loadCatalog | 11438 | 29 | — | 0170-catalogs.js |
| addRegionCurrency | 11473 | 7 | — | 0170-catalogs.js |
| catName | 11517 | 1 | — | 0170-catalogs.js |
| openCatalog | 11636 | 73 | — | 0170-catalogs.js |
| catalogRow | 11709 | 31 | — | 0170-catalogs.js |
| functionTemplate | 11742 | 11 | — | 0170-catalogs.js |
| useItem | 11753 | 5 | — | 0170-catalogs.js |
| unitText | 11795 | 5 | — | 0170-catalogs.js |
| loadSugData | 11800 | 7 | sugLoading | 0170-catalogs.js |
| buildSugData | 11807 | 26 | sugData | 0170-catalogs.js |
| sugContext | 11835 | 16 | — | 0170-catalogs.js |
| lookupUnit | 11851 | 15 | — | 0170-catalogs.js |
| unitsIn | 11868 | 14 | — | 0170-catalogs.js |
| unitNote | 11882 | 1 | — | 0170-catalogs.js |
| conversionChips | 11884 | 13 | — | 0170-catalogs.js |
| nameChips | 11899 | 40 | — | 0170-catalogs.js |
| unitCategory | 11940 | 4 | — | 0170-catalogs.js |
| showSuggest | 11944 | 11 | — | 0170-catalogs.js |
| applySuggest | 11956 | 16 | — | 0170-catalogs.js |
| ARG_WORDS | 11977 | 40 | — | 0170-catalogs.js |
| ARG_FUNCS | 12017 | 62 | — | 0170-catalogs.js |
| argContext | 12084 | 18 | — | 0170-catalogs.js |
| updateArgHint | 12102 | 31 | ahHidden, ahOpen | 0170-catalogs.js |
| updateSuggest | 12137 | 12 | sugSeq | 0170-catalogs.js |

### plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| kindName | 12165 | 1 | — | 0180-plot.js |
| topParts | 12167 | 12 | — | 0180-plot.js |
| topEquals | 12180 | 9 | — | 0180-plot.js |
| lineItems | 12192 | 28 | — | 0180-plot.js |
| equal2dKey | 12224 | 1 | — | 0180-plot.js |
| equal2dFor | 12225 | 9 | — | 0180-plot.js |
| plotItems | 12234 | 7 | — | 0180-plot.js |
| itemDefines | 12244 | 1 | — | 0180-plot.js |
| boxKind | 12257 | 1 | — | 0180-plot.js |
| tRange | 12259 | 1 | — | 0180-plot.js |
| sampleCurve | 12261 | 27 | — | 0180-plot.js |
| marchCells | 12290 | 48 | — | 0180-plot.js |
| gridAxis | 12338 | 1 | — | 0180-plot.js |
| computeImplicit | 12340 | 45 | — | 0180-plot.js |
| implicitWindow | 12386 | 8 | — | 0180-plot.js |
| shownExpr | 12397 | 1 | — | 0180-plot.js |
| setItems | 12398 | 28 | — | 0180-plot.js |

### sliders (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| slIsLetter | 12438 | 1 | — | 0190-sliders.js |
| sliderLetters | 12440 | 13 | — | 0190-sliders.js |
| withSliders | 12454 | 4 | — | 0190-sliders.js |
| sliderOf | 12461 | 9 | — | 0190-sliders.js |
| sliderSet | 12470 | 5 | — | 0190-sliders.js |
| sliderNum | 12476 | 5 | — | 0190-sliders.js |
| sliderValues | 12481 | 5 | — | 0190-sliders.js |
| sliderShown | 12486 | 1 | — | 0190-sliders.js |
| sliderBox | 12489 | 125 | sheetResolve | 0190-sliders.js |
| sliderRedraw2d | 12615 | 22 | — | 0190-sliders.js |
| sliderGif | 12639 | 39 | — | 0190-sliders.js |
| frameWithBand | 12679 | 12 | — | 0190-sliders.js |
| closedCurve | 12693 | 6 | — | 0190-sliders.js |
| selfCrossings | 12705 | 35 | — | 0190-sliders.js |
| crossesItself | 12740 | 38 | — | 0190-sliders.js |
| overlapShare | 12781 | 36 | — | 0190-sliders.js |
| curvesBoxOf | 12817 | 1 | — | 0190-sliders.js |
| curveValue | 12818 | 14 | — | 0190-sliders.js |
| curveToolsChanged | 12832 | 23 | — | 0190-sliders.js |
| computeCurves | 12855 | 9 | — | 0190-sliders.js |
| curvesBox | 12865 | 8 | — | 0190-sliders.js |
| drawCurves | 12873 | 19 | — | 0190-sliders.js |
| nearestCurvePoint | 12893 | 10 | — | 0190-sliders.js |
| openPlot | 12903 | 189 | — | 0190-sliders.js |
| openPlotWith | 13100 | 30 | — | 0190-sliders.js |
| askEngine | 13136 | 4 | — | 0190-sliders.js |
| numValue | 13144 | 4 | — | 0190-sliders.js |
| exactText | 13149 | 4 | — | 0190-sliders.js |
| applyPending | 13154 | 35 | — | 0190-sliders.js |
| compute | 13189 | 90 | — | 0190-sliders.js |
| autoView | 13279 | 50 | — | 0190-sliders.js |
| ctlRoom | 13330 | 4 | — | 0190-sliders.js |
| withoutRoom | 13335 | 5 | — | 0190-sliders.js |
| gifRoom | 13341 | 5 | — | 0190-sliders.js |
| niceStep | 13346 | 6 | — | 0190-sliders.js |
| engineNum | 13353 | 3 | — | 0190-sliders.js |
| fmt | 13357 | 7 | — | 0190-sliders.js |
| gridValues | 13366 | 8 | — | 0190-sliders.js |
| viewOk | 13375 | 4 | — | 0190-sliders.js |
| draw | 13379 | 108 | — | 0190-sliders.js |
| drawAreaEdges | 13490 | 27 | — | 0190-sliders.js |
| shortValue | 13519 | 10 | — | 0190-sliders.js |
| zoom | 13529 | 11 | — | 0190-sliders.js |
| setupPlotGestures | 13560 | 134 | — | 0190-sliders.js |
| showPoint | 13694 | 22 | — | 0190-sliders.js |

### calculus in the 2D graph

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildCalc2d | 13720 | 45 | — | 0200-calculus-in-the-2d.js |
| measRound | 13769 | 1 | — | 0200-calculus-in-the-2d.js |
| measShow | 13770 | 4 | — | 0200-calculus-in-the-2d.js |
| measAnswer | 13775 | 13 | — | 0200-calculus-in-the-2d.js |
| measBegin | 13791 | 4 | — | 0200-calculus-in-the-2d.js |
| measSeen | 13795 | 1 | — | 0200-calculus-in-the-2d.js |
| buildMeasure2d | 13796 | 14 | — | 0200-calculus-in-the-2d.js |
| measTap | 13811 | 26 | — | 0200-calculus-in-the-2d.js |
| calcFunctionsChanged | 13837 | 6 | — | 0200-calculus-in-the-2d.js |
| drawTangent | 13844 | 14 | — | 0200-calculus-in-the-2d.js |
| markFeatures | 13859 | 31 | — | 0200-calculus-in-the-2d.js |

### integrals for lengths, areas, volumes and surfaces (exact or numeric)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| iOpts | 13900 | 1 | — | 0210-integrals-for-lengths-areas.js |
| sampleOpts | 13904 | 1 | — | 0210-integrals-for-lengths-areas.js |
| fullTurn | 13905 | 1 | — | 0210-integrals-for-lengths-areas.js |
| subXY | 13907 | 6 | — | 0210-integrals-for-lengths-areas.js |
| absBars | 13916 | 10 | — | 0210-integrals-for-lengths-areas.js |
| recipSqrt | 13927 | 10 | — | 0210-integrals-for-lengths-areas.js |
| symText | 13938 | 6 | — | 0210-integrals-for-lengths-areas.js |
| exactIntegral | 13949 | 22 | — | 0210-integrals-for-lengths-areas.js |
| sumVector | 13973 | 8 | — | 0210-integrals-for-lengths-areas.js |
| tsIntegral | 13986 | 19 | — | 0210-integrals-for-lengths-areas.js |
| tsResult | 14007 | 7 | — | 0210-integrals-for-lengths-areas.js |
| trustedDigits | 14014 | 1 | — | 0210-integrals-for-lengths-areas.js |
| gkParts | 14021 | 13 | — | 0210-integrals-for-lengths-areas.js |
| tsAnnulus | 14040 | 18 | — | 0210-integrals-for-lengths-areas.js |
| tsDisk | 14058 | 1 | — | 0210-integrals-for-lengths-areas.js |
| roundIntegrand | 14060 | 11 | — | 0210-integrals-for-lengths-areas.js |
| simpsonRect | 14073 | 27 | — | 0210-integrals-for-lengths-areas.js |
| fmtV | 14100 | 1 | — | 0210-integrals-for-lengths-areas.js |
| bestValue | 14102 | 4 | — | 0210-integrals-for-lengths-areas.js |
| sumValues | 14107 | 13 | — | 0210-integrals-for-lengths-areas.js |
| shownValue | 14120 | 1 | — | 0210-integrals-for-lengths-areas.js |
| valueShown | 14128 | 1 | — | 0210-integrals-for-lengths-areas.js |
| exactForm | 14130 | 6 | — | 0210-integrals-for-lengths-areas.js |

### only where the functions have real values (1.9.3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| simpleIn | 14149 | 22 | — | 0220-only-where-the-functions.js |
| realSamples | 14172 | 5 | — | 0220-only-where-the-functions.js |
| nonRealAt | 14178 | 5 | — | 0220-only-where-the-functions.js |
| realEdge | 14185 | 16 | — | 0220-only-where-the-functions.js |
| realIntervals | 14204 | 25 | — | 0220-only-where-the-functions.js |
| intersectParts | 14230 | 8 | — | 0220-only-where-the-functions.js |
| realParts | 14242 | 12 | — | 0220-only-where-the-functions.js |
| rangeNums | 14255 | 6 | — | 0220-only-where-the-functions.js |
| partsText | 14262 | 1 | — | 0220-only-where-the-functions.js |
| realNote | 14263 | 2 | — | 0220-only-where-the-functions.js |
| noRealText | 14265 | 1 | — | 0220-only-where-the-functions.js |
| infiniteText | 14266 | 1 | — | 0220-only-where-the-functions.js |
| symInfo | 14272 | 14 | — | 0220-only-where-the-functions.js |
| curveLength | 14289 | 24 | — | 0220-only-where-the-functions.js |
| computeLength | 14316 | 62 | — | 0220-only-where-the-functions.js |

### area (2D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildArea2d | 14384 | 56 | — | 0230-area.js |
| syncAreaBox | 14441 | 8 | — | 0230-area.js |
| setAreaOpen | 14451 | 11 | — | 0230-area.js |
| revToggled | 14464 | 11 | — | 0230-area.js |
| revFailed | 14483 | 6 | — | 0230-area.js |
| revLit | 14489 | 1 | — | 0230-area.js |
| revTo3d | 14490 | 25 | — | 0230-area.js |
| revHint | 14517 | 5 | — | 0230-area.js |
| revReady | 14524 | 7 | — | 0230-area.js |
| buildShapes | 14535 | 27 | — | 0230-area.js |
| buildShapes2d | 14562 | 1 | — | 0230-area.js |
| drawShape2d | 14565 | 10 | — | 0230-area.js |
| areaFunctionsChanged | 14576 | 19 | — | 0230-area.js |
| areaG | 14595 | 1 | — | 0230-area.js |
| areaTyped | 14599 | 1 | — | 0230-area.js |
| areaPairChanged | 14600 | 64 | — | 0230-area.js |
| areaEdgeMoved | 14667 | 16 | — | 0230-area.js |
| findCrossings | 14685 | 32 | — | 0230-area.js |
| niceNumber | 14719 | 14 | — | 0230-area.js |
| short | 14733 | 1 | — | 0230-area.js |
| numberPart | 14735 | 4 | — | 0230-area.js |
| splitRoots | 14740 | 8 | — | 0230-area.js |
| computeArea | 14751 | 10 | — | 0230-area.js |
| areaKey | 14762 | 4 | — | 0230-area.js |
| showAreaMode | 14766 | 7 | — | 0230-area.js |
| setAreaMode | 14773 | 11 | — | 0230-area.js |
| revealArea | 14785 | 9 | — | 0230-area.js |
| computeAreaOnly | 14795 | 72 | — | 0230-area.js |
| numberPartVec | 14867 | 1 | — | 0230-area.js |
| seriesY | 14870 | 11 | — | 0230-area.js |
| drawArea | 14881 | 88 | — | 0230-area.js |
| fmtK | 14970 | 5 | — | 0230-area.js |
| revState | 14976 | 4 | — | 0230-area.js |
| revUndoable | 14980 | 12 | — | 0230-area.js |
| revRestore | 14992 | 7 | — | 0230-area.js |
| revOpen | 15000 | 1 | — | 0230-area.js |

### solids of revolution (2D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| revParen | 15019 | 1 | — | 0240-solids-of-revolution.js |
| revMinus | 15020 | 1 | — | 0240-solids-of-revolution.js |
| revPretty | 15022 | 1 | — | 0240-solids-of-revolution.js |
| revArc | 15026 | 9 | — | 0240-solids-of-revolution.js |
| revAt | 15036 | 1 | — | 0240-solids-of-revolution.js |
| revSolve | 15039 | 9 | — | 0240-solids-of-revolution.js |
| revCuts | 15052 | 33 | — | 0240-solids-of-revolution.js |
| revSamplesOf | 15086 | 6 | — | 0240-solids-of-revolution.js |
| revPieces | 15093 | 5 | — | 0240-solids-of-revolution.js |
| revIntegral | 15101 | 19 | — | 0240-solids-of-revolution.js |
| revConst | 15121 | 5 | — | 0240-solids-of-revolution.js |
| revSolid | 15131 | 3 | — | 0240-solids-of-revolution.js |
| revWashers | 15135 | 54 | — | 0240-solids-of-revolution.js |
| pieceCuts | 15190 | 1 | — | 0240-solids-of-revolution.js |
| revShells | 15192 | 137 | — | 0240-solids-of-revolution.js |
| revSymmetric | 15330 | 13 | — | 0240-solids-of-revolution.js |
| computeSections | 15357 | 77 | — | 0240-solids-of-revolution.js |
| buildRevolution | 15437 | 139 | — | 0240-solids-of-revolution.js |
| revPappus | 15579 | 30 | — | 0240-solids-of-revolution.js |
| revRow | 15611 | 11 | — | 0240-solids-of-revolution.js |
| revShow | 15624 | 4 | — | 0240-solids-of-revolution.js |
| revCurves | 15640 | 1 | — | 0240-solids-of-revolution.js |
| canTurn | 15641 | 1 | — | 0240-solids-of-revolution.js |
| noFnReason | 15643 | 11 | — | 0240-solids-of-revolution.js |
| syncCurveMode | 15655 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidExprs | 15668 | 6 | — | 0240-solids-of-revolution.js |
| radValue | 15675 | 4 | — | 0240-solids-of-revolution.js |
| radText | 15679 | 5 | — | 0240-solids-of-revolution.js |
| curveSolidShape | 15690 | 204 | — | 0240-solids-of-revolution.js |
| curveEnd | 15896 | 16 | — | 0240-solids-of-revolution.js |
| computeCurveSolid | 15913 | 163 | iRad | 0240-solids-of-revolution.js |
| curveSurfRows | 16079 | 18 | — | 0240-solids-of-revolution.js |
| noSurfText | 16097 | 1 | — | 0240-solids-of-revolution.js |
| halfAngleSpeed | 16100 | 22 | — | 0240-solids-of-revolution.js |
| halfAnglePieces | 16124 | 18 | — | 0240-solids-of-revolution.js |
| curveSpeed | 16144 | 5 | — | 0240-solids-of-revolution.js |
| drawCurveSolid | 16151 | 23 | — | 0240-solids-of-revolution.js |
| curveSolid3d | 16176 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidModel | 16189 | 64 | — | 0240-solids-of-revolution.js |
| computeRevolution | 16255 | 112 | — | 0240-solids-of-revolution.js |
| drawRevAxis | 16369 | 28 | — | 0240-solids-of-revolution.js |

### partial derivatives (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| partialOf | 16404 | 13 | — | 0250-partial-derivatives.js |
| buildPartial3d | 16417 | 29 | — | 0250-partial-derivatives.js |
| partialSurfacesChanged | 16446 | 8 | — | 0250-partial-derivatives.js |

### volume (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SHAPES3D | 16468 | 1 | — | 0260-volume.js |
| shapeTo3d | 16470 | 7 | — | 0260-volume.js |
| buildVolume3d | 16477 | 141 | — | 0260-volume.js |
| volumeAuto | 16620 | 10 | — | 0260-volume.js |
| volumeAndSurface | 16632 | 6 | — | 0260-volume.js |
| drawSphere | 16640 | 25 | — | 0260-volume.js |
| clearVolume | 16666 | 8 | — | 0260-volume.js |
| setVolumeShade | 16676 | 14 | — | 0260-volume.js |
| solidNow | 16698 | 7 | — | 0260-volume.js |
| showSolidValues | 16705 | 17 | — | 0260-volume.js |
| solidRefresh | 16723 | 4 | — | 0260-volume.js |
| closeVolumeBox | 16728 | 6 | — | 0260-volume.js |
| volumeSurfacesChanged | 16735 | 30 | — | 0260-volume.js |
| volumeSetup | 16766 | 10 | — | 0260-volume.js |
| realRegion | 16786 | 9 | — | 0260-volume.js |
| findRealRegion | 16795 | 58 | — | 0260-volume.js |
| signChanges | 16854 | 9 | — | 0260-volume.js |
| polar | 16863 | 1 | — | 0260-volume.js |
| regionExpr | 16866 | 6 | — | 0260-volume.js |
| regionNumeric | 16874 | 10 | — | 0260-volume.js |
| regionDigits | 16885 | 1 | — | 0260-volume.js |
| regionExact | 16891 | 1 | — | 0260-volume.js |
| regionIntegral | 16894 | 9 | — | 0260-volume.js |
| aboutValue | 16904 | 1 | — | 0260-volume.js |
| computeVolume | 16907 | 32 | — | 0260-volume.js |
| encOffer | 16942 | 9 | — | 0260-volume.js |
| computeSurface | 16953 | 64 | — | 0260-volume.js |
| encD | 17040 | 1 | — | 0260-volume.js |
| encGrid | 17042 | 5 | — | 0260-volume.js |
| encParts | 17048 | 22 | — | 0260-volume.js |
| encEdge | 17072 | 14 | — | 0260-volume.js |
| nearSimples | 17087 | 12 | — | 0260-volume.js |
| nearSimple | 17099 | 1 | — | 0260-volume.js |
| shiftSq | 17101 | 1 | — | 0260-volume.js |
| encValues | 17103 | 1 | — | 0260-volume.js |
| encRound | 17105 | 39 | — | 0260-volume.js |
| encRect | 17146 | 33 | — | 0260-volume.js |
| encSum | 17181 | 28 | — | 0260-volume.js |
| encNumeric | 17211 | 6 | — | 0260-volume.js |
| encText | 17218 | 12 | — | 0260-volume.js |
| encExpr | 17232 | 13 | — | 0260-volume.js |
| encIntegral | 17247 | 20 | — | 0260-volume.js |
| encRegion | 17270 | 34 | — | 0260-volume.js |
| computeEnclosed | 17305 | 73 | — | 0260-volume.js |

### regions given by formulas (3D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| AND_WORD | 17395 | 1 | — | 0270-regions-given-by-formulas.js |
| CUS_DEF | 17396 | 2 | — | 0270-regions-given-by-formulas.js |
| parseIneqs | 17410 | 16 | — | 0270-regions-given-by-formulas.js |
| cusP | 17427 | 1 | — | 0270-regions-given-by-formulas.js |
| customRegion | 17429 | 97 | — | 0270-regions-given-by-formulas.js |
| ineqPieces | 17528 | 69 | — | 0270-regions-given-by-formulas.js |
| tsGrid | 17600 | 17 | — | 0270-regions-given-by-formulas.js |
| TS_T | 17617 | 1 | — | 0270-regions-given-by-formulas.js |
| TS_W | 17617 | 1 | — | 0270-regions-given-by-formulas.js |
| pieceExpr | 17619 | 7 | — | 0270-regions-given-by-formulas.js |
| pieceGrid | 17626 | 14 | — | 0270-regions-given-by-formulas.js |
| pieceText | 17641 | 7 | — | 0270-regions-given-by-formulas.js |
| cusBest | 17649 | 4 | — | 0270-regions-given-by-formulas.js |
| cusIntegral | 17655 | 32 | — | 0270-regions-given-by-formulas.js |
| cusGridIntegral | 17689 | 9 | — | 0270-regions-given-by-formulas.js |
| cusShade | 17699 | 10 | — | 0270-regions-given-by-formulas.js |
| computeCustom | 17710 | 80 | — | 0270-regions-given-by-formulas.js |
| encFits | 17794 | 1 | — | 0270-regions-given-by-formulas.js |
| plotExprs | 17800 | 17 | — | 0270-regions-given-by-formulas.js |
| plotNote | 17818 | 12 | — | 0270-regions-given-by-formulas.js |

### samples for the graphs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| sampleExprs | 17891 | 1 | — | 0280-samples-for-the-graphs.js |
| thumbContext | 17893 | 8 | — | 0280-samples-for-the-graphs.js |
| thumbCurve | 17902 | 25 | — | 0280-samples-for-the-graphs.js |
| thumb2d | 17927 | 29 | — | 0280-samples-for-the-graphs.js |
| thumb3d | 17958 | 65 | — | 0280-samples-for-the-graphs.js |
| buildSamples | 18024 | 17 | — | 0280-samples-for-the-graphs.js |
| seeGraphFrom | 18044 | 13 | — | 0280-samples-for-the-graphs.js |
| drawSample2d | 18057 | 4 | — | 0280-samples-for-the-graphs.js |
| lnum | 18068 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonDot | 18069 | 6 | — | 0280-samples-for-the-graphs.js |
| fact | 18075 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonKey | 18125 | 1 | — | 0280-samples-for-the-graphs.js |
| drawLesson2d | 18126 | 5 | — | 0280-samples-for-the-graphs.js |
| lessonUpdate | 18132 | 23 | — | 0280-samples-for-the-graphs.js |
| lessonKeep | 18156 | 9 | — | 0280-samples-for-the-graphs.js |
| drawSample3d | 18165 | 18 | — | 0280-samples-for-the-graphs.js |

### 3D plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| VIEWS3D | 18196 | 6 | — | 0290-3d-plot-1.js |
| resetView3d | 18203 | 1 | — | 0290-3d-plot-1.js |
| endTurn3d | 18206 | 6 | — | 0290-3d-plot-1.js |
| setView3d | 18213 | 17 | — | 0290-3d-plot-1.js |
| closeViewMenu3d | 18231 | 4 | — | 0290-3d-plot-1.js |
| toggleViewMenu3d | 18235 | 13 | — | 0290-3d-plot-1.js |
| keptLines | 18258 | 6 | — | 0290-3d-plot-1.js |
| viridis | 18265 | 5 | — | 0290-3d-plot-1.js |
| hexRgb | 18270 | 1 | — | 0290-3d-plot-1.js |
| build3d | 18271 | 176 | — | 0290-3d-plot-1.js |
| zRange3d | 18448 | 11 | — | 0290-3d-plot-1.js |
| openPlot3dWith | 18461 | 49 | — | 0290-3d-plot-1.js |
| endRev3d | 18511 | 6 | — | 0290-3d-plot-1.js |
| showBack3d | 18519 | 9 | — | 0290-3d-plot-1.js |
| openSolid3d | 18535 | 32 | — | 0290-3d-plot-1.js |
| showModel3d | 18569 | 16 | — | 0290-3d-plot-1.js |
| realHost | 18587 | 1 | — | 0290-3d-plot-1.js |
| syncRealRow | 18588 | 5 | — | 0290-3d-plot-1.js |
| loadReal | 18595 | 4 | — | 0290-3d-plot-1.js |
| realMesh | 18601 | 11 | — | 0290-3d-plot-1.js |
| realTexts | 18613 | 5 | — | 0290-3d-plot-1.js |
| openReal | 18618 | 11 | — | 0290-3d-plot-1.js |
| realArrived | 18633 | 18 | realLast | 0290-3d-plot-1.js |
| syncSecRow | 18652 | 16 | — | 0290-3d-plot-1.js |
| syncSeeRow | 18673 | 47 | — | 0290-3d-plot-1.js |
| seeSomething | 18723 | 10 | — | 0290-3d-plot-1.js |
| labText | 18734 | 1 | — | 0290-3d-plot-1.js |
| levelStep | 18737 | 1 | — | 0290-3d-plot-1.js |
| syncLevelRow | 18738 | 9 | — | 0290-3d-plot-1.js |
| setLevel3d | 18749 | 13 | — | 0290-3d-plot-1.js |
| modelValuesChanged | 18764 | 4 | — | 0290-3d-plot-1.js |
| startFill | 18769 | 17 | — | 0290-3d-plot-1.js |
| endModel3d | 18788 | 13 | — | 0290-3d-plot-1.js |
| nearLevel3d | 18803 | 16 | — | 0290-3d-plot-1.js |
| DIG_KINDS | 18832 | 1 | — | 0290-3d-plot-1.js |
| DIG_DEF | 18834 | 1 | — | 0290-3d-plot-1.js |
| digEngineMax | 18836 | 1 | — | 0290-3d-plot-1.js |
| digits | 18838 | 9 | — | 0290-3d-plot-1.js |
| digitsGroupChanged | 18848 | 1 | — | 0290-3d-plot-1.js |
| digSpecPic | 18852 | 5 | — | 0290-3d-plot-1.js |
| digRound | 18859 | 29 | — | 0290-3d-plot-1.js |
| digText | 18889 | 8 | — | 0290-3d-plot-1.js |
| digPic | 18898 | 1 | — | 0290-3d-plot-1.js |
| geoKind | 18900 | 1 | — | 0290-3d-plot-1.js |
| csvNum | 18902 | 1 | — | 0290-3d-plot-1.js |
| digitsChanged | 18906 | 8 | — | 0290-3d-plot-1.js |
| digitsGroupRows | 18918 | 79 | — | 0290-3d-plot-1.js |
| points3dData | 18998 | 7 | — | 0290-3d-plot-1.js |
| sliderRedraw3d | 19007 | 15 | — | 0290-3d-plot-1.js |
| frame3d | 19023 | 7 | — | 0290-3d-plot-1.js |
| compute3d | 19030 | 164 | — | 0290-3d-plot-1.js |
| legend3d | 19197 | 22 | — | 0290-3d-plot-1.js |
| joinedSolid | 19224 | 25 | — | 0290-3d-plot-1.js |
| mirroredPairs | 19253 | 18 | — | 0290-3d-plot-1.js |
| meetMirrored | 19274 | 11 | — | 0290-3d-plot-1.js |
| withPairs | 19286 | 10 | — | 0290-3d-plot-1.js |
| solidColors | 19299 | 5 | — | 0290-3d-plot-1.js |
| refineClips | 19312 | 56 | — | 0290-3d-plot-1.js |
| batchOf | 19372 | 1 | — | 0290-3d-plot-1.js |
| rimJobs | 19375 | 12 | — | 0290-3d-plot-1.js |
| specRims | 19404 | 73 | — | 0290-3d-plot-1.js |
| guessRims | 19482 | 25 | — | 0290-3d-plot-1.js |
| refineRims | 19513 | 35 | — | 0290-3d-plot-1.js |
| refineMirrored | 19555 | 38 | — | 0290-3d-plot-1.js |
| keepEqual3d | 19601 | 4 | — | 0290-3d-plot-1.js |
| keepRims3d | 19608 | 6 | — | 0290-3d-plot-1.js |
| rimsKept | 19614 | 9 | — | 0290-3d-plot-1.js |
| setEqual3d | 19623 | 5 | — | 0290-3d-plot-1.js |
| equal3dNow | 19628 | 6 | — | 0290-3d-plot-1.js |
| clearMark3d | 19634 | 1 | — | 0290-3d-plot-1.js |
| zoom3d | 19635 | 1 | — | 0290-3d-plot-1.js |
| requestDraw3d | 19636 | 1 | — | 0290-3d-plot-1.js |
| cssRgb | 19640 | 1 | — | 0290-3d-plot-1.js |
| mixRgb | 19641 | 1 | — | 0290-3d-plot-1.js |
| hslRgb | 19642 | 4 | — | 0290-3d-plot-1.js |
| volumeColor | 19650 | 31 | — | 0300-3d-plot-2.js |
| triBuf | 19702 | 12 | — | 0300-3d-plot-2.js |
| lampMap | 19726 | 50 | — | 0300-3d-plot-2.js |
| lampLit | 19783 | 28 | — | 0300-3d-plot-2.js |
| boxBlur | 19813 | 16 | — | 0300-3d-plot-2.js |
| floorShadow | 19844 | 23 | — | 0300-3d-plot-2.js |
| lampInBox | 19868 | 4 | — | 0300-3d-plot-2.js |
| floorLayer | 19875 | 54 | — | 0300-3d-plot-2.js |
| smoothStep | 19930 | 1 | — | 0300-3d-plot-2.js |
| surfacePaint | 19937 | 177 | — | 0300-3d-plot-2.js |
| matLook | 20148 | 9 | — | 0300-3d-plot-2.js |
| gl3dGroups | 20167 | 41 | — | 0300-3d-plot-2.js |
| gl3dWanted | 20210 | 1 | — | 0300-3d-plot-2.js |
| devFlag | 20213 | 1 | — | 0300-3d-plot-2.js |
| gl3dReady | 20214 | 1 | — | 0300-3d-plot-2.js |
| gl3dHide | 20216 | 1 | — | 0300-3d-plot-2.js |
| techBadgeText | 20220 | 6 | — | 0300-3d-plot-2.js |
| techBadge3d | 20226 | 14 | — | 0300-3d-plot-2.js |
| gl3dInit | 20341 | 47 | — | 0300-3d-plot-2.js |
| gl3dPeelTargets | 20389 | 11 | — | 0300-3d-plot-2.js |
| gl3dPaint | 20409 | 133 | — | 0300-3d-plot-2.js |
| parabolaSlope | 20544 | 9 | — | 0300-3d-plot-2.js |
| gridNormals | 20557 | 41 | — | 0300-3d-plot-2.js |
| rimModel | 20614 | 101 | — | 0300-3d-plot-2.js |
| liquidMesh | 20735 | 161 | — | 0300-3d-plot-2.js |
| rasterTri | 20900 | 34 | — | 0300-3d-plot-2.js |
| liquidPaint | 20943 | 195 | EXPT | 0310-3d-plot-3.js |
| startGrow | 21143 | 21 | — | 0310-3d-plot-3.js |
| showAngle3d | 21164 | 1 | — | 0310-3d-plot-3.js |
| setAngle3d | 21166 | 8 | — | 0310-3d-plot-3.js |
| shadowCrossFade | 21177 | 13 | — | 0310-3d-plot-3.js |
| turnShadow | 21196 | 16 | — | 0310-3d-plot-3.js |
| newMesh | 21227 | 1 | — | 0310-3d-plot-3.js |
| pp | 21229 | 1 | — | 0310-3d-plot-3.js |
| lineSeg | 21232 | 5 | — | 0310-3d-plot-3.js |
| curveSeg | 21239 | 8 | — | 0310-3d-plot-3.js |
| arcSeg | 21249 | 5 | — | 0310-3d-plot-3.js |
| earClip | 21256 | 32 | — | 0310-3d-plot-3.js |
| revolve | 21294 | 39 | — | 0310-3d-plot-3.js |
| profileOutline | 21334 | 7 | — | 0310-3d-plot-3.js |
| scaleMesh | 21342 | 5 | — | 0310-3d-plot-3.js |
| extrude | 21349 | 30 | — | 0310-3d-plot-3.js |
| rgbCss | 21379 | 1 | — | 0310-3d-plot-3.js |
| modelColors | 21381 | 5 | — | 0310-3d-plot-3.js |
| headPts | 21388 | 5 | — | 0310-3d-plot-3.js |
| pfSimplify | 21405 | 14 | — | 0310-3d-plot-3.js |
| profileModel | 21419 | 67 | — | 0310-3d-plot-3.js |
| shapeModel | 21494 | 110 | — | 0310-3d-plot-3.js |
| tankModel | 21609 | 69 | — | 0310-3d-plot-3.js |
| standingLiquid | 21679 | 26 | — | 0310-3d-plot-3.js |
| lyingLiquid | 21708 | 50 | — | 0310-3d-plot-3.js |
| meshToTris | 21761 | 20 | — | 0310-3d-plot-3.js |
| glassPaint | 21786 | 58 | — | 0310-3d-plot-3.js |
| seamPath | 21845 | 9 | — | 0310-3d-plot-3.js |
| modelOverlay | 21857 | 251 | — | 0310-3d-plot-3.js |
| modelData | 22109 | 4 | — | 0310-3d-plot-3.js |
| draw3d | 22113 | 782 | — | 0320-3d-plot-4.js |
| buildMeasure3d | 22896 | 13 | — | 0320-3d-plot-4.js |
| measTap3d | 22909 | 21 | — | 0320-3d-plot-4.js |
| pick3d | 22930 | 25 | — | 0320-3d-plot-4.js |
| setup3dGestures | 22961 | 102 | — | 0320-3d-plot-4.js |

### shapes: area, length, volume

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| HEAD_TYPES | 23181 | 1 | — | 0330-shapes-area-length-volume.js |
| HEAD_MORE | 23182 | 1 | — | 0330-shapes-area-length-volume.js |
| headGeo | 23184 | 8 | — | 0330-shapes-area-length-volume.js |
| glPiece | 23193 | 1 | — | 0330-shapes-area-length-volume.js |
| glSum | 23194 | 1 | — | 0330-shapes-area-length-volume.js |
| circleSeg | 23196 | 1 | — | 0330-shapes-area-length-volume.js |
| headVolume | 23199 | 1 | — | 0330-shapes-area-length-volume.js |
| headStanding | 23200 | 6 | — | 0330-shapes-area-length-volume.js |
| headLying | 23206 | 10 | — | 0330-shapes-area-length-volume.js |
| headTank | 23217 | 1 | — | 0330-shapes-area-length-volume.js |
| headTankV | 23218 | 13 | — | 0330-shapes-area-length-volume.js |
| headTankTop | 23231 | 1 | — | 0330-shapes-area-length-volume.js |
| headSizes | 23264 | 12 | — | 0330-shapes-area-length-volume.js |
| headRow | 23276 | 19 | — | 0330-shapes-area-length-volume.js |
| tankHeadPic | 23296 | 19 | — | 0330-shapes-area-length-volume.js |
| tankPic | 23319 | 22 | — | 0330-shapes-area-length-volume.js |
| gaussLegendre | 23343 | 17 | — | 0330-shapes-area-length-volume.js |
| ellipsoidAreaNum | 23364 | 13 | — | 0330-shapes-area-length-volume.js |
| ellipsoidArea | 23379 | 13 | — | 0330-shapes-area-length-volume.js |
| tankTop | 23399 | 1 | — | 0330-shapes-area-length-volume.js |
| geoValue | 23424 | 7 | — | 0330-shapes-area-length-volume.js |
| geoSizeProblem | 23434 | 22 | — | 0330-shapes-area-length-volume.js |
| geoProblem | 23457 | 26 | — | 0330-shapes-area-length-volume.js |
| openShapes | 23486 | 512 | — | 0330-shapes-area-length-volume.js |

### solid from a profile (1.12.0, D2; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| PF_EX | 24008 | 5 | — | 0340-solid-from-a-profile.js |
| PF_ROWS200 | 24014 | 1 | — | 0340-solid-from-a-profile.js |
| pfPoints | 24016 | 18 | — | 0340-solid-from-a-profile.js |
| pfShape | 24035 | 57 | — | 0340-solid-from-a-profile.js |
| pfExact | 24093 | 2 | — | 0340-solid-from-a-profile.js |
| pfSurfaceExact | 24097 | 5 | — | 0340-solid-from-a-profile.js |
| pfDensityText | 24103 | 7 | — | 0340-solid-from-a-profile.js |
| pfDensity | 24111 | 12 | — | 0340-solid-from-a-profile.js |
| openProfileTool | 24123 | 193 | — | 0340-solid-from-a-profile.js |

### sharing the graphs (1.12.0, D4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| shareApi | 24323 | 1 | — | 0350-sharing-the-graphs.js |
| legendWords | 24326 | 1 | — | 0350-sharing-the-graphs.js |
| shareMark | 24329 | 1 | — | 0350-sharing-the-graphs.js |
| shareFull | 24330 | 1 | — | 0350-sharing-the-graphs.js |
| graphPng | 24331 | 25 | — | 0350-sharing-the-graphs.js |
| drawMark | 24357 | 5 | — | 0350-sharing-the-graphs.js |
| wrapText | 24364 | 12 | — | 0350-sharing-the-graphs.js |
| cardCanvas | 24376 | 8 | — | 0350-sharing-the-graphs.js |
| answerPng | 24385 | 19 | — | 0350-sharing-the-graphs.js |
| tablePng | 24405 | 22 | — | 0350-sharing-the-graphs.js |
| shareData | 24428 | 6 | — | 0350-sharing-the-graphs.js |
| shareGraph2d | 24434 | 4 | — | 0350-sharing-the-graphs.js |
| shareGraph3d | 24438 | 16 | sheetResolve | 0350-sharing-the-graphs.js |
| gif3d | 24457 | 35 | — | 0350-sharing-the-graphs.js |
| gifEncode | 24495 | 43 | — | 0350-sharing-the-graphs.js |
| gifLzw | 24539 | 18 | — | 0350-sharing-the-graphs.js |

### STL for 3D printers (1.12.0, D3; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stlShow | 24573 | 1 | — | 0360-stl-for-3d-printers.js |
| meshNew | 24575 | 1 | — | 0360-stl-for-3d-printers.js |
| meshPt | 24576 | 6 | — | 0360-stl-for-3d-printers.js |
| meshTri | 24582 | 1 | — | 0360-stl-for-3d-printers.js |
| meshRevolve | 24584 | 10 | — | 0360-stl-for-3d-printers.js |
| meshLoft | 24596 | 12 | — | 0360-stl-for-3d-printers.js |
| meshDone | 24609 | 12 | — | 0360-stl-for-3d-printers.js |
| meshVolume | 24621 | 9 | — | 0360-stl-for-3d-printers.js |
| meshCheck | 24632 | 18 | — | 0360-stl-for-3d-printers.js |
| stlText | 24651 | 12 | — | 0360-stl-for-3d-printers.js |
| polySimplify | 24664 | 20 | — | 0360-stl-for-3d-printers.js |
| stlSamples | 24686 | 5 | — | 0360-stl-for-3d-printers.js |
| stlAt | 24693 | 11 | — | 0360-stl-for-3d-printers.js |
| stlGrid | 24705 | 1 | — | 0360-stl-for-3d-printers.js |
| stlMeridians | 24710 | 44 | — | 0360-stl-for-3d-printers.js |
| stlSections | 24755 | 25 | — | 0360-stl-for-3d-printers.js |
| stlProfilePoly | 24783 | 13 | — | 0360-stl-for-3d-printers.js |
| stlBuild | 24798 | 35 | — | 0360-stl-for-3d-printers.js |
| openStlSheet | 24835 | 55 | savingWhat, sheetResolve | 0360-stl-for-3d-printers.js |

### volume from measured values (1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSections | 24903 | 208 | — | 0370-volume-from-measured-values.js |
| showSphere | 25112 | 8 | — | 0370-volume-from-measured-values.js |

### user definitions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| userDefs | 25137 | 14 | — | 0380-user-definitions.js |
| noteNames | 25152 | 10 | — | 0380-user-definitions.js |
| defineAgain | 25168 | 26 | — | 0380-user-definitions.js |
| renameDef | 25198 | 9 | — | 0380-user-definitions.js |
| deletedNotSaved | 25207 | 1 | — | 0380-user-definitions.js |
| openDefs | 25208 | 146 | — | 0380-user-definitions.js |
| updateVarsBtn | 25355 | 7 | — | 0380-user-definitions.js |
| invalidateCatalogs | 25363 | 16 | sugData, sugLoading | 0380-user-definitions.js |

### exchange rates

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fmtTime | 25382 | 9 | — | 0390-exchange-rates.js |
| openRates | 25391 | 27 | ratesTime | 0390-exchange-rates.js |

### history: search, selection (1.12.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| histFiltered | 25425 | 1 | — | 0400-history-search-selection.js |
| foundLines | 25435 | 1 | — | 0400-history-search-selection.js |
| selectFound | 25436 | 5 | — | 0400-history-search-selection.js |
| openHistSearch | 25445 | 11 | histQuery | 0400-history-search-selection.js |
| closeHistSearch | 25456 | 10 | histQuery | 0400-history-search-selection.js |
| filterHistory | 25466 | 25 | — | 0400-history-search-selection.js |
| openHistSelect | 25510 | 20 | histSel, selLast | 0400-history-search-selection.js |
| closeHistSelect | 25530 | 11 | histSel, selSeq | 0400-history-search-selection.js |
| toggleSelected | 25541 | 10 | selLast | 0400-history-search-selection.js |
| selectRange | 25554 | 11 | selLast | 0400-history-search-selection.js |
| selKindOf | 25567 | 1 | — | 0400-history-search-selection.js |
| updateSelected | 25568 | 30 | selSeq | 0400-history-search-selection.js |
| selKey | 25603 | 1 | — | 0400-history-search-selection.js |
| selJudge | 25604 | 13 | — | 0400-history-search-selection.js |
| selUnitsWhy | 25618 | 18 | — | 0400-history-search-selection.js |
| answerNumber | 25639 | 19 | — | 0400-history-search-selection.js |
| valueNumber | 25661 | 6 | — | 0400-history-search-selection.js |
| numbersOf | 25669 | 12 | — | 0400-history-search-selection.js |
| selMore | 25681 | 69 | — | 0400-history-search-selection.js |
| numbersTo | 25751 | 5 | — | 0400-history-search-selection.js |
| copySelected | 25756 | 6 | — | 0400-history-search-selection.js |
| sheetNumber | 25767 | 5 | — | 0400-history-search-selection.js |
| tableAnswer | 25772 | 14 | — | 0400-history-search-selection.js |
| tableExpr | 25789 | 9 | — | 0400-history-search-selection.js |
| copySelectedTable | 25798 | 24 | — | 0400-history-search-selection.js |
| promptSheet | 25823 | 19 | sheetResolve | 0400-history-search-selection.js |

### memory keys

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildMemRow | 25848 | 12 | — | 0410-memory-keys.js |
| showMemory | 25860 | 6 | — | 0410-memory-keys.js |
| memOp | 25872 | 17 | memory | 0410-memory-keys.js |
| memRecall | 25889 | 3 | — | 0410-memory-keys.js |
| memAdd | 25892 | 14 | memory | 0410-memory-keys.js |

### what is new

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| NEWS | 25942 | 13 | — | 0420-what-is-new.js |
| NEWS_21 | 25959 | 9 | — | 0420-what-is-new.js |
| newsOlder | 25969 | 5 | — | 0420-what-is-new.js |
| tryTextbook | 25975 | 5 | — | 0420-what-is-new.js |
| closeNews | 25982 | 1 | newsCard | 0420-what-is-new.js |
| showNews | 25983 | 30 | newsCard, newsShown | 0420-what-is-new.js |

### display digits per screen (feature/screen-digits)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| DIGIT_SCREENS | 26028 | 19 | — | 0430-display-digits-per-screen.js |
| inGroup | 26051 | 1 | — | 0430-display-digits-per-screen.js |
| digitScreen | 26052 | 1 | — | 0430-display-digits-per-screen.js |
| digitsChosen | 26055 | 10 | — | 0430-display-digits-per-screen.js |
| digitsIsChanged | 26066 | 1 | — | 0430-display-digits-per-screen.js |
| digitsMax | 26068 | 4 | — | 0430-display-digits-per-screen.js |
| regionCurrency | 26097 | 9 | — | 0430-display-digits-per-screen.js |
| currencyDecimals | 26107 | 4 | — | 0430-display-digits-per-screen.js |
| MONEY | 26112 | 1 | moneyCur | 0430-display-digits-per-screen.js |
| roundDigits | 26121 | 48 | — | 0430-display-digits-per-screen.js |
| jsDigits | 26171 | 1 | — | 0430-display-digits-per-screen.js |
| groupedNum | 26173 | 12 | — | 0430-display-digits-per-screen.js |
| digitsRule | 26189 | 6 | — | 0430-display-digits-per-screen.js |
| digitsMark | 26198 | 1 | digitsSeen | 0430-display-digits-per-screen.js |
| fmtDigits | 26207 | 10 | — | 0430-display-digits-per-screen.js |
| fmtDigitsDec | 26225 | 21 | — | 0430-display-digits-per-screen.js |
| decSmall | 26247 | 12 | — | 0430-display-digits-per-screen.js |
| shownBeforeValue | 26265 | 7 | — | 0430-display-digits-per-screen.js |
| shownBefore | 26274 | 15 | — | 0430-display-digits-per-screen.js |
| seenExact | 26291 | 1 | — | 0430-display-digits-per-screen.js |
| rowDigits | 26294 | 1 | — | 0430-display-digits-per-screen.js |
| decimalsOf | 26300 | 5 | — | 0430-display-digits-per-screen.js |
| digitsPrecision | 26309 | 9 | — | 0430-display-digits-per-screen.js |
| shownRule | 26319 | 5 | — | 0430-display-digits-per-screen.js |
| digitsText | 26330 | 21 | — | 0430-display-digits-per-screen.js |
| digitsAuto | 26353 | 21 | — | 0430-display-digits-per-screen.js |
| digitsDesc | 26374 | 1 | — | 0430-display-digits-per-screen.js |
| digitsNow | 26375 | 13 | — | 0430-display-digits-per-screen.js |
| digitsClearAll | 26389 | 4 | — | 0430-display-digits-per-screen.js |
| screenDigitsChanged | 26395 | 5 | — | 0430-display-digits-per-screen.js |
| digitsButton | 26401 | 11 | — | 0430-display-digits-per-screen.js |
| digitsSheet | 26416 | 93 | sheetResolve | 0430-display-digits-per-screen.js |

### everyday calculations (1.12.0, C1)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rowExact | 26520 | 7 | — | 0440-everyday-calculations.js |
| fmtNum | 26527 | 8 | — | 0440-everyday-calculations.js |
| boxAmount | 26555 | 4 | — | 0440-everyday-calculations.js |
| readBox | 26561 | 4 | — | 0440-everyday-calculations.js |
| boxExpr | 26570 | 4 | — | 0440-everyday-calculations.js |
| boxDec | 26577 | 4 | — | 0440-everyday-calculations.js |
| decOf | 26586 | 3 | — | 0440-everyday-calculations.js |
| decShown | 26591 | 1 | — | 0440-everyday-calculations.js |
| nfKey | 26596 | 1 | — | 0440-everyday-calculations.js |
| nfOf | 26597 | 1 | — | 0440-everyday-calculations.js |
| swapNumFmt | 26598 | 7 | — | 0440-everyday-calculations.js |
| numBox | 26607 | 1 | — | 0440-everyday-calculations.js |
| boxReading | 26612 | 10 | — | 0440-everyday-calculations.js |
| plainNum | 26623 | 1 | — | 0440-everyday-calculations.js |
| convertBox | 26630 | 23 | — | 0440-everyday-calculations.js |
| boxLines | 26654 | 1 | — | 0440-everyday-calculations.js |
| heldBox | 26657 | 12 | — | 0440-everyday-calculations.js |
| toolSaved | 26674 | 18 | — | 0440-everyday-calculations.js |
| approxExpr | 26705 | 1 | — | 0440-everyday-calculations.js |
| fmtMoney | 26712 | 1 | — | 0440-everyday-calculations.js |
| coreMoney | 26715 | 1 | — | 0440-everyday-calculations.js |
| settingsNow | 26718 | 1 | — | 0440-everyday-calculations.js |
| moneyStepText | 26722 | 1 | — | 0440-everyday-calculations.js |
| numFmtTools | 26733 | 19 | — | 0440-everyday-calculations.js |
| simpleTool | 26752 | 213 | — | 0440-everyday-calculations.js |
| showTable | 26967 | 15 | — | 0440-everyday-calculations.js |
| csvCell | 26985 | 1 | — | 0440-everyday-calculations.js |
| csvText | 26987 | 3 | — | 0440-everyday-calculations.js |
| csvRead | 26995 | 3 | — | 0440-everyday-calculations.js |
| csvKeys | 26998 | 1 | — | 0440-everyday-calculations.js |
| csvAt | 27007 | 5 | — | 0440-everyday-calculations.js |
| tableCsvChecked | 27014 | 7 | — | 0440-everyday-calculations.js |
| saveTableCsv | 27021 | 19 | savingWhat | 0440-everyday-calculations.js |
| ROUNDING | 27049 | 1 | — | 0440-everyday-calculations.js |
| unitWord | 27050 | 1 | — | 0440-everyday-calculations.js |
| unitButtons | 27054 | 9 | — | 0440-everyday-calculations.js |
| addUnit | 27066 | 12 | — | 0440-everyday-calculations.js |
| openPriceTool | 27080 | 61 | — | 0440-everyday-calculations.js |
| openPercentTool | 27142 | 29 | — | 0440-everyday-calculations.js |
| openUnitPriceTool | 27175 | 81 | — | 0440-everyday-calculations.js |
| splitExact | 27264 | 13 | — | 0440-everyday-calculations.js |
| openSplitTool | 27277 | 32 | — | 0440-everyday-calculations.js |
| openLoanTool | 27310 | 60 | — | 0440-everyday-calculations.js |
| yearLabel | 27373 | 1 | — | 0440-everyday-calculations.js |
| openSavingsTool | 27375 | 30 | — | 0440-everyday-calculations.js |
| investLine | 27411 | 4 | — | 0445-everyday-calculations-2.js |
| priceAuto | 27418 | 1 | — | 0445-everyday-calculations-2.js |
| money | 27420 | 1 | — | 0445-everyday-calculations-2.js |
| signed | 27421 | 1 | — | 0445-everyday-calculations-2.js |
| moneyD | 27423 | 1 | — | 0445-everyday-calculations-2.js |
| signedD | 27423 | 1 | — | 0445-everyday-calculations-2.js |
| shares | 27424 | 1 | — | 0445-everyday-calculations-2.js |
| sharesD | 27426 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyE | 27428 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoney | 27429 | 1 | — | 0445-everyday-calculations-2.js |
| decExpr | 27432 | 1 | — | 0445-everyday-calculations-2.js |
| decAbs | 27436 | 1 | — | 0445-everyday-calculations-2.js |
| decPct | 27436 | 1 | — | 0445-everyday-calculations-2.js |
| decFrac | 27438 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyDec | 27439 | 1 | — | 0445-everyday-calculations-2.js |
| floorDivDec | 27440 | 1 | — | 0445-everyday-calculations-2.js |
| signedDecE | 27442 | 1 | — | 0445-everyday-calculations-2.js |
| feeOf | 27444 | 9 | — | 0445-everyday-calculations-2.js |
| countExact | 27457 | 6 | — | 0445-everyday-calculations-2.js |
| shareCount | 27463 | 1 | — | 0445-everyday-calculations-2.js |
| countRatio | 27466 | 1 | — | 0445-everyday-calculations-2.js |
| countMsg | 27467 | 1 | — | 0445-everyday-calculations-2.js |
| openPnlTool | 27471 | 59 | — | 0445-everyday-calculations-2.js |
| buyLine | 27532 | 10 | — | 0445-everyday-calculations-2.js |
| buyLines | 27542 | 9 | — | 0445-everyday-calculations-2.js |
| openAvgCostTool | 27552 | 97 | — | 0445-everyday-calculations-2.js |
| openMarginTool | 27655 | 73 | — | 0445-everyday-calculations-2.js |
| openPosSizeTool | 27730 | 48 | — | 0445-everyday-calculations-2.js |
| openYieldTool | 27780 | 72 | — | 0445-everyday-calculations-2.js |
| openCarryTool | 27853 | 36 | — | 0445-everyday-calculations-2.js |
| fxRate | 27893 | 4 | — | 0445-everyday-calculations-2.js |
| fxRateText | 27898 | 6 | — | 0445-everyday-calculations-2.js |
| openFxStockTool | 27904 | 54 | — | 0445-everyday-calculations-2.js |
| eraOf | 27962 | 4 | — | 0445-everyday-calculations-2.js |
| isToday | 27969 | 1 | — | 0445-everyday-calculations-2.js |
| parseDate | 27971 | 20 | — | 0445-everyday-calculations-2.js |
| dayNum | 27991 | 1 | — | 0445-everyday-calculations-2.js |
| fromDay | 27992 | 1 | — | 0445-everyday-calculations-2.js |
| WEEK | 27993 | 1 | — | 0445-everyday-calculations-2.js |
| dateText | 27995 | 1 | — | 0445-everyday-calculations-2.js |
| dateIn | 27998 | 1 | — | 0445-everyday-calculations-2.js |
| openDateTool | 27999 | 45 | — | 0445-everyday-calculations-2.js |
| parseHM | 28045 | 15 | — | 0445-everyday-calculations-2.js |
| hmText | 28060 | 1 | — | 0445-everyday-calculations-2.js |
| ampm12 | 28064 | 5 | — | 0445-everyday-calculations-2.js |
| ampm12Ask | 28070 | 6 | — | 0445-everyday-calculations-2.js |
| openTimeTool | 28076 | 38 | — | 0445-everyday-calculations-2.js |

### conversion (1.12.0, C2)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fuelTo | 28122 | 1 | — | 0450-conversion.js |
| fuelFrom | 28123 | 1 | — | 0450-conversion.js |
| CONV_KINDS | 28126 | 6 | — | 0450-conversion.js |

### statistics (1.12.0, C4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| statTableOk | 28145 | 2 | — | 0460-statistics-1.js |
| STAT_EX | 28147 | 5 | — | 0460-statistics-1.js |
| statNum | 28153 | 12 | — | 0460-statistics-1.js |
| statNumAll | 28168 | 5 | — | 0460-statistics-1.js |
| statVal | 28177 | 4 | — | 0460-statistics-1.js |
| statPlain | 28188 | 16 | — | 0460-statistics-1.js |
| statTextTo | 28209 | 10 | — | 0460-statistics-1.js |
| statsTextsTo | 28221 | 10 | — | 0460-statistics-1.js |
| statsAmbiguous | 28232 | 10 | — | 0460-statistics-1.js |
| statCsvRows | 28245 | 3 | — | 0460-statistics-1.js |
| statCsvKeys | 28252 | 4 | — | 0460-statistics-1.js |
| statMedian | 28262 | 1 | — | 0460-statistics-1.js |
| statSum | 28266 | 5 | — | 0460-statistics-1.js |
| statOne | 28272 | 17 | — | 0460-statistics-1.js |
| allSame | 28292 | 1 | — | 0460-statistics-1.js |
| statLine | 28295 | 17 | — | 0460-statistics-1.js |
| statR2 | 28314 | 10 | — | 0460-statistics-1.js |
| statModels | 28325 | 104 | — | 0460-statistics-1.js |
| NOTE_EX | 28444 | 5 | — | 0460-statistics-1.js |
| noteExpand | 28454 | 14 | — | 0460-statistics-1.js |
| slipKey | 28496 | 1 | — | 0460-statistics-1.js |
| notePasteRead | 28498 | 155 | — | 0460-statistics-1.js |
| importDecode | 28668 | 16 | — | 0460-statistics-1.js |
| importCsvRows | 28685 | 18 | — | 0460-statistics-1.js |
| noteOwnTable | 28706 | 7 | — | 0460-statistics-1.js |
| importParse | 28714 | 33 | — | 0460-statistics-1.js |
| importFailText | 28747 | 9 | — | 0460-statistics-1.js |
| messageSheet | 28758 | 12 | sheetResolve | 0460-statistics-1.js |
| importArrived | 28773 | 73 | statImport | 0460-statistics-1.js |
| openImportFile | 28848 | 17 | importPicker | 0460-statistics-1.js |
| noteRenumber | 28872 | 1 | — | 0460-statistics-1.js |
| NOTE_TABLE_EX | 28878 | 2 | — | 0460-statistics-1.js |
| noteWord | 28881 | 1 | — | 0460-statistics-1.js |
| noteUses | 28883 | 9 | — | 0460-statistics-1.js |
| openNotesTool | 28892 | 646 | savingWhat, statImport | 0460-statistics-1.js |
| statLgamma | 29543 | 9 | — | 0460-statistics-1.js |
| DISTS | 29553 | 7 | — | 0460-statistics-1.js |
| distCheck | 29562 | 7 | — | 0460-statistics-1.js |
| distPdf | 29570 | 14 | — | 0460-statistics-1.js |
| distMoments | 29602 | 7 | — | 0470-statistics-2.js |
| distRange | 29609 | 8 | — | 0470-statistics-2.js |
| distExpr | 29623 | 9 | — | 0470-statistics-2.js |
| distDiscreteQuantile | 29640 | 41 | — | 0470-statistics-2.js |
| binomExactAtLeast | 29683 | 27 | — | 0470-statistics-2.js |
| chartCanvas | 29711 | 15 | — | 0470-statistics-2.js |
| niceTicks | 29727 | 8 | — | 0470-statistics-2.js |
| tickNum | 29735 | 1 | — | 0470-statistics-2.js |
| binStep | 29739 | 10 | — | 0470-statistics-2.js |
| statPoly | 29750 | 20 | — | 0470-statistics-2.js |
| STAT_CURVE_SHORT | 29771 | 1 | — | 0470-statistics-2.js |
| fitLocked | 29773 | 1 | — | 0470-statistics-2.js |
| statsNow | 29779 | 1 | — | 0470-statistics-2.js |
| statsWith | 29783 | 6 | — | 0470-statistics-2.js |
| statOneDec | 29794 | 20 | — | 0470-statistics-2.js |
| statSqrt | 29817 | 14 | — | 0470-statistics-2.js |
| openStatsTool | 29831 | 734 | sheetResolve, statImport, statsFmtTo | 0470-statistics-2.js |
| openConverter | 30565 | 157 | — | 0470-statistics-2.js |

### tools

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| toolNorm | 30928 | 1 | — | 0480-tools-1.js |
| toolMatches | 30929 | 6 | — | 0480-tools-1.js |
| toolTexts | 30940 | 13 | toolTextsLoading | 0480-tools-1.js |
| loadIT | 30953 | 1 | — | 0480-tools-1.js |
| loadIT0 | 30962 | 4 | — | 0480-tools-1.js |
| toolMoment | 30971 | 1 | — | 0480-tools-1.js |
| toolCopy | 30972 | 1 | — | 0480-tools-1.js |
| toolKeep | 30973 | 1 | — | 0480-tools-1.js |
| toolMemo | 30975 | 1 | — | 0480-tools-1.js |
| toolMemoTable | 30976 | 1 | — | 0480-tools-1.js |
| itApi | 30977 | 8 | — | 0480-tools-1.js |
| loadCAD | 30986 | 1 | — | 0480-tools-1.js |
| loadCAD0 | 30992 | 4 | — | 0480-tools-1.js |
| cadApi | 30996 | 12 | — | 0480-tools-1.js |
| openCAD | 31008 | 4 | — | 0480-tools-1.js |
| pickCad | 31014 | 20 | cadPicker | 0480-tools-1.js |
| cadTool | 31039 | 8 | — | 0480-tools-1.js |
| cadArrived | 31047 | 26 | cadSeq | 0480-tools-1.js |
| loadAR | 31074 | 1 | — | 0480-tools-1.js |
| loadAR0 | 31077 | 4 | — | 0480-tools-1.js |
| arApi | 31083 | 7 | arDrawnLast | 0480-tools-1.js |
| openAR | 31090 | 3 | — | 0480-tools-1.js |
| loadTech | 31096 | 4 | — | 0480-tools-1.js |
| jsonOf | 31100 | 1 | — | 0480-tools-1.js |
| techApi | 31101 | 23 | — | 0480-tools-1.js |
| openTech | 31124 | 3 | — | 0480-tools-1.js |
| addToolLine | 31129 | 13 | histPinned | 0480-tools-1.js |
| openToolLine | 31142 | 1 | — | 0480-tools-1.js |
| itKindOf | 31147 | 15 | — | 0480-tools-1.js |
| itWork | 31162 | 4 | — | 0480-tools-1.js |
| itPreview | 31167 | 8 | itSeq | 0480-tools-1.js |
| itCommit | 31176 | 8 | — | 0480-tools-1.js |
| updateItBand | 31187 | 16 | itBand, itBandKind | 0480-tools-1.js |
| openIT | 31203 | 3 | — | 0480-tools-1.js |
| useTool | 31206 | 11 | — | 0480-tools-1.js |
| toolRow | 31217 | 5 | — | 0480-tools-1.js |
| openTools | 31222 | 34 | — | 0480-tools-1.js |
| PH_CATS | 31265 | 2 | — | 0480-tools-1.js |
| PV | 31268 | 23 | — | 0480-tools-1.js |
| PHYS | 31293 | 144 | — | 0480-tools-1.js |
| sigDigits | 31438 | 8 | — | 0480-tools-1.js |
| sigRound | 31448 | 13 | — | 0480-tools-1.js |
| unitShow | 31462 | 1 | — | 0480-tools-1.js |
| supNum | 31463 | 1 | — | 0480-tools-1.js |
| unitDim | 31466 | 8 | — | 0480-tools-1.js |
| physValue | 31476 | 11 | — | 0480-tools-1.js |
| physParse | 31488 | 6 | — | 0480-tools-1.js |
| physSolve | 31495 | 40 | — | 0480-tools-1.js |
| openPhysicsTool | 31535 | 189 | — | 0480-tools-1.js |
| PR_UNITS | 31732 | 1 | — | 0480-tools-1.js |
| PR_LEVELS | 31733 | 1 | — | 0480-tools-1.js |
| prRng | 31736 | 5 | — | 0480-tools-1.js |
| prGcd | 31741 | 1 | — | 0480-tools-1.js |
| prQ | 31742 | 1 | — | 0480-tools-1.js |
| prQtext | 31743 | 1 | — | 0480-tools-1.js |
| prPoly | 31746 | 9 | — | 0480-tools-1.js |
| prMake | 31756 | 75 | — | 0480-tools-1.js |
| prSteps | 31832 | 1 | — | 0480-tools-1.js |
| prAsk | 31833 | 6 | — | 0480-tools-1.js |
| prAnswer | 31840 | 8 | — | 0480-tools-1.js |
| prParts | 31849 | 7 | — | 0480-tools-1.js |
| prJudge | 31857 | 23 | — | 0480-tools-1.js |
| prHint | 31881 | 11 | — | 0480-tools-1.js |
| prRedo | 31892 | 1 | — | 0480-tools-1.js |
| prRedoAdd | 31893 | 1 | — | 0480-tools-1.js |
| prRedoDel | 31894 | 1 | — | 0480-tools-1.js |
| PR_IT_UNITS | 31898 | 2 | — | 0480-tools-1.js |
| prIsIT | 31900 | 1 | — | 0480-tools-1.js |
| prSub | 31901 | 1 | — | 0480-tools-1.js |
| prGroup4 | 31902 | 1 | — | 0480-tools-1.js |
| prMakeIT | 31903 | 76 | — | 0480-tools-1.js |
| prAskIT | 31979 | 26 | — | 0480-tools-1.js |
| prAnswerIT | 32005 | 12 | — | 0480-tools-1.js |
| prJudgeIT | 32017 | 18 | — | 0480-tools-1.js |
| prHintIT | 32036 | 25 | — | 0480-tools-1.js |
| IT_FIELDS | 32064 | 32 | — | 0480-tools-1.js |
| itGoName | 32212 | 6 | — | 0490-tools-2.js |
| itGo | 32218 | 4 | — | 0490-tools-2.js |
| itIndexInto | 32223 | 23 | — | 0490-tools-2.js |
| openITIndex | 32246 | 12 | — | 0490-tools-2.js |
| prPrintPage | 32260 | 13 | — | 0490-tools-2.js |
| prPrint | 32273 | 10 | prLastPrint | 0490-tools-2.js |
| openPracticeTool | 32283 | 107 | — | 0490-tools-2.js |
| LEARN_CARDS | 32393 | 74 | — | 0490-tools-2.js |
| LEARN_LEVELS | 32477 | 1 | — | 0490-tools-2.js |
| cardOf | 32486 | 1 | — | 0490-tools-2.js |
| levelName | 32487 | 1 | — | 0490-tools-2.js |
| openLearn | 32488 | 30 | — | 0490-tools-2.js |
| cardGraph | 32519 | 34 | — | 0490-tools-2.js |
| cardExample | 32556 | 18 | — | 0490-tools-2.js |
| cardSection | 32574 | 1 | — | 0490-tools-2.js |
| symLearned | 32591 | 1 | — | 0490-tools-2.js |
| symDictInto | 32592 | 26 | — | 0490-tools-2.js |
| symExample | 32620 | 5 | — | 0490-tools-2.js |
| symSlider | 32626 | 25 | — | 0490-tools-2.js |
| openSymCard | 32652 | 25 | — | 0490-tools-2.js |
| openSymPractice | 32679 | 33 | — | 0490-tools-2.js |
| openCard | 32713 | 34 | — | 0490-tools-2.js |
| autoArgs | 32748 | 10 | — | 0490-tools-2.js |
| openAutoCard | 32758 | 27 | — | 0490-tools-2.js |
| keyWhere | 32789 | 8 | — | 0490-tools-2.js |
| howShown | 32797 | 1 | — | 0490-tools-2.js |
| howGo | 32798 | 1 | — | 0490-tools-2.js |
| howRow | 32799 | 9 | — | 0490-tools-2.js |
| cardForLine | 32809 | 24 | — | 0490-tools-2.js |
| cardKeys | 32834 | 1 | — | 0490-tools-2.js |
| cardHow | 32839 | 7 | — | 0490-tools-2.js |
| lsE | 32847 | 1 | — | 0490-tools-2.js |
| lsS | 32848 | 1 | — | 0490-tools-2.js |
| lessonFill | 32859 | 10 | — | 0490-tools-2.js |
| prHow | 32870 | 1 | — | 0490-tools-2.js |
| unitSheet | 32873 | 10 | — | 0490-tools-2.js |
| newestLine | 32886 | 1 | — | 0490-tools-2.js |
| openToolId | 32887 | 1 | — | 0490-tools-2.js |
| open3dTry | 32888 | 7 | — | 0490-tools-2.js |
| needLine | 32895 | 1 | — | 0490-tools-2.js |
| APP_CARDS | 32896 | 36 | — | 0490-tools-2.js |
| openAppCard | 32932 | 9 | — | 0490-tools-2.js |
| ownFormulas | 32951 | 4 | — | 0490-tools-2.js |
| openAreaTool | 32956 | 7 | — | 0490-tools-2.js |
| openRevolutionTool | 32964 | 7 | — | 0490-tools-2.js |

### lists

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| listTabs | 32976 | 8 | — | 0500-lists.js |
| openLists | 32984 | 6 | — | 0500-lists.js |
| recalcWithDigits | 32994 | 42 | — | 0500-lists.js |

### result actions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| beforeNote | 33053 | 2 | — | 0510-result-actions.js |
| copyActs | 33055 | 1 | — | 0510-result-actions.js |
| valueSheet | 33056 | 6 | — | 0510-result-actions.js |
| resultSheet | 33064 | 12 | — | 0510-result-actions.js |
| shownToEngine | 33078 | 7 | — | 0510-result-actions.js |
| keepResult | 33090 | 45 | histPinned | 0510-result-actions.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSettings | 33257 | 202 | S, lastSaved | 0520-settings.js |
| settingsChanged | 33459 | 33 | groupShown, mathShown, page, page2, wrapShown | 0520-settings.js |
| updateChips | 33494 | 10 | — | 0520-settings.js |
| fitBar | 33508 | 8 | — | 0520-settings.js |
| setPrecisionNow | 33519 | 10 | — | 0520-settings.js |
| precisionSheet | 33530 | 14 | — | 0520-settings.js |
| cycle | 33544 | 7 | — | 0520-settings.js |

### about

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rateApp | 33570 | 5 | — | 0530-about.js |
| shareApp | 33576 | 6 | — | 0530-about.js |
| sendFeedback | 33584 | 9 | — | 0530-about.js |
| openAbout | 33593 | 51 | — | 0530-about.js |
| loadLicenses | 33645 | 10 | — | 0530-about.js |
| openLicenses | 33655 | 26 | — | 0530-about.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| TRY3D_LINE | 33685 | 1 | — | 0540-pro.js |
| proPrompt | 33691 | 36 | sheetResolve | 0540-pro.js |
| termsNotice | 33728 | 5 | — | 0540-pro.js |
| openTerms | 33736 | 1 | — | 0540-pro.js |
| cautionLine | 33742 | 4 | — | 0540-pro.js |
| joinSentences | 33747 | 4 | — | 0540-pro.js |
| PRO_FIXED | 33752 | 7 | — | 0540-pro.js |
| PRO_PHOTO_LANG | 33764 | 1 | — | 0540-pro.js |
| PRO_LINE | 33766 | 24 | — | 0540-pro.js |
| PRO_INFO | 33791 | 32 | — | 0540-pro.js |
| proFeatures | 33827 | 7 | — | 0540-pro.js |
| proIco | 33857 | 6 | — | 0540-pro.js |
| freeFeatures | 33864 | 6 | — | 0540-pro.js |
| openPro | 33870 | 7 | — | 0540-pro.js |
| proStrip | 33881 | 18 | — | 0540-pro.js |
| fillPro | 33899 | 78 | — | 0540-pro.js |
| buyPro | 33977 | 4 | — | 0540-pro.js |
| restorePro | 33981 | 5 | — | 0540-pro.js |
| proChanged | 33987 | 11 | PRO | 0540-pro.js |

### export

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| historyCsv | 34003 | 30 | — | 0550-export.js |
| plainNumber | 34038 | 10 | — | 0550-export.js |
| clearHistImport | 34056 | 4 | histImport | 0550-export.js |
| importHistory | 34060 | 6 | histImport | 0550-export.js |
| csvContext | 34081 | 6 | — | 0550-export.js |
| readContext | 34087 | 13 | — | 0550-export.js |
| mapSnapshot | 34100 | 1 | — | 0550-export.js |
| fitFormOk | 34105 | 1 | — | 0550-export.js |
| histArith | 34111 | 28 | — | 0550-export.js |
| histValueOk | 34139 | 1 | — | 0550-export.js |
| histDec | 34147 | 1 | — | 0550-export.js |
| histKindCell | 34155 | 1 | — | 0550-export.js |
| histValueCell | 34162 | 1 | — | 0550-export.js |
| histSolFits | 34165 | 9 | — | 0550-export.js |
| histValueFits | 34177 | 21 | — | 0550-export.js |
| histToolFromFile | 34202 | 15 | — | 0550-export.js |
| histKeyExpr | 34218 | 1 | — | 0550-export.js |
| histFromComma | 34220 | 7 | — | 0550-export.js |
| histFromFile | 34231 | 6 | — | 0550-export.js |
| histExprFromFile | 34240 | 4 | — | 0550-export.js |
| histMinute | 34246 | 1 | — | 0550-export.js |
| histFileSame | 34259 | 24 | — | 0550-export.js |
| histAnswerKey | 34286 | 6 | — | 0550-export.js |
| histSameLine | 34292 | 13 | — | 0550-export.js |
| histMergeOk | 34308 | 1 | — | 0550-export.js |
| renumberRead | 34313 | 14 | histNo | 0550-export.js |
| histTimeFromFile | 34328 | 6 | — | 0550-export.js |
| parseHistoryFile | 34335 | 91 | — | 0550-export.js |
| histLoss | 34439 | 1 | — | 0550-export.js |
| histCsvKey | 34440 | 1 | — | 0550-export.js |
| readHistoryFile | 34449 | 85 | histPinned | 0550-export.js |
| historyFileText | 34538 | 1 | — | 0550-export.js |
| exportHistory | 34541 | 25 | — | 0550-export.js |

### quick ways into the app (1.12.0, C3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| quickApi | 34572 | 5 | — | 0560-quick-ways-into-the.js |
| quickLabels | 34577 | 7 | — | 0560-quick-ways-into-the.js |
| syncWidget | 34585 | 9 | widgetSent | 0560-quick-ways-into-the.js |
| syncQuick | 34595 | 5 | — | 0560-quick-ways-into-the.js |
| quickRow | 34601 | 6 | — | 0560-quick-ways-into-the.js |
| quickMatches | 34610 | 5 | — | 0560-quick-ways-into-the.js |
| openQuickSheet | 34628 | 29 | sheetResolve | 0560-quick-ways-into-the.js |
| quickSteps | 34658 | 22 | sheetResolve | 0560-quick-ways-into-the.js |
| quickAnswer | 34681 | 7 | — | 0560-quick-ways-into-the.js |
| fileSaved | 34688 | 14 | savingWhat | 0560-quick-ways-into-the.js |

### back/pause

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| RESET_PARTS | 34723 | 7 | — | 0570-back-pause.js |
| resetKeys | 34734 | 20 | — | 0570-back-pause.js |
| resetSheet | 34754 | 23 | sheetResolve | 0570-back-pause.js |
| undoKept | 34779 | 12 | — | 0570-back-pause.js |
| undoReady | 34793 | 4 | — | 0570-back-pause.js |
| UNDO_FULL | 34797 | 2 | — | 0570-back-pause.js |
| ENGINE_WAIT | 34799 | 1 | — | 0570-back-pause.js |
| undoAfterFailure | 34802 | 7 | — | 0570-back-pause.js |
| resetAll | 34809 | 29 | histNo | 0570-back-pause.js |
| deleteUserDefs | 34839 | 5 | — | 0570-back-pause.js |
| putBackDefs | 34845 | 10 | — | 0570-back-pause.js |
| resetUndo | 34855 | 20 | — | 0570-back-pause.js |
| BACKUP_PARTS | 34915 | 7 | — | 0570-back-pause.js |
| backupPartOf | 34924 | 9 | — | 0570-back-pause.js |
| plainObj | 34933 | 1 | — | 0570-back-pause.js |
| nameOk | 34935 | 1 | — | 0570-back-pause.js |
| textOk | 34936 | 1 | — | 0570-back-pause.js |
| defVarOk | 34937 | 1 | — | 0570-back-pause.js |
| defFuncOk | 34938 | 1 | — | 0570-back-pause.js |
| symIdsOk | 34941 | 2 | — | 0570-back-pause.js |
| backupValue | 34944 | 51 | — | 0570-back-pause.js |
| backupCheck | 34998 | 45 | — | 0570-back-pause.js |
| backupDefsOf | 35047 | 4 | — | 0570-back-pause.js |
| utf8Size | 35072 | 10 | — | 0570-back-pause.js |
| megabytes | 35082 | 1 | — | 0570-back-pause.js |
| groupedInt | 35083 | 1 | — | 0570-back-pause.js |
| backupOver | 35085 | 35 | — | 0570-back-pause.js |
| backupData | 35121 | 23 | — | 0570-back-pause.js |
| backupExport | 35144 | 36 | savingWhat | 0570-back-pause.js |
| backupSaved | 35181 | 12 | — | 0570-back-pause.js |
| backupImportPick | 35195 | 18 | backupPicker | 0570-back-pause.js |
| backupFailText | 35213 | 13 | — | 0570-back-pause.js |
| backupArrived | 35227 | 7 | — | 0570-back-pause.js |
| backupSheet | 35235 | 25 | sheetResolve | 0570-back-pause.js |
| defineAll | 35265 | 12 | — | 0570-back-pause.js |
| backupApply | 35277 | 44 | — | 0570-back-pause.js |
| closeBackupTip | 35325 | 1 | backupTip | 0570-back-pause.js |
| maybeBackupTip | 35326 | 21 | backupTip | 0570-back-pause.js |

### boot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SKINS | 35359 | 3 | — | 0580-boot.js |
| activeSkin | 35362 | 1 | — | 0580-boot.js |
| skinFace | 35364 | 6 | — | 0580-boot.js |
| openSettingAt | 35371 | 8 | — | 0580-boot.js |
| openThemes | 35380 | 5 | — | 0580-boot.js |
| closeSkinTip | 35390 | 1 | skinTip | 0580-boot.js |
| maybeSkinTip | 35391 | 21 | skinTip | 0580-boot.js |
| tellBars | 35415 | 8 | barsTold | 0580-boot.js |
| applyKeyHints | 35425 | 7 | — | 0580-boot.js |
| addKeyHint | 35433 | 4 | — | 0580-boot.js |
| syncKeyHints | 35437 | 6 | — | 0580-boot.js |
| fitKeyHints | 35445 | 13 | — | 0580-boot.js |
| applyTheme | 35459 | 23 | appearanceTold, skinShown | 0580-boot.js |
| autoUpdateRates | 35490 | 17 | ratesTime | 0580-boot.js |
| localizeStatic | 35514 | 20 | — | 0580-boot.js |
| chooseLanguage | 35537 | 5 | — | 0580-boot.js |
| langAutoLabel | 35543 | 5 | — | 0580-boot.js |
| langAutoNote | 35548 | 1 | — | 0580-boot.js |
| setLanguage | 35549 | 25 | — | 0580-boot.js |
| boot | 35598 | 28 | — | 0580-boot.js |
| startupMark | 35631 | 8 | — | 0580-boot.js |
| startEngine | 35639 | 41 | commitWaiting, engineError, engineName, engineReady, ratesTime | 0580-boot.js |
