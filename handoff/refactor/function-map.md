# app.js の関数の地図（自動で作る：node core/tools/function-map.mjs）

R1（refactor-design.md 第 7 版 §6.1）。開発チャットは変更の前にここを読む。app.js の行数 36,646、ページの関数の一番上の関数 1,598、共有の変数（let）124。

- 「書く変数」は、その関数（中の関数も含む）が代入する共有の変数。同じ名前を中で宣言した関数の分は数えない（簡単な決まり）。
- 部分は app.js の「// ------- 名前」の区切り。行は今の app.js の行。

- R4 から app.js は page/app の部品をつないで作る（core/tools/build-app.mjs）。「ファイル」はその関数のある部品。

## 長い関数（上位 30）

| 関数 | 行 | 長さ | 部分 | ファイル |
|---|---|---|---|---|
| draw3d | 22824 | 782 | 3D plot | 0320-3d-plot-4.js |
| openStatsTool | 30632 | 737 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| openNotesTool | 29661 | 671 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openShapes | 24210 | 520 | shapes: area, length, volume | 0330-shapes-area-length-volume.js |
| modelOverlay | 22568 | 251 | 3D plot | 0310-3d-plot-3.js |
| commitWork | 5167 | 250 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| simpleTool | 27519 | 217 | everyday calculations (1.12.0, C1) | 0440-everyday-calculations.js |
| openSections | 25638 | 212 | volume from measured values (1.11.0) | 0370-volume-from-measured-values.js |
| openSettings | 34141 | 205 | settings | 0520-settings.js |
| openPlot | 13456 | 204 | sliders (1.15.0) | 0190-sliders.js |
| curveSolidShape | 16374 | 204 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| openProfileTool | 24855 | 196 | solid from a profile (1.12.0, D2; QCalc Pro) | 0340-solid-from-a-profile.js |
| liquidPaint | 21654 | 195 | 3D plot | 0310-3d-plot-3.js |
| openPhysicsTool | 32390 | 193 | tools | 0480-tools-1.js |
| openWhole | 8894 | 189 | next steps and details (1.15.0) | 0130-next-steps-and-details-1.js |
| build3d | 18968 | 183 | 3D plot | 0290-3d-plot-1.js |
| openConverter | 31370 | 179 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| surfacePaint | 20647 | 177 | 3D plot | 0300-3d-plot-2.js |
| compute3d | 19734 | 170 | 3D plot | 0290-3d-plot-1.js |
| computeCurveSolid | 16597 | 163 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| liquidMesh | 21446 | 161 | 3D plot | 0300-3d-plot-2.js |
| notePasteRead | 29261 | 155 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| applyHistEdit | 11223 | 153 | a line of the history edited in place (1.15.0) | 0150-a-line-of-the.js |
| openDefs | 25947 | 146 | user definitions | 0380-user-definitions.js |
| PHYS | 32144 | 144 | tools | 0480-tools-1.js |
| buildVolume3d | 17162 | 143 | volume (3D graph) | 0260-volume.js |
| buildRevolution | 16119 | 141 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| revShells | 15873 | 137 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| setupPlotGestures | 14158 | 134 | sliders (1.15.0) | 0190-sliders.js |
| gl3dPaint | 21120 | 133 | 3D plot | 0300-3d-plot-2.js |

## 共有の変数（書く関数の多い順、上位 60）

| 変数 | 宣言の行 | 読む関数 | 書く関数 | 書く関数（10 まで） |
|---|---|---|---|---|
| sheetResolve | 11385 | 19 | 17 | backupSheet, closeSheet, digitsSheet, lineSizeSheet, messageSheet, openDetails, openQuickSheet, openStatsTool, openSteps, openStlSheet |
| histPinned | 1636 | 6 | 10 | addToolLine, commitWork, keepResult, keysBackAtEnd, openSteps, pinHistHere, readHistoryFile, renderHistory, revealCaret, revealHistLine |
| editTarget | 2627 | 20 | 9 | buildEquations, buildMatrixGrid, closeForm, focusBox, formCalculate, formClear, makeFormBox, openForm, setMatrixCells |
| savingWhat | 27753 | 1 | 5 | backupExport, fileSaved, openNotesTool, openStlSheet, saveTableCsv |
| histNo | 1510 | 12 | 4 | clearAllHistory, numberLines, renumberRead, resetAll |
| histEdit | 10646 | 35 | 3 | applyHistEdit, endHistEdit, startHistEdit |
| tapMarks | 1643 | 6 | 3 | dropTapMark, keepLine, pruneTapMarks |
| page2 | 2133 | 5 | 3 | applyDualKeys, setPage, settingsChanged |
| rpnBusy | 2368 | 5 | 3 | rpnEnter, rpnOp, rpnSwap |
| ratesTime | 26120 | 5 | 3 | autoUpdateRates, openRates, startEngine |
| olderLeft | 8028 | 4 | 3 | commitWork, drawOlder, renderHistory |
| undoText | 2592 | 2 | 3 | dropUndo, offerUndo, remapRefsOutside |
| selLast | 26248 | 1 | 3 | openHistSelect, selectRange, toggleSelected |
| statImport | 29534 | 1 | 3 | importArrived, openNotesTool, openStatsTool |
| kept | 1640 | 46 | 2 | keepLine, releaseKept |
| histSel | 1618 | 13 | 2 | closeHistSelect, openHistSelect |
| liveCellOn | 1645 | 7 | 2 | liveCell, liveCellOff |
| page | 1927 | 7 | 2 | setPage, settingsChanged |
| sugData | 12299 | 6 | 2 | buildSugData, invalidateCatalogs |
| backupTip | 36274 | 5 | 2 | closeBackupTip, maybeBackupTip |
| newsCard | 1618 | 4 | 2 | closeNews, showNews |
| memory | 1620 | 4 | 2 | memAdd, memOp |
| fromBand | 1646 | 4 | 2 | hideFromBand, showFromBand |
| ansLater | 526 | 3 | 2 | ansAgain, ansBack |
| committing | 5144 | 3 | 2 | commit, commitWork |
| stopping | 5144 | 3 | 2 | commit, commitWork |
| skinTip | 36339 | 3 | 2 | closeSkinTip, maybeSkinTip |
| histQuery | 1618 | 2 | 2 | closeHistSearch, openHistSearch |
| liveComposing | 1645 | 2 | 2 | liveCell, liveCellOff |
| autoFolded | 1716 | 2 | 2 | autoFold, foldKeys |
| refitT | 701 | 1 | 2 | applyTextSize, refitLines |
| lastSaved | 782 | 1 | 2 | openSettings, saveSettings |
| livePending | 1644 | 1 | 2 | exprChanged, showPreview |
| commitWaiting | 5144 | 1 | 2 | commitWork, startEngine |
| nextOpts | 11758 | 1 | 2 | runStarter, takeNextOpts |
| sugLoading | 12299 | 1 | 2 | invalidateCatalogs, loadSugData |
| histImport | 34961 | 1 | 2 | clearHistImport, importHistory |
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
| digitsSeen | 26963 | 4 | 1 | digitsMark |
| histReveal | 1649 | 3 | 1 | revealHistLine |
| pinch | 1776 | 3 | 1 | bindPinch |
| engineName | 34474 | 3 | 1 | startEngine |
| toastTimer | 345 | 2 | 1 | toast |
| ansFromPage | 536 | 2 | 1 | setAnsFromPage |
| liveRes | 1644 | 2 | 1 | showPreview |
| progEl | 2305 | 2 | 1 | progBand |
| previewTimer | 3187 | 2 | 1 | exprChanged |
| busyTimer | 5144 | 2 | 1 | commitWork |
| flashTimer | 5438 | 2 | 1 | flashRecorded |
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
| undoneMessage | 4782 | 65 | — | 0100-giac-1.js |
| topArgs | 4848 | 10 | — | 0100-giac-1.js |
| orderNote | 4862 | 3 | — | 0100-giac-1.js |
| INFINITE_SUM | 4865 | 1 | — | 0100-giac-1.js |
| engineForm | 4866 | 1 | — | 0100-giac-1.js |
| engineFormOld | 4867 | 1 | — | 0100-giac-1.js |
| engineFormOutside | 4868 | 44 | — | 0100-giac-1.js |
| exactAgain | 4923 | 11 | — | 0100-giac-1.js |
| fixIntegral | 4934 | 31 | — | 0100-giac-1.js |
| QUANTITY | 4971 | 15 | — | 0100-giac-1.js |
| quantityName | 4986 | 1 | — | 0100-giac-1.js |
| dimText | 4988 | 12 | — | 0100-giac-1.js |
| mismatchNote | 5000 | 4 | — | 0100-giac-1.js |
| showUnitLine | 5005 | 25 | — | 0100-giac-1.js |
| showPreview | 5038 | 8 | livePending, liveRes | 0100-giac-1.js |
| squashExpr | 5050 | 1 | — | 0100-giac-1.js |
| sameAsTyped | 5051 | 1 | — | 0100-giac-1.js |
| showPreviewIn | 5052 | 36 | — | 0100-giac-1.js |
| inchHint | 5091 | 7 | — | 0100-giac-1.js |
| zeroPowIn | 5102 | 1 | — | 0100-giac-1.js |
| symbolNote | 5105 | 20 | — | 0100-giac-1.js |
| inchNote | 5125 | 11 | — | 0100-giac-1.js |
| cutMessage | 5137 | 6 | — | 0100-giac-1.js |
| commit | 5155 | 12 | committing, stopping | 0100-giac-1.js |
| commitWork | 5167 | 250 | busyTimer, commitWaiting, committing, histPinned, olderLeft, stopping | 0100-giac-1.js |
| keptOpts | 5432 | 1 | — | 0100-giac-1.js |
| keptStale | 5433 | 1 | — | 0100-giac-1.js |
| keptGoesOn | 5435 | 1 | — | 0100-giac-1.js |
| flashRecorded | 5439 | 7 | flashTimer | 0100-giac-1.js |
| keepLine | 5446 | 40 | kept, tapMarks | 0100-giac-1.js |
| keptFit | 5490 | 19 | — | 0100-giac-1.js |
| releaseKept | 5511 | 31 | kept | 0100-giac-1.js |
| keptCut | 5548 | 47 | — | 0100-giac-1.js |
| keptStillNewest | 5596 | 5 | — | 0100-giac-1.js |
| refreshDefined | 5620 | 8 | defCount | 0100-giac-1.js |
| saveArgs | 5630 | 16 | — | 0100-giac-1.js |
| definitionMade | 5646 | 27 | — | 0100-giac-1.js |
| setInput | 5673 | 8 | — | 0100-giac-1.js |
| hasAns | 5687 | 1 | — | 0110-giac-2.js |
| ansResolved | 5688 | 13 | — | 0110-giac-2.js |
| ansAgain | 5706 | 22 | ansLater | 0110-giac-2.js |
| nativeFailed | 5730 | 7 | — | 0110-giac-2.js |
| announce | 5761 | 7 | — | 0110-giac-2.js |
| formBoxes | 5794 | 1 | — | 0110-giac-2.js |
| cfRow | 5796 | 1 | — | 0110-giac-2.js |
| cfCol | 5797 | 1 | — | 0110-giac-2.js |
| cfOp | 5798 | 1 | — | 0110-giac-2.js |
| cfBig | 5799 | 1 | — | 0110-giac-2.js |
| cfT | 5800 | 1 | — | 0110-giac-2.js |
| cfLbl | 5801 | 1 | — | 0110-giac-2.js |
| textWidth | 5901 | 1 | — | 0110-giac-2.js |
| cfTeX | 5903 | 1 | — | 0110-giac-2.js |
| renderTeX | 5904 | 4 | — | 0110-giac-2.js |
| scanBox | 5912 | 11 | — | 0110-giac-2.js |
| boxText | 5924 | 5 | — | 0110-giac-2.js |
| isName | 5929 | 1 | — | 0110-giac-2.js |
| asUnknown | 5932 | 5 | — | 0110-giac-2.js |
| formUnknown | 5940 | 1 | — | 0110-giac-2.js |
| formDefinedVar | 5942 | 9 | — | 0110-giac-2.js |
| formVar | 5952 | 5 | — | 0110-giac-2.js |
| formValue | 5957 | 10 | — | 0110-giac-2.js |
| eqNames | 5968 | 4 | — | 0110-giac-2.js |
| countEq | 5972 | 1 | — | 0110-giac-2.js |
| formProblems | 5974 | 36 | — | 0110-giac-2.js |
| formMissing | 6011 | 9 | — | 0110-giac-2.js |
| openForm | 6021 | 123 | editTarget | 0110-giac-2.js |
| makeFormBox | 6144 | 47 | editTarget | 0110-giac-2.js |
| parseMatrix | 6206 | 24 | — | 0110-giac-2.js |
| matrixLayout | 6230 | 50 | — | 0110-giac-2.js |
| saveMatrixCells | 6280 | 3 | — | 0110-giac-2.js |
| buildMatrixGrid | 6284 | 34 | editTarget | 0110-giac-2.js |
| cellPos | 6319 | 7 | — | 0110-giac-2.js |
| showCellPos | 6326 | 5 | — | 0110-giac-2.js |
| matrixExpr | 6331 | 26 | — | 0110-giac-2.js |
| equationsLayout | 6359 | 10 | — | 0110-giac-2.js |
| saveEqCells | 6369 | 1 | — | 0110-giac-2.js |
| buildEquations | 6370 | 34 | editTarget | 0110-giac-2.js |
| eqHint | 6404 | 2 | — | 0110-giac-2.js |
| removeEquation | 6406 | 10 | — | 0110-giac-2.js |
| eqVarNames | 6417 | 6 | — | 0110-giac-2.js |
| eqSide | 6424 | 5 | — | 0110-giac-2.js |
| solveExpr | 6429 | 13 | — | 0110-giac-2.js |
| matrixProblem | 6443 | 4 | — | 0110-giac-2.js |
| closeForm | 6447 | 11 | editTarget | 0110-giac-2.js |
| formNext | 6459 | 4 | — | 0110-giac-2.js |
| focusBox | 6466 | 8 | editTarget | 0110-giac-2.js |
| formMove | 6475 | 11 | — | 0110-giac-2.js |
| formEnter | 6489 | 17 | — | 0110-giac-2.js |
| formChanged | 6506 | 67 | — | 0110-giac-2.js |
| revealResult | 6577 | 14 | — | 0110-giac-2.js |
| formInsert | 6592 | 17 | — | 0110-giac-2.js |
| formCalculate | 6609 | 16 | editTarget | 0110-giac-2.js |
| formSnapshot | 6642 | 8 | — | 0110-giac-2.js |
| formRestore | 6650 | 8 | — | 0110-giac-2.js |
| formRemember | 6659 | 19 | — | 0110-giac-2.js |
| keepDraft | 6681 | 5 | — | 0110-giac-2.js |
| updateFormBar | 6686 | 5 | — | 0110-giac-2.js |
| formStep | 6692 | 14 | — | 0110-giac-2.js |
| formClear | 6706 | 10 | editTarget | 0110-giac-2.js |
| formMenu | 6717 | 23 | — | 0110-giac-2.js |
| matrixCells | 6741 | 10 | — | 0110-giac-2.js |
| setMatrixCells | 6751 | 12 | editTarget | 0110-giac-2.js |
| matrixEdit | 6764 | 8 | — | 0110-giac-2.js |
| pastedDecimals | 6781 | 11 | — | 0110-giac-2.js |
| pasteValue | 6794 | 6 | — | 0110-giac-2.js |
| ungroupPasted | 6802 | 10 | — | 0110-giac-2.js |
| pastedValues | 6813 | 12 | — | 0110-giac-2.js |
| pasteText | 6827 | 6 | — | 0110-giac-2.js |
| pasteChoice | 6833 | 60 | — | 0110-giac-2.js |
| pastedExpr | 6900 | 9 | — | 0110-giac-2.js |
| pasteToHistory | 6909 | 29 | — | 0110-giac-2.js |
| undoPasteToHistory | 6938 | 27 | — | 0110-giac-2.js |
| parseBlock | 6965 | 17 | — | 0110-giac-2.js |
| formPaste | 6982 | 42 | — | 0110-giac-2.js |
| splitTop | 7026 | 11 | — | 0110-giac-2.js |
| formFromExpr | 7037 | 41 | — | 0110-giac-2.js |
| markFaultyBox | 7080 | 8 | — | 0110-giac-2.js |
| hasX | 7094 | 1 | — | 0110-giac-2.js |
| r6 | 7095 | 1 | — | 0110-giac-2.js |
| eqVars | 7096 | 4 | — | 0110-giac-2.js |
| formGraphable | 7100 | 19 | — | 0110-giac-2.js |
| resultNumbers | 7120 | 11 | — | 0110-giac-2.js |
| around | 7131 | 1 | — | 0110-giac-2.js |
| pairText | 7132 | 1 | — | 0110-giac-2.js |
| formGraph | 7133 | 83 | — | 0120-giac-3.js |
| plotMatrixRows | 7217 | 11 | — | 0120-giac-3.js |
| plotSystem | 7229 | 15 | — | 0120-giac-3.js |
| matrixRows | 7255 | 15 | — | 0120-giac-3.js |
| graphRoute | 7270 | 32 | — | 0120-giac-3.js |
| graphOf | 7302 | 23 | — | 0120-giac-3.js |
| graphLabel | 7326 | 2 | — | 0120-giac-3.js |
| plottable | 7333 | 3 | — | 0120-giac-3.js |
| updateNextBox | 7342 | 1 | — | 0120-giac-3.js |
| beforeClose | 7344 | 4 | — | 0120-giac-3.js |
| selectBox | 7350 | 17 | — | 0120-giac-3.js |
| firstPart | 7369 | 5 | — | 0120-giac-3.js |
| referenceParts | 7387 | 1 | — | 0120-giac-3.js |
| referenceText | 7388 | 1 | — | 0120-giac-3.js |
| replaceRefs | 7389 | 1 | — | 0120-giac-3.js |
| lineRefs | 7391 | 1 | — | 0120-giac-3.js |
| expandLineRefs | 7392 | 20 | — | 0120-giac-3.js |
| expandHistRefs | 7414 | 16 | — | 0120-giac-3.js |
| rowValue | 7460 | 7 | — | 0120-giac-3.js |
| insertText | 7470 | 7 | — | 0120-giac-3.js |
| wrapValue | 7477 | 12 | — | 0120-giac-3.js |
| shownRoundNote | 7491 | 7 | — | 0120-giac-3.js |
| roundHowText | 7499 | 5 | — | 0120-giac-3.js |
| legacyInsertText | 7505 | 20 | — | 0120-giac-3.js |
| approxDecimal | 7530 | 4 | — | 0120-giac-3.js |
| halfUlp | 7535 | 5 | — | 0120-giac-3.js |
| keptValue | 7547 | 7 | — | 0120-giac-3.js |
| applyUnc | 7556 | 10 | — | 0120-giac-3.js |
| settlePM | 7570 | 1 | — | 0120-giac-3.js |
| settleUnc | 7575 | 21 | — | 0120-giac-3.js |
| pmRight | 7614 | 1 | — | 0120-giac-3.js |
| NUM_APPROXED | 7615 | 1 | — | 0120-giac-3.js |
| lossKind | 7616 | 14 | — | 0120-giac-3.js |
| decNoEndZeros | 7631 | 1 | — | 0120-giac-3.js |
| lossFound | 7634 | 17 | — | 0120-giac-3.js |
| settleLoss | 7653 | 31 | — | 0120-giac-3.js |
| lossPreview | 7686 | 6 | — | 0120-giac-3.js |
| decParts | 7694 | 6 | — | 0120-giac-3.js |
| sigDigits | 7701 | 1 | — | 0120-giac-3.js |
| roundSig | 7703 | 12 | — | 0120-giac-3.js |
| decAgree | 7716 | 7 | — | 0120-giac-3.js |
| curPrecision | 7724 | 1 | — | 0120-giac-3.js |
| ansPrecision | 7728 | 1 | — | 0120-giac-3.js |
| ansBack | 7744 | 10 | ansLater | 0120-giac-3.js |
| isSure | 7762 | 1 | — | 0120-giac-3.js |
| bigGet | 7768 | 1 | — | 0120-giac-3.js |
| forgetWorked | 7771 | 1 | — | 0120-giac-3.js |
| bigTried | 7772 | 1 | — | 0120-giac-3.js |
| hpGet | 7773 | 1 | — | 0120-giac-3.js |
| selUnc | 7777 | 5 | — | 0120-giac-3.js |
| lineUsable | 7783 | 1 | — | 0120-giac-3.js |
| bigDecimal | 7785 | 3 | — | 0120-giac-3.js |
| shownDecimal | 7789 | 5 | — | 0120-giac-3.js |
| refApprox | 7795 | 12 | — | 0120-giac-3.js |
| refineRefs | 7811 | 31 | — | 0120-giac-3.js |
| askExact | 7848 | 6 | — | 0120-giac-3.js |
| sameAsShown | 7855 | 10 | — | 0120-giac-3.js |
| knowSure | 7867 | 17 | — | 0120-giac-3.js |
| sureRefs | 7885 | 1 | — | 0120-giac-3.js |
| lineAgain | 7891 | 1 | — | 0120-giac-3.js |
| bigExact | 7892 | 29 | — | 0120-giac-3.js |
| endsWithValue | 7934 | 11 | — | 0120-giac-3.js |
| startsWithValue | 7946 | 6 | — | 0120-giac-3.js |
| isFunctionName | 7952 | 4 | — | 0120-giac-3.js |
| insertResult | 7957 | 36 | tapRef | 0120-giac-3.js |
| addTapMark | 7995 | 9 | — | 0120-giac-3.js |
| dropTapMark | 8004 | 1 | tapMarks | 0120-giac-3.js |
| pruneTapMarks | 8006 | 6 | tapMarks | 0120-giac-3.js |
| tapMarkOf | 8012 | 1 | — | 0120-giac-3.js |
| paintTapMark | 8013 | 8 | — | 0120-giac-3.js |
| paintTapMarks | 8021 | 1 | — | 0120-giac-3.js |
| renderHistory | 8029 | 39 | histPinned, olderLeft | 0120-giac-3.js |
| drawOlderLater | 8068 | 4 | — | 0120-giac-3.js |
| drawOlder | 8072 | 14 | olderLeft | 0120-giac-3.js |
| drawAllOlder | 8087 | 1 | — | 0120-giac-3.js |
| prettyExpr | 8091 | 12 | — | 0120-giac-3.js |
| historyItem | 8104 | 61 | — | 0120-giac-3.js |
| fitResultBox | 8167 | 21 | — | 0120-giac-3.js |
| fitMatrices | 8193 | 16 | — | 0120-giac-3.js |
| oneItems | 8215 | 1 | — | 0120-giac-3.js |
| oneLinesOff | 8216 | 1 | — | 0120-giac-3.js |
| oneLineMay | 8217 | 11 | — | 0120-giac-3.js |
| oneLines | 8228 | 14 | — | 0120-giac-3.js |
| edgeFade | 8244 | 6 | — | 0120-giac-3.js |
| fadeSel | 8254 | 1 | — | 0120-giac-3.js |
| fadesIn | 8255 | 6 | — | 0120-giac-3.js |
| dropStrayClick | 8268 | 9 | — | 0120-giac-3.js |
| bindLongPress | 8277 | 22 | — | 0120-giac-3.js |
| placeNumbers | 8303 | 45 | numQ | 0120-giac-3.js |
| lineFsMax | 8354 | 1 | — | 0120-giac-3.js |
| lineFsApply | 8355 | 8 | — | 0120-giac-3.js |
| lineSizeSheet | 8363 | 34 | sheetResolve | 0120-giac-3.js |
| historyMenu | 8397 | 92 | — | 0120-giac-3.js |
| functionOfX | 8492 | 8 | — | 0120-giac-3.js |
| outerParens | 8501 | 9 | — | 0120-giac-3.js |

### next steps and details (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| nextSteps | 8520 | 57 | — | 0130-next-steps-and-details-1.js |
| moneyOf | 8579 | 7 | — | 0130-next-steps-and-details-1.js |
| toolWith | 8589 | 9 | — | 0130-next-steps-and-details-1.js |
| convertWith | 8599 | 13 | — | 0130-next-steps-and-details-1.js |
| runStep | 8612 | 4 | — | 0130-next-steps-and-details-1.js |
| runStepOnly | 8616 | 11 | — | 0130-next-steps-and-details-1.js |
| keepWithOpts | 8628 | 10 | — | 0130-next-steps-and-details-1.js |
| refreshSteps | 8641 | 3 | — | 0130-next-steps-and-details-1.js |
| refreshStepsNow | 8644 | 13 | — | 0130-next-steps-and-details-1.js |
| vtDec | 8664 | 6 | — | 0130-next-steps-and-details-1.js |
| vtScale | 8670 | 1 | — | 0130-next-steps-and-details-1.js |
| vtText | 8671 | 6 | — | 0130-next-steps-and-details-1.js |
| vtXs | 8678 | 25 | — | 0130-next-steps-and-details-1.js |
| vtAsk | 8707 | 1 | — | 0130-next-steps-and-details-1.js |
| vtShown | 8708 | 4 | — | 0130-next-steps-and-details-1.js |
| vtValue | 8712 | 20 | — | 0130-next-steps-and-details-1.js |
| openValueTable | 8732 | 106 | — | 0130-next-steps-and-details-1.js |
| detailRows | 8847 | 40 | — | 0130-next-steps-and-details-1.js |
| openWhole | 8894 | 189 | wvCancel | 0130-next-steps-and-details-1.js |
| openDetails | 9083 | 64 | sheetResolve | 0130-next-steps-and-details-1.js |
| detailGraph | 9148 | 31 | — | 0130-next-steps-and-details-1.js |
| unitRows | 9180 | 21 | — | 0130-next-steps-and-details-1.js |
| rowActions | 9201 | 7 | — | 0130-next-steps-and-details-1.js |
| stepSplit | 10313 | 12 | — | 0140-next-steps-and-details-2.js |
| stepRaw | 10325 | 22 | — | 0140-next-steps-and-details-2.js |
| stepFits | 10348 | 2 | — | 0140-next-steps-and-details-2.js |
| factoredAnswer | 10351 | 1 | — | 0140-next-steps-and-details-2.js |
| stepJob | 10355 | 16 | — | 0140-next-steps-and-details-2.js |
| STEP_OPTS | 10372 | 1 | — | 0140-next-steps-and-details-2.js |
| stepKeepOpts | 10376 | 1 | — | 0140-next-steps-and-details-2.js |
| stepNum | 10377 | 12 | — | 0140-next-steps-and-details-2.js |
| stepValues | 10389 | 9 | — | 0140-next-steps-and-details-2.js |
| stepCheck | 10400 | 60 | — | 0140-next-steps-and-details-2.js |
| stepCheck2 | 10462 | 37 | — | 0140-next-steps-and-details-2.js |
| openSteps | 10501 | 128 | histPinned, sheetResolve | 0140-next-steps-and-details-2.js |
| historyChanged | 10630 | 7 | — | 0140-next-steps-and-details-2.js |

### a line of the history edited in place (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| showFromBand | 10672 | 7 | fromBand | 0150-a-line-of-the.js |
| hideFromBand | 10679 | 1 | fromBand | 0150-a-line-of-the.js |
| editFromBand | 10680 | 8 | — | 0150-a-line-of-the.js |
| ANGLE_NAME | 10693 | 1 | — | 0150-a-line-of-the.js |
| lineOpts | 10694 | 1 | — | 0150-a-line-of-the.js |
| angleNote | 10695 | 6 | — | 0150-a-line-of-the.js |
| startHistEdit | 10701 | 26 | histEdit | 0150-a-line-of-the.js |
| markEditing | 10727 | 1 | — | 0150-a-line-of-the.js |
| syncLiveRow | 10735 | 59 | — | 0150-a-line-of-the.js |
| liveCell | 10801 | 41 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| fromCell | 10843 | 7 | — | 0150-a-line-of-the.js |
| caretX | 10852 | 1 | — | 0150-a-line-of-the.js |
| liveCaret | 10861 | 9 | — | 0150-a-line-of-the.js |
| liveCellOff | 10870 | 7 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| cellSpot | 10880 | 14 | — | 0150-a-line-of-the.js |
| revealCaret | 10894 | 16 | histPinned | 0150-a-line-of-the.js |
| queueLive | 10910 | 1 | liveQ | 0150-a-line-of-the.js |
| endHistEdit | 10915 | 11 | histEdit | 0150-a-line-of-the.js |
| defName | 10927 | 1 | — | 0150-a-line-of-the.js |
| escRe | 10928 | 1 | — | 0150-a-line-of-the.js |
| ansUses | 10930 | 1 | — | 0150-a-line-of-the.js |
| keptUses | 10933 | 1 | — | 0150-a-line-of-the.js |
| askUsesOf | 10940 | 8 | — | 0150-a-line-of-the.js |
| mayHide | 10952 | 1 | — | 0150-a-line-of-the.js |
| fillUses | 10953 | 1 | — | 0150-a-line-of-the.js |
| usesNow | 10955 | 6 | — | 0150-a-line-of-the.js |
| refsAt | 10964 | 1 | — | 0150-a-line-of-the.js |
| ansGone | 10979 | 10 | — | 0150-a-line-of-the.js |
| ansIdx | 10990 | 1 | — | 0150-a-line-of-the.js |
| withAns | 10991 | 13 | — | 0150-a-line-of-the.js |
| editRefs | 11008 | 12 | — | 0150-a-line-of-the.js |
| ownAns | 11024 | 11 | — | 0150-a-line-of-the.js |
| memValue | 11039 | 7 | — | 0150-a-line-of-the.js |
| snapEntry | 11053 | 1 | — | 0150-a-line-of-the.js |
| putEntry | 11054 | 1 | — | 0150-a-line-of-the.js |
| recalcLine | 11056 | 42 | — | 0150-a-line-of-the.js |
| hasHistoryRoom | 11103 | 14 | — | 0150-a-line-of-the.js |
| editDependents | 11121 | 8 | — | 0150-a-line-of-the.js |
| dependentsOf | 11129 | 18 | — | 0150-a-line-of-the.js |
| isAnsNow | 11150 | 1 | — | 0150-a-line-of-the.js |
| engineAsHistory | 11151 | 11 | — | 0150-a-line-of-the.js |
| redrawEntries | 11162 | 9 | — | 0150-a-line-of-the.js |
| revealHistLine | 11175 | 33 | histPinned, histReveal | 0150-a-line-of-the.js |
| flashLines | 11209 | 11 | — | 0150-a-line-of-the.js |
| applyHistEdit | 11223 | 153 | histEdit | 0150-a-line-of-the.js |
| tapButton | 11377 | 6 | — | 0150-a-line-of-the.js |
| sheet | 11386 | 18 | sheetResolve | 0150-a-line-of-the.js |
| closeSheet | 11404 | 9 | sheetResolve | 0150-a-line-of-the.js |
| confirmSheet | 11413 | 3 | — | 0150-a-line-of-the.js |
| MOVED | 11434 | 6 | — | 0150-a-line-of-the.js |
| buildDrawer | 11440 | 21 | — | 0150-a-line-of-the.js |
| openDrawer | 11461 | 6 | — | 0150-a-line-of-the.js |
| closeDrawer | 11467 | 8 | — | 0150-a-line-of-the.js |
| historyActions | 11477 | 12 | — | 0150-a-line-of-the.js |
| menuAction | 11492 | 24 | — | 0150-a-line-of-the.js |
| emptyHistoryToast | 11524 | 5 | — | 0150-a-line-of-the.js |
| clearAllHistory | 11529 | 38 | clearUndo, histNo | 0150-a-line-of-the.js |
| remapRefsOutside | 11568 | 15 | undoText | 0150-a-line-of-the.js |
| layers | 11597 | 17 | — | 0150-a-line-of-the.js |
| panel | 11616 | 39 | — | 0150-a-line-of-the.js |
| pinAnswer | 11661 | 66 | — | 0150-a-line-of-the.js |
| fitTitle | 11730 | 7 | — | 0150-a-line-of-the.js |
| closePanel | 11738 | 13 | — | 0150-a-line-of-the.js |

### examples

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| takeNextOpts | 11759 | 1 | nextOpts | 0160-examples.js |
| STARTERS | 11764 | 14 | — | 0160-examples.js |
| runStarter | 11778 | 6 | nextOpts | 0160-examples.js |
| useExample | 11928 | 5 | — | 0160-examples.js |
| openExamples | 11933 | 31 | — | 0160-examples.js |

### catalogs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| loadCatalog | 11967 | 29 | — | 0170-catalogs.js |
| addRegionCurrency | 12002 | 7 | — | 0170-catalogs.js |
| catName | 12046 | 1 | — | 0170-catalogs.js |
| openCatalog | 12165 | 73 | — | 0170-catalogs.js |
| catalogRow | 12238 | 32 | — | 0170-catalogs.js |
| functionTemplate | 12272 | 11 | — | 0170-catalogs.js |
| useItem | 12283 | 5 | — | 0170-catalogs.js |
| unitText | 12325 | 5 | — | 0170-catalogs.js |
| loadSugData | 12330 | 7 | sugLoading | 0170-catalogs.js |
| buildSugData | 12337 | 26 | sugData | 0170-catalogs.js |
| sugContext | 12365 | 16 | — | 0170-catalogs.js |
| lookupUnit | 12381 | 15 | — | 0170-catalogs.js |
| unitsIn | 12398 | 14 | — | 0170-catalogs.js |
| unitNote | 12412 | 1 | — | 0170-catalogs.js |
| conversionChips | 12428 | 13 | — | 0170-catalogs.js |
| nameChips | 12443 | 40 | — | 0170-catalogs.js |
| unitCategory | 12484 | 4 | — | 0170-catalogs.js |
| showSuggest | 12488 | 11 | — | 0170-catalogs.js |
| applySuggest | 12500 | 16 | — | 0170-catalogs.js |
| ARG_WORDS | 12521 | 40 | — | 0170-catalogs.js |
| ARG_FUNCS | 12563 | 62 | — | 0170-catalogs.js |
| argContext | 12630 | 18 | — | 0170-catalogs.js |
| updateArgHint | 12648 | 32 | ahHidden, ahOpen | 0170-catalogs.js |
| updateSuggest | 12684 | 12 | — | 0170-catalogs.js |

### plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| kindName | 12712 | 1 | — | 0180-plot.js |
| topParts | 12714 | 12 | — | 0180-plot.js |
| topEquals | 12727 | 9 | — | 0180-plot.js |
| lineItems | 12739 | 28 | — | 0180-plot.js |
| equal2dKey | 12771 | 1 | — | 0180-plot.js |
| equal2dFor | 12772 | 9 | — | 0180-plot.js |
| plotItems | 12781 | 7 | — | 0180-plot.js |
| itemDefines | 12791 | 1 | — | 0180-plot.js |
| boxKind | 12805 | 1 | — | 0180-plot.js |
| tRange | 12807 | 1 | — | 0180-plot.js |
| sampleCurve | 12809 | 27 | — | 0180-plot.js |
| marchCells | 12838 | 48 | — | 0180-plot.js |
| gridAxis | 12886 | 1 | — | 0180-plot.js |
| computeImplicit | 12888 | 50 | — | 0180-plot.js |
| implicitWindow | 12939 | 8 | — | 0180-plot.js |
| shownExpr | 12950 | 1 | — | 0180-plot.js |
| setItems | 12951 | 29 | — | 0180-plot.js |

### sliders (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| slIsLetter | 12992 | 1 | — | 0190-sliders.js |
| sliderLetters | 12994 | 13 | — | 0190-sliders.js |
| withSliders | 13008 | 4 | — | 0190-sliders.js |
| sliderOf | 13015 | 9 | — | 0190-sliders.js |
| sliderSet | 13024 | 5 | — | 0190-sliders.js |
| sliderValues | 13029 | 5 | — | 0190-sliders.js |
| sliderShown | 13034 | 1 | — | 0190-sliders.js |
| sliderBox | 13037 | 125 | sheetResolve | 0190-sliders.js |
| sliderRedraw2d | 13163 | 22 | — | 0190-sliders.js |
| sliderGif | 13187 | 39 | — | 0190-sliders.js |
| frameWithBand | 13227 | 12 | — | 0190-sliders.js |
| closedCurve | 13241 | 6 | — | 0190-sliders.js |
| selfCrossings | 13253 | 35 | — | 0190-sliders.js |
| crossesItself | 13288 | 38 | — | 0190-sliders.js |
| overlapShare | 13329 | 36 | — | 0190-sliders.js |
| curvesBoxOf | 13365 | 1 | — | 0190-sliders.js |
| curveValue | 13366 | 16 | — | 0190-sliders.js |
| curveToolsChanged | 13382 | 23 | — | 0190-sliders.js |
| computeCurves | 13405 | 12 | — | 0190-sliders.js |
| curvesBox | 13418 | 8 | — | 0190-sliders.js |
| drawCurves | 13426 | 19 | — | 0190-sliders.js |
| nearestCurvePoint | 13446 | 10 | — | 0190-sliders.js |
| openPlot | 13456 | 204 | — | 0190-sliders.js |
| openPlotWith | 13668 | 30 | — | 0190-sliders.js |
| askEngine | 13704 | 4 | — | 0190-sliders.js |
| numValue | 13712 | 5 | — | 0190-sliders.js |
| exactText | 13718 | 4 | — | 0190-sliders.js |
| withoutC | 13725 | 8 | — | 0190-sliders.js |
| applyPending | 13734 | 45 | — | 0190-sliders.js |
| compute | 13779 | 98 | — | 0190-sliders.js |
| autoView | 13877 | 50 | — | 0190-sliders.js |
| ctlRoom | 13928 | 4 | — | 0190-sliders.js |
| withoutRoom | 13933 | 5 | — | 0190-sliders.js |
| gifRoom | 13939 | 5 | — | 0190-sliders.js |
| niceStep | 13944 | 6 | — | 0190-sliders.js |
| engineNum | 13951 | 3 | — | 0190-sliders.js |
| fmt | 13955 | 7 | — | 0190-sliders.js |
| gridValues | 13964 | 8 | — | 0190-sliders.js |
| viewOk | 13973 | 4 | — | 0190-sliders.js |
| draw | 13977 | 108 | — | 0190-sliders.js |
| drawAreaEdges | 14088 | 27 | — | 0190-sliders.js |
| shortValue | 14117 | 10 | — | 0190-sliders.js |
| zoom | 14127 | 11 | — | 0190-sliders.js |
| setupPlotGestures | 14158 | 134 | — | 0190-sliders.js |
| showPoint | 14292 | 22 | — | 0190-sliders.js |

### calculus in the 2D graph

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildCalc2d | 14318 | 45 | — | 0200-calculus-in-the-2d.js |
| measRound | 14366 | 1 | — | 0200-calculus-in-the-2d.js |
| measShow | 14367 | 4 | — | 0200-calculus-in-the-2d.js |
| measAnswer | 14372 | 13 | — | 0200-calculus-in-the-2d.js |
| measBegin | 14388 | 4 | — | 0200-calculus-in-the-2d.js |
| measSeen | 14392 | 1 | — | 0200-calculus-in-the-2d.js |
| buildMeasure2d | 14393 | 14 | — | 0200-calculus-in-the-2d.js |
| measTap | 14408 | 29 | — | 0200-calculus-in-the-2d.js |
| calcFunctionsChanged | 14437 | 6 | — | 0200-calculus-in-the-2d.js |
| drawTangent | 14447 | 17 | — | 0200-calculus-in-the-2d.js |
| markFeatures | 14468 | 42 | — | 0200-calculus-in-the-2d.js |

### integrals for lengths, areas, volumes and surfaces (exact or numeric)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| iOpts | 14520 | 1 | — | 0210-integrals-for-lengths-areas.js |
| sampleOpts | 14524 | 1 | — | 0210-integrals-for-lengths-areas.js |
| fullTurn | 14525 | 1 | — | 0210-integrals-for-lengths-areas.js |
| subXY | 14527 | 1 | — | 0210-integrals-for-lengths-areas.js |
| absBars | 14531 | 10 | — | 0210-integrals-for-lengths-areas.js |
| recipSqrt | 14542 | 10 | — | 0210-integrals-for-lengths-areas.js |
| symText | 14553 | 6 | — | 0210-integrals-for-lengths-areas.js |
| exactIntegral | 14564 | 23 | — | 0210-integrals-for-lengths-areas.js |
| sumVector | 14589 | 10 | — | 0210-integrals-for-lengths-areas.js |
| tsIntegral | 14604 | 19 | — | 0210-integrals-for-lengths-areas.js |
| tsResult | 14625 | 7 | — | 0210-integrals-for-lengths-areas.js |
| trustedDigits | 14632 | 1 | — | 0210-integrals-for-lengths-areas.js |
| gkParts | 14639 | 13 | — | 0210-integrals-for-lengths-areas.js |
| tsAnnulus | 14658 | 18 | — | 0210-integrals-for-lengths-areas.js |
| tsDisk | 14676 | 1 | — | 0210-integrals-for-lengths-areas.js |
| roundIntegrand | 14678 | 11 | — | 0210-integrals-for-lengths-areas.js |
| simpsonRect | 14691 | 27 | — | 0210-integrals-for-lengths-areas.js |
| fmtV | 14718 | 1 | — | 0210-integrals-for-lengths-areas.js |
| bestValue | 14720 | 4 | — | 0210-integrals-for-lengths-areas.js |
| sumValues | 14725 | 13 | — | 0210-integrals-for-lengths-areas.js |
| shownValue | 14738 | 1 | — | 0210-integrals-for-lengths-areas.js |
| valueShown | 14746 | 1 | — | 0210-integrals-for-lengths-areas.js |
| exactForm | 14748 | 6 | — | 0210-integrals-for-lengths-areas.js |

### only where the functions have real values (1.9.3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| simpleIn | 14767 | 22 | — | 0220-only-where-the-functions.js |
| realSamples | 14790 | 5 | — | 0220-only-where-the-functions.js |
| nonRealAt | 14796 | 6 | — | 0220-only-where-the-functions.js |
| realEdge | 14804 | 16 | — | 0220-only-where-the-functions.js |
| realIntervals | 14823 | 30 | — | 0220-only-where-the-functions.js |
| intersectParts | 14854 | 8 | — | 0220-only-where-the-functions.js |
| realParts | 14866 | 13 | — | 0220-only-where-the-functions.js |
| numberPartVec | 14879 | 1 | — | 0220-only-where-the-functions.js |
| limitNums | 14881 | 4 | — | 0220-only-where-the-functions.js |
| rangeNums | 14886 | 5 | — | 0220-only-where-the-functions.js |
| partsText | 14892 | 1 | — | 0220-only-where-the-functions.js |
| realNote | 14893 | 2 | — | 0220-only-where-the-functions.js |
| noRealText | 14895 | 1 | — | 0220-only-where-the-functions.js |
| infiniteText | 14896 | 1 | — | 0220-only-where-the-functions.js |
| symInfo | 14903 | 15 | — | 0220-only-where-the-functions.js |
| curveLength | 14921 | 24 | — | 0220-only-where-the-functions.js |
| computeLength | 14948 | 62 | — | 0220-only-where-the-functions.js |

### area (2D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildArea2d | 15016 | 62 | — | 0230-area.js |
| syncAreaBox | 15079 | 8 | — | 0230-area.js |
| setAreaOpen | 15089 | 11 | — | 0230-area.js |
| revToggled | 15102 | 11 | — | 0230-area.js |
| revFailed | 15121 | 6 | — | 0230-area.js |
| revLit | 15127 | 1 | — | 0230-area.js |
| revTo3d | 15128 | 25 | — | 0230-area.js |
| revHint | 15155 | 13 | — | 0230-area.js |
| revReady | 15170 | 7 | — | 0230-area.js |
| buildShapes | 15181 | 27 | — | 0230-area.js |
| buildShapes2d | 15208 | 1 | — | 0230-area.js |
| drawShape2d | 15211 | 10 | — | 0230-area.js |
| areaFunctionsChanged | 15222 | 23 | — | 0230-area.js |
| areaG | 15245 | 1 | — | 0230-area.js |
| areaTyped | 15249 | 1 | — | 0230-area.js |
| areaPairChanged | 15250 | 69 | — | 0230-area.js |
| areaEdgeMoved | 15322 | 16 | — | 0230-area.js |
| findCrossings | 15342 | 34 | — | 0230-area.js |
| crossingsOver | 15379 | 12 | — | 0230-area.js |
| niceNumber | 15393 | 14 | — | 0230-area.js |
| short | 15407 | 1 | — | 0230-area.js |
| numberPart | 15409 | 4 | — | 0230-area.js |
| splitRoots | 15414 | 8 | — | 0230-area.js |
| computeArea | 15425 | 11 | — | 0230-area.js |
| areaKey | 15437 | 4 | — | 0230-area.js |
| showAreaMode | 15441 | 7 | — | 0230-area.js |
| setAreaMode | 15448 | 11 | — | 0230-area.js |
| revealArea | 15460 | 9 | — | 0230-area.js |
| computeAreaOnly | 15470 | 75 | — | 0230-area.js |
| seriesY | 15547 | 11 | — | 0230-area.js |
| drawArea | 15558 | 88 | — | 0230-area.js |
| fmtK | 15647 | 5 | — | 0230-area.js |
| revState | 15653 | 4 | — | 0230-area.js |
| revUndoable | 15657 | 12 | — | 0230-area.js |
| revRestore | 15669 | 7 | — | 0230-area.js |
| revOpen | 15677 | 1 | — | 0230-area.js |

### solids of revolution (2D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| revParen | 15696 | 1 | — | 0240-solids-of-revolution.js |
| revMinus | 15697 | 1 | — | 0240-solids-of-revolution.js |
| revPretty | 15699 | 1 | — | 0240-solids-of-revolution.js |
| revArc | 15704 | 11 | — | 0240-solids-of-revolution.js |
| revAt | 15716 | 1 | — | 0240-solids-of-revolution.js |
| revSolve | 15719 | 10 | — | 0240-solids-of-revolution.js |
| revCuts | 15733 | 33 | — | 0240-solids-of-revolution.js |
| revSamplesOf | 15767 | 6 | — | 0240-solids-of-revolution.js |
| revPieces | 15774 | 5 | — | 0240-solids-of-revolution.js |
| revIntegral | 15782 | 19 | — | 0240-solids-of-revolution.js |
| revConst | 15802 | 5 | — | 0240-solids-of-revolution.js |
| revSolid | 15812 | 3 | — | 0240-solids-of-revolution.js |
| revWashers | 15816 | 54 | — | 0240-solids-of-revolution.js |
| pieceCuts | 15871 | 1 | — | 0240-solids-of-revolution.js |
| revShells | 15873 | 137 | — | 0240-solids-of-revolution.js |
| revSymmetric | 16011 | 13 | — | 0240-solids-of-revolution.js |
| computeSections | 16038 | 78 | — | 0240-solids-of-revolution.js |
| buildRevolution | 16119 | 141 | — | 0240-solids-of-revolution.js |
| revPappus | 16263 | 30 | — | 0240-solids-of-revolution.js |
| revRow | 16295 | 11 | — | 0240-solids-of-revolution.js |
| revShow | 16308 | 4 | — | 0240-solids-of-revolution.js |
| revCurves | 16324 | 1 | — | 0240-solids-of-revolution.js |
| canTurn | 16325 | 1 | — | 0240-solids-of-revolution.js |
| noFnReason | 16327 | 11 | — | 0240-solids-of-revolution.js |
| syncCurveMode | 16339 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidExprs | 16352 | 6 | — | 0240-solids-of-revolution.js |
| radValue | 16359 | 4 | — | 0240-solids-of-revolution.js |
| radText | 16363 | 5 | — | 0240-solids-of-revolution.js |
| curveSolidShape | 16374 | 204 | — | 0240-solids-of-revolution.js |
| curveEnd | 16580 | 16 | — | 0240-solids-of-revolution.js |
| computeCurveSolid | 16597 | 163 | iRad | 0240-solids-of-revolution.js |
| curveSurfRows | 16763 | 18 | — | 0240-solids-of-revolution.js |
| noSurfText | 16781 | 1 | — | 0240-solids-of-revolution.js |
| halfAngleSpeed | 16784 | 22 | — | 0240-solids-of-revolution.js |
| halfAnglePieces | 16808 | 18 | — | 0240-solids-of-revolution.js |
| curveSpeed | 16828 | 5 | — | 0240-solids-of-revolution.js |
| drawCurveSolid | 16835 | 23 | — | 0240-solids-of-revolution.js |
| curveSolid3d | 16860 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidModel | 16873 | 64 | — | 0240-solids-of-revolution.js |
| computeRevolution | 16939 | 112 | — | 0240-solids-of-revolution.js |
| drawRevAxis | 17053 | 28 | — | 0240-solids-of-revolution.js |

### partial derivatives (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| partialOf | 17088 | 13 | — | 0250-partial-derivatives.js |
| buildPartial3d | 17101 | 30 | — | 0250-partial-derivatives.js |
| partialSurfacesChanged | 17131 | 8 | — | 0250-partial-derivatives.js |

### volume (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SHAPES3D | 17153 | 1 | — | 0260-volume.js |
| shapeTo3d | 17155 | 7 | — | 0260-volume.js |
| buildVolume3d | 17162 | 143 | — | 0260-volume.js |
| volumeAuto | 17307 | 10 | — | 0260-volume.js |
| volumeAndSurface | 17319 | 6 | — | 0260-volume.js |
| drawSphere | 17327 | 25 | — | 0260-volume.js |
| clearVolume | 17353 | 8 | — | 0260-volume.js |
| setVolumeShade | 17363 | 15 | — | 0260-volume.js |
| solidNow | 17386 | 7 | — | 0260-volume.js |
| showSolidValues | 17393 | 17 | — | 0260-volume.js |
| solidRefresh | 17411 | 4 | — | 0260-volume.js |
| closeVolumeBox | 17416 | 6 | — | 0260-volume.js |
| volumeSurfacesChanged | 17423 | 30 | — | 0260-volume.js |
| volumeSetup | 17454 | 10 | — | 0260-volume.js |
| realRegion | 17474 | 10 | — | 0260-volume.js |
| findRealRegion | 17484 | 58 | — | 0260-volume.js |
| signChanges | 17543 | 9 | — | 0260-volume.js |
| polar | 17552 | 1 | — | 0260-volume.js |
| regionExpr | 17555 | 6 | — | 0260-volume.js |
| regionNumeric | 17563 | 10 | — | 0260-volume.js |
| regionDigits | 17574 | 1 | — | 0260-volume.js |
| regionExact | 17580 | 1 | — | 0260-volume.js |
| regionIntegral | 17583 | 9 | — | 0260-volume.js |
| aboutValue | 17593 | 1 | — | 0260-volume.js |
| computeVolume | 17596 | 32 | — | 0260-volume.js |
| encOffer | 17631 | 9 | — | 0260-volume.js |
| computeSurface | 17642 | 64 | — | 0260-volume.js |
| encD | 17729 | 1 | — | 0260-volume.js |
| encGrid | 17731 | 5 | — | 0260-volume.js |
| encParts | 17737 | 22 | — | 0260-volume.js |
| encEdge | 17761 | 14 | — | 0260-volume.js |
| nearSimples | 17776 | 12 | — | 0260-volume.js |
| nearSimple | 17788 | 1 | — | 0260-volume.js |
| shiftSq | 17790 | 1 | — | 0260-volume.js |
| encValues | 17792 | 1 | — | 0260-volume.js |
| encRound | 17794 | 39 | — | 0260-volume.js |
| encRect | 17835 | 33 | — | 0260-volume.js |
| encSum | 17870 | 28 | — | 0260-volume.js |
| encNumeric | 17900 | 6 | — | 0260-volume.js |
| encText | 17907 | 12 | — | 0260-volume.js |
| encExpr | 17921 | 13 | — | 0260-volume.js |
| encIntegral | 17936 | 20 | — | 0260-volume.js |
| encRegion | 17959 | 34 | — | 0260-volume.js |
| computeEnclosed | 17994 | 73 | — | 0260-volume.js |

### regions given by formulas (3D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| AND_WORD | 18084 | 1 | — | 0270-regions-given-by-formulas.js |
| CUS_DEF | 18085 | 2 | — | 0270-regions-given-by-formulas.js |
| splitAtE | 18098 | 10 | — | 0270-regions-given-by-formulas.js |
| parseIneqs | 18110 | 20 | — | 0270-regions-given-by-formulas.js |
| cusP | 18131 | 1 | — | 0270-regions-given-by-formulas.js |
| customRegion | 18133 | 97 | — | 0270-regions-given-by-formulas.js |
| ineqPieces | 18232 | 69 | — | 0270-regions-given-by-formulas.js |
| tsGrid | 18304 | 17 | — | 0270-regions-given-by-formulas.js |
| TS_T | 18321 | 1 | — | 0270-regions-given-by-formulas.js |
| TS_W | 18321 | 1 | — | 0270-regions-given-by-formulas.js |
| pieceExpr | 18323 | 7 | — | 0270-regions-given-by-formulas.js |
| pieceGrid | 18330 | 14 | — | 0270-regions-given-by-formulas.js |
| pieceText | 18345 | 7 | — | 0270-regions-given-by-formulas.js |
| cusBest | 18353 | 4 | — | 0270-regions-given-by-formulas.js |
| cusIntegral | 18359 | 32 | — | 0270-regions-given-by-formulas.js |
| cusGridIntegral | 18393 | 9 | — | 0270-regions-given-by-formulas.js |
| cusShade | 18403 | 11 | — | 0270-regions-given-by-formulas.js |
| computeCustom | 18415 | 80 | — | 0270-regions-given-by-formulas.js |
| encFits | 18499 | 1 | — | 0270-regions-given-by-formulas.js |
| plotExprs | 18505 | 8 | — | 0270-regions-given-by-formulas.js |
| plotNote | 18514 | 12 | — | 0270-regions-given-by-formulas.js |

### samples for the graphs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| sampleExprs | 18587 | 1 | — | 0280-samples-for-the-graphs.js |
| thumbContext | 18589 | 8 | — | 0280-samples-for-the-graphs.js |
| thumbCurve | 18598 | 25 | — | 0280-samples-for-the-graphs.js |
| thumb2d | 18623 | 29 | — | 0280-samples-for-the-graphs.js |
| thumb3d | 18654 | 65 | — | 0280-samples-for-the-graphs.js |
| buildSamples | 18720 | 17 | — | 0280-samples-for-the-graphs.js |
| seeGraphFrom | 18740 | 13 | — | 0280-samples-for-the-graphs.js |
| drawSample2d | 18753 | 4 | — | 0280-samples-for-the-graphs.js |
| lnum | 18764 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonDot | 18765 | 6 | — | 0280-samples-for-the-graphs.js |
| fact | 18771 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonKey | 18821 | 1 | — | 0280-samples-for-the-graphs.js |
| drawLesson2d | 18822 | 5 | — | 0280-samples-for-the-graphs.js |
| lessonUpdate | 18828 | 23 | — | 0280-samples-for-the-graphs.js |
| lessonKeep | 18852 | 9 | — | 0280-samples-for-the-graphs.js |
| drawSample3d | 18861 | 18 | — | 0280-samples-for-the-graphs.js |

### 3D plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| VIEWS3D | 18892 | 6 | — | 0290-3d-plot-1.js |
| resetView3d | 18899 | 1 | — | 0290-3d-plot-1.js |
| endTurn3d | 18902 | 6 | — | 0290-3d-plot-1.js |
| setView3d | 18909 | 17 | — | 0290-3d-plot-1.js |
| closeViewMenu3d | 18927 | 4 | — | 0290-3d-plot-1.js |
| toggleViewMenu3d | 18931 | 14 | — | 0290-3d-plot-1.js |
| keptLines | 18955 | 6 | — | 0290-3d-plot-1.js |
| viridis | 18962 | 5 | — | 0290-3d-plot-1.js |
| hexRgb | 18967 | 1 | — | 0290-3d-plot-1.js |
| build3d | 18968 | 183 | — | 0290-3d-plot-1.js |
| zRange3d | 19152 | 11 | — | 0290-3d-plot-1.js |
| openPlot3dWith | 19165 | 49 | — | 0290-3d-plot-1.js |
| endRev3d | 19215 | 6 | — | 0290-3d-plot-1.js |
| showBack3d | 19223 | 9 | — | 0290-3d-plot-1.js |
| openSolid3d | 19239 | 32 | — | 0290-3d-plot-1.js |
| showModel3d | 19273 | 16 | — | 0290-3d-plot-1.js |
| realHost | 19291 | 1 | — | 0290-3d-plot-1.js |
| syncRealRow | 19292 | 5 | — | 0290-3d-plot-1.js |
| loadReal | 19299 | 4 | — | 0290-3d-plot-1.js |
| realMesh | 19305 | 11 | — | 0290-3d-plot-1.js |
| realTexts | 19317 | 5 | — | 0290-3d-plot-1.js |
| openReal | 19322 | 11 | — | 0290-3d-plot-1.js |
| realArrived | 19337 | 18 | realLast | 0290-3d-plot-1.js |
| syncSecRow | 19356 | 16 | — | 0290-3d-plot-1.js |
| syncSeeRow | 19377 | 47 | — | 0290-3d-plot-1.js |
| seeSomething | 19427 | 10 | — | 0290-3d-plot-1.js |
| labText | 19438 | 1 | — | 0290-3d-plot-1.js |
| levelStep | 19441 | 1 | — | 0290-3d-plot-1.js |
| syncLevelRow | 19442 | 9 | — | 0290-3d-plot-1.js |
| setLevel3d | 19453 | 13 | — | 0290-3d-plot-1.js |
| modelValuesChanged | 19468 | 4 | — | 0290-3d-plot-1.js |
| startFill | 19473 | 17 | — | 0290-3d-plot-1.js |
| endModel3d | 19492 | 13 | — | 0290-3d-plot-1.js |
| nearLevel3d | 19507 | 16 | — | 0290-3d-plot-1.js |
| DIG_KINDS | 19536 | 1 | — | 0290-3d-plot-1.js |
| DIG_DEF | 19538 | 1 | — | 0290-3d-plot-1.js |
| digEngineMax | 19540 | 1 | — | 0290-3d-plot-1.js |
| digits | 19542 | 9 | — | 0290-3d-plot-1.js |
| digitsGroupChanged | 19552 | 1 | — | 0290-3d-plot-1.js |
| digSpecPic | 19556 | 5 | — | 0290-3d-plot-1.js |
| digRound | 19563 | 29 | — | 0290-3d-plot-1.js |
| digText | 19593 | 8 | — | 0290-3d-plot-1.js |
| digPic | 19602 | 1 | — | 0290-3d-plot-1.js |
| geoKind | 19604 | 1 | — | 0290-3d-plot-1.js |
| csvNum | 19606 | 1 | — | 0290-3d-plot-1.js |
| digitsChanged | 19610 | 8 | — | 0290-3d-plot-1.js |
| digitsGroupRows | 19622 | 79 | — | 0290-3d-plot-1.js |
| points3dData | 19702 | 7 | — | 0290-3d-plot-1.js |
| sliderRedraw3d | 19711 | 15 | — | 0290-3d-plot-1.js |
| frame3d | 19727 | 7 | — | 0290-3d-plot-1.js |
| compute3d | 19734 | 170 | — | 0290-3d-plot-1.js |
| legend3d | 19907 | 22 | — | 0290-3d-plot-1.js |
| joinedSolid | 19934 | 25 | — | 0290-3d-plot-1.js |
| mirroredPairs | 19963 | 18 | — | 0290-3d-plot-1.js |
| meetMirrored | 19984 | 11 | — | 0290-3d-plot-1.js |
| withPairs | 19996 | 10 | — | 0290-3d-plot-1.js |
| solidColors | 20009 | 5 | — | 0290-3d-plot-1.js |
| refineClips | 20022 | 56 | — | 0290-3d-plot-1.js |
| batchOf | 20082 | 1 | — | 0290-3d-plot-1.js |
| rimJobs | 20085 | 12 | — | 0290-3d-plot-1.js |
| specRims | 20114 | 73 | — | 0290-3d-plot-1.js |
| guessRims | 20192 | 25 | — | 0290-3d-plot-1.js |
| refineRims | 20223 | 35 | — | 0290-3d-plot-1.js |
| refineMirrored | 20265 | 38 | — | 0290-3d-plot-1.js |
| keepEqual3d | 20311 | 4 | — | 0290-3d-plot-1.js |
| keepRims3d | 20318 | 6 | — | 0290-3d-plot-1.js |
| rimsKept | 20324 | 9 | — | 0290-3d-plot-1.js |
| setEqual3d | 20333 | 5 | — | 0290-3d-plot-1.js |
| equal3dNow | 20338 | 6 | — | 0290-3d-plot-1.js |
| clearMark3d | 20344 | 1 | — | 0290-3d-plot-1.js |
| zoom3d | 20345 | 1 | — | 0290-3d-plot-1.js |
| requestDraw3d | 20346 | 1 | — | 0290-3d-plot-1.js |
| cssRgb | 20350 | 1 | — | 0290-3d-plot-1.js |
| mixRgb | 20351 | 1 | — | 0290-3d-plot-1.js |
| hslRgb | 20352 | 4 | — | 0290-3d-plot-1.js |
| volumeColor | 20360 | 31 | — | 0300-3d-plot-2.js |
| triBuf | 20412 | 12 | — | 0300-3d-plot-2.js |
| lampMap | 20436 | 50 | — | 0300-3d-plot-2.js |
| lampLit | 20493 | 28 | — | 0300-3d-plot-2.js |
| boxBlur | 20523 | 16 | — | 0300-3d-plot-2.js |
| floorShadow | 20554 | 23 | — | 0300-3d-plot-2.js |
| lampInBox | 20578 | 4 | — | 0300-3d-plot-2.js |
| floorLayer | 20585 | 54 | — | 0300-3d-plot-2.js |
| smoothStep | 20640 | 1 | — | 0300-3d-plot-2.js |
| surfacePaint | 20647 | 177 | — | 0300-3d-plot-2.js |
| matLook | 20858 | 9 | — | 0300-3d-plot-2.js |
| gl3dGroups | 20877 | 41 | — | 0300-3d-plot-2.js |
| gl3dWanted | 20920 | 1 | — | 0300-3d-plot-2.js |
| devFlag | 20923 | 1 | — | 0300-3d-plot-2.js |
| gl3dReady | 20924 | 1 | — | 0300-3d-plot-2.js |
| gl3dHide | 20926 | 1 | — | 0300-3d-plot-2.js |
| techBadgeText | 20930 | 6 | — | 0300-3d-plot-2.js |
| techBadge3d | 20936 | 14 | — | 0300-3d-plot-2.js |
| gl3dInit | 21051 | 48 | — | 0300-3d-plot-2.js |
| gl3dPeelTargets | 21100 | 11 | — | 0300-3d-plot-2.js |
| gl3dPaint | 21120 | 133 | — | 0300-3d-plot-2.js |
| parabolaSlope | 21255 | 9 | — | 0300-3d-plot-2.js |
| gridNormals | 21268 | 41 | — | 0300-3d-plot-2.js |
| rimModel | 21325 | 101 | — | 0300-3d-plot-2.js |
| liquidMesh | 21446 | 161 | — | 0300-3d-plot-2.js |
| rasterTri | 21611 | 34 | — | 0300-3d-plot-2.js |
| liquidPaint | 21654 | 195 | EXPT | 0310-3d-plot-3.js |
| startGrow | 21854 | 21 | — | 0310-3d-plot-3.js |
| showAngle3d | 21875 | 1 | — | 0310-3d-plot-3.js |
| setAngle3d | 21877 | 8 | — | 0310-3d-plot-3.js |
| shadowCrossFade | 21888 | 13 | — | 0310-3d-plot-3.js |
| turnShadow | 21907 | 16 | — | 0310-3d-plot-3.js |
| newMesh | 21938 | 1 | — | 0310-3d-plot-3.js |
| pp | 21940 | 1 | — | 0310-3d-plot-3.js |
| lineSeg | 21943 | 5 | — | 0310-3d-plot-3.js |
| curveSeg | 21950 | 8 | — | 0310-3d-plot-3.js |
| arcSeg | 21960 | 5 | — | 0310-3d-plot-3.js |
| earClip | 21967 | 32 | — | 0310-3d-plot-3.js |
| revolve | 22005 | 39 | — | 0310-3d-plot-3.js |
| profileOutline | 22045 | 7 | — | 0310-3d-plot-3.js |
| scaleMesh | 22053 | 5 | — | 0310-3d-plot-3.js |
| extrude | 22060 | 30 | — | 0310-3d-plot-3.js |
| rgbCss | 22090 | 1 | — | 0310-3d-plot-3.js |
| modelColors | 22092 | 5 | — | 0310-3d-plot-3.js |
| headPts | 22099 | 5 | — | 0310-3d-plot-3.js |
| pfSimplify | 22116 | 14 | — | 0310-3d-plot-3.js |
| profileModel | 22130 | 67 | — | 0310-3d-plot-3.js |
| shapeModel | 22205 | 110 | — | 0310-3d-plot-3.js |
| tankModel | 22320 | 69 | — | 0310-3d-plot-3.js |
| standingLiquid | 22390 | 26 | — | 0310-3d-plot-3.js |
| lyingLiquid | 22419 | 50 | — | 0310-3d-plot-3.js |
| meshToTris | 22472 | 20 | — | 0310-3d-plot-3.js |
| glassPaint | 22497 | 58 | — | 0310-3d-plot-3.js |
| seamPath | 22556 | 9 | — | 0310-3d-plot-3.js |
| modelOverlay | 22568 | 251 | — | 0310-3d-plot-3.js |
| modelData | 22820 | 4 | — | 0310-3d-plot-3.js |
| draw3d | 22824 | 782 | — | 0320-3d-plot-4.js |
| buildMeasure3d | 23607 | 13 | — | 0320-3d-plot-4.js |
| measTap3d | 23620 | 21 | — | 0320-3d-plot-4.js |
| pick3d | 23641 | 25 | — | 0320-3d-plot-4.js |
| setup3dGestures | 23672 | 102 | — | 0320-3d-plot-4.js |

### shapes: area, length, volume

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| HEAD_TYPES | 23892 | 1 | — | 0330-shapes-area-length-volume.js |
| HEAD_MORE | 23893 | 1 | — | 0330-shapes-area-length-volume.js |
| headGeo | 23895 | 8 | — | 0330-shapes-area-length-volume.js |
| glPiece | 23904 | 1 | — | 0330-shapes-area-length-volume.js |
| glSum | 23905 | 1 | — | 0330-shapes-area-length-volume.js |
| circleSeg | 23907 | 1 | — | 0330-shapes-area-length-volume.js |
| headVolume | 23910 | 1 | — | 0330-shapes-area-length-volume.js |
| headStanding | 23911 | 6 | — | 0330-shapes-area-length-volume.js |
| headLying | 23917 | 10 | — | 0330-shapes-area-length-volume.js |
| headTank | 23928 | 1 | — | 0330-shapes-area-length-volume.js |
| headTankV | 23929 | 13 | — | 0330-shapes-area-length-volume.js |
| headTankTop | 23942 | 1 | — | 0330-shapes-area-length-volume.js |
| headSizes | 23975 | 14 | — | 0330-shapes-area-length-volume.js |
| headRow | 23989 | 19 | — | 0330-shapes-area-length-volume.js |
| tankHeadPic | 24009 | 19 | — | 0330-shapes-area-length-volume.js |
| tankPic | 24032 | 22 | — | 0330-shapes-area-length-volume.js |
| gaussLegendre | 24056 | 17 | — | 0330-shapes-area-length-volume.js |
| ellipsoidAreaNum | 24077 | 13 | — | 0330-shapes-area-length-volume.js |
| ellipsoidArea | 24092 | 13 | — | 0330-shapes-area-length-volume.js |
| tankTop | 24112 | 1 | — | 0330-shapes-area-length-volume.js |
| geoValue | 24138 | 7 | — | 0330-shapes-area-length-volume.js |
| geoSizeProblem | 24148 | 22 | — | 0330-shapes-area-length-volume.js |
| geoProblem | 24171 | 10 | — | 0330-shapes-area-length-volume.js |
| geoLimits | 24184 | 23 | — | 0330-shapes-area-length-volume.js |
| openShapes | 24210 | 520 | — | 0330-shapes-area-length-volume.js |

### solid from a profile (1.12.0, D2; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| PF_EX | 24740 | 5 | — | 0340-solid-from-a-profile.js |
| PF_ROWS200 | 24746 | 1 | — | 0340-solid-from-a-profile.js |
| pfPoints | 24748 | 18 | — | 0340-solid-from-a-profile.js |
| pfShape | 24767 | 57 | — | 0340-solid-from-a-profile.js |
| pfExact | 24825 | 2 | — | 0340-solid-from-a-profile.js |
| pfSurfaceExact | 24829 | 5 | — | 0340-solid-from-a-profile.js |
| pfDensityText | 24835 | 7 | — | 0340-solid-from-a-profile.js |
| pfDensity | 24843 | 12 | — | 0340-solid-from-a-profile.js |
| openProfileTool | 24855 | 196 | — | 0340-solid-from-a-profile.js |

### sharing the graphs (1.12.0, D4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| shareApi | 25058 | 1 | — | 0350-sharing-the-graphs.js |
| legendWords | 25061 | 1 | — | 0350-sharing-the-graphs.js |
| shareMark | 25064 | 1 | — | 0350-sharing-the-graphs.js |
| shareFull | 25065 | 1 | — | 0350-sharing-the-graphs.js |
| graphPng | 25066 | 25 | — | 0350-sharing-the-graphs.js |
| drawMark | 25092 | 5 | — | 0350-sharing-the-graphs.js |
| wrapText | 25099 | 12 | — | 0350-sharing-the-graphs.js |
| cardCanvas | 25111 | 8 | — | 0350-sharing-the-graphs.js |
| answerPng | 25120 | 19 | — | 0350-sharing-the-graphs.js |
| tablePng | 25140 | 22 | — | 0350-sharing-the-graphs.js |
| shareData | 25163 | 6 | — | 0350-sharing-the-graphs.js |
| shareGraph2d | 25169 | 4 | — | 0350-sharing-the-graphs.js |
| shareGraph3d | 25173 | 16 | sheetResolve | 0350-sharing-the-graphs.js |
| gif3d | 25192 | 35 | — | 0350-sharing-the-graphs.js |
| gifEncode | 25230 | 43 | — | 0350-sharing-the-graphs.js |
| gifLzw | 25274 | 18 | — | 0350-sharing-the-graphs.js |

### STL for 3D printers (1.12.0, D3; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stlShow | 25308 | 1 | — | 0360-stl-for-3d-printers.js |
| meshNew | 25310 | 1 | — | 0360-stl-for-3d-printers.js |
| meshPt | 25311 | 6 | — | 0360-stl-for-3d-printers.js |
| meshTri | 25317 | 1 | — | 0360-stl-for-3d-printers.js |
| meshRevolve | 25319 | 10 | — | 0360-stl-for-3d-printers.js |
| meshLoft | 25331 | 12 | — | 0360-stl-for-3d-printers.js |
| meshDone | 25344 | 12 | — | 0360-stl-for-3d-printers.js |
| meshVolume | 25356 | 9 | — | 0360-stl-for-3d-printers.js |
| meshCheck | 25367 | 18 | — | 0360-stl-for-3d-printers.js |
| stlText | 25386 | 12 | — | 0360-stl-for-3d-printers.js |
| polySimplify | 25399 | 20 | — | 0360-stl-for-3d-printers.js |
| stlSamples | 25421 | 5 | — | 0360-stl-for-3d-printers.js |
| stlAt | 25428 | 11 | — | 0360-stl-for-3d-printers.js |
| stlGrid | 25440 | 1 | — | 0360-stl-for-3d-printers.js |
| stlMeridians | 25445 | 44 | — | 0360-stl-for-3d-printers.js |
| stlSections | 25490 | 25 | — | 0360-stl-for-3d-printers.js |
| stlProfilePoly | 25518 | 13 | — | 0360-stl-for-3d-printers.js |
| stlBuild | 25533 | 35 | — | 0360-stl-for-3d-printers.js |
| openStlSheet | 25570 | 55 | savingWhat, sheetResolve | 0360-stl-for-3d-printers.js |

### volume from measured values (1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSections | 25638 | 212 | — | 0370-volume-from-measured-values.js |
| showSphere | 25851 | 8 | — | 0370-volume-from-measured-values.js |

### user definitions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| userDefs | 25876 | 14 | — | 0380-user-definitions.js |
| noteNames | 25891 | 10 | — | 0380-user-definitions.js |
| defineAgain | 25907 | 26 | — | 0380-user-definitions.js |
| renameDef | 25937 | 9 | — | 0380-user-definitions.js |
| deletedNotSaved | 25946 | 1 | — | 0380-user-definitions.js |
| openDefs | 25947 | 146 | — | 0380-user-definitions.js |
| updateVarsBtn | 26094 | 7 | — | 0380-user-definitions.js |
| invalidateCatalogs | 26102 | 16 | sugData, sugLoading | 0380-user-definitions.js |

### exchange rates

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fmtTime | 26121 | 9 | — | 0390-exchange-rates.js |
| openRates | 26130 | 27 | ratesTime | 0390-exchange-rates.js |

### history: search, selection (1.12.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| histFiltered | 26164 | 1 | — | 0400-history-search-selection.js |
| foundLines | 26174 | 1 | — | 0400-history-search-selection.js |
| selectFound | 26175 | 5 | — | 0400-history-search-selection.js |
| openHistSearch | 26184 | 11 | histQuery | 0400-history-search-selection.js |
| closeHistSearch | 26195 | 10 | histQuery | 0400-history-search-selection.js |
| filterHistory | 26205 | 25 | — | 0400-history-search-selection.js |
| openHistSelect | 26249 | 21 | histSel, selLast | 0400-history-search-selection.js |
| closeHistSelect | 26270 | 12 | histSel | 0400-history-search-selection.js |
| toggleSelected | 26282 | 10 | selLast | 0400-history-search-selection.js |
| selectRange | 26295 | 11 | selLast | 0400-history-search-selection.js |
| selKindOf | 26308 | 1 | — | 0400-history-search-selection.js |
| updateSelected | 26309 | 28 | — | 0400-history-search-selection.js |
| selKey | 26342 | 1 | — | 0400-history-search-selection.js |
| selJudge | 26343 | 23 | — | 0400-history-search-selection.js |
| selUnitsWhy | 26367 | 18 | — | 0400-history-search-selection.js |
| lineDecimal | 26392 | 5 | — | 0400-history-search-selection.js |
| answerNumber | 26400 | 24 | — | 0400-history-search-selection.js |
| valueNumber | 26428 | 6 | — | 0400-history-search-selection.js |
| numbersOf | 26436 | 12 | — | 0400-history-search-selection.js |
| selMore | 26448 | 72 | — | 0400-history-search-selection.js |
| numbersTo | 26521 | 5 | — | 0400-history-search-selection.js |
| copySelected | 26526 | 6 | — | 0400-history-search-selection.js |
| sheetNumber | 26538 | 1 | — | 0400-history-search-selection.js |
| tableAnswer | 26539 | 13 | — | 0400-history-search-selection.js |
| tableExpr | 26555 | 9 | — | 0400-history-search-selection.js |
| copySelectedTable | 26564 | 24 | — | 0400-history-search-selection.js |
| promptSheet | 26589 | 19 | sheetResolve | 0400-history-search-selection.js |

### memory keys

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildMemRow | 26614 | 12 | — | 0410-memory-keys.js |
| showMemory | 26626 | 6 | — | 0410-memory-keys.js |
| memOp | 26638 | 17 | memory | 0410-memory-keys.js |
| memRecall | 26655 | 3 | — | 0410-memory-keys.js |
| memAdd | 26658 | 14 | memory | 0410-memory-keys.js |

### what is new

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| NEWS | 26708 | 13 | — | 0420-what-is-new.js |
| NEWS_21 | 26725 | 9 | — | 0420-what-is-new.js |
| newsOlder | 26735 | 5 | — | 0420-what-is-new.js |
| tryTextbook | 26741 | 5 | — | 0420-what-is-new.js |
| closeNews | 26748 | 1 | newsCard | 0420-what-is-new.js |
| showNews | 26749 | 30 | newsCard, newsShown | 0420-what-is-new.js |

### display digits per screen (feature/screen-digits)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| DIGIT_SCREENS | 26794 | 19 | — | 0430-display-digits-per-screen.js |
| inGroup | 26817 | 1 | — | 0430-display-digits-per-screen.js |
| digitScreen | 26818 | 1 | — | 0430-display-digits-per-screen.js |
| digitsChosen | 26821 | 10 | — | 0430-display-digits-per-screen.js |
| digitsIsChanged | 26832 | 1 | — | 0430-display-digits-per-screen.js |
| digitsMax | 26834 | 4 | — | 0430-display-digits-per-screen.js |
| regionCurrency | 26863 | 9 | — | 0430-display-digits-per-screen.js |
| currencyDecimals | 26873 | 4 | — | 0430-display-digits-per-screen.js |
| MONEY | 26878 | 1 | moneyCur | 0430-display-digits-per-screen.js |
| roundDigits | 26887 | 48 | — | 0430-display-digits-per-screen.js |
| jsDigits | 26937 | 1 | — | 0430-display-digits-per-screen.js |
| groupedNum | 26939 | 12 | — | 0430-display-digits-per-screen.js |
| digitsRule | 26955 | 6 | — | 0430-display-digits-per-screen.js |
| digitsMark | 26964 | 1 | digitsSeen | 0430-display-digits-per-screen.js |
| fmtDigits | 26973 | 10 | — | 0430-display-digits-per-screen.js |
| fmtDigitsDec | 26991 | 21 | — | 0430-display-digits-per-screen.js |
| decSmall | 27013 | 12 | — | 0430-display-digits-per-screen.js |
| shownBeforeValue | 27031 | 7 | — | 0430-display-digits-per-screen.js |
| shownBefore | 27040 | 15 | — | 0430-display-digits-per-screen.js |
| seenExact | 27057 | 1 | — | 0430-display-digits-per-screen.js |
| rowDigits | 27060 | 1 | — | 0430-display-digits-per-screen.js |
| decimalsOf | 27066 | 5 | — | 0430-display-digits-per-screen.js |
| digitsPrecision | 27075 | 9 | — | 0430-display-digits-per-screen.js |
| shownRule | 27085 | 5 | — | 0430-display-digits-per-screen.js |
| digitsText | 27096 | 22 | — | 0430-display-digits-per-screen.js |
| digitsAuto | 27120 | 21 | — | 0430-display-digits-per-screen.js |
| digitsDesc | 27141 | 1 | — | 0430-display-digits-per-screen.js |
| digitsNow | 27142 | 13 | — | 0430-display-digits-per-screen.js |
| digitsClearAll | 27156 | 4 | — | 0430-display-digits-per-screen.js |
| screenDigitsChanged | 27162 | 5 | — | 0430-display-digits-per-screen.js |
| digitsButton | 27168 | 11 | — | 0430-display-digits-per-screen.js |
| digitsSheet | 27183 | 93 | sheetResolve | 0430-display-digits-per-screen.js |

### everyday calculations (1.12.0, C1)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rowExact | 27287 | 7 | — | 0440-everyday-calculations.js |
| fmtNum | 27294 | 8 | — | 0440-everyday-calculations.js |
| boxAmount | 27322 | 4 | — | 0440-everyday-calculations.js |
| readBox | 27328 | 4 | — | 0440-everyday-calculations.js |
| boxExpr | 27337 | 4 | — | 0440-everyday-calculations.js |
| boxDec | 27344 | 4 | — | 0440-everyday-calculations.js |
| decOf | 27353 | 3 | — | 0440-everyday-calculations.js |
| decShown | 27358 | 1 | — | 0440-everyday-calculations.js |
| nfKey | 27363 | 1 | — | 0440-everyday-calculations.js |
| nfOf | 27364 | 1 | — | 0440-everyday-calculations.js |
| swapNumFmt | 27365 | 7 | — | 0440-everyday-calculations.js |
| numBox | 27374 | 1 | — | 0440-everyday-calculations.js |
| boxReading | 27379 | 10 | — | 0440-everyday-calculations.js |
| plainNum | 27390 | 1 | — | 0440-everyday-calculations.js |
| convertBox | 27397 | 23 | — | 0440-everyday-calculations.js |
| boxLines | 27421 | 1 | — | 0440-everyday-calculations.js |
| heldBox | 27424 | 12 | — | 0440-everyday-calculations.js |
| toolSaved | 27441 | 18 | — | 0440-everyday-calculations.js |
| approxExpr | 27472 | 1 | — | 0440-everyday-calculations.js |
| fmtMoney | 27479 | 1 | — | 0440-everyday-calculations.js |
| coreMoney | 27482 | 1 | — | 0440-everyday-calculations.js |
| settingsNow | 27485 | 1 | — | 0440-everyday-calculations.js |
| moneyStepText | 27489 | 1 | — | 0440-everyday-calculations.js |
| numFmtTools | 27500 | 19 | — | 0440-everyday-calculations.js |
| simpleTool | 27519 | 217 | — | 0440-everyday-calculations.js |
| showTable | 27738 | 15 | — | 0440-everyday-calculations.js |
| csvCell | 27756 | 1 | — | 0440-everyday-calculations.js |
| csvText | 27758 | 3 | — | 0440-everyday-calculations.js |
| csvRead | 27766 | 3 | — | 0440-everyday-calculations.js |
| csvKeys | 27769 | 1 | — | 0440-everyday-calculations.js |
| csvAt | 27778 | 5 | — | 0440-everyday-calculations.js |
| tableCsvChecked | 27785 | 7 | — | 0440-everyday-calculations.js |
| saveTableCsv | 27792 | 19 | savingWhat | 0440-everyday-calculations.js |
| ROUNDING | 27820 | 1 | — | 0440-everyday-calculations.js |
| unitWord | 27821 | 1 | — | 0440-everyday-calculations.js |
| unitButtons | 27825 | 9 | — | 0440-everyday-calculations.js |
| addUnit | 27837 | 12 | — | 0440-everyday-calculations.js |
| openPriceTool | 27851 | 61 | — | 0440-everyday-calculations.js |
| openPercentTool | 27913 | 29 | — | 0440-everyday-calculations.js |
| openUnitPriceTool | 27946 | 81 | — | 0440-everyday-calculations.js |
| splitExact | 28035 | 13 | — | 0440-everyday-calculations.js |
| openSplitTool | 28048 | 32 | — | 0440-everyday-calculations.js |
| openLoanTool | 28081 | 60 | — | 0440-everyday-calculations.js |
| yearLabel | 28144 | 1 | — | 0440-everyday-calculations.js |
| openSavingsTool | 28146 | 30 | — | 0440-everyday-calculations.js |
| investLine | 28182 | 4 | — | 0445-everyday-calculations-2.js |
| priceAuto | 28189 | 1 | — | 0445-everyday-calculations-2.js |
| money | 28191 | 1 | — | 0445-everyday-calculations-2.js |
| signed | 28192 | 1 | — | 0445-everyday-calculations-2.js |
| moneyD | 28194 | 1 | — | 0445-everyday-calculations-2.js |
| signedD | 28194 | 1 | — | 0445-everyday-calculations-2.js |
| shares | 28195 | 1 | — | 0445-everyday-calculations-2.js |
| sharesD | 28197 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyE | 28199 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoney | 28200 | 1 | — | 0445-everyday-calculations-2.js |
| decExpr | 28203 | 1 | — | 0445-everyday-calculations-2.js |
| decAbs | 28207 | 1 | — | 0445-everyday-calculations-2.js |
| decPct | 28207 | 1 | — | 0445-everyday-calculations-2.js |
| decFrac | 28209 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyDec | 28210 | 1 | — | 0445-everyday-calculations-2.js |
| floorDivDec | 28211 | 1 | — | 0445-everyday-calculations-2.js |
| signedDecE | 28213 | 1 | — | 0445-everyday-calculations-2.js |
| feeOf | 28215 | 9 | — | 0445-everyday-calculations-2.js |
| countExact | 28228 | 6 | — | 0445-everyday-calculations-2.js |
| shareCount | 28234 | 1 | — | 0445-everyday-calculations-2.js |
| countRatio | 28237 | 1 | — | 0445-everyday-calculations-2.js |
| countMsg | 28238 | 1 | — | 0445-everyday-calculations-2.js |
| openPnlTool | 28242 | 59 | — | 0445-everyday-calculations-2.js |
| buyLine | 28303 | 10 | — | 0445-everyday-calculations-2.js |
| buyLines | 28313 | 9 | — | 0445-everyday-calculations-2.js |
| openAvgCostTool | 28323 | 97 | — | 0445-everyday-calculations-2.js |
| openMarginTool | 28426 | 73 | — | 0445-everyday-calculations-2.js |
| openPosSizeTool | 28501 | 48 | — | 0445-everyday-calculations-2.js |
| openYieldTool | 28551 | 72 | — | 0445-everyday-calculations-2.js |
| openCarryTool | 28624 | 36 | — | 0445-everyday-calculations-2.js |
| fxRate | 28664 | 4 | — | 0445-everyday-calculations-2.js |
| fxRateText | 28669 | 6 | — | 0445-everyday-calculations-2.js |
| openFxStockTool | 28675 | 54 | — | 0445-everyday-calculations-2.js |
| eraOf | 28733 | 4 | — | 0445-everyday-calculations-2.js |
| isToday | 28740 | 1 | — | 0445-everyday-calculations-2.js |
| parseDate | 28742 | 20 | — | 0445-everyday-calculations-2.js |
| dayNum | 28762 | 1 | — | 0445-everyday-calculations-2.js |
| fromDay | 28763 | 1 | — | 0445-everyday-calculations-2.js |
| WEEK | 28764 | 1 | — | 0445-everyday-calculations-2.js |
| dateText | 28766 | 1 | — | 0445-everyday-calculations-2.js |
| dateIn | 28769 | 1 | — | 0445-everyday-calculations-2.js |
| openDateTool | 28770 | 45 | — | 0445-everyday-calculations-2.js |
| parseHM | 28816 | 15 | — | 0445-everyday-calculations-2.js |
| hmText | 28831 | 1 | — | 0445-everyday-calculations-2.js |
| ampm12 | 28835 | 5 | — | 0445-everyday-calculations-2.js |
| ampm12Ask | 28841 | 6 | — | 0445-everyday-calculations-2.js |
| openTimeTool | 28847 | 38 | — | 0445-everyday-calculations-2.js |

### conversion (1.12.0, C2)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fuelTo | 28893 | 1 | — | 0450-conversion.js |
| fuelFrom | 28894 | 1 | — | 0450-conversion.js |
| CONV_KINDS | 28897 | 6 | — | 0450-conversion.js |

### statistics (1.12.0, C4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| statTableOk | 28916 | 2 | — | 0460-statistics-1.js |
| STAT_EX | 28918 | 5 | — | 0460-statistics-1.js |
| statNum | 28924 | 12 | — | 0460-statistics-1.js |
| statNumAll | 28939 | 5 | — | 0460-statistics-1.js |
| statVal | 28948 | 4 | — | 0460-statistics-1.js |
| statPlain | 28960 | 3 | — | 0460-statistics-1.js |
| statTextTo | 28971 | 10 | — | 0460-statistics-1.js |
| statsTextsTo | 28983 | 10 | — | 0460-statistics-1.js |
| statsAmbiguous | 28995 | 10 | — | 0460-statistics-1.js |
| statCsvRows | 29008 | 3 | — | 0460-statistics-1.js |
| statCsvKeys | 29015 | 4 | — | 0460-statistics-1.js |
| statMedian | 29025 | 1 | — | 0460-statistics-1.js |
| statSum | 29029 | 5 | — | 0460-statistics-1.js |
| statOne | 29035 | 17 | — | 0460-statistics-1.js |
| allSame | 29055 | 1 | — | 0460-statistics-1.js |
| statLine | 29058 | 17 | — | 0460-statistics-1.js |
| statR2 | 29077 | 10 | — | 0460-statistics-1.js |
| statModels | 29088 | 104 | — | 0460-statistics-1.js |
| NOTE_EX | 29207 | 5 | — | 0460-statistics-1.js |
| noteExpand | 29217 | 14 | — | 0460-statistics-1.js |
| slipKey | 29259 | 1 | — | 0460-statistics-1.js |
| notePasteRead | 29261 | 155 | — | 0460-statistics-1.js |
| importDecode | 29431 | 16 | — | 0460-statistics-1.js |
| importCsvRows | 29448 | 18 | — | 0460-statistics-1.js |
| noteOwnTable | 29469 | 7 | — | 0460-statistics-1.js |
| importParse | 29477 | 33 | — | 0460-statistics-1.js |
| importFailText | 29510 | 9 | — | 0460-statistics-1.js |
| messageSheet | 29521 | 12 | sheetResolve | 0460-statistics-1.js |
| importArrived | 29536 | 73 | statImport | 0460-statistics-1.js |
| openImportFile | 29611 | 17 | importPicker | 0460-statistics-1.js |
| noteRenumber | 29635 | 1 | — | 0460-statistics-1.js |
| NOTE_TABLE_EX | 29641 | 2 | — | 0460-statistics-1.js |
| noteWord | 29645 | 1 | — | 0460-statistics-1.js |
| noteUses | 29647 | 9 | — | 0460-statistics-1.js |
| openNotesTool | 29661 | 671 | savingWhat, statImport | 0460-statistics-1.js |
| statLgamma | 30337 | 9 | — | 0460-statistics-1.js |
| DISTS | 30347 | 7 | — | 0460-statistics-1.js |
| distCheck | 30356 | 7 | — | 0460-statistics-1.js |
| distPdf | 30364 | 14 | — | 0460-statistics-1.js |
| distMoments | 30399 | 7 | — | 0470-statistics-2.js |
| distRange | 30406 | 8 | — | 0470-statistics-2.js |
| distExpr | 30420 | 9 | — | 0470-statistics-2.js |
| distDiscreteQuantile | 30437 | 41 | — | 0470-statistics-2.js |
| binomExactAtLeast | 30480 | 27 | — | 0470-statistics-2.js |
| chartCanvas | 30508 | 15 | — | 0470-statistics-2.js |
| niceTicks | 30524 | 8 | — | 0470-statistics-2.js |
| tickNum | 30532 | 1 | — | 0470-statistics-2.js |
| binStep | 30536 | 10 | — | 0470-statistics-2.js |
| statPoly | 30547 | 20 | — | 0470-statistics-2.js |
| STAT_CURVE_SHORT | 30568 | 1 | — | 0470-statistics-2.js |
| fitLocked | 30570 | 1 | — | 0470-statistics-2.js |
| statsNow | 30576 | 1 | — | 0470-statistics-2.js |
| statsWith | 30583 | 7 | — | 0470-statistics-2.js |
| statOneDec | 30595 | 20 | — | 0470-statistics-2.js |
| statSqrt | 30618 | 14 | — | 0470-statistics-2.js |
| openStatsTool | 30632 | 737 | sheetResolve, statImport, statsFmtTo | 0470-statistics-2.js |
| openConverter | 31370 | 179 | — | 0470-statistics-2.js |

### tools

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| toolNorm | 31755 | 1 | — | 0480-tools-1.js |
| toolMatches | 31756 | 6 | — | 0480-tools-1.js |
| toolTexts | 31767 | 13 | toolTextsLoading | 0480-tools-1.js |
| loadIT | 31780 | 1 | — | 0480-tools-1.js |
| loadIT0 | 31789 | 4 | — | 0480-tools-1.js |
| toolMoment | 31798 | 1 | — | 0480-tools-1.js |
| toolCopy | 31799 | 1 | — | 0480-tools-1.js |
| toolKeep | 31800 | 1 | — | 0480-tools-1.js |
| toolMemo | 31802 | 1 | — | 0480-tools-1.js |
| toolMemoTable | 31803 | 1 | — | 0480-tools-1.js |
| itApi | 31804 | 8 | — | 0480-tools-1.js |
| loadCAD | 31813 | 1 | — | 0480-tools-1.js |
| loadCAD0 | 31819 | 4 | — | 0480-tools-1.js |
| cadApi | 31823 | 12 | — | 0480-tools-1.js |
| openCAD | 31835 | 4 | — | 0480-tools-1.js |
| pickCad | 31841 | 20 | cadPicker | 0480-tools-1.js |
| cadTool | 31866 | 8 | — | 0480-tools-1.js |
| cadArrived | 31874 | 26 | — | 0480-tools-1.js |
| loadAR | 31901 | 1 | — | 0480-tools-1.js |
| loadAR0 | 31904 | 4 | — | 0480-tools-1.js |
| arApi | 31910 | 7 | arDrawnLast | 0480-tools-1.js |
| openAR | 31917 | 3 | — | 0480-tools-1.js |
| loadTech | 31923 | 4 | — | 0480-tools-1.js |
| jsonOf | 31927 | 1 | — | 0480-tools-1.js |
| techApi | 31928 | 23 | — | 0480-tools-1.js |
| openTech | 31951 | 3 | — | 0480-tools-1.js |
| addToolLine | 31956 | 13 | histPinned | 0480-tools-1.js |
| openToolLine | 31970 | 1 | — | 0480-tools-1.js |
| itKindOf | 31975 | 15 | — | 0480-tools-1.js |
| itWork | 31990 | 4 | — | 0480-tools-1.js |
| itPreview | 31995 | 8 | — | 0480-tools-1.js |
| itCommit | 32004 | 8 | — | 0480-tools-1.js |
| updateItBand | 32015 | 16 | itBand, itBandKind | 0480-tools-1.js |
| openIT | 32031 | 3 | — | 0480-tools-1.js |
| useTool | 32034 | 11 | — | 0480-tools-1.js |
| toolRow | 32045 | 5 | — | 0480-tools-1.js |
| openTools | 32050 | 57 | — | 0480-tools-1.js |
| PH_CATS | 32116 | 2 | — | 0480-tools-1.js |
| PV | 32119 | 23 | — | 0480-tools-1.js |
| PHYS | 32144 | 144 | — | 0480-tools-1.js |
| sigDigits | 32289 | 8 | — | 0480-tools-1.js |
| sigRound | 32299 | 13 | — | 0480-tools-1.js |
| unitShow | 32313 | 1 | — | 0480-tools-1.js |
| supNum | 32314 | 1 | — | 0480-tools-1.js |
| unitDim | 32317 | 8 | — | 0480-tools-1.js |
| physValue | 32327 | 14 | — | 0480-tools-1.js |
| physParse | 32342 | 6 | — | 0480-tools-1.js |
| physSolve | 32349 | 41 | — | 0480-tools-1.js |
| openPhysicsTool | 32390 | 193 | — | 0480-tools-1.js |
| PR_UNITS | 32591 | 1 | — | 0480-tools-1.js |
| PR_LEVELS | 32592 | 1 | — | 0480-tools-1.js |
| prRng | 32595 | 5 | — | 0480-tools-1.js |
| prGcd | 32600 | 1 | — | 0480-tools-1.js |
| prQ | 32601 | 1 | — | 0480-tools-1.js |
| prQtext | 32602 | 1 | — | 0480-tools-1.js |
| prPoly | 32605 | 9 | — | 0480-tools-1.js |
| prMake | 32615 | 75 | — | 0480-tools-1.js |
| prSteps | 32691 | 1 | — | 0480-tools-1.js |
| prAsk | 32692 | 6 | — | 0480-tools-1.js |
| prAnswer | 32699 | 8 | — | 0480-tools-1.js |
| prParts | 32708 | 7 | — | 0480-tools-1.js |
| prJudge | 32716 | 23 | — | 0480-tools-1.js |
| prHint | 32740 | 11 | — | 0480-tools-1.js |
| prRedo | 32751 | 1 | — | 0480-tools-1.js |
| prRedoAdd | 32752 | 1 | — | 0480-tools-1.js |
| prRedoDel | 32753 | 1 | — | 0480-tools-1.js |
| PR_IT_UNITS | 32757 | 2 | — | 0480-tools-1.js |
| prIsIT | 32759 | 1 | — | 0480-tools-1.js |
| prSub | 32760 | 1 | — | 0480-tools-1.js |
| prGroup4 | 32761 | 1 | — | 0480-tools-1.js |
| prMakeIT | 32762 | 76 | — | 0480-tools-1.js |
| prAskIT | 32838 | 26 | — | 0480-tools-1.js |
| prAnswerIT | 32864 | 12 | — | 0480-tools-1.js |
| prJudgeIT | 32876 | 18 | — | 0480-tools-1.js |
| prHintIT | 32895 | 25 | — | 0480-tools-1.js |
| IT_FIELDS | 32923 | 32 | — | 0480-tools-1.js |
| itGoName | 33071 | 6 | — | 0490-tools-2.js |
| itGo | 33077 | 4 | — | 0490-tools-2.js |
| itIndexInto | 33082 | 23 | — | 0490-tools-2.js |
| openITIndex | 33105 | 12 | — | 0490-tools-2.js |
| prPrintPage | 33119 | 13 | — | 0490-tools-2.js |
| prPrint | 33132 | 10 | prLastPrint | 0490-tools-2.js |
| openPracticeTool | 33142 | 107 | — | 0490-tools-2.js |
| LEARN_CARDS | 33252 | 74 | — | 0490-tools-2.js |
| LEARN_LEVELS | 33336 | 1 | — | 0490-tools-2.js |
| cardOf | 33345 | 1 | — | 0490-tools-2.js |
| levelName | 33346 | 1 | — | 0490-tools-2.js |
| openLearn | 33347 | 30 | — | 0490-tools-2.js |
| cardGraph | 33378 | 34 | — | 0490-tools-2.js |
| cardExample | 33416 | 18 | — | 0490-tools-2.js |
| cardSection | 33434 | 1 | — | 0490-tools-2.js |
| symLearned | 33451 | 1 | — | 0490-tools-2.js |
| symDictInto | 33452 | 26 | — | 0490-tools-2.js |
| symExample | 33482 | 7 | — | 0490-tools-2.js |
| symSlider | 33490 | 25 | — | 0490-tools-2.js |
| openSymCard | 33516 | 25 | — | 0490-tools-2.js |
| openSymPractice | 33543 | 33 | — | 0490-tools-2.js |
| openCard | 33577 | 34 | — | 0490-tools-2.js |
| autoArgs | 33612 | 10 | — | 0490-tools-2.js |
| openAutoCard | 33622 | 27 | — | 0490-tools-2.js |
| keyWhere | 33653 | 8 | — | 0490-tools-2.js |
| howShown | 33661 | 1 | — | 0490-tools-2.js |
| howGo | 33662 | 1 | — | 0490-tools-2.js |
| howRow | 33663 | 9 | — | 0490-tools-2.js |
| cardForLine | 33673 | 24 | — | 0490-tools-2.js |
| cardKeys | 33698 | 1 | — | 0490-tools-2.js |
| cardHow | 33703 | 7 | — | 0490-tools-2.js |
| lsE | 33711 | 1 | — | 0490-tools-2.js |
| lsS | 33712 | 1 | — | 0490-tools-2.js |
| lessonFill | 33723 | 10 | — | 0490-tools-2.js |
| prHow | 33734 | 1 | — | 0490-tools-2.js |
| unitSheet | 33737 | 10 | — | 0490-tools-2.js |
| newestLine | 33750 | 1 | — | 0490-tools-2.js |
| openToolId | 33751 | 1 | — | 0490-tools-2.js |
| open3dTry | 33752 | 7 | — | 0490-tools-2.js |
| needLine | 33759 | 1 | — | 0490-tools-2.js |
| APP_CARDS | 33760 | 36 | — | 0490-tools-2.js |
| openAppCard | 33796 | 9 | — | 0490-tools-2.js |
| ownFormulas | 33815 | 4 | — | 0490-tools-2.js |
| openAreaTool | 33820 | 7 | — | 0490-tools-2.js |
| openRevolutionTool | 33828 | 7 | — | 0490-tools-2.js |

### lists

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| listTabs | 33840 | 8 | — | 0500-lists.js |
| openLists | 33848 | 6 | — | 0500-lists.js |
| recalcWithDigits | 33858 | 49 | — | 0500-lists.js |

### result actions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| beforeNote | 33924 | 2 | — | 0510-result-actions.js |
| copyActs | 33926 | 1 | — | 0510-result-actions.js |
| valueSheet | 33927 | 6 | — | 0510-result-actions.js |
| resultSheet | 33941 | 11 | — | 0510-result-actions.js |
| shownToEngine | 33954 | 7 | — | 0510-result-actions.js |
| keepResult | 33968 | 51 | histPinned | 0510-result-actions.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSettings | 34141 | 205 | S, lastSaved | 0520-settings.js |
| settingsChanged | 34346 | 35 | groupShown, mathShown, page, page2, wrapShown | 0520-settings.js |
| updateChips | 34383 | 10 | — | 0520-settings.js |
| fitBar | 34399 | 8 | — | 0520-settings.js |
| fitEntry | 34417 | 12 | — | 0520-settings.js |
| setPrecisionNow | 34433 | 10 | — | 0520-settings.js |
| precisionSheet | 34444 | 14 | — | 0520-settings.js |
| cycle | 34458 | 7 | — | 0520-settings.js |

### about

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rateApp | 34484 | 5 | — | 0530-about.js |
| shareApp | 34490 | 6 | — | 0530-about.js |
| sendFeedback | 34498 | 9 | — | 0530-about.js |
| openAbout | 34507 | 51 | — | 0530-about.js |
| loadLicenses | 34559 | 10 | — | 0530-about.js |
| openLicenses | 34569 | 26 | — | 0530-about.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| TRY3D_LINE | 34599 | 1 | — | 0540-pro.js |
| proPrompt | 34605 | 36 | sheetResolve | 0540-pro.js |
| termsNotice | 34642 | 5 | — | 0540-pro.js |
| openTerms | 34650 | 1 | — | 0540-pro.js |
| cautionLine | 34656 | 4 | — | 0540-pro.js |
| joinSentences | 34661 | 4 | — | 0540-pro.js |
| PRO_FIXED | 34666 | 7 | — | 0540-pro.js |
| PRO_PHOTO_LANG | 34678 | 1 | — | 0540-pro.js |
| PRO_LINE | 34680 | 24 | — | 0540-pro.js |
| PRO_INFO | 34705 | 32 | — | 0540-pro.js |
| proFeatures | 34741 | 7 | — | 0540-pro.js |
| proIco | 34771 | 6 | — | 0540-pro.js |
| freeFeatures | 34778 | 6 | — | 0540-pro.js |
| openPro | 34784 | 7 | — | 0540-pro.js |
| proStrip | 34795 | 18 | — | 0540-pro.js |
| fillPro | 34813 | 78 | — | 0540-pro.js |
| buyPro | 34891 | 4 | — | 0540-pro.js |
| restorePro | 34895 | 5 | — | 0540-pro.js |
| proChanged | 34901 | 11 | PRO | 0540-pro.js |

### export

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| historyCsv | 34917 | 30 | — | 0550-export.js |
| plainNumber | 34952 | 4 | — | 0550-export.js |
| clearHistImport | 34964 | 4 | histImport | 0550-export.js |
| importHistory | 34968 | 6 | histImport | 0550-export.js |
| csvContext | 34989 | 6 | — | 0550-export.js |
| readContext | 34995 | 13 | — | 0550-export.js |
| mapSnapshot | 35008 | 1 | — | 0550-export.js |
| fitFormOk | 35013 | 1 | — | 0550-export.js |
| histArith | 35019 | 28 | — | 0550-export.js |
| histValueOk | 35047 | 1 | — | 0550-export.js |
| histDec | 35055 | 1 | — | 0550-export.js |
| histKindCell | 35063 | 1 | — | 0550-export.js |
| histValueCell | 35070 | 1 | — | 0550-export.js |
| histSolFits | 35073 | 9 | — | 0550-export.js |
| histValueFits | 35085 | 21 | — | 0550-export.js |
| histToolFromFile | 35110 | 15 | — | 0550-export.js |
| histKeyExpr | 35126 | 1 | — | 0550-export.js |
| histFromComma | 35128 | 7 | — | 0550-export.js |
| histFromFile | 35139 | 6 | — | 0550-export.js |
| histExprFromFile | 35148 | 4 | — | 0550-export.js |
| histMinute | 35154 | 1 | — | 0550-export.js |
| histFileSame | 35167 | 23 | — | 0550-export.js |
| histAnswerKey | 35193 | 6 | — | 0550-export.js |
| histSameLine | 35202 | 2 | — | 0550-export.js |
| renumberRead | 35208 | 14 | histNo | 0550-export.js |
| histTimeFromFile | 35223 | 6 | — | 0550-export.js |
| parseHistoryFile | 35230 | 91 | — | 0550-export.js |
| histCsvKey | 35346 | 1 | — | 0550-export.js |
| readHistoryFile | 35355 | 85 | histPinned | 0550-export.js |
| historyFileText | 35444 | 1 | — | 0550-export.js |
| exportHistory | 35447 | 25 | — | 0550-export.js |

### quick ways into the app (1.12.0, C3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| quickApi | 35478 | 5 | — | 0560-quick-ways-into-the.js |
| quickLabels | 35483 | 7 | — | 0560-quick-ways-into-the.js |
| syncWidget | 35491 | 9 | widgetSent | 0560-quick-ways-into-the.js |
| syncQuick | 35501 | 5 | — | 0560-quick-ways-into-the.js |
| quickRow | 35507 | 6 | — | 0560-quick-ways-into-the.js |
| quickMatches | 35516 | 5 | — | 0560-quick-ways-into-the.js |
| openQuickSheet | 35534 | 29 | sheetResolve | 0560-quick-ways-into-the.js |
| quickSteps | 35564 | 22 | sheetResolve | 0560-quick-ways-into-the.js |
| quickAnswer | 35587 | 7 | — | 0560-quick-ways-into-the.js |
| fileSaved | 35594 | 14 | savingWhat | 0560-quick-ways-into-the.js |

### back/pause

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| RESET_PARTS | 35629 | 7 | — | 0570-back-pause.js |
| resetKeys | 35640 | 5 | — | 0570-back-pause.js |
| resetSheet | 35645 | 23 | sheetResolve | 0570-back-pause.js |
| undoKept | 35670 | 12 | — | 0570-back-pause.js |
| undoReady | 35684 | 4 | — | 0570-back-pause.js |
| UNDO_FULL | 35688 | 2 | — | 0570-back-pause.js |
| ENGINE_WAIT | 35690 | 1 | — | 0570-back-pause.js |
| undoAfterFailure | 35693 | 7 | — | 0570-back-pause.js |
| resetAll | 35700 | 29 | histNo | 0570-back-pause.js |
| deleteUserDefs | 35730 | 5 | — | 0570-back-pause.js |
| putBackDefs | 35739 | 23 | — | 0570-back-pause.js |
| defsOf | 35762 | 1 | — | 0570-back-pause.js |
| namesGone | 35764 | 10 | — | 0570-back-pause.js |
| putBackLater | 35777 | 7 | — | 0570-back-pause.js |
| lostSheet | 35786 | 10 | — | 0570-back-pause.js |
| resetUndo | 35796 | 19 | — | 0570-back-pause.js |
| BACKUP_PARTS | 35857 | 7 | — | 0570-back-pause.js |
| backupPartOf | 35866 | 4 | — | 0570-back-pause.js |
| plainObj | 35870 | 1 | — | 0570-back-pause.js |
| keptInner | 35872 | 1 | — | 0570-back-pause.js |
| nameOk | 35874 | 1 | — | 0570-back-pause.js |
| textOk | 35875 | 1 | — | 0570-back-pause.js |
| defVarOk | 35876 | 1 | — | 0570-back-pause.js |
| defFuncOk | 35877 | 1 | — | 0570-back-pause.js |
| symIdsOk | 35880 | 2 | — | 0570-back-pause.js |
| backupValue | 35883 | 56 | — | 0570-back-pause.js |
| backupCheck | 35942 | 45 | — | 0570-back-pause.js |
| backupDefsOf | 35991 | 4 | — | 0570-back-pause.js |
| utf8Size | 36016 | 10 | — | 0570-back-pause.js |
| megabytes | 36026 | 1 | — | 0570-back-pause.js |
| groupedInt | 36027 | 1 | — | 0570-back-pause.js |
| backupOver | 36029 | 35 | — | 0570-back-pause.js |
| backupData | 36065 | 24 | — | 0570-back-pause.js |
| backupExport | 36089 | 36 | savingWhat | 0570-back-pause.js |
| backupSaved | 36126 | 12 | — | 0570-back-pause.js |
| backupImportPick | 36140 | 18 | backupPicker | 0570-back-pause.js |
| backupFailText | 36158 | 13 | — | 0570-back-pause.js |
| backupArrived | 36172 | 7 | — | 0570-back-pause.js |
| backupSheet | 36180 | 25 | sheetResolve | 0570-back-pause.js |
| defineAll | 36210 | 1 | — | 0570-back-pause.js |
| defineEach | 36212 | 12 | — | 0570-back-pause.js |
| backupApply | 36224 | 47 | — | 0570-back-pause.js |
| closeBackupTip | 36275 | 1 | backupTip | 0570-back-pause.js |
| maybeBackupTip | 36276 | 21 | backupTip | 0570-back-pause.js |

### boot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SKINS | 36309 | 3 | — | 0580-boot.js |
| activeSkin | 36312 | 1 | — | 0580-boot.js |
| skinFace | 36314 | 6 | — | 0580-boot.js |
| openSettingAt | 36321 | 8 | — | 0580-boot.js |
| openThemes | 36330 | 5 | — | 0580-boot.js |
| closeSkinTip | 36340 | 1 | skinTip | 0580-boot.js |
| maybeSkinTip | 36341 | 21 | skinTip | 0580-boot.js |
| tellBars | 36365 | 8 | barsTold | 0580-boot.js |
| applyKeyHints | 36375 | 7 | — | 0580-boot.js |
| addKeyHint | 36383 | 4 | — | 0580-boot.js |
| syncKeyHints | 36387 | 6 | — | 0580-boot.js |
| fitKeyHints | 36395 | 13 | — | 0580-boot.js |
| applyTheme | 36409 | 23 | appearanceTold, skinShown | 0580-boot.js |
| autoUpdateRates | 36440 | 17 | ratesTime | 0580-boot.js |
| localizeStatic | 36464 | 20 | — | 0580-boot.js |
| chooseLanguage | 36487 | 5 | — | 0580-boot.js |
| langAutoLabel | 36493 | 5 | — | 0580-boot.js |
| langAutoNote | 36498 | 1 | — | 0580-boot.js |
| setLanguage | 36499 | 25 | — | 0580-boot.js |
| boot | 36548 | 28 | — | 0580-boot.js |
| startupMark | 36581 | 8 | — | 0580-boot.js |
| startEngine | 36589 | 41 | commitWaiting, engineError, engineName, engineReady, ratesTime | 0580-boot.js |
